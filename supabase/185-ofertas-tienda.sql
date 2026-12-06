-- =========================================================
-- Modo Cachimbo · Ofertas por separado + Recarga doble
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 141, 146, 154 y 156.
--
--   Se configuran en Panel → Web → Planes y precios → Ofertas
--   (se guardan en ajustes 'planes'):
--   · General   = descuento de siempre (descuento {activa, pct, texto, hasta})
--   · Planes    = ofertas.planes     → Amatista y Leyenda
--   · PDF       = ofertas.pdf        → paquetes de Descargas PDF
--   · Diamantes = ofertas.diamantes  → precio en S/ de las recargas
--   · Recarga doble = ofertas.doble  → la PRIMERA recarga de diamantes de
--     cada alumno da el doble (una sola vez por alumno, a prueba de trucos).
--   · Si hay General y una por separado, vale la mayor (no se suman).
--   · hasta = 'AAAA-MM-DD' (hora de Lima); vacío = sin fecha.
--   · La preventa sigue igual (si está activa, los planes llevan la preventa).
-- =========================================================

-- ---------- % vigente de una oferta (0 si no hay) ----------
create or replace function public.oferta_vigente(o jsonb)
returns boolean language sql stable set search_path = '' as $$
  select coalesce(o ->> 'activa', 'false') = 'true'
     and (coalesce(o ->> 'hasta', '') !~ '^\d{4}-\d{2}-\d{2}$'
          or (o ->> 'hasta')::date >= (now() at time zone 'America/Lima')::date);
$$;
create or replace function public.oferta_pct(tipo text)
returns numeric language plpgsql stable security definer set search_path = '' as $$
declare v jsonb := coalesce((select a.valor from public.ajustes a where a.clave = 'planes'), '{}'::jsonb); o jsonb; p numeric;
begin
  o := case when tipo = 'general' then v -> 'descuento' else v -> 'ofertas' -> tipo end;
  if o is null or not public.oferta_vigente(o) or coalesce(o ->> 'pct', '') !~ '^\d+(\.\d+)?$' then return 0; end if;
  p := (o ->> 'pct')::numeric;
  return case when p between 1 and 90 then p else 0 end;
end $$;
revoke all on function public.oferta_pct(text) from public, anon, authenticated;

-- ---------- Recargas de diamantes: precio con oferta ----------
create or replace function public.yape_paquete(i integer)
returns table (monto numeric, diamantes integer) language plpgsql stable security definer set search_path = '' as $$
declare m numeric; d integer; pct numeric := greatest(public.oferta_pct('general'), public.oferta_pct('diamantes'));
begin
  select x.m, x.d into m, d from (values (0, 1::numeric, 50), (1, 2, 110), (2, 5, 300), (3, 10, 650), (4, 15, 1050), (5, 25, 2000)) as x(i, m, d) where x.i = $1;
  if m is null then return; end if;
  if pct > 0 then m := greatest(0.5, round(m * (100 - pct) / 100, 2)); end if;
  monto := m; diamantes := d;
  return next;
end $$;

-- ¿Mi próxima recarga vale el doble? (para que la Tienda muestre la cinta x2)
create or replace function public.recarga_doble_mia()
returns boolean language sql stable security definer set search_path = '' as $$
  select auth.uid() is not null
     and public.oferta_vigente((select a.valor -> 'ofertas' -> 'doble' from public.ajustes a where a.clave = 'planes'))
     and not exists (select 1 from public.yape_recargas y where y.usuario = auth.uid() and y.plan is null and y.estado = 'aprobada');
$$;
revoke all on function public.recarga_doble_mia() from public, anon;
grant execute on function public.recarga_doble_mia() to authenticated;

-- ---------- Planes y PDF: precio con oferta (copia de 154) ----------
create or replace function public.yape_plan_precio(p_plan text, p_periodo text, p_area text)
returns table (monto numeric, producto text, dias integer, detalle text, antes numeric)
language plpgsql stable security definer set search_path = '' as $$
declare
  v jsonb := coalesce((select a.valor from public.ajustes a where a.clave = 'planes'), '{}'::jsonb);
  pl jsonb; x text; m numeric; pv jsonb := coalesce(v -> 'preventa', '{}'::jsonb); de jsonb := coalesce(v -> 'descuento', '{}'::jsonb);
  areas text[] := array['matematica', 'ciencia-tecnologia', 'comunicacion', 'ciencias-sociales'];
  nom text[] := array['Matemática', 'Ciencia y Tecnología', 'Comunicación', 'Ciencias Sociales'];
  k integer; nombre text; extra boolean := p_plan = 'descarga'; pct numeric; paq jsonb; n integer;
