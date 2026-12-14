-- =========================================================
-- Yape → Correo: el plan comprado llega como paquete al Correo
-- (decisión de Liseth, 2026-12-13). Correr DESPUÉS de 204-correo-regalos.sql.
-- Se puede correr más de una vez.
--   · Al aprobar un plan (panel, Telegram, sola o IA) ya NO se activa al toque:
--     al alumno le llega a su Correo (Sistema) «¡Tu compra fue aprobada!» con el
--     plan como paquete. Los días empiezan a contar recién cuando toca «Obtener».
--     Si ya tenía ese plan vigente, se suma desde que le vence (igual que antes).
--   · Ese mensaje no vence nunca (es algo pagado): no se pierde.
--   · Si la compra se rechaza o se quita antes de que la active, el paquete se borra.
--   · En el Correo el paquete sale como pase (Amatista = Un área, Leyenda = Total).
--   · Los diamantes siguen llegando al toque (como antes).
--   · «Invita a 5»: los días extra del amigo se suman al activar.
--   · Panel → Yape: «Enviar mensaje al Correo» acepta un enlace (p_enlace).
-- =========================================================

alter table public.yape_recargas add column if not exists activado timestamptz;

alter table public.buzon_mensajes drop constraint if exists buzon_mensajes_premio_tipo_check;
alter table public.buzon_mensajes add constraint buzon_mensajes_premio_tipo_check
  check (premio_tipo in ('xp', 'corazones', 'infinito', 'diamantes', 'rayos', 'ticket', 'item', 'plan'));

-- Aprobar: diamantes al toque; un plan solo queda aprobado (se activa desde el Correo)
create or replace function public.yape_acreditar(p_id bigint, p_como text, p_aviso bigint)
returns boolean language plpgsql volatile security definer set search_path = '' as $$
declare dd integer; r public.yape_recargas;
begin
  select * into r from public.yape_recargas x where x.id = p_id for update;
  if r.id is null or r.estado in ('aprobada') then return false; end if;
  if r.plan is null then
    -- Recarga doble: solo la primera recarga de diamantes aprobada de cada alumno
    perform pg_advisory_xact_lock(hashtext('recarga-primera:' || r.usuario::text));
    dd := r.diamantes;
    if public.oferta_vigente((select a.valor -> 'ofertas' -> 'doble' from public.ajustes a where a.clave = 'planes'))
       and not exists (select 1 from public.yape_recargas y where y.usuario = r.usuario and y.plan is null and y.estado = 'aprobada' and y.id <> r.id) then
      dd := r.diamantes * 2;
    end if;
    perform public.diamantes_dar(r.usuario, dd, 'Recarga Yape S/ ' || public.yape_sol(r.monto) || case when dd > r.diamantes then ' (x2 primera)' else '' end);
  end if;
  update public.yape_recargas set estado = 'aprobada', como = p_como, aviso = coalesce(p_aviso, aviso), resuelto = now() where id = p_id;
  if p_aviso is not null then update public.yape_avisos set recarga = p_id where id = p_aviso; end if;
  return true;
end $$;
revoke all on function public.yape_acreditar(bigint, text, bigint) from public, anon, authenticated;

