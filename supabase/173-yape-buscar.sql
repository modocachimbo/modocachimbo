-- =========================================================
-- Modo Cachimbo · Panel → Recargas Yape: el buscador busca en TODAS las compras
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 172 (Yape por mes).
--
--   · Antes buscaba solo en las compras que estaban en pantalla.
--   · Ahora busca en todas (cualquier mes): por ID del alumno, #compra,
--     correo, apodo, código de seguridad, N.º de operación o cupón.
--   · Devuelve hasta 200, las más nuevas primero.
-- =========================================================

create or replace function public.yape_admin_buscar(p_q text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare q text := lower(trim(coalesce(p_q, ''))); n bigint; pat text;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  q := regexp_replace(q, '^#', '');
  if char_length(q) < 2 and q !~ '^\d+$' then return '[]'::jsonb; end if;   -- un #compra puede ser de 1 cifra
  if q ~ '^\d+$' and char_length(q) <= 18 then n := q::bigint; end if;
  pat := '%' || replace(replace(replace(q, '\', '\\'), '%', '\%'), '_', '\_') || '%';
  return coalesce((select jsonb_agg(jsonb_build_object(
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
    from (
      select x.* from public.yape_recargas x
       where (n is not null and (x.id = n or x.usuario in (select j.usuario from public.jugador_id j where j.codigo = n)))
          or x.codigo = q or x.operacion like pat or lower(coalesce(x.cupon, '')) = q
          or x.usuario in (select u.id from auth.users u where lower(u.email) like pat)
          or x.usuario in (select p.id from public.perfiles p where lower(coalesce(p.apodo, '')) like pat or lower(coalesce(p.nombre, '')) like pat)
       order by x.creado desc limit 200) r), '[]'::jsonb);
end $$;
revoke all on function public.yape_admin_buscar(text) from public, anon;
grant execute on function public.yape_admin_buscar(text) to authenticated;
