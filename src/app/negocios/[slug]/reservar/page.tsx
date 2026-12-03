import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { pesos, hora, hoyEn } from "@/lib/format";
import Aviso from "@/components/Aviso";
import { telefonoWa } from "@/lib/whatsapp";
import { ajustesPublicos } from "@/lib/ajustes";

type Sp = Promise<{ servicios?: string; profesional?: string; fecha?: string; error?: string }>;

type Cotizacion = {
  items: { id: string; name: string; duration_min: number; list_cents: number; final_cents: number }[];
  total_cents: number;
  duration_min: number;
  discount_pct: number;
};

const listaIds = (v?: string) =>
  [...new Set((v ?? "").split(",").filter((x) => UUID.test(x)))].slice(0, 6);

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FECHA = /^\d{4}-\d{2}-\d{2}$/;

async function reservar(formData: FormData) {
  "use server";
  const slug = String(formData.get("slug") ?? "");
  const servicio = listaIds(String(formData.get("servicios") ?? "")).join(",");
  const profesional = String(formData.get("profesional") ?? "");
  const fecha = String(formData.get("fecha") ?? "");
  const inicio = String(formData.get("inicio") ?? "");
  const volver = (msg: string) =>
    redirect(
      `/negocios/${slug}/reservar?servicios=${servicio}&profesional=${profesional}&fecha=${fecha}&error=${encodeURIComponent(msg)}`
    );

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // El negocio necesita un teléfono válido para avisarte por WhatsApp.
  const { data: perfil } = await supabase.from("profiles").select("phone").eq("id", user.id).maybeSingle();
  if (!telefonoWa(perfil?.phone)) {
    redirect("/cuenta?error=" + encodeURIComponent("Para reservar, agrega tu número de celular (con WhatsApp)."));
  }

  const cualquiera = profesional === "any";
  const ids = servicio ? servicio.split(",") : [];
  if (ids.length === 0 || (!cualquiera && !UUID.test(profesional)) || Number.isNaN(Date.parse(inicio))) {
    volver("Datos de la reserva no válidos.");
  }

  // Lista de profesionales a intentar: el elegido, o todos los que hacen el servicio.
  let candidatos: string[] = [profesional];
  if (cualquiera) {
    const { data: v } = await supabase.from("professional_services").select("professional_id,service_id").in("service_id", ids);
    const filas = (v ?? []) as { professional_id: string; service_id: string }[];
    const todos = [...new Set(filas.map((x) => x.professional_id))].filter(
      (pid) => ids.every((sid) => filas.some((f) => f.professional_id === pid && f.service_id === sid))
    );
    const { data: p } = await supabase.from("professionals").select("id").eq("active", true).in("id", todos.length ? todos : ["00000000-0000-0000-0000-000000000000"]);
    candidatos = ((p ?? []) as { id: string }[]).map((x) => x.id);
  }

  let error: { message?: string; code?: string } | null = { message: "no candidates" };
  let citaId: string | null = null;
  for (const pid of candidatos) {
    const r = await supabase.rpc("create_appointment", {
      p_professional: pid,
      p_services: ids,
      p_starts: new Date(inicio).toISOString(),
    });
    error = r.error;
    if (!error) { citaId = r.data as string; break; }
    // Si es "cualquiera", seguimos con el siguiente profesional; si es uno elegido, paramos.
    if (!cualquiera) break;
  }

  if (error) {
    const m = error.message ?? "";
    if (m.includes("no_overlap") || error.code === "23P01") volver("Ese horario acaba de ser tomado. Elige otro.");
    if (m.includes("too many")) volver("Tienes demasiadas citas activas. Cancela alguna para continuar.");
    if (m.includes("outside working") || m.includes("blocked") || m.includes("past"))
      volver("Ese horario ya no está disponible. Elige otro.");
    volver("No pudimos reservar. Intenta de nuevo.");
  }
  // Con pagos en línea activos, la cita se paga completa antes de quedar firme.
  const aj = await ajustesPublicos(supabase);
  if (citaId && aj.payments_enabled) redirect(`/pagar/cita/${citaId}`);
  // Si el negocio tiene productos disponibles, ofrecemos agregarlos a esta cita.
  const { data: neg } = await supabase.from("businesses").select("id").eq("slug", slug).maybeSingle();
  if (neg && citaId) {
    const { count } = await supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("business_id", neg.id)
      .eq("active", true)
      .gt("stock", 0);
    if ((count ?? 0) > 0) redirect(`/negocios/${slug}/tienda?cita=${citaId}`);
  }
  redirect("/cuenta/citas?ok=" + encodeURIComponent("¡Cita reservada! El negocio la confirmará pronto."));
}

