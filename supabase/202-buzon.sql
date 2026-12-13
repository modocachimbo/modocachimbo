-- =========================================================
-- Modo Cachimbo · Buzón de mensajes (estilo correo de juego)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 43 (regalos), 88 (clanes), 97 (rayos), 104 (diamantes) y 141 (Yape).
--
--   · Avisos: lo que escribe el equipo desde Panel → Buzón, para todos,
--     para un alumno (por su ID de 5 dígitos) o para un clan (por su código).
--     Puede traer un premio (XP, corazones, diamantes o rayos) que el
--     alumno recoge con «Recoger».
--   · Sistema: llega solo.
--       - Cada regalo del panel (tabla regalos) deja su mensaje con lo que
--         trae; el regalo ya está en su cuenta, «Abrir» solo muestra el sobre.
--       - Cada compra aprobada o rechazada (yape_recargas) deja su mensaje.
--       - El equipo puede escribirle sobre una compra (Panel → Yape).
--       - La web anota sus propios premios (packs de temporada, coronas).
--   · Los alumnos solo leen: no hay respuestas.
-- =========================================================

create table if not exists public.buzon_mensajes (
  id          bigint generated always as identity primary key,
  tipo        text not null default 'aviso' check (tipo in ('aviso', 'sistema')),
  titulo      text not null check (char_length(titulo) between 1 and 80),
  cuerpo      text not null default '' check (char_length(cuerpo) <= 2000),
  de_nombre   text,
  de_email    text,
  destino     text not null default 'todos' check (destino in ('todos', 'alumno', 'clan')),
  usuario     uuid references auth.users (id) on delete cascade,      -- destino 'alumno'
  clan        bigint references public.clanes (id) on delete cascade, -- destino 'clan'
  premio_tipo text check (premio_tipo in ('xp', 'corazones', 'diamantes', 'rayos')),
  premio_cant integer check (premio_cant between 1 and 10000),
  adjuntos    jsonb,                 -- lo que ya se entregó (regalo, compra): solo para mostrar
  origen      text,                  -- 'regalo:<id>', 'compra:<id>', 'web' …
  enlace      text,
  creado      timestamptz not null default now(),
  vence       timestamptz             -- pasada esta fecha ya no sale
);
create index if not exists buzon_m_alumno on public.buzon_mensajes (usuario, creado desc) where destino = 'alumno';
create index if not exists buzon_m_clan on public.buzon_mensajes (clan, creado desc) where destino = 'clan';
create index if not exists buzon_m_todos on public.buzon_mensajes (creado desc) where destino = 'todos';
alter table public.buzon_mensajes enable row level security;

create table if not exists public.buzon_estado (
  usuario  uuid not null references auth.users (id) on delete cascade,
  mensaje  bigint not null references public.buzon_mensajes (id) on delete cascade,
  leido    timestamptz,
  recogido timestamptz,
  borrado  timestamptz,
  primary key (usuario, mensaje)
);
alter table public.buzon_estado enable row level security;

-- Los mensajes que le tocan a un alumno (los de «todos» y de su clan: últimos 30 días)
create or replace function public.buzon_de(u uuid)
returns setof public.buzon_mensajes language sql stable security definer set search_path = '' as $$
  select m.* from public.buzon_mensajes m
   where (m.vence is null or m.vence > now())
     and (
       (m.destino = 'alumno' and m.usuario = u)
       or (m.destino = 'todos' and m.creado > now() - interval '30 days')
       or (m.destino = 'clan' and m.creado > now() - interval '30 days'
           and m.clan = (select c.clan from public.clan_miembros c where c.usuario = u))
     )
     and not exists (select 1 from public.buzon_estado e where e.usuario = u and e.mensaje = m.id and e.borrado is not null)
   order by m.creado desc
   limit 100;
$$;
revoke all on function public.buzon_de(uuid) from public, anon, authenticated;

-- Globito rojo: cuántos sin leer en cada pestaña (es lo único que se pide en cada página)
create or replace function public.buzon_contar()
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'avisos',  count(*) filter (where m.tipo = 'aviso'),
    'sistema', count(*) filter (where m.tipo = 'sistema'))
    from public.buzon_de(auth.uid()) m
   where not exists (select 1 from public.buzon_estado e where e.usuario = auth.uid() and e.mensaje = m.id and e.leido is not null);
