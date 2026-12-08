-- =========================================================
-- Modo Cachimbo · 193 · Invita a 5: el código vale para toda
-- cuenta que NUNCA pagó un plan (ya no importa que sea nueva).
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Va después de 191 y 192.
--   · Sigue igual: no el propio código, un solo código por cuenta,
--     no invitarse entre los dos, y cuenta recién cuando paga.
--   · Cualquier plan cuenta igual (Amatista o Leyenda, 2 semanas,
--     mensual o 3 meses).
-- =========================================================

create or replace function public.referido_usar(p_codigo text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare yo uuid := auth.uid(); anf uuid; aj public.referidos_ajustes; nacio timestamptz;
begin
  if yo is null then raise exception 'Inicia sesión'; end if;
  select * into aj from public.referidos_ajustes where id = 1;
  if not coalesce(aj.activo, false) then return jsonb_build_object('ok', false, 'msg', 'Invitaciones pausadas'); end if;
  anf := public.referido_usuario(p_codigo);
  if anf is null then return jsonb_build_object('ok', false, 'msg', 'Ese código no existe'); end if;
  if anf = yo then return jsonb_build_object('ok', false, 'msg', 'No puedes usar tu propio código'); end if;
  if exists (select 1 from public.referidos where invitado = yo) then return jsonb_build_object('ok', false, 'msg', 'Ya usaste un código'); end if;
  if exists (select 1 from public.referidos where invitado = anf and anfitrion = yo) then return jsonb_build_object('ok', false, 'msg', 'No pueden invitarse entre los dos'); end if;
  if exists (select 1 from public.yape_recargas r where r.usuario = yo and r.plan in ('area','total') and r.estado = 'aprobada') then
    return jsonb_build_object('ok', false, 'msg', 'Solo vale si nunca pagaste un plan'); end if;
  insert into public.referidos (invitado, anfitrion) values (yo, anf);
  return jsonb_build_object('ok', true, 'msg', 'Código guardado: ganas +' || aj.dias_amigo || ' días extra en tu primer plan');
end $$;
revoke all on function public.referido_usar(text) from public, anon;
grant execute on function public.referido_usar(text) to authenticated;

create or replace function public.referidos_mio()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare yo uuid := auth.uid(); aj public.referidos_ajustes;
begin
  if yo is null then return null; end if;
  select * into aj from public.referidos_ajustes where id = 1;
  return jsonb_build_object(
    'activo', aj.activo, 'ciclo', aj.ciclo, 'maximo', aj.maximo, 'premios', aj.premios, 'dias_amigo', aj.dias_amigo,
    'codigo', 'MC-' || public.jugador_codigo(yo),
    'me_invito', (select 'MC-' || public.jugador_codigo(r.anfitrion) from public.referidos r where r.invitado = yo),
    'pague', exists (select 1 from public.yape_recargas r where r.usuario = yo and r.plan in ('area','total') and r.estado = 'aprobada'),
    'puedo_usar', not exists (select 1 from public.referidos r where r.invitado = yo)
       and not exists (select 1 from public.yape_recargas r where r.usuario = yo and r.plan in ('area','total') and r.estado = 'aprobada'),
    'validos', (select count(*) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido'),
    'dias', (select coalesce(sum(r.dias_anf), 0) from public.referidos r where r.anfitrion = yo and r.ciclo = aj.ciclo and r.estado = 'valido'),
    'invitados', coalesce((select jsonb_agg(jsonb_build_object(
        'nombre', coalesce(nullif(trim(p.apodo), ''), nullif(split_part(trim(p.nombre), ' ', 1), ''), 'Alumno'),
        'estado', r.estado, 'plan', r.plan) order by r.creado desc)
      from public.referidos r left join public.perfiles p on p.id = r.invitado
      where r.anfitrion = yo and (r.estado = 'pendiente' or r.ciclo = aj.ciclo)), '[]'::jsonb));
end $$;
revoke all on function public.referidos_mio() from public, anon;
grant execute on function public.referidos_mio() to authenticated;
