-- =========================================================
-- 177 · Códigos de acceso en Supabase (antes: Google Sheet + Apps Script)
--
-- Un código se CANJEA y pasa a ser un plan de la cuenta (accesos_id), igual
-- que una compra de la Tienda: funciona en la cuenta, 1 equipo a la vez con
-- «Usar aquí» y aviso en vivo. «Máx.» ahora cuenta CUENTAS (alumnos), no equipos.
--
--   canjear_codigo(p_codigo)  → el alumno escribe su código
--   codigos_lista()           → panel: todos los códigos con quién los canjeó
--   codigo_guardar(p)         → panel: crear (uno, varios o propio) o editar
--   codigo_borrar(p_codigo)   → panel: borrar (se cierra a quienes lo canjearon)
--   codigo_liberar(p_codigo, p_id) → panel: quitar a una cuenta, a todas o reiniciar usos
--   codigos_importar(p)       → panel: traer códigos de una lista
--
-- Los códigos que todavía no estén aquí siguen funcionando con el Google Sheet
-- (la app pregunta primero a Supabase y, si no lo encuentra, al Sheet).
-- =========================================================

create table if not exists public.codigos (
  codigo      text primary key check (codigo ~ '^[A-Z0-9_-]{3,40}$'),
  producto    text not null check (producto ~ '^[A-Za-z0-9_,-]+$' and char_length(producto) between 2 and 300),
  max_cuentas integer not null default 1 check (max_cuentas between 0 and 10000),   -- 0 = sin límite
  usos_ant    integer not null default 0 check (usos_ant >= 0),
  nota        text check (char_length(nota) <= 120),
  vence       text check (vence is null or vence ~ '^\d{4}-\d{2}-\d{2}$'),
  activo      boolean not null default true,
  creado      timestamptz not null default now()
);
alter table public.codigos enable row level security;

create table if not exists public.codigos_canjes (
  codigo  text not null references public.codigos (codigo) on delete cascade on update cascade,
  usuario uuid not null references auth.users (id) on delete cascade,
  acceso  bigint references public.accesos_id (id) on delete set null,
  creado  timestamptz not null default now(),
  primary key (codigo, usuario)
);
create index if not exists codigos_canjes_usuario on public.codigos_canjes (usuario);
alter table public.codigos_canjes enable row level security;
-- Nadie lee ni escribe directo: solo con las funciones de abajo

create or replace function public.codigo_norm(t text)
returns text language sql immutable set search_path = '' as $$
  select upper(regexp_replace(coalesce(t, ''), '\s', '', 'g'))
$$;

-- Da (o vuelve a dar) el plan del código a una cuenta. Devuelve el id del acceso.
create or replace function public.codigo_dar_acceso(c public.codigos, uid uuid)
returns bigint language plpgsql security definer set search_path = '' as $$
declare v_id bigint;
begin
  insert into public.accesos_id (usuario, producto, vence, nota, visto, quitado)
  values (uid, c.producto, c.vence, left('Código ' || c.codigo || coalesce(' · ' || nullif(c.nota, ''), ''), 120), true,
          case when c.activo then null else now() end)
  returning id into v_id;
  return v_id;
end $$;
revoke all on function public.codigo_dar_acceso(public.codigos, uuid) from public, anon, authenticated;

