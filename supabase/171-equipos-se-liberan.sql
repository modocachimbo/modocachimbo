-- =========================================================
-- Modo Cachimbo · Equipos por cuenta: los que no se usan se liberan solos
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 152 (Usar aquí).
--
--   · La compra es por cuenta: abre en celular, tablet o PC, hasta el tope
--     de equipos a la vez (Panel → Códigos → Acceso libre y ajustes → Dispositivos).
--   · Antes un equipo viejo ocupaba su lugar para siempre (navegador borrado,
--     app reinstalada, celular cambiado, otro navegador…) y el equipo nuevo
--     quedaba con candado. Ahora un equipo que no se usa hace 7 días se libera solo.
--   · Si igual está lleno, el candado muestra «Usar aquí» (assets/candado.js).
-- =========================================================

create or replace function public.mis_accesos_id(p_dispositivo text, p_equipo text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid(); hoy text := public.acceso_id_hoy();
  mx integer; lista jsonb; usados integer := 0; ok boolean := true; lleno boolean := false; otros jsonb := '[]'::jsonb;
begin
  if uid is null then return jsonb_build_object('lista', '[]'::jsonb, 'permitido', false); end if;
  if public.suspendido(uid) then
    return jsonb_build_object('id', (select j.codigo from public.jugador_id j where j.usuario = uid),
      'permitido', false, 'suspendido', true, 'equipos', 0, 'max', 0, 'lista', '[]'::jsonb);
  end if;
  mx := public.acceso_id_equipos_de(uid);
  -- Equipos que no se usan hace 7 días se liberan solos (navegador borrado, app reinstalada, celular cambiado…)
  delete from public.accesos_equipos e where e.usuario = uid and e.visto < now() - interval '7 days' and e.dispositivo <> coalesce(p_dispositivo, '');
  select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'producto', a.producto, 'vence', a.vence, 'nuevo', not a.visto) order by a.creado), '[]'::jsonb)
    into lista from public.accesos_id a
   where a.usuario = uid and a.quitado is null and (a.vence is null or a.vence >= hoy);
  if jsonb_array_length(lista) > 0 and coalesce(p_dispositivo, '') ~ '^d-[a-z0-9]{8,40}$' then
    if exists (select 1 from public.accesos_equipos e where e.usuario = uid and e.dispositivo = p_dispositivo) then
      update public.accesos_equipos set visto = now(), equipo = coalesce(left(p_equipo, 60), equipo)
       where usuario = uid and dispositivo = p_dispositivo;
    else
      select count(*) into usados from public.accesos_equipos e where e.usuario = uid;
      if mx > 0 and usados >= mx then
        lleno := true; ok := false;
      else
        insert into public.accesos_equipos (usuario, dispositivo, equipo) values (uid, p_dispositivo, left(p_equipo, 60));
      end if;
    end if;
    -- Si bajaron el tope desde el panel: quedan los usados más recientemente
    if mx > 0 then
      delete from public.accesos_equipos e where e.usuario = uid and e.dispositivo not in (
        select x.dispositivo from public.accesos_equipos x where x.usuario = uid order by x.visto desc limit mx);
    end if;
    select count(*) into usados from public.accesos_equipos e where e.usuario = uid;
    if not lleno then
      ok := exists (select 1 from public.accesos_equipos e where e.usuario = uid and e.dispositivo = p_dispositivo);
      if not ok then lleno := true; end if;
    end if;
    if lleno then
      select coalesce(jsonb_agg(jsonb_build_object('equipo', coalesce(e.equipo, 'Otro equipo'), 'visto', e.visto) order by e.visto desc), '[]'::jsonb)
        into otros from public.accesos_equipos e where e.usuario = uid;
    end if;
    if ok then update public.accesos_id set visto = true where usuario = uid and not visto and quitado is null; end if;
  end if;
  return jsonb_build_object('id', (select j.codigo from public.jugador_id j where j.usuario = uid),
    'permitido', ok, 'lleno', lleno, 'otros', otros, 'equipos', usados, 'max', mx, 'lista', lista);
end $$;
revoke all on function public.mis_accesos_id(text, text) from public, anon;
grant execute on function public.mis_accesos_id(text, text) to authenticated;
