-- =========================================================
-- Modo Cachimbo · 216 · Borrar todos los pagos de Yape y sus capturas
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Correrlo NO borra nada: solo prepara el botón
-- Panel → Tienda Premium → Todas → «Borrar todos los pagos».
-- Se puede volver a correr. Necesita 194-permisos-ayudantes.sql.
--
--   · Solo el administrador (los ayudantes con permiso «yape» no).
--   · Borra: las capturas (también las sueltas, de compras que no se
--     terminaron), lo que leyó la IA, los avisos de Yape y las compras
--     aprobadas y rechazadas del panel.
--   · NO toca las compras «En revisión» ni «Verificando», ni su captura.
--   · Queda un registro mínimo oculto (sin captura) porque de él dependen:
--     el plan que el alumno aún no activa en su Correo, los días de
--     «Invita a 5», los usos de los cupones, el bono de primera recarga,
--     que un N.º de operación no se use dos veces y el total del mes.
--   · Planes y diamantes ya entregados no cambian.
-- =========================================================

-- Capturas que se pueden borrar: las que ya no usa ninguna compra visible (con 1 h de margen
-- para la que un alumno esté subiendo justo ahora). Interna.
create or replace function public.yape_capturas_libres()
returns table (ruta text, peso bigint) language sql stable security definer set search_path = '' as $$
  select o.name, coalesce((o.metadata ->> 'size')::bigint, 0)
    from storage.objects o
   where o.bucket_id = 'yape' and o.created_at < now() - interval '1 hour'
     and not exists (select 1 from public.yape_recargas r where r.captura = o.name)
$$;
revoke all on function public.yape_capturas_libres() from public, anon, authenticated;

-- Qué se borraría (para la ventana de confirmación). No cambia nada.
create or replace function public.yape_borrar_todo_ver()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  return (
    with caps as (
      select c.ruta, c.peso from public.yape_capturas_libres() c
      union
      select r.captura, coalesce((o.metadata ->> 'size')::bigint, 0)
        from public.yape_recargas r join storage.objects o on o.bucket_id = 'yape' and o.name = r.captura
       where r.estado in ('aprobada', 'rechazada') and not r.oculta)
    select jsonb_build_object(
      'hasta', now(),
      'aprobadas', (select count(*) from public.yape_recargas r where r.estado = 'aprobada' and not r.oculta),
      'rechazadas', (select count(*) from public.yape_recargas r where r.estado = 'rechazada' and not r.oculta),
      'pendientes', (select count(*) from public.yape_recargas r where r.estado in ('esperando', 'revision')),
      'capturas', (select count(*) from caps),
      'peso', (select coalesce(sum(peso), 0) from caps)));
end $$;
revoke all on function public.yape_borrar_todo_ver() from public, anon;
grant execute on function public.yape_borrar_todo_ver() to authenticated;

-- Borra lo que había hasta p_hasta (la hora en que se abrió la ventana) y devuelve las
-- capturas para que el panel las quite del Storage. Si algo falla ahí, se vuelve a tocar
-- el botón: las que quedaron sueltas salen otra vez en la lista.
create or replace function public.yape_borrar_todo(p_hasta timestamptz)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare caps text[]; n integer;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  if p_hasta is null then raise exception 'falta la fecha'; end if;
  with x as (
    select r.id, r.captura from public.yape_recargas r
     where r.estado in ('aprobada', 'rechazada') and not r.oculta and coalesce(r.resuelto, r.creado) <= p_hasta for update),
  u as (update public.yape_recargas r set oculta = true, captura = null, lectura = null
          from x where r.id = x.id returning x.captura)
  select array_agg(u.captura) filter (where u.captura is not null), count(*) into caps, n from u;
  -- Avisos de MacroDroid de más de un día (solo cruzan con compras a 6 h), salvo los de una compra pendiente
  delete from public.yape_avisos v
   where v.recibido < now() - interval '1 day'
     and not exists (select 1 from public.yape_recargas r where r.estado in ('esperando', 'revision') and (r.id = v.recarga or r.aviso = v.id));
  return jsonb_build_object('borradas', n, 'capturas', (
    select coalesce(jsonb_agg(t.ruta), '[]'::jsonb) from (
      select unnest(coalesce(caps, '{}'::text[])) as ruta
      union select c.ruta from public.yape_capturas_libres() c) t
     where not exists (select 1 from public.yape_recargas r where r.captura = t.ruta)));