$$;
revoke all on function public.buzon_contar() from public, anon;
grant execute on function public.buzon_contar() to authenticated;

-- Todo el buzón (al abrir la ventana)
create or replace function public.buzon_mios()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', m.id, 'tipo', m.tipo, 'titulo', m.titulo, 'cuerpo', m.cuerpo,
      'de', coalesce(m.de_nombre, 'Modo Cachimbo'), 'creado', m.creado, 'enlace', m.enlace,
      'clase', split_part(coalesce(m.origen, ''), ':', 1),
      'premio', case when m.premio_tipo is not null then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
      'adjuntos', m.adjuntos,
      'leido', e.leido is not null, 'recogido', e.recogido is not null)
      order by m.creado desc), '[]'::jsonb)
    from public.buzon_de(auth.uid()) m
    left join public.buzon_estado e on e.usuario = auth.uid() and e.mensaje = m.id;
$$;
revoke all on function public.buzon_mios() from public, anon;
grant execute on function public.buzon_mios() to authenticated;

create or replace function public.buzon_leer(p_ids bigint[])
returns void language plpgsql volatile security definer set search_path = '' as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'sin sesión'; end if;
  insert into public.buzon_estado (usuario, mensaje, leido)
  select u, m.id, now() from public.buzon_de(u) m where m.id = any (p_ids)
  on conflict (usuario, mensaje) do update set leido = coalesce(public.buzon_estado.leido, now());
end $$;
revoke all on function public.buzon_leer(bigint[]) from public, anon;
grant execute on function public.buzon_leer(bigint[]) to authenticated;

-- Dar un premio a un alumno (lo usa buzon_recoger)
create or replace function public.buzon_dar(u uuid, p_tipo text, n integer, p_msg bigint)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if n is null or n <= 0 then return; end if;
  if p_tipo in ('xp', 'corazones') then perform public.cz_estado(u); end if;
  if p_tipo = 'xp' then
    insert into public.xp_semana (usuario, semana, xp) values (u, public.cz_lunes(), n)
    on conflict (usuario, semana) do update set xp = public.xp_semana.xp + excluded.xp;
    update public.corazones c set xp_saldo = c.xp_saldo + n, actualizado = now() where c.usuario = u;
  elsif p_tipo = 'corazones' then
    update public.corazones c set extra = least(c.extra + n, 999), actualizado = now() where c.usuario = u;
  elsif p_tipo = 'diamantes' then
    insert into public.diamantes_mov (usuario, cantidad, motivo) values (u, n, 'buzon:' || p_msg);
  elsif p_tipo = 'rayos' then
    insert into public.lab_rayos (usuario, clave, cantidad) values (u, 'buzon:' || p_msg, n) on conflict do nothing;
  end if;
end $$;
revoke all on function public.buzon_dar(uuid, text, integer, bigint) from public, anon, authenticated;

-- Recoger (uno o «Recoger todo»): devuelve lo que se recogió
create or replace function public.buzon_recoger(p_ids bigint[])
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  u   uuid := auth.uid();
  m   public.buzon_mensajes;
  ok  boolean;
  res jsonb := '[]'::jsonb;
begin
  if u is null then raise exception 'sin sesión'; end if;
  for m in select * from public.buzon_de(u) x
            where x.id = any (p_ids) and (x.premio_tipo is not null or x.adjuntos is not null) loop
    insert into public.buzon_estado (usuario, mensaje) values (u, m.id) on conflict do nothing;
    -- Solo una vez: si ya estaba recogido, no se toca
    update public.buzon_estado e set recogido = now(), leido = coalesce(e.leido, now())
     where e.usuario = u and e.mensaje = m.id and e.recogido is null
    returning true into ok;
    if ok then
      if m.premio_tipo is not null then perform public.buzon_dar(u, m.premio_tipo, m.premio_cant, m.id); end if;
      res := res || jsonb_build_object('id', m.id,
        'premio', case when m.premio_tipo is not null then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
        'adjuntos', m.adjuntos, 'de', coalesce(m.de_nombre, 'Modo Cachimbo'), 'titulo', m.titulo);
    end if;
    ok := null;
  end loop;
  return res;
end $$;
revoke all on function public.buzon_recoger(bigint[]) from public, anon;
grant execute on function public.buzon_recoger(bigint[]) to authenticated;