-- Activar el plan (lo llama buzon_recoger cuando el alumno toca «Obtener»)
create or replace function public.yape_plan_activar(p_id bigint, u uuid)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare r public.yape_recargas; hoy date := (now() at time zone 'America/Lima')::date; base date; acc bigint; v_vence text; sem integer; extra integer;
begin
  select * into r from public.yape_recargas x where x.id = p_id and x.usuario = u for update;
  if r.id is null or r.plan is null or r.estado <> 'aprobada' or r.activado is not null or r.acceso is not null then return null; end if;
  -- Si ya tenía ese plan, se suma desde que le vence
  select greatest(hoy, coalesce(max(a.vence)::date, hoy)) into base from public.accesos_id a
   where a.usuario = r.usuario and a.producto = r.producto and a.quitado is null and a.vence is not null
     and a.id is distinct from r.prueba and a.vence >= to_char(hoy, 'YYYY-MM-DD');
  -- «Invita a 5» (191): los días extra del amigo, que antes se sumaban al aprobar
  select coalesce(max(f.dias_inv), 0) into extra from public.referidos f
   where f.invitado = r.usuario and f.recarga = r.id and f.estado = 'valido';
  v_vence := to_char(coalesce(base, hoy) + r.dias + coalesce(extra, 0), 'YYYY-MM-DD');
  if r.prueba is not null then
    update public.accesos_id set vence = v_vence, nota = left('Yape S/ ' || public.yape_sol(r.monto) || ' · ' || r.detalle, 120), visto = false, limite_dia = r.limite
     where id = r.prueba and quitado is null returning id into acc;
  end if;
  if acc is null then
    insert into public.accesos_id (usuario, producto, vence, nota, limite_dia)
    values (r.usuario, r.producto, v_vence, left('Yape S/ ' || public.yape_sol(r.monto) || ' · ' || r.detalle, 120), r.limite)
    returning id into acc;
  end if;
  -- Regalo: vidas ilimitadas por N semanas (Panel → Planes y precios)
  sem := case when r.plan in ('area', 'total') then public.plan_vidas_semanas(r.plan) else 0 end;
  if sem > 0 then
    perform public.cz_estado(r.usuario);
    update public.corazones set infinito_hasta = greatest(coalesce(infinito_hasta, now()), now()) + sem * interval '7 days', actualizado = now()
     where usuario = r.usuario;
  end if;
  update public.yape_recargas set acceso = acc, activado = now(), vidas = case when sem > 0 then sem else vidas end where id = p_id;
  return v_vence;
end $$;
revoke all on function public.yape_plan_activar(bigint, uuid) from public, anon, authenticated;

-- Mensaje automático de cada compra (Correo → Sistema)
create or replace function public.buzon_por_compra()
returns trigger language plpgsql security definer set search_path = '' as $$
declare que text; monto text := 'S/ ' || to_char(new.monto, 'FM999990.00');
begin
  if new.estado is not distinct from old.estado or new.estado not in ('aprobada', 'rechazada') then return new; end if;
  que := case when new.plan is not null then 'tu plan' else to_char(new.diamantes, 'FM999G999') || ' diamantes' end;
  if new.estado = 'aprobada' and new.plan is not null then
    insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, destino, usuario, premio_tipo, premio_cant, adjuntos, origen, vence)
    values ('sistema', '¡Tu compra fue aprobada!',
            'Recibimos tu pago de ' || monto || '. Tu ' || coalesce(new.detalle, 'plan') || ' te espera aquí: toca «Obtener» para activarlo. ' ||
            'Los días empiezan a contar recién cuando lo actives. ¡Gracias por confiar en Modo Cachimbo!',
            'Modo Cachimbo', 'alumno', new.usuario, 'plan', new.dias,
            jsonb_build_array(jsonb_build_object('tipo', 'plan', 'plan', new.plan, 'nombre', coalesce(new.detalle, 'Plan'), 'dias', new.dias, 'recarga', new.id)),
            'compra:' || new.id, now() + interval '10 years');
  elsif new.estado = 'aprobada' then
    insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, destino, usuario, adjuntos, origen)
    values ('sistema', '¡Tu compra fue aprobada!',
            'Recibimos tu pago de ' || monto || '. Tus ' || to_char(new.diamantes, 'FM999G999') || ' diamantes ya están en tu cuenta. ¡Gracias por confiar en Modo Cachimbo!',
            'Modo Cachimbo', 'alumno', new.usuario,
            jsonb_build_array(jsonb_build_object('tipo', 'diamantes', 'cantidad', new.diamantes)),
            'compra:' || new.id);
  else
    -- Rechazada o quitada: el paquete del plan que aún no activó se borra
    delete from public.buzon_mensajes m where m.origen = 'compra:' || new.id and m.premio_tipo = 'plan'
       and not exists (select 1 from public.buzon_estado e where e.mensaje = m.id and e.recogido is not null);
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

