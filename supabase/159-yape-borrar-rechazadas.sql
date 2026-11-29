-- =========================================================
-- Modo Cachimbo · Borrar compras Yape rechazadas (y su captura)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 155-yape-lectura-ia.sql.
--
--   · Panel → Recargas Yape → «Borrar» en una compra rechazada, o
--     «Borrar las rechazadas» en el filtro Rechazadas.
--   · Se borra la captura (libera espacio) y la compra deja de
--     salir en el panel. Por seguridad se guarda un registro mínimo:
--     ese alumno sigue contando como «tiene una recarga rechazada»
--     30 días y el N.º de operación sigue sin poder reusarse.
--   · Las compras aprobadas no se pueden borrar: primero «Quitar».
-- =========================================================

alter table public.yape_recargas add column if not exists oculta boolean not null default false;

-- Marca como borradas y devuelve las rutas de las capturas para borrarlas del Storage
create or replace function public.yape_borrar(p_ids bigint[])
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare caps text[]; n integer;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  with x as (
    select r.id, r.captura from public.yape_recargas r
     where r.id = any (coalesce(p_ids, '{}')) and r.estado = 'rechazada' and not r.oculta for update),
  u as (update public.yape_recargas r set oculta = true, captura = null from x where r.id = x.id returning x.captura)
  select array_agg(u.captura) filter (where u.captura is not null), count(*) into caps, n from u;
  return jsonb_build_object('borradas', coalesce(n, 0), 'capturas', to_jsonb(coalesce(caps, '{}')));
end $$;
revoke all on function public.yape_borrar(bigint[]) from public, anon;
grant execute on function public.yape_borrar(bigint[]) to authenticated;

create or replace function public.yape_admin()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare aj public.yape_ajustes;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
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
      'solas', (select count(*) from public.yape_recargas r where r.como in ('confianza', 'ia') and r.estado = 'aprobada' and r.creado > now() - interval '7 days')),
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
revoke all on function public.yape_admin() from public, anon;
grant execute on function public.yape_admin() to authenticated;
