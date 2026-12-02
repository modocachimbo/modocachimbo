-- =========================================================
-- Modo Cachimbo · Mi perfil → Estadísticas: tu puesto en Simulacro en TU carrera
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 27 (comparar_simulacro / sim_pct).
--
--   · Siempre compara con los que postulan a tu misma carrera, aunque sean
--     pocos (así seas el único: puesto 1 de 1).
--   · Toma el bloque de tu último simulacro y el último simulacro de cada
--     alumno de tu carrera en ese bloque (últimos 90 días, no personalizados).
--   · El promedio solo se muestra con 5 o más (con menos se adivinaría el
--     puntaje de los demás).
--   · Si no pusiste tu carrera en tu perfil → 'sin_carrera'.
-- =========================================================

create or replace function public.simulacro_puesto_carrera()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare uid uuid := auth.uid(); mi_carrera text; blq text; r jsonb;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  select i.bloque into blq from public.simulacro_intentos i join public.simulacros s on s.id = i.simulacro and not s.personalizado
   where i.usuario = uid and i.bloque is not null and i.creado > now() - interval '90 days' order by i.creado desc limit 1;
  if blq is null then return jsonb_build_object('n', 0); end if;   -- no dio simulacro (90 días): no se muestra
  select nullif(trim(p.carrera), '') into mi_carrera from public.perfiles p where p.id = uid;
  if mi_carrera is null then return jsonb_build_object('n', 0, 'sin_carrera', true, 'bloque', blq); end if;
  with base as (
    select distinct on (i.usuario) i.usuario, i.puntaje
      from public.simulacro_intentos i
      join public.simulacros s on s.id = i.simulacro and not s.personalizado
      join public.perfiles p on p.id = i.usuario and nullif(trim(p.carrera), '') = mi_carrera
     where i.bloque = blq and i.creado > now() - interval '90 days'
     order by i.usuario, i.creado desc
  ), t as (select b.*, rank() over (order by b.puntaje desc) as puesto from base b)
  select jsonb_build_object('carrera', mi_carrera, 'bloque', blq, 'n', (select count(*) from t),
      'puesto', (select puesto from t where usuario = uid), 'puntaje', (select puntaje from t where usuario = uid),
      'prom', case when (select count(*) from t) >= 5 then (select round(avg(puntaje), 1) from t) end)
    into r;
  return r;
end $$;
revoke all on function public.simulacro_puesto_carrera() from public, anon;
grant execute on function public.simulacro_puesto_carrera() to authenticated;