/* ---- El alumno canjea su código ---- */
create or replace function public.canjear_codigo(p_codigo text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  v_cod text := public.codigo_norm(p_codigo);
  c public.codigos;
  k public.codigos_canjes;
  n integer;
  v_id bigint;
begin
  if uid is null then return jsonb_build_object('ok', false, 'motivo', 'sin-cuenta', 'mensaje', 'Entra con tu cuenta para activar tu código.'); end if;
  if v_cod = '' then return jsonb_build_object('ok', false, 'motivo', 'vacio', 'mensaje', 'Ingresa tu código de acceso.'); end if;
  select * into c from public.codigos where codigo = v_cod for update;
  if not found then return jsonb_build_object('ok', false, 'motivo', 'no-existe', 'mensaje', 'Ese código no existe. Revisa que esté bien escrito.'); end if;
  if not c.activo then return jsonb_build_object('ok', false, 'motivo', 'desactivado', 'mensaje', 'Este código fue desactivado.'); end if;
  if c.vence is not null and c.vence < public.acceso_id_hoy() then
    return jsonb_build_object('ok', false, 'motivo', 'vencido', 'mensaje', 'Tu código venció el ' || to_char(c.vence::date, 'DD/MM/YYYY') || '.');
  end if;

  select * into k from public.codigos_canjes where codigo = c.codigo and usuario = uid;
  if found then
    -- Ya lo canjeó: si su acceso se perdió o se quitó, se le vuelve a dar
    if k.acceso is null or not exists (select 1 from public.accesos_id a where a.id = k.acceso and a.quitado is null) then
      v_id := public.codigo_dar_acceso(c, uid);
      update public.codigos_canjes set acceso = v_id where codigo = c.codigo and usuario = uid;
    end if;
    return jsonb_build_object('ok', true, 'ya', true, 'codigo', c.codigo, 'producto', c.producto, 'vence', coalesce(c.vence, ''),
                              'mensaje', '¡Listo! Tu código ya está en tu cuenta.');
  end if;

  select count(*) into n from public.codigos_canjes where codigo = c.codigo;
  if c.max_cuentas > 0 and n + c.usos_ant >= c.max_cuentas then
    return jsonb_build_object('ok', false, 'motivo', 'lleno',
      'mensaje', 'Este código ya lo usó ' || case when c.max_cuentas = 1 then 'otra cuenta' else 'el máximo de cuentas (' || c.max_cuentas || ')' end || '. Entra con la cuenta con la que lo activaste.');
  end if;

  v_id := public.codigo_dar_acceso(c, uid);
  insert into public.codigos_canjes (codigo, usuario, acceso) values (c.codigo, uid, v_id);
  return jsonb_build_object('ok', true, 'codigo', c.codigo, 'producto', c.producto, 'vence', coalesce(c.vence, ''),
                            'mensaje', '¡Listo! Tu código quedó activado en tu cuenta.');
end $$;
revoke all on function public.canjear_codigo(text) from public, anon;
grant execute on function public.canjear_codigo(text) to authenticated;

/* ---- Panel ---- */
create or replace function public.codigos_lista()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.acceso_id_puede() then raise exception 'Sin permiso'; end if;
  return jsonb_build_object('hoy', public.acceso_id_hoy(), 'codigos', coalesce((
    select jsonb_agg(jsonb_build_object(
      'codigo', c.codigo, 'producto', c.producto, 'max', c.max_cuentas, 'usosAnt', c.usos_ant, 'nota', coalesce(c.nota, ''),
      'vence', coalesce(c.vence, ''), 'activo', c.activo, 'creado', c.creado,
      'cuentas', coalesce((
        select jsonb_agg(jsonb_build_object('usuario', k.usuario, 'alta', k.creado, 'apodo', p.apodo, 'jid', j.codigo, 'email', u.email,
                                            'activo', exists (select 1 from public.accesos_id a where a.id = k.acceso and a.quitado is null))
                         order by k.creado)
          from public.codigos_canjes k
          left join public.perfiles p on p.id = k.usuario
          left join public.jugador_id j on j.usuario = k.usuario
          left join auth.users u on u.id = k.usuario
         where k.codigo = c.codigo), '[]'::jsonb))
      order by c.creado desc)
      from public.codigos c), '[]'::jsonb));
end $$;
revoke all on function public.codigos_lista() from public, anon;
grant execute on function public.codigos_lista() to authenticated;

-- Al editar un código, los planes de quienes lo canjearon cambian igual
create or replace function public.codigo_sincronizar_accesos(c public.codigos)
returns void language sql security definer set search_path = '' as $$
  update public.accesos_id a
     set producto = c.producto, vence = c.vence,
         quitado = case when c.activo then null else coalesce(a.quitado, now()) end
   where a.id in (select k.acceso from public.codigos_canjes k where k.codigo = c.codigo and k.acceso is not null);
$$;
revoke all on function public.codigo_sincronizar_accesos(public.codigos) from public, anon, authenticated;

create or replace function public.codigo_generar()
returns text language plpgsql volatile set search_path = '' as $$
declare abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; s text; i integer;
begin
  loop
    s := 'MC-';
    for i in 1..8 loop
      s := s || substr(abc, 1 + floor(random() * length(abc))::int, 1);
      if i = 4 then s := s || '-'; end if;
    end loop;
    exit when not exists (select 1 from public.codigos where codigo = s);
  end loop;
  return s;
end $$;
revoke all on function public.codigo_generar() from public, anon, authenticated;

-- p: { editar?, producto, max, vence, nota, activo?, cantidad?, propio? }
create or replace function public.codigo_guardar(p jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_prod text := trim(coalesce(p ->> 'producto', ''));
  v_max integer := floor(coalesce(nullif(p ->> 'max', '')::numeric, 1));
  v_vence text := nullif(trim(coalesce(p ->> 'vence', '')), '');
  v_nota text := left(trim(coalesce(p ->> 'nota', '')), 120);
  v_activo boolean := coalesce((p ->> 'activo')::boolean, true);
  v_cant integer := greatest(1, floor(coalesce(nullif(p ->> 'cantidad', '')::numeric, 1)));
  v_propio text := public.codigo_norm(p ->> 'propio');
  c public.codigos;
  creados text[] := '{}';
  i integer;
begin
  if not public.acceso_id_puede() then raise exception 'Sin permiso'; end if;
  if v_prod !~ '^[A-Za-z0-9_,-]+$' or char_length(v_prod) < 2 then raise exception 'Elige para qué es el código'; end if;
  if v_max < 0 or v_max > 10000 then raise exception 'Número de cuentas no válido'; end if;
  if v_vence is not null and v_vence !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'Fecha de vencimiento no válida'; end if;

  if coalesce(p ->> 'editar', '') <> '' then
    update public.codigos set producto = v_prod, max_cuentas = v_max, vence = v_vence, nota = nullif(v_nota, ''), activo = v_activo
     where codigo = public.codigo_norm(p ->> 'editar') returning * into c;
    if not found then raise exception 'Ese código ya no existe'; end if;
    perform public.codigo_sincronizar_accesos(c);
    return jsonb_build_object('ok', true, 'creados', '[]'::jsonb, 'editado', c.codigo);
  end if;

  if v_cant > 200 then raise exception 'Puedes crear de 1 a 200 códigos a la vez'; end if;
  if v_propio <> '' then
    if v_propio !~ '^[A-Z0-9-]{4,30}$' then raise exception 'El código propio debe tener de 4 a 30 letras, números o guiones'; end if;
    if v_cant <> 1 then raise exception 'Un código propio se crea de uno en uno'; end if;
    if exists (select 1 from public.codigos where codigo = v_propio) then raise exception 'Ya existe el código %', v_propio; end if;
    insert into public.codigos (codigo, producto, max_cuentas, nota, vence, activo) values (v_propio, v_prod, v_max, nullif(v_nota, ''), v_vence, true);
    creados := array[v_propio];
  else
    for i in 1..v_cant loop
      creados := creados || public.codigo_generar();
      insert into public.codigos (codigo, producto, max_cuentas, nota, vence, activo) values (creados[i], v_prod, v_max, nullif(v_nota, ''), v_vence, true);
    end loop;
  end if;
  return jsonb_build_object('ok', true, 'creados', to_jsonb(creados));
end $$;
revoke all on function public.codigo_guardar(jsonb) from public, anon;
grant execute on function public.codigo_guardar(jsonb) to authenticated;

create or replace function public.codigo_borrar(p_codigo text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_cod text := public.codigo_norm(p_codigo);
begin
  if not public.acceso_id_puede() then raise exception 'Sin permiso'; end if;
  update public.accesos_id set quitado = now()
   where quitado is null and id in (select acceso from public.codigos_canjes where codigo = v_cod and acceso is not null);
  delete from public.codigos where codigo = v_cod;
  if not found then raise exception 'Ese código ya no existe'; end if;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.codigo_borrar(text) from public, anon;
grant execute on function public.codigo_borrar(text) to authenticated;

-- p_id: el usuario (uuid) a quitar, 'todos' (quita a todas las cuentas y reinicia usos) o 'anteriores'
create or replace function public.codigo_liberar(p_codigo text, p_id text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare v_cod text := public.codigo_norm(p_codigo); v_usados integer;
begin
  if not public.acceso_id_puede() then raise exception 'Sin permiso'; end if;
  if not exists (select 1 from public.codigos where codigo = v_cod) then raise exception 'Ese código ya no existe'; end if;
  if p_id = 'anteriores' then
    update public.codigos set usos_ant = 0 where codigo = v_cod;
  else
    update public.accesos_id set quitado = now()
     where quitado is null and id in (select acceso from public.codigos_canjes
                                       where codigo = v_cod and acceso is not null and (p_id = 'todos' or usuario::text = p_id));
    delete from public.codigos_canjes where codigo = v_cod and (p_id = 'todos' or usuario::text = p_id);
    if p_id = 'todos' then update public.codigos set usos_ant = 0 where codigo = v_cod; end if;
  end if;
  select usos_ant + (select count(*) from public.codigos_canjes k where k.codigo = v_cod) into v_usados from public.codigos where codigo = v_cod;
  return jsonb_build_object('ok', true, 'usados', v_usados);
end $$;
revoke all on function public.codigo_liberar(text, text) from public, anon;
grant execute on function public.codigo_liberar(text, text) to authenticated;

-- p: [{ codigo, producto, max, usos, nota, vence?, activo? }]
create or replace function public.codigos_importar(p jsonb)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare f jsonb; v_cod text; v_prod text; nuevos integer := 0; saltados text[] := '{}';
begin
  if not public.acceso_id_puede() then raise exception 'Sin permiso'; end if;
  if jsonb_typeof(p) <> 'array' or jsonb_array_length(p) = 0 then raise exception 'No hay códigos para importar'; end if;
  for f in select * from jsonb_array_elements(p) limit 1000 loop
    v_cod := public.codigo_norm(f ->> 'codigo');
    v_prod := trim(coalesce(f ->> 'producto', ''));
    if v_cod !~ '^[A-Z0-9_-]{3,40}$' or v_prod !~ '^[A-Za-z0-9_,-]+$' or char_length(v_prod) < 2
       or exists (select 1 from public.codigos where codigo = v_cod) then
      saltados := saltados || coalesce(nullif(v_cod, ''), '(vacío)'); continue;
    end if;
    insert into public.codigos (codigo, producto, max_cuentas, usos_ant, nota, vence, activo)
    values (v_cod, v_prod, greatest(0, least(10000, floor(coalesce(nullif(f ->> 'max', '')::numeric, 0))::int)),
            greatest(0, floor(coalesce(nullif(f ->> 'usos', '')::numeric, 0))::int),
            nullif(left(trim(coalesce(f ->> 'nota', '')), 120), ''),
            case when coalesce(f ->> 'vence', '') ~ '^\d{4}-\d{2}-\d{2}$' then f ->> 'vence' end,
            coalesce((f ->> 'activo')::boolean, true));
    nuevos := nuevos + 1;
  end loop;
  return jsonb_build_object('ok', true, 'importados', nuevos, 'saltados', to_jsonb(saltados));
end $$;
revoke all on function public.codigos_importar(jsonb) from public, anon;
grant execute on function public.codigos_importar(jsonb) to authenticated;

-- Pasa a Supabase a los que ya tenían un código en su cuenta (codigos_cuenta, del sistema
-- anterior): por cada código ya importado aquí, las cuentas que lo guardaron (las primeras,
-- hasta su máximo) reciben su plan. Se puede correr varias veces: no repite a nadie.
create or replace function public.codigos_migrar_cuentas()
returns jsonb language plpgsql security definer set search_path = '' as $$
declare c public.codigos; r record; n integer; dados integer := 0; v_id bigint;
begin
  if not public.acceso_id_puede() then raise exception 'Sin permiso'; end if;
  for c in select * from public.codigos loop
    select count(*) into n from public.codigos_canjes where codigo = c.codigo;
    for r in select cc.usuario from public.codigos_cuenta cc
              where cc.codigo = c.codigo
                and not exists (select 1 from public.codigos_canjes k where k.codigo = c.codigo and k.usuario = cc.usuario)
              order by cc.creado loop
      exit when c.max_cuentas > 0 and n + c.usos_ant >= c.max_cuentas;
      v_id := public.codigo_dar_acceso(c, r.usuario);
      insert into public.codigos_canjes (codigo, usuario, acceso) values (c.codigo, r.usuario, v_id);
      n := n + 1; dados := dados + 1;
    end loop;
  end loop;
  return jsonb_build_object('ok', true, 'cuentas', dados);
end $$;
revoke all on function public.codigos_migrar_cuentas() from public, anon;
grant execute on function public.codigos_migrar_cuentas() to authenticated;
