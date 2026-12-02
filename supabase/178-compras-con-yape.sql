-- =========================================================
-- 178 · Panel → Códigos → «Compras y por ID»: cada plan comprado con Yape
-- trae los datos de su recarga (# de la recarga, código de seguridad, monto
-- y estado), los mismos que se ven en Recargas Yape.
-- Igual que supabase/78 + el campo «yape».
-- =========================================================
create or replace function public.acceso_id_lista()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.acceso_id_puede() then raise exception 'no autorizado'; end if;
  return jsonb_build_object(
    'equipos', public.acceso_id_equipos_max(),
    'hoy', public.acceso_id_hoy(),
    'lista', coalesce((
      select jsonb_agg(jsonb_build_object(
          'id', a.id, 'usuario', a.usuario, 'jid', j.codigo, 'apodo', p.apodo, 'email', u.email,
          'producto', a.producto, 'vence', a.vence, 'nota', a.nota, 'creado', a.creado, 'visto', a.visto,
          'limite_dia', a.limite_dia, 'max_equipos', a.max_equipos,
          'yape', (select jsonb_build_object('id', y.id, 'codigo', y.codigo, 'monto', y.monto, 'estado', y.estado, 'creado', y.creado)
                     from public.yape_recargas y where y.acceso = a.id or y.prueba = a.id
                    order by y.id desc limit 1),
          'equipos', coalesce((select jsonb_agg(jsonb_build_object('dispositivo', e.dispositivo, 'equipo', e.equipo, 'visto', e.visto) order by e.visto desc)
                                 from public.accesos_equipos e where e.usuario = a.usuario), '[]'::jsonb))
        order by a.creado desc)
        from public.accesos_id a
        join auth.users u on u.id = a.usuario
        left join public.jugador_id j on j.usuario = a.usuario
        left join public.perfiles p on p.id = a.usuario
       where a.quitado is null
         and (a.vence is null or a.vence >= to_char((now() at time zone 'America/Lima')::date - 60, 'YYYY-MM-DD'))),
      '[]'::jsonb));
end $$;
revoke all on function public.acceso_id_lista() from public, anon;
grant execute on function public.acceso_id_lista() to authenticated;

-- Para buscar rápido la recarga de cada plan
create index if not exists yape_recargas_acceso on public.yape_recargas (acceso) where acceso is not null;
create index if not exists yape_recargas_prueba on public.yape_recargas (prueba) where prueba is not null;