end $$;
revoke all on function public.yape_borrar_todo(timestamptz) from public, anon;
grant execute on function public.yape_borrar_todo(timestamptz) to authenticated;

-- yape_admin (de 194): «Aprobadas solas» ya no cuenta las borradas
create or replace function public.yape_admin()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare aj public.yape_ajustes;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  select * into aj from public.yape_ajustes where id = 1;
  return jsonb_build_object(
    'ajustes', jsonb_build_object('secreto', aj.secreto, 'auto', aj.auto, 'espera', aj.espera, 'tope', aj.tope, 'tope_dia', aj.tope_dia,
      'wsp_tel', aj.wsp_tel, 'wsp', coalesce(aj.wsp_key, '') <> '',
      'tg', coalesce(aj.tg_token, '') <> '' and coalesce(aj.tg_chat, '') <> '', 'pausa', nullif(trim(coalesce(aj.pausa, '')), ''), 'ia', aj.ia,
      'ia_hoy', (select count(*) from public.yape_recargas r where r.lectura is not null and r.creado > now() - interval '1 day'),
      'ultimo', (select max(v.recibido) from public.yape_avisos v)),
    'cuenta', jsonb_build_object('rechazadas', (select count(*) from public.yape_recargas r where r.estado = 'rechazada' and not r.oculta),
      'revision', (select count(*) from public.yape_recargas r where r.estado = 'revision'),
      'esperando', (select count(*) from public.yape_recargas r where r.estado = 'esperando'),
      'solas', (select count(*) from public.yape_recargas r where r.como in ('confianza', 'ia') and r.estado = 'aprobada' and not r.oculta and r.creado > now() - interval '7 days')),
    'recargas', coalesce((select jsonb_agg(jsonb_build_object(
        'id', r.id, 'estado', r.estado, 'como', r.como, 'monto', r.monto, 'diamantes', r.diamantes, 'codigo', r.codigo,
        'captura', r.captura, 'nota', r.nota, 'motivo', r.motivo, 'creado', r.creado, 'resuelto', r.resuelto,
        'plan', r.plan, 'detalle', public.yape_que(r), 'prueba', r.prueba is not null,
        'vence', (select a.vence from public.accesos_id a where a.id = r.acceso), 'quitado', (select a.quitado from public.accesos_id a where a.id = r.acceso),
        'limite', r.limite, 'usuario', r.usuario, 'lectura', r.lectura, 'ia_pend', r.ia_pend,
        'apodo', (select coalesce(nullif(trim(p.apodo), ''), p.nombre) from public.perfiles p where p.id = r.usuario),
        'email', (select u.email from auth.users u where u.id = r.usuario),
        'jid', (select j.codigo from public.jugador_id j where j.usuario = r.usuario),
        'aviso', (select v.texto from public.yape_avisos v where v.id = r.aviso))
      order by (r.estado = 'revision') desc, r.creado desc)
      from (select * from public.yape_recargas x where not x.oculta order by x.creado desc limit 80) r), '[]'::jsonb),
    'avisos', coalesce((select jsonb_agg(jsonb_build_object('id', v.id, 'texto', v.texto, 'monto', v.monto, 'codigo', v.codigo, 'recibido', v.recibido, 'recarga', v.recarga) order by v.recibido desc)
      from (select * from public.yape_avisos x order by x.recibido desc limit 30) v), '[]'::jsonb));
end $$;
