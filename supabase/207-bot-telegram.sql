-- =========================================================
-- Modo Cachimbo · 207 · Bot de Telegram para alumnos (pagos + IA + grupo)
-- Va con la Edge Function supabase/funciones/bot-telegram.
-- Necesita 169 (cupones) y 205 (plan por Correo) ya corridos.
-- Cómo correrlo: Supabase → SQL Editor → New query → pega todo → Run.
-- Se puede volver a correr sin problema.
--
--   · El alumno le escribe al bot, elige su plan, manda la captura y la IA
--     la lee (igual que en la web). Usa las MISMAS reglas que la web
--     (yape_pedir_plan + yape_lectura): aprobar solo, revisión, prueba…
--   · Cuando tú apruebas o rechazas (panel o tu Telegram de avisos), el
--     bot le avisa al alumno por Telegram.
--   · Nadie desde la web puede usar estas funciones: solo el bot (servicio).
-- =========================================================

-- Una fila por chat del bot (privado o grupo): paso de la compra e historial de la IA
create table if not exists public.bot_tg_chats (
  chat      bigint primary key,
  usuario   uuid references auth.users (id) on delete set null,   -- cuenta para la que paga
  paso      text,                                   -- 'id' | 'captura' | null
  datos     jsonb not null default '{}'::jsonb,     -- plan, periodo, area, monto elegido
  historial jsonb not null default '[]'::jsonb,     -- últimos mensajes con la IA
  dia       date,
  preguntas integer not null default 0,             -- preguntas a la IA hoy
  creado    timestamptz not null default now()
);
alter table public.bot_tg_chats enable row level security;   -- sin políticas: solo el servicio

alter table public.yape_recargas add column if not exists tg_chat bigint;   -- chat de Telegram que la pidió

-- ¿Quién es ese ID? (nombre a medias, para confirmar)
create or replace function public.bot_tg_alumno(p_jid integer)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare u uuid; n text;
begin
  select j.usuario into u from public.jugador_id j where j.codigo = p_jid;
  if u is null then return null; end if;
  select coalesce(nullif(trim(p.apodo), ''), p.nombre, 'Alumno') into n from public.perfiles p where p.id = u;
  return jsonb_build_object('usuario', u, 'nombre', left(coalesce(n, 'Alumno'), 2) || repeat('•', greatest(2, least(6, length(coalesce(n, '')) - 2))));
end $$;

-- Pide el plan como si fuera el alumno (mismas reglas que la web) y anota el chat
create or replace function public.bot_tg_pedir(p_chat bigint, p_usuario uuid, p_plan text, p_periodo text, p_area text,
                                               p_codigo text, p_captura text, p_medio text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r jsonb;
begin
  perform set_config('request.jwt.claim.sub', p_usuario::text, true);
  perform set_config('request.jwt.claims', jsonb_build_object('sub', p_usuario, 'role', 'authenticated')::text, true);
  r := public.yape_pedir_plan(p_plan, p_periodo, p_area, p_codigo, p_captura, p_medio, null);
  update public.yape_recargas set tg_chat = p_chat where id = (r ->> 'id')::bigint;
  return r;
end $$;

-- Estado de una compra hecha desde ese chat
create or replace function public.bot_tg_ver(p_chat bigint, p_id bigint)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare u uuid;
begin
  select r.usuario into u from public.yape_recargas r where r.id = p_id and r.tg_chat = p_chat;
  if u is null then return null; end if;
  perform set_config('request.jwt.claim.sub', u::text, true);
  perform set_config('request.jwt.claims', jsonb_build_object('sub', u, 'role', 'authenticated')::text, true);
  return public.yape_ver(p_id);
end $$;

-- Últimas compras hechas desde ese chat (para «Mi pago»)
create or replace function public.bot_tg_mias(p_chat bigint)
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', r.id, 'estado', r.estado, 'detalle', r.detalle, 'monto', r.monto,
           'creado', r.creado, 'activado', r.activado, 'nota', r.nota) order by r.creado desc), '[]'::jsonb)
  from (select * from public.yape_recargas x where x.tg_chat = p_chat order by x.creado desc limit 3) r;
$$;

-- Al aprobar o rechazar una compra del bot, le avisa al alumno por Telegram
create or replace function public.bot_tg_aviso()
returns trigger language plpgsql security definer set search_path = '' as $$
declare t text; sec text;
begin
  if new.tg_chat is null or new.estado is not distinct from old.estado or new.estado not in ('aprobada', 'rechazada') then return new; end if;
  t := case when new.estado = 'aprobada'
    then '✅ ¡Pago aprobado! ' || coalesce(new.detalle, 'Tu compra') || E'.\n\nTu plan te espera en tu Correo 📩: entra a modocachimbo.com, abre el Correo y toca «Obtener». Los días cuentan desde que lo actives.'
    else '❌ Tu pago no se pudo aprobar' || coalesce(' (' || nullif(trim(new.nota), '') || ')', '') || E'.\nSi crees que es un error, escribe /persona y te ayudamos.' end;
  select a.secreto into sec from public.yape_ajustes a where a.id = 1;
  begin
    perform net.http_post(
      url := 'https://tvcrhogybfxphpzpjnis.supabase.co/functions/v1/bot-telegram',
      body := jsonb_build_object('aviso', true, 'chat', new.tg_chat, 'texto', t),
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-mc-aviso', coalesce(sec, '')));
  exception when others then null;
  end;
  return new;
end $$;
drop trigger if exists bot_tg_aviso on public.yape_recargas;
create trigger bot_tg_aviso after update of estado on public.yape_recargas
  for each row execute function public.bot_tg_aviso();

-- Solo el bot (clave de servicio)
revoke all on function public.bot_tg_alumno(integer) from public, anon, authenticated;
revoke all on function public.bot_tg_pedir(bigint, uuid, text, text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.bot_tg_ver(bigint, bigint) from public, anon, authenticated;
revoke all on function public.bot_tg_mias(bigint) from public, anon, authenticated;
revoke all on function public.bot_tg_aviso() from public, anon, authenticated;
grant execute on function public.bot_tg_alumno(integer) to service_role;
grant execute on function public.bot_tg_pedir(bigint, uuid, text, text, text, text, text, text) to service_role;
grant execute on function public.bot_tg_ver(bigint, bigint) to service_role;
grant execute on function public.bot_tg_mias(bigint) to service_role;
grant execute on function public.yape_plan_precio(text, text, text) to service_role;
grant execute on function public.yape_lectura(bigint, uuid, jsonb) to service_role;
grant execute on function public.yape_wsp(text) to service_role;
grant all on public.bot_tg_chats to service_role;
