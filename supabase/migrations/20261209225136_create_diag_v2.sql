-- AULA ICFES PROFESIONAL V2
-- Additive-only diagnostic builder. Keeps create_diag unchanged for existing clients.
-- Uses existing questions, question_keys, saber_imp and related RLS/RPC read paths.

begin;

create or replace function public.create_diag_v2(
  p_courses uuid[],
  p_title text,
  p_date date,
  p_per_area integer default 30,
  p_areas text[] default null
)
returns uuid[]
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  cid uuid;
  g integer;
  sid uuid;
  out_ids uuid[] := '{}';
  a text;
  subj text[];
  got uuid[];
  chosen uuid[];
  picked_by_area jsonb;
  pos integer;
  cname text;
  res jsonb;
  areas text[];
  lo integer;
  hi integer;
  available integer;
  total_questions integer;
begin
  if auth.uid() is null then
    raise exception 'Debes iniciar sesión.';
  end if;
  if public.es_consulta() then
    raise exception 'Modo consulta: no se puede cambiar nada.';
  end if;
  if p_courses is null or cardinality(p_courses)=0 then
    raise exception 'Elige al menos un curso.';
  end if;
  if cardinality(p_courses)>30 then
    raise exception 'Selecciona máximo 30 cursos por operación.';
  end if;
  if p_per_area is null or p_per_area<30 or p_per_area>60 then
    raise exception 'El mínimo es 30 y el máximo 60 preguntas por área.';
  end if;

  areas := coalesce(nullif(p_areas,'{}'), array[
    'Lectura Crítica','Matemáticas','Sociales y Ciudadanas',
    'Ciencias Naturales','Inglés'
  ]);
  if cardinality(areas)<1 or cardinality(areas)>15 then
    raise exception 'Selecciona entre 1 y 15 áreas o asignaturas.';
  end if;
  total_questions := p_per_area * cardinality(areas);
  if total_questions > 402 then
    raise exception 'El diagnóstico supera 402 preguntas. Divide las áreas en dos diagnósticos para imprimir y calificar en hojas de máximo 134 preguntas.';
  end if;
  if (select count(distinct x) from unnest(areas) as u(x)) <> cardinality(areas) then
    raise exception 'No repitas áreas o asignaturas.';
  end if;
  if exists(select 1 from unnest(areas) as u(x) where x is null or length(trim(x))=0) then
    raise exception 'Hay un área o asignatura vacía.';
  end if;

  foreach cid in array p_courses loop
    if not (public.owns_course(cid) or public.ve_curso(cid)) then
      raise exception 'No tienes permiso para crear un diagnóstico en uno de los cursos seleccionados.';
    end if;

    select c.grade, c.grade::text||'° '||c.name
      into g, cname
    from public.courses c
    where c.id=cid;

    if not found then
      raise exception 'No se encontró uno de los cursos seleccionados.';
    end if;

    if g<=3 then
      lo:=greatest(g,0);
      hi:=greatest(g,0);
    else
      lo:=3;
      hi:=g-1;
    end if;

    chosen := '{}';
    picked_by_area := '{}'::jsonb;
    res := '{}'::jsonb;

    -- Preselect every requested area before inserting anything.
    -- This prevents a partially generated diagnostic when the bank is insufficient.
    foreach a in array areas loop
      subj := case a
        when 'Lectura Crítica' then array['Lectura Crítica','Lenguaje']
        when 'Sociales y Ciudadanas' then array[
          'Ciencias Sociales','Competencias Ciudadanas','Democracia',
          'Economía','Ciencias Políticas','Filosofía'
        ]
        when 'Ciencias Naturales' then array[
          'Ciencias Naturales','Biología','Química','Física','Agroambiental'
        ]
        else array[a]
      end;

      select count(*) into available
      from public.questions q
      where q.subject=any(subj)
        and q.grade between lo and hi
        and q.active
        and q.status='published'
        and coalesce(q.origin,'') not in ('diag','docente')
        and exists (
          select 1 from public.question_keys k where k.question_id=q.id
        );

      if available < p_per_area then
        raise exception 'Cobertura insuficiente para % en el curso %. Hay % preguntas elegibles y se requieren %.',
          a, cname, available, p_per_area;
      end if;

      got := public._imp_pick(subj,p_per_area,chosen,lo,hi,false);
      if coalesce(cardinality(got),0) <> p_per_area then
        raise exception 'No fue posible seleccionar % preguntas únicas para % en el curso %, aunque el conteo preliminar reportó %.',
          p_per_area, a, cname, available;
      end if;

      chosen := chosen || got;
      picked_by_area := picked_by_area || jsonb_build_object(a,to_jsonb(got));
      res := res || jsonb_build_object(a,jsonb_build_object(
        'c',1,'area',a,'esp',p_per_area,'inc',p_per_area
      ));
    end loop;

    insert into public.saber_imp(kind,title,exam_date)
    values(
      'diagnostico',
      trim(coalesce(nullif(p_title,''),'Diagnóstico'))||' · '||cname,
      p_date
    )
    returning id into sid;

    insert into public.saber_imp_courses(imp_id,course_id)
    values(sid,cid);

    -- Split automatically into up to three printable answer sheets (134 items each).
    -- This matches HOJA.layout's current hard limit and saber_imp_items.cuad constraint.
    insert into public.saber_imp_items(
      imp_id,cuad,pos,area,grado_ref,question_id
    )
    with picked as (
      select a.area, a.ord, q.id as question_id, q.grade,
        row_number() over(order by a.ord, q.ext_id, q.id) as rn
      from unnest(areas) with ordinality as a(area,ord)
      cross join lateral jsonb_array_elements_text(picked_by_area->a.area) as j(question_id)
      join public.questions q on q.id=j.question_id::uuid
    )
    select sid, ((rn-1)/134)+1, ((rn-1)%134)+1, area, grade, question_id
    from picked
    order by rn;

    update public.saber_imp
    set resumen=res, completo=true
    where id=sid;

    out_ids:=out_ids||sid;
  end loop;

  return out_ids;
end
$function$;

revoke all on function public.create_diag_v2(uuid[],text,date,integer,text[]) from public;
revoke all on function public.create_diag_v2(uuid[],text,date,integer,text[]) from anon;
grant execute on function public.create_diag_v2(uuid[],text,date,integer,text[]) to authenticated;

comment on function public.create_diag_v2(uuid[],text,date,integer,text[])
is 'Creates complete diagnostic booklets with at least 30 unique eligible questions per selected area; additive replacement path, leaves create_diag unchanged.';

commit;