export default async function Reservar({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Sp;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const supabase = await createClient();

  const { data: negocio } = await supabase
    .from("businesses")
    .select("id,name,timezone,cancel_hours_before")
    .eq("slug", slug)
    .eq("status", "approved")
    .maybeSingle();
  if (!negocio) notFound();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let sinTelefono = false;
  if (user) {
    const { data: perfil } = await supabase.from("profiles").select("phone").eq("id", user.id).maybeSingle();
    sinTelefono = !telefonoWa(perfil?.phone);
  }

  const elegidos = listaIds(sp.servicios);
  const { data: lista } = await supabase.rpc("public_services", { p_business: negocio.id, p_n: Math.max(elegidos.length, 1) });
  const servicios = (lista ?? []) as { id: string; name: string; duration_min: number; list_cents: number; final_cents: number }[];
  const ajustes = await ajustesPublicos(supabase);
  const validos = elegidos.filter((id) => servicios.some((x) => x.id === id));

  let cot: Cotizacion | null = null;
  if (validos.length > 0) {
    const { data: q } = await supabase.rpc("quote_services", { p_business: negocio.id, p_services: validos });
    cot = (q ?? null) as Cotizacion | null;
  }

  // Profesionales que realizan TODOS los servicios elegidos
  let profesionales: { id: string; display_name: string; bio: string | null }[] = [];
  if (validos.length > 0) {
    const { data: v } = await supabase.from("professional_services").select("professional_id,service_id").in("service_id", validos);
    const filas = (v ?? []) as { professional_id: string; service_id: string }[];
    const ids = [...new Set(filas.map((x) => x.professional_id))].filter((pid) =>
      validos.every((sid) => filas.some((f) => f.professional_id === pid && f.service_id === sid))
    );
    if (ids.length > 0) {
      const { data: p } = await supabase
        .from("professionals")
        .select("id,display_name,bio")
        .eq("business_id", negocio.id)
        .eq("active", true)
        .in("id", ids)
        .order("display_name");
      profesionales = (p ?? []) as { id: string; display_name: string; bio: string | null }[];
    }
  }
  // Por defecto: "cualquiera disponible" (o el único profesional) y la fecha más cercana con horarios.
  const elegido = profesionales.find((x) => x.id === sp.profesional);
  const cualquiera = profesionales.length > 1 && (sp.profesional === "any" || !elegido);
  const profesional = cualquiera
    ? { id: "any", display_name: "Cualquiera disponible", bio: null as string | null }
    : (elegido ?? profesionales[0]);
  const csv = validos.join(",");

  const hoy = hoyEn(negocio.timezone);
  const sumarDias = (f: string, n: number) => {
    const d = new Date(`${f}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  };
  const horariosDe = async (f: string) => {
    if (!cot || !profesional) return [] as string[];
    const quienes = cualquiera ? profesionales.map((x) => x.id) : [profesional.id];
    const res = await Promise.all(
      quienes.map((pid) => supabase.rpc("get_available_slots_multi", { p_professional: pid, p_services: validos, p_date: f }))
    );
    const set = new Set<string>();
    for (const r of res) for (const x of (r.data ?? []) as { slot_start: string }[]) set.add(x.slot_start);
    return [...set].sort();
  };

  let fecha = sp.fecha && FECHA.test(sp.fecha) && sp.fecha >= hoy ? sp.fecha : "";
  let horarios: string[] = [];
  if (cot && profesional) {
    if (fecha) {
      horarios = await horariosDe(fecha);
    } else {
      // Sin fecha elegida: se muestra el primer día (de los próximos 7) que tenga horarios libres.
      fecha = hoy;
      for (let i = 0; i < 7; i++) {
        const f = sumarDias(hoy, i);
        const h = await horariosDe(f);
        if (h.length > 0) {
          fecha = f;
          horarios = h;
          break;
        }
      }
    }
  }
  const dias = Array.from({ length: 7 }, (_, i) => sumarDias(hoy, i));
  const etiquetaDia = (f: string) =>
    new Intl.DateTimeFormat("es-CO", { weekday: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${f}T12:00:00Z`));
  const enlace = (o: { profesional?: string; fecha?: string }) =>
    `/negocios/${slug}/reservar?servicios=${csv}&profesional=${o.profesional ?? profesional?.id ?? ""}&fecha=${o.fecha ?? fecha}`;

  const base = `/negocios/${slug}/reservar`;

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <Link href={`/negocios/${slug}`} className="text-sm text-tinta/60 hover:text-dorado">← {negocio.name}</Link>
      <h1 className="mt-3 font-serif text-3xl">Reservar una cita</h1>
      <div className="mt-5"><Aviso error={sp.error} /></div>
      {sinTelefono && (
        <div className="mb-5 rounded-xl bg-dorado/15 p-4 text-sm">
          Para reservar necesitamos tu celular con WhatsApp, así el negocio te confirma la cita.{" "}
          <Link href="/cuenta" className="font-semibold underline">Agrégalo en Mi cuenta</Link>.
        </div>
      )}

      {/* Paso 1: servicios (uno o varios) */}
      <section className="tarjeta p-6">
        <h2 className="font-serif text-xl">1. Elige tus servicios</h2>
        <p className="mt-1 text-sm text-tinta/60">Puedes marcar uno o varios. Se hacen en la misma visita.</p>
        <div className="mt-4 grid gap-2">
          {servicios.length === 0 && <p className="text-sm text-tinta/60">Este negocio aún no tiene servicios.</p>}
          {servicios.map((x) => {
            const marcado = validos.includes(x.id);
            const siguiente = marcado ? validos.filter((i) => i !== x.id) : [...validos, x.id];
            const href = siguiente.length ? `${base}?servicios=${siguiente.join(",")}` : base;
            return (
              <Link
                key={x.id}
                href={href}
                aria-pressed={marcado}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                  marcado ? "border-dorado bg-dorado/10" : "border-tinta/10 hover:border-dorado"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-tinta text-xs ${
                    marcado ? "bg-tinta text-crema" : "bg-white"
                  }`}
                  aria-hidden="true"
                >
                  {marcado ? "✓" : ""}
                </span>
                <span className="flex-1">
                  {x.name} <span className="text-tinta/50">· {x.duration_min} min</span>
                </span>
                <span className="font-medium">
                  {x.final_cents < x.list_cents && (
                    <span className="mr-2 text-xs text-tinta/45 line-through">{pesos(x.list_cents)}</span>
                  )}
                  {pesos(x.final_cents)}
                </span>
              </Link>
            );
          })}
        </div>
        {validos.length >= 2 && (
          <p className="mt-3 rounded-xl bg-hueso p-3 text-xs text-tinta/70">
            Al elegir varios servicios, el valor de cada uno se ajusta en la misma visita.
          </p>
        )}
      </section>

      {cot && profesionales.length === 0 && (
        <section className="tarjeta mt-5 p-6">
          <p className="text-sm text-tinta/60">Aún no hay profesionales disponibles para esta combinación de servicios. Prueba con menos servicios.</p>
        </section>
      )}

      {/* Paso 2: profesional (el cliente elige a su gusto) */}
      {cot && profesional && (
        <section className="tarjeta mt-5 p-6">
          <h2 className="font-serif text-xl">2. Elige tu profesional</h2>
          {profesionales.length === 1 ? (
            <p className="mt-3 text-sm">
              Te atiende <strong>{profesionales[0].display_name}</strong>.
              {profesionales[0].bio && <span className="text-tinta/60"> {profesionales[0].bio}</span>}
            </p>
          ) : (
            <>
              <p className="mt-1 text-sm text-tinta/60">Elige con quién quieres tu cita, o deja que el negocio te asigne a quien esté libre.</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <Link href={enlace({ profesional: "any" })} aria-pressed={cualquiera} className={`rounded-xl border px-4 py-3 text-sm transition ${cualquiera ? "border-dorado bg-dorado/10" : "border-tinta/10 hover:border-dorado"}`}>
                  <span className="font-semibold">{cualquiera ? "✓ " : ""}Cualquiera disponible</span>
                  <span className="block text-xs text-tinta/55">Más horarios para elegir</span>
                </Link>
                {profesionales.map((x) => (
                  <Link key={x.id} href={enlace({ profesional: x.id })} aria-pressed={profesional.id === x.id} className={`rounded-xl border px-4 py-3 text-sm transition ${profesional.id === x.id ? "border-dorado bg-dorado/10" : "border-tinta/10 hover:border-dorado"}`}>
                    <span className="font-semibold">{profesional.id === x.id ? "✓ " : ""}{x.display_name}</span>
                    {x.bio && <span className="line-clamp-2 block text-xs text-tinta/55">{x.bio}</span>}
                  </Link>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* Paso 3: día y hora */}
      {cot && profesional && (
        <section className="tarjeta mt-5 p-6">
          <h2 className="font-serif text-xl">3. Elige tu día y hora</h2>

          <div className="mt-3 rounded-2xl bg-crema p-4 text-sm">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-tinta/70">
                {cot.items.length} {cot.items.length === 1 ? "servicio" : "servicios"} · {cot.duration_min} min · con {profesional.display_name}
              </span>
              <span className="font-serif text-2xl">{pesos(cot.total_cents)}</span>
            </div>
            <p className="mt-1 text-xs text-tinta/55">
              {ajustes.payments_enabled
                ? "Total de tu cita. Se paga en línea al reservar con Wompi (tarjeta, PSE o Nequi)."
                : "Total de tu cita. Lo pagas en el negocio."}
            </p>
          </div>

          <div className="mt-4">
            <p className="text-xs font-semibold text-tinta/60">Día</p>
            <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
              {dias.map((f) => (
                <Link key={f} href={enlace({ fecha: f })} className={`shrink-0 rounded-xl border px-3 py-2 text-center text-sm capitalize transition ${f === fecha ? "border-dorado bg-dorado/10 font-semibold" : "border-tinta/15 hover:border-dorado"}`}>
                  {f === hoy ? "Hoy" : etiquetaDia(f)}
                </Link>
              ))}
            </div>
            <form method="get" action={base} className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <input type="hidden" name="servicios" value={csv} />
              <input type="hidden" name="profesional" value={profesional.id} />
              <label className="text-tinta/60" htmlFor="otra-fecha">Otra fecha</label>
              <input id="otra-fecha" type="date" name="fecha" min={hoy} defaultValue={fecha} required className="campo !w-auto !py-2" />
              <button type="submit" className="btn-claro !py-2">Ver</button>
            </form>
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold text-tinta/60">Hora · toca una para reservar</p>
            {horarios.length === 0 ? (
              <p className="mt-2 text-sm text-tinta/60">No hay horarios libres ese día. Prueba con otro.</p>
            ) : (
              <>
                {!user && (
                  <p className="mt-3 rounded-xl bg-dorado/15 p-3 text-sm">
                    Para reservar necesitas{" "}
                    <Link href="/login" className="font-semibold underline">ingresar</Link> o{" "}
                    <Link href="/registro" className="font-semibold underline">crear una cuenta</Link>.
                  </p>
                )}
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {horarios.map((h) => (
                    <form key={h} action={reservar}>
                      <input type="hidden" name="slug" value={slug} />
                      <input type="hidden" name="servicios" value={csv} />
                      <input type="hidden" name="profesional" value={profesional.id} />
                      <input type="hidden" name="fecha" value={fecha} />
                      <input type="hidden" name="inicio" value={h} />
                      <button
                        type="submit"
                        disabled={!user}
                        className="w-full rounded-xl border border-tinta/15 px-2 py-2 text-sm transition hover:border-dorado hover:bg-dorado/10 disabled:opacity-40"
                      >
                        {hora(h, negocio.timezone)}
                      </button>
                    </form>
                  ))}
                </div>
                <p className="mt-2 text-xs text-tinta/50">Horas de {negocio.name}.</p>
              </>
            )}
          </div>

          <p className="mt-4 text-xs text-tinta/50">
            Puedes cancelar sin costo hasta {negocio.cancel_hours_before} horas antes de la cita.
            {ajustes.payments_enabled &&
              " Si no asistes, el valor pagado no se devuelve, salvo que el negocio decida perdonarlo. Si el negocio cancela, se te devuelve todo."}
          </p>
        </section>
      )}
    </div>
  );
}