begin
  if not (p_plan in ('area', 'total') or extra) then return; end if;
  if (p_plan in ('area', 'total') and p_periodo not in ('mes', 'ciclo')) or (extra and coalesce(p_periodo, '') !~ '^p\d{1,3}$') then return; end if;
  select e into pl from jsonb_array_elements(case when jsonb_typeof(v -> case when extra then 'extras' else 'planes' end) = 'array'
                                                  then v -> case when extra then 'extras' else 'planes' end else '[]'::jsonb end) e
   where e ->> 'id' = p_plan limit 1;
  if extra and coalesce(pl ->> 'activa', 'true') = 'false' then return; end if;
  if extra then
    -- Descargas PDF: paquetes de N PDF al día por 30 días (periodo 'p3', 'p7', 'p12'…)
    n := substring(p_periodo from 2)::integer;
    paq := case when jsonb_typeof(pl -> 'paquetes') = 'array' then pl -> 'paquetes'
                else '[{"n":3,"precio":4.90},{"n":7,"precio":6.90},{"n":12,"precio":9.90}]'::jsonb end;
    select (e ->> 'precio')::numeric into m from jsonb_array_elements(paq) e
     where (e ->> 'n') ~ '^\d+$' and (e ->> 'n')::integer = n and coalesce(e ->> 'precio', '') ~ '^\d+(\.\d+)?$' limit 1;
  else
    x := pl ->> p_periodo;
    if x ~ '^\d+(\.\d+)?$' then m := x::numeric;
    else m := case p_plan || ':' || p_periodo
      when 'area:mes' then 12.90 when 'area:ciclo' then 34.90 when 'total:mes' then 19.90 else 49.90 end;
    end if;
  end if;
  if m is null or m <= 0 then return; end if;
  antes := null;
  if p_plan in ('area', 'total') and coalesce(pv ->> 'activa', 'true') = 'true' and coalesce(pv ->> 'pct', '20') ~ '^\d+(\.\d+)?$'
     and (coalesce(pv ->> 'pct', '20'))::numeric between 1 and 90 then
    -- Preventa: % de descuento en Amatista y Leyenda, mensual o 3 meses. Se redondea hacia abajo a .90 (49.90 → 39.90 con 20 %)
    antes := m;
    m := floor(m * (100 - (coalesce(pv ->> 'pct', '20'))::numeric) / 100 - 0.9 + 0.000001) + 0.9;
    if m <= 0 then m := antes; antes := null; end if;
  else
    -- Oferta: la mayor entre la General y la de Planes o PDF (supabase/185)
    pct := greatest(public.oferta_pct('general'), public.oferta_pct(case when extra then 'pdf' else 'planes' end));
    if pct > 0 then antes := m; m := round(m * (100 - pct) / 100, 2); end if;
  end if;
  dias := case p_periodo when 'ciclo' then 90 else 30 end;
  if p_plan = 'area' then
    k := array_position(areas, p_area);
    if k is null then return; end if;
    producto := 'area-' || p_area || ',biblioteca-VIP'; nombre := 'Plan Amatista · ' || nom[k];
  else
    -- Leyenda (Total) trae también las Descargas sin internet
    producto := case p_plan when 'total' then 'TODO-VIP,offline-VIP' else 'descarga-VIP' end;
    nombre := case p_plan when 'total' then 'Plan Leyenda' else 'Descargas PDF' end;
  end if;
  detalle := nombre || ' · ' || case when extra then n || ' al día, 30 días' when p_periodo = 'mes' then '1 mes' else '3 meses' end;
  monto := round(m, 2);
  return next;
end $$;
revoke all on function public.yape_plan_precio(text, text, text) from public, anon;
grant execute on function public.yape_plan_precio(text, text, text) to authenticated;

-- ---------- Acreditar: la primera recarga de diamantes vale el doble (copia de 156) ----------
create or replace function public.yape_acreditar(p_id bigint, p_como text, p_aviso bigint)
returns boolean language plpgsql volatile security definer set search_path = '' as $$
declare dd integer; r public.yape_recargas; hoy date := (now() at time zone 'America/Lima')::date; base date; acc bigint; v_vence text; sem integer;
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
  else
    -- Si ya tenía ese plan, se suma desde que le vence
    select greatest(hoy, coalesce(max(a.vence)::date, hoy)) into base from public.accesos_id a
     where a.usuario = r.usuario and a.producto = r.producto and a.quitado is null and a.vence is not null
       and a.id is distinct from r.prueba and a.vence >= to_char(hoy, 'YYYY-MM-DD');
    v_vence := to_char(coalesce(base, hoy) + r.dias, 'YYYY-MM-DD');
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
      r.vidas := sem;
    end if;
  end if;
  update public.yape_recargas set estado = 'aprobada', como = p_como, aviso = coalesce(p_aviso, aviso), resuelto = now(),
         acceso = coalesce(acc, acceso), vidas = coalesce(r.vidas, vidas) where id = p_id;
  if p_aviso is not null then update public.yape_avisos set recarga = p_id where id = p_aviso; end if;
  return true;
end $$;
revoke all on function public.yape_acreditar(bigint, text, bigint) from public, anon, authenticated;
