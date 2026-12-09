-- AULA ICFES PROFESIONAL V2: resultados por competencia y componente.
-- Additive RPC: keeps saber_imp_resultados unchanged for older clients.
begin;

create or replace function public.saber_imp_resultados_v2(p_imp uuid)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
begin
  if not public._imp_ve(p_imp) then
    raise exception 'Sin acceso';
  end if;

  return coalesce((
    select jsonb_agg(
      jsonb_build_object(
        'roster_id', r.roster_id,
        'name', ro.full_name,
        'document', ro.document,
        'course', c.grade::text||'° '||c.name,
        'cuad', r.cuad,
        'por_area', r.por_area,
        'por_grado', r.por_grado,
        'por_competencia', coalesce((
          select jsonb_object_agg(x.clave,jsonb_build_object('c',x.c,'t',x.t))
          from (
            select coalesce(nullif(btrim(q.competency),''),'Sin clasificar') as clave,
              count(*) as t,
              count(*) filter (
                where r.answers->(i.pos::text)=to_jsonb(k.correct)
              ) as c
            from public.saber_imp_items i
            join public.questions q on q.id=i.question_id
            left join public.question_keys k on k.question_id=q.id
            where i.imp_id=r.imp_id and i.cuad=r.cuad
            group by 1
          ) x
        ),'{}'::jsonb),
        'por_componente', coalesce((
          select jsonb_object_agg(x.clave,jsonb_build_object('c',x.c,'t',x.t))
          from (
            select coalesce(nullif(btrim(q.component),''),'Sin clasificar') as clave,
              count(*) as t,
              count(*) filter (
                where r.answers->(i.pos::text)=to_jsonb(k.correct)
              ) as c
            from public.saber_imp_items i
            join public.questions q on q.id=i.question_id
            left join public.question_keys k on k.question_id=q.id
            where i.imp_id=r.imp_id and i.cuad=r.cuad
            group by 1
          ) x
        ),'{}'::jsonb),
        'correct',r.correct,
        'total',r.total
      )
      order by ro.full_name
    )
    from public.saber_imp_results r
    join public.roster ro on ro.id=r.roster_id
    join public.courses c on c.id=ro.course_id
    where r.imp_id=p_imp
  ),'[]'::jsonb);
end
$function$;

revoke all on function public.saber_imp_resultados_v2(uuid) from public;
revoke all on function public.saber_imp_resultados_v2(uuid) from anon;
grant execute on function public.saber_imp_resultados_v2(uuid) to authenticated;

comment on function public.saber_imp_resultados_v2(uuid)
is 'Returns existing printed assessment results plus aggregate performance by question competency and component; preserves legacy results RPC.';

commit;