-- Borrar (no borra los que tienen un premio sin recoger)
create or replace function public.buzon_borrar(p_ids bigint[])
returns integer language plpgsql volatile security definer set search_path = '' as $$
declare u uuid := auth.uid(); n integer;
begin
  if u is null then raise exception 'sin sesión'; end if;
  insert into public.buzon_estado (usuario, mensaje, leido, borrado)
  select u, m.id, now(), now() from public.buzon_de(u) m
   where m.id = any (p_ids)
     and not ((m.premio_tipo is not null or m.adjuntos is not null)
              and not exists (select 1 from public.buzon_estado e where e.usuario = u and e.mensaje = m.id and e.recogido is not null))
  on conflict (usuario, mensaje) do update set borrado = now(), leido = coalesce(public.buzon_estado.leido, now());
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.buzon_borrar(bigint[]) from public, anon;
grant execute on function public.buzon_borrar(bigint[]) to authenticated;

-- La web anota sus propios premios (pack de temporada, corona del Top): solo para el alumno mismo,
-- ya entregados (no dan nada al recoger). Como mucho 10 al día.
create or replace function public.buzon_anotar(p_titulo text, p_cuerpo text, p_de text default null, p_adjuntos jsonb default null, p_origen text default null)
returns bigint language plpgsql volatile security definer set search_path = '' as $$
declare u uuid := auth.uid(); id bigint; o text := left(nullif(trim(coalesce(p_origen, '')), ''), 60);
begin
  if u is null then raise exception 'sin sesión'; end if;
  if (select count(*) from public.buzon_mensajes m where m.usuario = u and m.origen like 'web%' and m.creado > now() - interval '1 day') >= 10 then return null; end if;
  -- El mismo premio no se anota dos veces
  if o is not null and exists (select 1 from public.buzon_mensajes m where m.usuario = u and m.origen = 'web:' || o) then return null; end if;
  insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, destino, usuario, adjuntos, origen)
  values ('sistema', left(coalesce(nullif(trim(p_titulo), ''), '¡Tienes un premio!'), 80), left(coalesce(p_cuerpo, ''), 600),
          left(coalesce(nullif(trim(p_de), ''), 'Modo Cachimbo'), 40), 'alumno', u,
          case when jsonb_typeof(p_adjuntos) = 'array' then p_adjuntos end, 'web' || coalesce(':' || o, ''))
  returning buzon_mensajes.id into id;
  return id;
end $$;
revoke all on function public.buzon_anotar(text, text, text, jsonb, text) from public, anon;
grant execute on function public.buzon_anotar(text, text, text, jsonb, text) to authenticated;

-- ---------- Regalos del panel → Sistema ----------
-- Un paquete (varias filas seguidas del mismo envío) se junta en un solo mensaje
create or replace function public.buzon_por_regalo()
returns trigger language plpgsql security definer set search_path = '' as $$
declare a jsonb; mid bigint;
begin
  a := jsonb_build_array(case when new.tipo = 'item' then jsonb_build_object('tipo', 'item', 'id', new.item)
                              else jsonb_build_object('tipo', new.tipo, 'cantidad', new.cantidad) end);
  select m.id into mid from public.buzon_mensajes m
   where m.destino = 'alumno' and m.usuario = new.usuario and m.origen like 'regalo:%'
     and m.creado > now() - interval '15 seconds'
     and coalesce(m.de_nombre, '') = coalesce(new.de_nombre, 'Modo Cachimbo')
     and m.cuerpo = coalesce(new.nota, '')
   order by m.id desc limit 1;
  if mid is not null then
    update public.buzon_mensajes set adjuntos = coalesce(adjuntos, '[]'::jsonb) || a where id = mid;
  else
    insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, de_email, destino, usuario, adjuntos, origen)
    values ('sistema', '¡Te llegó un regalo!', coalesce(new.nota, ''), coalesce(new.de_nombre, 'Modo Cachimbo'), new.de_email,
            'alumno', new.usuario, a, 'regalo:' || new.id);
  end if;
  return new;
end $$;
drop trigger if exists buzon_regalo on public.regalos;
create trigger buzon_regalo after insert on public.regalos for each row execute function public.buzon_por_regalo();