-- Los paquetes de plan sin abrir siempre entran en los 100 que se muestran
create or replace function public.buzon_de(u uuid)
returns setof public.buzon_mensajes language sql stable security definer set search_path = '' as $$
  select m.* from public.buzon_mensajes m
   where coalesce(m.vence, m.creado + interval '30 days') > now()
     and (
       (m.destino = 'alumno' and m.usuario = u)
       or m.destino = 'todos'
       or (m.destino = 'clan' and m.clan = (select c.clan from public.clan_miembros c where c.usuario = u))
     )
     and not exists (select 1 from public.buzon_estado e where e.usuario = u and e.mensaje = m.id and e.borrado is not null)
   order by (m.premio_tipo = 'plan') desc, m.creado desc
   limit 100;
$$;
revoke all on function public.buzon_de(uuid) from public, anon, authenticated;

-- Recoger: también activa el plan
create or replace function public.buzon_recoger(p_ids bigint[])
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  u   uuid := auth.uid();
  m   public.buzon_mensajes;
  ok  boolean;
  v   text;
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
      v := null;
      if m.premio_tipo = 'plan' then
        v := public.yape_plan_activar(nullif(split_part(m.origen, ':', 2), '')::bigint, u);
      elsif m.premio_tipo = 'item' then
        insert into public.coleccion_mia (usuario, item, origen, mensaje)
        select u, a ->> 'id', 'regalo', left(m.titulo, 140)
          from jsonb_array_elements(coalesce(m.adjuntos, '[]'::jsonb)) a
         where a ->> 'tipo' = 'item' and exists (select 1 from public.coleccion_item i where i.id = a ->> 'id')
        on conflict (usuario, item) do nothing;
      elsif m.premio_tipo is not null then
        perform public.buzon_dar(u, m.premio_tipo, m.premio_cant, m.id);
      end if;
      res := res || jsonb_build_object('id', m.id,
        'premio', case when m.premio_tipo = 'plan' then jsonb_build_object('tipo', 'plan', 'cantidad', m.premio_cant, 'nombre', m.adjuntos -> 0 ->> 'nombre', 'plan', m.adjuntos -> 0 ->> 'plan', 'hasta', v)
                       when m.premio_tipo is not null and m.premio_tipo <> 'item' then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
        'adjuntos', case when m.premio_tipo = 'plan' then null else m.adjuntos end,
        'de', coalesce(m.de_nombre, 'Modo Cachimbo'), 'titulo', m.titulo);
    end if;
    ok := null;
  end loop;
  return res;
end $$;
revoke all on function public.buzon_recoger(bigint[]) from public, anon;
grant execute on function public.buzon_recoger(bigint[]) to authenticated;

-- El Correo del alumno: el plan sale como premio con su nombre
create or replace function public.buzon_mios()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', m.id, 'tipo', m.tipo, 'titulo', m.titulo, 'cuerpo', m.cuerpo,
      'de', coalesce(m.de_nombre, 'Modo Cachimbo'), 'creado', m.creado, 'enlace', m.enlace,
      'vence', coalesce(m.vence, m.creado + interval '30 days'),
      'clase', split_part(coalesce(m.origen, ''), ':', 1),
      'premio', case when m.premio_tipo = 'plan' then jsonb_build_object('tipo', 'plan', 'cantidad', m.premio_cant, 'nombre', m.adjuntos -> 0 ->> 'nombre', 'plan', m.adjuntos -> 0 ->> 'plan')
                     when m.premio_tipo is not null and m.premio_tipo <> 'item' then jsonb_build_object('tipo', m.premio_tipo, 'cantidad', m.premio_cant) end,
      'adjuntos', case when m.premio_tipo = 'plan' then null else m.adjuntos end,
      'leido', e.leido is not null, 'recogido', e.recogido is not null)
      order by m.creado desc), '[]'::jsonb)
    from public.buzon_de(auth.uid()) m
    left join public.buzon_estado e on e.usuario = auth.uid() and e.mensaje = m.id;
