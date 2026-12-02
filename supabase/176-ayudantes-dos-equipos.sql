-- =========================================================
-- 176 · Ayudantes y administradores: 2 equipos a la vez
-- Los alumnos siguen con el tope general (1 equipo: «Usar aquí» cierra el otro).
-- Los del equipo del panel (admins y ayudantes activos) abren en 2 equipos,
-- para ver su cuenta y el panel al mismo tiempo. Si su tope ya es mayor o
-- «sin límite» (0), se respeta.
-- =========================================================

create or replace function public.acceso_id_equipos_de(uid uuid)
returns integer language sql stable security definer set search_path = '' as $$
  with m as (
    select coalesce(a.max_equipos, public.acceso_id_equipos_max()) as mx
      from public.accesos_id a
     where a.usuario = uid and a.quitado is null and (a.vence is null or a.vence >= public.acceso_id_hoy())),
  base as (
    select case when not exists (select 1 from m) then public.acceso_id_equipos_max()
                when exists (select 1 from m where mx = 0) then 0
                else (select max(mx) from m) end as mx),
  staff as (
    select exists (
      select 1 from auth.users u
       where u.id = uid and (
         exists (select 1 from public.admins ad where lower(ad.email) = lower(u.email))
         or exists (select 1 from public.equipo e where e.email = lower(u.email) and e.activo and cardinality(e.permisos) > 0))) as si)
  select case when b.mx = 0 then 0
              when s.si then greatest(b.mx, 2)
              else b.mx end
    from base b, staff s
$$;
revoke all on function public.acceso_id_equipos_de(uuid) from public, anon, authenticated;
