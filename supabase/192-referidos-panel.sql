-- =========================================================
-- Modo Cachimbo · 192 · Panel → Referidos (Invita a 5)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 191 (referidos) ya corrido.
--
--   · referidos_admin(): ajustes + lista de quién invitó a quién.
--   · referidos_ajustes_guardar(): prender/pausar, ciclo y tope.
--   · referido_anular() ya viene en 191.
-- =========================================================

create or replace function public.referidos_admin()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'Solo admin'; end if;
  return jsonb_build_object(
    'ajustes', (select to_jsonb(a) from public.referidos_ajustes a where a.id = 1),
    'lista', coalesce((select jsonb_agg(jsonb_build_object(
        'invitado', r.invitado,
        'inv_nombre', coalesce(nullif(trim(pi.apodo), ''), nullif(trim(pi.nombre), ''), 'Sin nombre'),
        'inv_codigo', (select j.codigo from public.jugador_id j where j.usuario = r.invitado),
        'anf_nombre', coalesce(nullif(trim(pa.apodo), ''), nullif(trim(pa.nombre), ''), 'Sin nombre'),
        'anf_codigo', (select j.codigo from public.jugador_id j where j.usuario = r.anfitrion),
        'anfitrion', r.anfitrion,
        'estado', r.estado, 'ciclo', r.ciclo, 'plan', r.plan, 'dias_anf', r.dias_anf, 'dias_inv', r.dias_inv,
        'creado', r.creado, 'validado', r.validado, 'nota', r.nota) order by r.creado desc)
      from public.referidos r
      left join public.perfiles pi on pi.id = r.invitado
      left join public.perfiles pa on pa.id = r.anfitrion), '[]'::jsonb));
end $$;
revoke all on function public.referidos_admin() from public, anon;
grant execute on function public.referidos_admin() to authenticated;

create or replace function public.referidos_ajustes_guardar(p_activo boolean, p_ciclo text, p_maximo integer)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'Solo admin'; end if;
  if coalesce(trim(p_ciclo), '') = '' then raise exception 'Falta el ciclo'; end if;
  update public.referidos_ajustes set activo = coalesce(p_activo, activo), ciclo = left(trim(p_ciclo), 20),
         maximo = greatest(1, least(20, coalesce(p_maximo, maximo)))
   where id = 1;
end $$;
revoke all on function public.referidos_ajustes_guardar(boolean, text, integer) from public, anon;
grant execute on function public.referidos_ajustes_guardar(boolean, text, integer) to authenticated;