$$;
revoke all on function public.buzon_mios() from public, anon;
grant execute on function public.buzon_mios() to authenticated;

-- Panel → Yape: escribirle al alumno sobre su compra, ahora con enlace opcional
drop function if exists public.buzon_sobre_compra(bigint, text);
create or replace function public.buzon_sobre_compra(p_recarga bigint, p_texto text, p_enlace text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r public.yape_recargas; t text := left(trim(coalesce(p_texto, '')), 1000); id bigint;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  if t = '' then raise exception 'Escribe el mensaje'; end if;
  select * into r from public.yape_recargas x where x.id = p_recarga;
  if r.id is null then raise exception 'No existe esa compra.'; end if;
  insert into public.buzon_mensajes (tipo, titulo, cuerpo, de_nombre, de_email, destino, usuario, origen, enlace)
  values ('sistema', 'Sobre tu compra de S/ ' || to_char(r.monto, 'FM999990.00'), t, 'Modo Cachimbo', lower(auth.jwt() ->> 'email'),
          'alumno', r.usuario, 'compra-nota:' || r.id, nullif(left(trim(coalesce(p_enlace, '')), 300), ''))
  returning buzon_mensajes.id into id;
  perform public.anotar('Yape', 'Escribió al alumno sobre la compra ' || r.id, jsonb_build_object('recarga', r.id, 'texto', t, 'enlace', p_enlace));
  return jsonb_build_object('id', id);
end $$;
revoke all on function public.buzon_sobre_compra(bigint, text, text) from public, anon;
grant execute on function public.buzon_sobre_compra(bigint, text, text) to authenticated;

-- La ventana de compra (assets/yape-plan.js) sabe si el plan aprobado aún espera en el Correo ('en_correo')
create or replace function public.yape_ver(p_id bigint)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r public.yape_recargas; uid uuid := auth.uid(); esp integer := (select espera from public.yape_ajustes where id = 1);
begin
  select * into r from public.yape_recargas x where x.id = p_id and x.usuario = uid;
  if r.id is null then return null; end if;
  if r.estado in ('esperando', 'revision') then
    perform public.yape_cruzar(r.id);
    select * into r from public.yape_recargas x where x.id = p_id;
    if r.estado = 'esperando' and r.creado < now() - make_interval(mins => case when r.ia_pend then 3 else esp end) then
      update public.yape_recargas set estado = 'revision', ia_pend = false,
        motivo = case when r.ia_pend then 'No se pudo leer la captura' else motivo end where id = r.id;
      perform public.yape_notificar(r.id);
      r.estado := 'revision';
    end if;
  end if;
  return jsonb_build_object('id', r.id, 'estado', r.estado, 'monto', r.monto, 'diamantes', r.diamantes, 'nota', r.nota, 'creado', r.creado,
    'plan', r.plan, 'detalle', public.yape_que(r), 'leer', r.ia_pend and r.estado = 'esperando',
    'prueba', r.prueba is not null and r.estado = 'revision' and exists (select 1 from public.accesos_id a where a.id = r.prueba and a.quitado is null),
    'vence', (select a.vence from public.accesos_id a where a.id = coalesce(r.acceso, r.prueba) and a.quitado is null),
    'en_correo', r.plan is not null and r.estado = 'aprobada' and r.acceso is null and r.activado is null,
    'saldo', (select coalesce(sum(m.cantidad), 0)::integer from public.diamantes_mov m where m.usuario = uid));
end $$;
revoke all on function public.yape_ver(bigint) from public, anon;
grant execute on function public.yape_ver(bigint) to authenticated;
