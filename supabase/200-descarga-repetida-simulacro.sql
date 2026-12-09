-- 200 · Volver a bajar un simulacro que ya descargaste es gratis para siempre (mismo N.º, no descuenta),
--       mientras tenga activo el paquete Descargas PDF.
-- Otro simulacro o cualquier otra cosa cobra como siempre. Se puede correr dos veces.
-- Reemplaza pedir_descarga (de 53) y agrega descarga_repetible para que la web habilite el botón.

create or replace function public.pedir_descarga(p jsonb)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  e jsonb;
  tipo text := lower(coalesce(p ->> 'tipo', ''));
  n text;
  alfa text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   -- sin 0/O ni 1/I para que se lea bien impreso
  k integer;
  correo text; apo text; rep timestamptz;
  hoy timestamptz := ((now() at time zone 'America/Lima')::date)::timestamp at time zone 'America/Lima';
begin
  if uid is null then return jsonb_build_object('error', 'Entra con tu cuenta de Google para descargar.'); end if;
  if tipo not in ('libro','seminario','banqueo','fijas','falladas','simulacro','examen','vocabulario','tarjetas') then
    return jsonb_build_object('error', 'Esto no se puede descargar.'); end if;
  -- Un pedido a la vez por alumno (dos pestañas no se saltan el límite)
  perform pg_advisory_xact_lock(hashtext('descarga:' || uid::text));
  e := public.descargas_estado();
  if not (e ->> 'activo')::boolean then return jsonb_build_object('error', 'Las descargas están apagadas por ahora.'); end if;
  if not (e ->> 'equipo')::boolean and coalesce(((e -> 'tipos') ->> tipo)::boolean, false) is false then
    return jsonb_build_object('error', 'Esta sección no se puede descargar por ahora.'); end if;
  if (e ->> 'bloqueado')::boolean then return jsonb_build_object('error', 'Tu cuenta no puede descargar. Escríbele a tu profe.', 'motivo', 'bloqueado'); end if;
  if not (e ->> 'acceso')::boolean then return jsonb_build_object('error', 'Necesitas el paquete Descargas PDF.', 'motivo', 'codigo'); end if;
  -- Simulacro ya descargado antes (mismo simulacro): se entrega otra vez gratis, con el mismo N.º
  if tipo = 'simulacro' and coalesce(p ->> 'ref', '') ~ '^simulacro/.+' then
    select d.num, d.email, d.apodo, d.creado into n, correo, apo, rep from public.descargas d
    where d.usuario = uid and d.tipo = 'simulacro' and d.ref = left(p ->> 'ref', 200)
    order by d.creado desc limit 1;
    if n is not null then
      return jsonb_build_object('ok', true, 'repetida', true, 'num', n, 'email', correo, 'apodo', apo,
        'fecha', to_char(rep at time zone 'America/Lima', 'DD/MM/YYYY HH24:MI'),
        'quedan_dia', case when (e ->> 'quedan_dia') is null then null else (e ->> 'quedan_dia')::int end);
    end if;
  end if;
  if (e ->> 'quedan_dia') is not null and (e ->> 'quedan_dia')::int <= 0 then
    return jsonb_build_object('error', 'Ya usaste tus ' || (e ->> 'limite_dia') || ' descargas de hoy. Mañana tienes más.', 'motivo', 'limite'); end if;
  if (e ->> 'quedan_mes') is not null and (e ->> 'quedan_mes')::int <= 0 then
    return jsonb_build_object('error', 'Ya usaste tus ' || (e ->> 'limite_mes') || ' descargas de este mes.', 'motivo', 'limite'); end if;

  select lower(a.email) into correo from auth.users a where a.id = uid;
  select coalesce(nullif(trim(pf.apodo), ''), nullif(split_part(trim(pf.nombre), ' ', 1), ''), split_part(correo, '@', 1)) into apo
  from (select 1) d left join public.perfiles pf on pf.id = uid;

  loop
    n := 'MC-';
    for k in 1..8 loop
      n := n || substr(alfa, 1 + floor(random() * length(alfa))::int, 1);
      if k = 4 then n := n || '-'; end if;
    end loop;
    exit when not exists (select 1 from public.descargas d where d.num = n);
  end loop;

  insert into public.descargas (num, usuario, email, apodo, tipo, ref, titulo, paginas, equipo)
  values (n, uid, correo, apo, tipo, left(p ->> 'ref', 200), left(p ->> 'titulo', 200),
          least(greatest(coalesce((p ->> 'paginas')::int, 0), 0), 500), left(p ->> 'equipo', 60));

  return jsonb_build_object('ok', true, 'num', n, 'email', correo, 'apodo', apo,
    'fecha', to_char(now() at time zone 'America/Lima', 'DD/MM/YYYY HH24:MI'),
    'quedan_dia', case when (e ->> 'quedan_dia') is null then null else (e ->> 'quedan_dia')::int - 1 end);
end $$;
revoke all on function public.pedir_descarga(jsonb) from public, anon;
grant execute on function public.pedir_descarga(jsonb) to authenticated;

create or replace function public.descarga_repetible(p_tipo text, p_ref text)
returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null and lower(coalesce(p_tipo, '')) = 'simulacro' and coalesce(p_ref, '') ~ '^simulacro/.+' and exists (
    select 1 from public.descargas d
    where d.usuario = auth.uid() and d.tipo = 'simulacro' and d.ref = left(p_ref, 200));
$$;
revoke all on function public.descarga_repetible(text, text) from public, anon;
grant execute on function public.descarga_repetible(text, text) to authenticated;
