-- =========================================================
-- Modo Cachimbo · Panel → Recargas Yape → «Todas» por mes completo
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 159 (yape_admin) y 169 (cupones).
--
--   · Antes «Todas» mostraba solo las últimas 80 compras.
--   · Ahora eliges el mes (‹ Diciembre 2026 ›) y salen TODAS las de ese mes
--     (hora de Lima), con el resumen: cuántas, aprobadas y cuánto entró.
-- =========================================================

create or replace function public.yape_admin_mes(p_mes text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare ini timestamptz; fin timestamptz;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  if coalesce(p_mes, '') !~ '^\d{4}-(0[1-9]|1[0-2])$' then raise exception 'Mes inválido'; end if;
  ini := (p_mes || '-01')::timestamp at time zone 'America/Lima';
  fin := ((p_mes || '-01')::date + interval '1 month')::timestamp at time zone 'America/Lima';
  return jsonb_build_object(
    'mes', p_mes,
    'resumen', (select jsonb_build_object(
        'total', count(*),
        'aprobadas', count(*) filter (where r.estado = 'aprobada'),
        'revision', count(*) filter (where r.estado in ('revision', 'esperando')),
        'rechazadas', count(*) filter (where r.estado = 'rechazada'),
        'soles', coalesce(sum(r.monto) filter (where r.estado = 'aprobada'), 0),
        'planes', coalesce(sum(r.monto) filter (where r.estado = 'aprobada' and r.plan is not null), 0),
        'diamantes', coalesce(sum(r.monto) filter (where r.estado = 'aprobada' and r.plan is null), 0))
      from public.yape_recargas r where r.creado >= ini and r.creado < fin),
    'recargas', coalesce((select jsonb_agg(jsonb_build_object(
        'id', r.id, 'estado', r.estado, 'como', r.como, 'monto', r.monto, 'diamantes', r.diamantes, 'codigo', r.codigo,
        'captura', r.captura, 'nota', r.nota, 'motivo', r.motivo, 'creado', r.creado, 'resuelto', r.resuelto,
        'plan', r.plan, 'detalle', public.yape_que(r), 'prueba', r.prueba is not null,
        'vence', (select a.vence from public.accesos_id a where a.id = r.acceso), 'quitado', (select a.quitado from public.accesos_id a where a.id = r.acceso),
        'limite', r.limite, 'usuario', r.usuario, 'lectura', r.lectura, 'ia_pend', r.ia_pend, 'medio', r.medio, 'cupon', r.cupon, 'oculta', r.oculta,
        'apodo', (select coalesce(nullif(trim(p.apodo), ''), p.nombre) from public.perfiles p where p.id = r.usuario),
        'email', (select u.email from auth.users u where u.id = r.usuario),
        'jid', (select j.codigo from public.jugador_id j where j.usuario = r.usuario),
        'aviso', (select v.texto from public.yape_avisos v where v.id = r.aviso))
      order by r.creado desc)
      from public.yape_recargas r where r.creado >= ini and r.creado < fin), '[]'::jsonb));
end $$;
revoke all on function public.yape_admin_mes(text) from public, anon;
grant execute on function public.yape_admin_mes(text) to authenticated;