-- ---------- Compras (Yape, Plin…) → Sistema ----------
create or replace function public.buzon_por_compra()
returns trigger language plpgsql security definer set search_path = '' as $$
declare que text; monto text := 'S/ ' || to_char(new.monto, 'FM999990.00');
begin
  if new.estado is not distinct from old.estado or new.estado not in ('aprobada', 'rechazada') then return new; end if;
  que := case when new.plan is not null then 'tu plan' else to_char(new.diamantes, 'FM999G999') || ' diamantes' end;
  if new.estado = 'aprobada' then
    insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, destino, usuario, adjuntos, origen)
    values ('sistema', '¡Tu compra fue aprobada!',
            'Recibimos tu pago de ' || monto || '. ' ||
            case when new.plan is not null then 'Tu plan ya está activo. Míralo en Tienda → Mis compras.'
                 else 'Tus ' || to_char(new.diamantes, 'FM999G999') || ' diamantes ya están en tu cuenta.' end ||
            ' ¡Gracias por confiar en Modo Cachimbo!',
            'Modo Cachimbo', 'alumno', new.usuario,
            case when new.plan is null then jsonb_build_array(jsonb_build_object('tipo', 'diamantes', 'cantidad', new.diamantes)) end,
            'compra:' || new.id);
  else
    insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, destino, usuario, origen)
    values ('sistema', 'Tu compra no se aprobó',
            'Revisamos tu pago de ' || monto || ' por ' || que || ' y no lo pudimos aprobar.' ||
            case when nullif(trim(coalesce(new.nota, '')), '') is not null then E'\n\nMotivo: ' || new.nota else '' end ||
            E'\n\nSi crees que es un error, escríbenos por WhatsApp con tu captura.',
            'Modo Cachimbo', 'alumno', new.usuario, 'compra:' || new.id);
  end if;
  return new;
end $$;
drop trigger if exists buzon_compra on public.yape_recargas;
create trigger buzon_compra after update of estado on public.yape_recargas for each row execute function public.buzon_por_compra();

-- ---------- Panel ----------
-- Enviar: p_destino 'todos' | 'alumno' (p_codigo = ID de 5 dígitos) | 'clan' (p_codigo = código de 4 letras)
create or replace function public.buzon_enviar(p_titulo text, p_cuerpo text, p_destino text default 'todos', p_codigo text default null,
  p_premio_tipo text default null, p_premio_cant integer default null, p_dias integer default null, p_tipo text default 'aviso', p_enlace text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  yo  text := lower(auth.jwt() ->> 'email');
  nom text;
  u   uuid;
  cl  bigint;
  id  bigint;
  pt  text := nullif(p_premio_tipo, '');
  tit text := left(trim(coalesce(p_titulo, '')), 80);
begin
  if not (public.es_admin() or (p_destino = 'alumno' and (public.puede('regalos') or public.puede('yape')))) then raise exception 'no autorizado'; end if;
  if tit = '' then raise exception 'Falta el título'; end if;
  if p_destino not in ('todos', 'alumno', 'clan') then raise exception 'Destino no válido'; end if;
  if pt is not null and pt not in ('xp', 'corazones', 'diamantes', 'rayos') then raise exception 'Premio no válido'; end if;
  if pt is not null and (p_premio_cant is null or p_premio_cant < 1 or p_premio_cant > 10000) then raise exception 'La cantidad del premio va de 1 a 10000'; end if;
  if p_destino = 'alumno' then
    select j.usuario into u from public.jugador_id j where j.codigo = nullif(regexp_replace(coalesce(p_codigo, ''), '\D', '', 'g'), '')::integer;
    if u is null then raise exception 'No hay ningún alumno con el ID %', p_codigo; end if;
  elsif p_destino = 'clan' then
    select c.id into cl from public.clanes c where c.codigo = upper(trim(coalesce(p_codigo, ''))) and not c.cerrado;
    if cl is null then raise exception 'No hay ningún clan con el código %', p_codigo; end if;
  end if;
  select e.nombre into nom from public.equipo e where e.email = yo;
  insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, de_email, destino, usuario, clan, premio_tipo, premio_cant, enlace, vence, origen)
  values (case when p_tipo = 'sistema' then 'sistema' else 'aviso' end, tit, left(coalesce(p_cuerpo, ''), 2000),
          'Modo Cachimbo', yo, p_destino, u, cl, pt, case when pt is not null then p_premio_cant end,
          nullif(left(trim(coalesce(p_enlace, '')), 300), ''),
          case when p_dias between 1 and 365 then now() + p_dias * interval '1 day' end, 'panel')
  returning buzon_mensajes.id into id;
  perform public.anotar('Buzón', 'Envió «' || tit || '» a ' || case p_destino when 'todos' then 'TODOS' when 'alumno' then 'el alumno ' || p_codigo else 'el clan ' || upper(p_codigo) end,
    jsonb_build_object('id', id, 'destino', p_destino, 'codigo', p_codigo, 'premio', pt, 'cantidad', p_premio_cant, 'quien', nom));
  return jsonb_build_object('id', id);
