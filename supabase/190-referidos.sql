-- =========================================================
-- Modo Cachimbo · 190 · «Invita a 5» (referidos, BETA)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 146 (planes con Yape) y 168 ya corridos.
--
--   · Código de cada alumno = MC-<su ID de amigo> (ej. MC-29334).
--     No se repite porque el ID es único.
--   · El amigo entra con modocachimbo.com/?ref=MC-29334 o escribe el
--     código. Solo cuentas nuevas (hasta 7 días de creadas), sin plan
--     pagado antes, no el propio código, no invitarse entre los dos.
--   · Cuenta (1/5) recién cuando se APRUEBA su pago de Amatista o
--     Leyenda. Registrarse gratis no suma.
--   · Premio al que invita (días de Leyenda): 1 amigo +3 · 3 amigos +7 ·
--     5 amigos +14. Máximo 5 amigos por ciclo (se reinicia cada ciclo).
--   · El amigo gana +3 días extra en su primer plan.
--   · Si ese pago se rechaza después, se anula el referido y se quitan
--     los días de ambos. Desde el Panel también se puede anular.
--   · Ciclo y premios: tabla referidos_ajustes (fila id = 1).
-- =========================================================

create table if not exists public.referidos_ajustes (
  id         integer primary key default 1 check (id = 1),
  activo     boolean not null default true,
  ciclo      text    not null default '2027-I',
  maximo     integer not null default 5,
  premios    jsonb   not null default '{"1":3,"3":7,"5":14}',   -- n.º de amigo → días de Leyenda
  dias_amigo integer not null default 3,
  dias_cuenta integer not null default 7                         -- días de vida máx. de la cuenta para usar un código
);
insert into public.referidos_ajustes (id) values (1) on conflict (id) do nothing;
alter table public.referidos_ajustes enable row level security;

create table if not exists public.referidos (
  invitado  uuid primary key references auth.users(id) on delete cascade,
  anfitrion uuid not null references auth.users(id) on delete cascade,
  estado    text not null default 'pendiente' check (estado in ('pendiente','valido','anulado','tope')),
  ciclo     text,
  plan      text,
  recarga   bigint,
  acc_anf   bigint,      -- acceso de días que ganó el anfitrión por este amigo
  dias_anf  integer,
  dias_inv  integer,
  creado    timestamptz not null default now(),
  validado  timestamptz,
  nota      text,
  check (invitado <> anfitrion)
);
create index if not exists referidos_anfitrion on public.referidos (anfitrion, ciclo, estado);
alter table public.referidos enable row level security;

-- MC-29334 → usuario
create or replace function public.referido_usuario(p_codigo text)
returns uuid language sql stable security definer set search_path = '' as $$
  select j.usuario from public.jugador_id j
   where j.codigo = (select case when d ~ '^[0-9]{5}$' then d::integer end from (select regexp_replace(coalesce(p_codigo, ''), '\D', '', 'g') d) z)
$$;
revoke all on function public.referido_usuario(text) from public, anon, authenticated;

-- El amigo usa un código (al registrarse o al entrar con ?ref=)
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
  select u.created_at into nacio from auth.users u where u.id = yo;
  if nacio < now() - make_interval(days => aj.dias_cuenta) then return jsonb_build_object('ok', false, 'msg', 'Solo vale para cuentas nuevas'); end if;
  if exists (select 1 from public.yape_recargas r where r.usuario = yo and r.plan in ('area','total') and r.estado = 'aprobada') then
    return jsonb_build_object('ok', false, 'msg', 'Solo vale antes de tu primer plan'); end if;
  insert into public.referidos (invitado, anfitrion) values (yo, anf);
  return jsonb_build_object('ok', true, 'msg', 'Código guardado: ganas +' || aj.dias_amigo || ' días extra en tu primer plan');
end $$;
revoke all on function public.referido_usar(text) from public, anon;
grant execute on function public.referido_usar(text) to authenticated;

-- Suma días de Leyenda (desde que le vence si ya tenía)
create or replace function public.referido_dar_leyenda(p_usuario uuid, p_dias integer, p_nota text)
returns bigint language plpgsql volatile security definer set search_path = '' as $$
declare hoy date := (now() at time zone 'America/Lima')::date; base date; acc bigint; prod text := 'TODO-VIP,descarga-VIP';
begin
  select greatest(hoy, coalesce(max(a.vence)::date, hoy)) into base from public.accesos_id a
   where a.usuario = p_usuario and a.producto = prod and a.quitado is null and a.vence is not null and a.vence >= to_char(hoy, 'YYYY-MM-DD');
  insert into public.accesos_id (usuario, producto, vence, nota)
  values (p_usuario, prod, to_char(coalesce(base, hoy) + p_dias, 'YYYY-MM-DD'), left(p_nota, 120))
  returning id into acc;
  return acc;
end $$;
revoke all on function public.referido_dar_leyenda(uuid, integer, text) from public, anon, authenticated;

-- Al aprobar / rechazar un pago de plan
create or replace function public.referido_por_pago()
returns trigger language plpgsql security definer set search_path = '' as $$
declare rf public.referidos; aj public.referidos_ajustes; n integer; d integer; acc bigint; quien text;
begin
  if new.plan not in ('area','total') then return new; end if;
  select * into rf from public.referidos where invitado = new.usuario for update;
  if rf.invitado is null then return new; end if;
  select * into aj from public.referidos_ajustes where id = 1;

  -- Aprobado: primer plan del amigo
  if new.estado = 'aprobada' and old.estado is distinct from 'aprobada' and rf.estado = 'pendiente' and coalesce(aj.activo, false) then
    select count(*) into n from public.referidos where anfitrion = rf.anfitrion and ciclo = aj.ciclo and estado = 'valido';
    if n >= aj.maximo then
      update public.referidos set estado = 'tope', ciclo = aj.ciclo, recarga = new.id, plan = new.plan, validado = now() where invitado = rf.invitado;
      return new;
    end if;
    n := n + 1;
    select coalesce(nullif(trim(p.apodo), ''), nullif(trim(p.nombre), ''), 'un amigo') into quien from public.perfiles p where p.id = new.usuario;
    d := coalesce((aj.premios ->> n::text)::integer, 0);
    if d > 0 then acc := public.referido_dar_leyenda(rf.anfitrion, d, 'Invita a 5 · amigo ' || n || ' (' || quien || ')'); end if;
    -- +3 días extra al plan del amigo
    if aj.dias_amigo > 0 and new.acceso is not null then
      update public.accesos_id set vence = to_char(vence::date + aj.dias_amigo, 'YYYY-MM-DD') where id = new.acceso and quitado is null;
    end if;
    update public.referidos set estado = 'valido', ciclo = aj.ciclo, recarga = new.id, plan = new.plan, validado = now(),
           acc_anf = acc, dias_anf = d, dias_inv = aj.dias_amigo where invitado = rf.invitado;

  -- Rechazado después: se anula y se quitan los días del anfitrión (el plan del amigo ya lo quita 146)
  elsif new.estado = 'rechazada' and old.estado is distinct from 'rechazada' and rf.recarga = new.id and rf.estado in ('valido','tope') then
    if rf.acc_anf is not null then update public.accesos_id set quitado = now() where id = rf.acc_anf and quitado is null; end if;
    update public.referidos set estado = 'anulado', nota = 'Pago rechazado' where invitado = rf.invitado;
  end if;
  return new;
end $$;
drop trigger if exists referido_por_pago on public.yape_recargas;
create trigger referido_por_pago after update of estado on public.yape_recargas
  for each row execute function public.referido_por_pago();

-- Lo que ve el alumno (Premium → Invita a 5 y franja de Amigos)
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
    'puedo_usar', not exists (select 1 from public.referidos r where r.invitado = yo)
       and (select u.created_at from auth.users u where u.id = yo) >= now() - make_interval(days => aj.dias_cuenta)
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

-- Panel: lista y anular
create or replace function public.referidos_admin()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'Solo admin'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'invitado', r.invitado, 'invitado_nombre', pi.nombre, 'anfitrion_nombre', pa.nombre,
      'anfitrion_codigo', 'MC-' || public.jugador_codigo(r.anfitrion),
      'estado', r.estado, 'ciclo', r.ciclo, 'plan', r.plan, 'dias_anf', r.dias_anf, 'creado', r.creado, 'nota', r.nota) order by r.creado desc)
    from public.referidos r left join public.perfiles pi on pi.id = r.invitado left join public.perfiles pa on pa.id = r.anfitrion), '[]'::jsonb);
end $$;
revoke all on function public.referidos_admin() from public, anon;
grant execute on function public.referidos_admin() to authenticated;

create or replace function public.referido_anular(p_invitado uuid, p_nota text default null)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare rf public.referidos;
begin
  if not public.es_admin() then raise exception 'Solo admin'; end if;
  select * into rf from public.referidos where invitado = p_invitado for update;
  if rf.invitado is null then return; end if;
  if rf.acc_anf is not null then update public.accesos_id set quitado = now() where id = rf.acc_anf and quitado is null; end if;
  update public.referidos set estado = 'anulado', nota = coalesce(p_nota, 'Anulado en el Panel') where invitado = p_invitado;
end $$;
revoke all on function public.referido_anular(uuid, text) from public, anon;
grant execute on function public.referido_anular(uuid, text) to authenticated;