end $$;
revoke all on function public.buzon_enviar(text, text, text, text, text, integer, integer, text, text) from public, anon;
grant execute on function public.buzon_enviar(text, text, text, text, text, integer, integer, text, text) to authenticated;

-- Panel → Yape: escribirle al alumno sobre una compra (llega a Sistema)
create or replace function public.buzon_sobre_compra(p_recarga bigint, p_texto text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r public.yape_recargas; t text := left(trim(coalesce(p_texto, '')), 1000); id bigint;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  if t = '' then raise exception 'Escribe el mensaje'; end if;
  select * into r from public.yape_recargas x where x.id = p_recarga;
  if r.id is null then raise exception 'No existe esa compra.'; end if;
  insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, de_email, destino, usuario, origen)
  values ('sistema', 'Sobre tu compra de S/ ' || to_char(r.monto, 'FM999990.00'), t, 'Modo Cachimbo', lower(auth.jwt() ->> 'email'),
          'alumno', r.usuario, 'compra-nota:' || r.id)
  returning buzon_mensajes.id into id;
  perform public.anotar('Yape', 'Escribió al alumno sobre la compra ' || r.id, jsonb_build_object('recarga', r.id, 'texto', t));
  return jsonb_build_object('id', id);
end $$;
revoke all on function public.buzon_sobre_compra(bigint, text) from public, anon;
grant execute on function public.buzon_sobre_compra(bigint, text) to authenticated;

-- Panel → Buzón: lo enviado (sin los automáticos), con cuántos lo leyeron y recogieron
create or replace function public.buzon_enviados()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', m.id, 'tipo', m.tipo, 'titulo', m.titulo, 'cuerpo', m.cuerpo, 'destino', m.destino, 'creado', m.creado, 'vence', m.vence,
      'para', case m.destino when 'alumno' then (select j.codigo::text from public.jugador_id j where j.usuario = m.usuario)
                             when 'clan' then (select c.nombre || ' · ' || c.codigo from public.clanes c where c.id = m.clan) end,
      'premio', case when m.premio_tipo is not null then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
      'leidos', (select count(*) from public.buzon_estado e where e.mensaje = m.id and e.leido is not null),
      'recogidos', (select count(*) from public.buzon_estado e where e.mensaje = m.id and e.recogido is not null))
      order by m.id desc)
    from (select * from public.buzon_mensajes x where x.origen = 'panel' order by x.id desc limit 60) m), '[]'::jsonb);
end $$;
revoke all on function public.buzon_enviados() from public, anon;
grant execute on function public.buzon_enviados() to authenticated;

create or replace function public.buzon_quitar(p_id bigint)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare t text;
begin
  if not public.es_admin() then raise exception 'no autorizado'; end if;
  delete from public.buzon_mensajes m where m.id = p_id and m.origen = 'panel' returning m.titulo into t;
  if t is not null then perform public.anotar('Buzón', 'Quitó «' || t || '»', jsonb_build_object('id', p_id)); end if;
end $$;
revoke all on function public.buzon_quitar(bigint) from public, anon;
grant execute on function public.buzon_quitar(bigint) to authenticated;

-- Para que el globito se ponga al día al toque (si Realtime está activo)
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'buzon_mensajes') then
    alter publication supabase_realtime add table public.buzon_mensajes;
  end if;
end $$;
-- Realtime solo avisa de filas que el alumno puede leer: las suyas
drop policy if exists "buzon: mías" on public.buzon_mensajes;
create policy "buzon: mías" on public.buzon_mensajes for select to authenticated using (usuario = (select auth.uid()));
