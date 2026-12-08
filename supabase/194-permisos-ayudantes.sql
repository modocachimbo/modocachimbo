-- =========================================================
-- 194 · Permisos de ayudantes para las secciones nuevas del panel
-- Recargas Yape, Referidos, Clanes, Música, Anuncios, Planes y
-- precios, Mantenimiento y Temas fijos ahora se pueden dar a un
-- ayudante en Panel → Ayudantes. Antes eran solo del administrador.
-- Cada función queda igual, solo que acepta al ayudante que tenga
-- ese permiso. Pegar en Supabase → SQL Editor (después de la 193).
-- =========================================================

-- Lista de permisos que se pueden guardar (se suman los nuevos)
create or replace function public.permisos_validos()
returns text[] language sql immutable set search_path = '' as $$
  select array['reportes','editar','borrar','corr','subir','examen','vocab','cursos',
               'perfil','frases','alertas','tutorial','alumnos','simulacro','codigos','ciclos','topxp','agenda','tematicas',
               'recursos','biblioteca','regalos','resenas','descargas','verificar',
               'yape','referidos','clanes','musica','temasfijos','anuncios','planes','pausa'];
$$;

create or replace function public.guardar_ajuste(p_clave text, p_valor jsonb)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare per text; nom text;
begin
  per := case p_clave when 'perfil' then 'perfil' when 'frases' then 'frases'
                      when 'practica' then 'cursos' when 'ciclos' then 'ciclos' when 'vocabulario' then 'vocab'
                      when 'planes' then 'planes' when 'mantenimiento' then 'pausa'
                      when 'temas_fijos' then 'temasfijos' when 'musica' then 'musica' end;
  nom := case p_clave when 'perfil' then 'Perfil del alumno' when 'frases' then 'Frases del día'
                      when 'practica' then 'Cursos' when 'ciclos' then 'Ciclos' when 'vocabulario' then 'Vocabulario'
                      when 'planes' then 'Planes y precios' when 'mantenimiento' then 'Mantenimiento'
                      when 'temas_fijos' then 'Temas fijos' when 'musica' then 'Música' else p_clave end;
  if not (public.es_admin() or (per is not null and public.puede(per))) then raise exception 'no autorizado'; end if;
  if pg_column_size(p_valor) > 60000 then raise exception 'demasiado grande'; end if;
  insert into public.ajustes (clave, valor, actualizado) values (p_clave, p_valor, now())
  on conflict (clave) do update set valor = excluded.valor, actualizado = now();
  perform public.anotar(nom,
    case p_clave when 'practica' then 'Cambió los ajustes de la práctica'
                 when 'ciclos' then 'Cambió qué ciclos se ven o sus nombres'
                 when 'vocabulario' then 'Cambió en qué cursos sale Vocabulario o su candado'
                 else 'Guardó cambios' end,
    case when p_clave = 'vocabulario' then p_valor else '{}'::jsonb end);
end $$;

-- ===== Permiso «yape» =====
-- yape_admin (de 159-yape-borrar-rechazadas.sql, 1 chequeo/s)
create or replace function public.yape_admin()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare aj public.yape_ajustes;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  select * into aj from public.yape_ajustes where id = 1;
  return jsonb_build_object(
    'ajustes', jsonb_build_object('secreto', aj.secreto, 'auto', aj.auto, 'espera', aj.espera, 'tope', aj.tope, 'tope_dia', aj.tope_dia,
      'wsp_tel', aj.wsp_tel, 'wsp', coalesce(aj.wsp_key, '') <> '',
      'tg', coalesce(aj.tg_token, '') <> '' and coalesce(aj.tg_chat, '') <> '', 'pausa', nullif(trim(coalesce(aj.pausa, '')), ''), 'ia', aj.ia,
      'ia_hoy', (select count(*) from public.yape_recargas r where r.lectura is not null and r.creado > now() - interval '1 day'),
      'ultimo', (select max(v.recibido) from public.yape_avisos v)),
    'cuenta', jsonb_build_object('rechazadas', (select count(*) from public.yape_recargas r where r.estado = 'rechazada' and not r.oculta),
      'revision', (select count(*) from public.yape_recargas r where r.estado = 'revision'),
      'esperando', (select count(*) from public.yape_recargas r where r.estado = 'esperando'),
      'solas', (select count(*) from public.yape_recargas r where r.como in ('confianza', 'ia') and r.estado = 'aprobada' and r.creado > now() - interval '7 days')),
    'recargas', coalesce((select jsonb_agg(jsonb_build_object(
        'id', r.id, 'estado', r.estado, 'como', r.como, 'monto', r.monto, 'diamantes', r.diamantes, 'codigo', r.codigo,
        'captura', r.captura, 'nota', r.nota, 'motivo', r.motivo, 'creado', r.creado, 'resuelto', r.resuelto,
        'plan', r.plan, 'detalle', public.yape_que(r), 'prueba', r.prueba is not null,
        'vence', (select a.vence from public.accesos_id a where a.id = r.acceso), 'quitado', (select a.quitado from public.accesos_id a where a.id = r.acceso),
        'limite', r.limite, 'usuario', r.usuario, 'lectura', r.lectura, 'ia_pend', r.ia_pend,
        'apodo', (select coalesce(nullif(trim(p.apodo), ''), p.nombre) from public.perfiles p where p.id = r.usuario),
        'email', (select u.email from auth.users u where u.id = r.usuario),
        'jid', (select j.codigo from public.jugador_id j where j.usuario = r.usuario),
        'aviso', (select v.texto from public.yape_avisos v where v.id = r.aviso))
      order by (r.estado = 'revision') desc, r.creado desc)
      from (select * from public.yape_recargas x where not x.oculta order by x.creado desc limit 80) r), '[]'::jsonb),
    'avisos', coalesce((select jsonb_agg(jsonb_build_object('id', v.id, 'texto', v.texto, 'monto', v.monto, 'codigo', v.codigo, 'recibido', v.recibido, 'recarga', v.recarga) order by v.recibido desc)
      from (select * from public.yape_avisos x order by x.recibido desc limit 30) v), '[]'::jsonb));
end $$;
-- yape_admin_alumno (de 158-yape-admin-registra.sql, 1 chequeo/s)
create or replace function public.yape_admin_alumno(p_jid integer)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare u uuid;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  select j.usuario into u from public.jugador_id j where j.codigo = p_jid;
  if u is null then return null; end if;
  return jsonb_build_object('usuario', u,
    'apodo', (select coalesce(nullif(trim(p.apodo), ''), p.nombre) from public.perfiles p where p.id = u),
    'email', (select x.email from auth.users x where x.id = u));
end $$;
-- yape_admin_buscar (de 173-yape-buscar.sql, 1 chequeo/s)
create or replace function public.yape_admin_buscar(p_q text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare q text := lower(trim(coalesce(p_q, ''))); n bigint; pat text;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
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
-- yape_admin_mes (de 172-yape-por-mes.sql, 1 chequeo/s)
create or replace function public.yape_admin_mes(p_mes text)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare ini timestamptz; fin timestamptz;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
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
-- yape_admin_registrar (de 158-yape-admin-registra.sql, 1 chequeo/s)
create or replace function public.yape_admin_registrar(p jsonb)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  u uuid; pp record; m numeric; d integer; nuevo bigint; mi numeric;
  cod text := regexp_replace(coalesce(p ->> 'codigo', ''), '\D', '', 'g');
  cap text := nullif(trim(coalesce(p ->> 'captura', '')), '');
  nota text := left(nullif(trim(coalesce(p ->> 'nota', '')), ''), 200);
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  if coalesce(p ->> 'jid', '') !~ '^\d{5}$' then raise exception 'yape_id'; end if;
  select j.usuario into u from public.jugador_id j where j.codigo = (p ->> 'jid')::integer;
  if u is null then raise exception 'yape_id'; end if;
  if cod <> '' and cod !~ '^\d{3}$' then raise exception 'yape_codigo'; end if;
  if cap is not null and cap !~ ('^' || auth.uid()::text || '/') then raise exception 'yape_captura'; end if;
  begin mi := nullif(replace(coalesce(p ->> 'monto', ''), ',', '.'), '')::numeric; exception when others then raise exception 'yape_monto'; end;
  if mi is not null and (mi <= 0 or mi > 1000) then raise exception 'yape_monto'; end if;

  if p ->> 'tipo' = 'diamantes' then
    select x.monto, x.diamantes into m, d from public.yape_paquete((p ->> 'paquete')::integer) x;
    if m is null then raise exception 'yape_paquete'; end if;
    insert into public.yape_recargas (usuario, paquete, monto, diamantes, codigo, captura, nota)
    values (u, (p ->> 'paquete')::integer, coalesce(mi, m), d, cod, cap, coalesce(nota, 'Registrada por el admin')) returning id into nuevo;
  else
    select * into pp from public.yape_plan_precio(p ->> 'plan', p ->> 'periodo', p ->> 'area');
    if pp.monto is null then raise exception 'yape_plan'; end if;
    insert into public.yape_recargas (usuario, paquete, monto, diamantes, codigo, captura, plan, periodo, producto, dias, detalle, limite, nota)
    values (u, -1, coalesce(mi, pp.monto), 0, cod, cap, p ->> 'plan', p ->> 'periodo', pp.producto, pp.dias, pp.detalle,
            case when p ->> 'plan' = 'descarga' then substring(p ->> 'periodo' from 2)::integer end,
            coalesce(nota, 'Registrada por el admin')) returning id into nuevo;
  end if;
  perform public.yape_acreditar(nuevo, 'admin', null);
  update public.yape_recargas set avisado = true where id = nuevo;   -- no hace falta avisarte a ti mismo
  return jsonb_build_object('id', nuevo);
end $$;
-- yape_borrar (de 159-yape-borrar-rechazadas.sql, 1 chequeo/s)
create or replace function public.yape_borrar(p_ids bigint[])
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare caps text[]; n integer;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  with x as (
    select r.id, r.captura from public.yape_recargas r
     where r.id = any (coalesce(p_ids, '{}')) and r.estado = 'rechazada' and not r.oculta for update),
  u as (update public.yape_recargas r set oculta = true, captura = null from x where r.id = x.id returning x.captura)
  select array_agg(u.captura) filter (where u.captura is not null), count(*) into caps, n from u;
  return jsonb_build_object('borradas', coalesce(n, 0), 'capturas', to_jsonb(coalesce(caps, '{}')));
end $$;
-- yape_config (de 155-yape-lectura-ia.sql, 1 chequeo/s)
create or replace function public.yape_config(p jsonb)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  update public.yape_ajustes set
    auto = coalesce((p ->> 'auto')::boolean, auto),
    ia = coalesce((p ->> 'ia')::boolean, ia),
    espera = greatest(2, least(120, coalesce((p ->> 'espera')::integer, espera))),
    tope = greatest(0, least(100, coalesce((p ->> 'tope')::numeric, tope))),
    tope_dia = greatest(0, least(500, coalesce((p ->> 'tope_dia')::numeric, tope_dia))),
    wsp_tel = coalesce(nullif(regexp_replace(p ->> 'wsp_tel', '[^0-9+]', '', 'g'), ''), wsp_tel),
    wsp_key = case when p ? 'wsp_key' then nullif(trim(p ->> 'wsp_key'), '') else wsp_key end,
    tg_token = case when p ? 'tg_token' then nullif(trim(p ->> 'tg_token'), '') else tg_token end,
    tg_chat = case when p ? 'tg_chat' then nullif(trim(p ->> 'tg_chat'), '') else tg_chat end,
    secreto = case when (p ->> 'nueva_clave')::boolean then replace(gen_random_uuid()::text, '-', '') else secreto end
  where id = 1;
  if (p ->> 'probar')::boolean then perform public.yape_wsp('Modo Cachimbo: prueba de avisos de Yape. Si lees esto, ya te llegan los avisos.'); end if;
  return public.yape_admin();
end $$;
-- yape_pausa_poner (de 151-panel-imprevistos.sql, 1 chequeo/s)
create or replace function public.yape_pausa_poner(p_texto text)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare t text := nullif(left(trim(coalesce(p_texto, '')), 200), '');
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  update public.yape_ajustes set pausa = t where id = 1;
  perform public.anotar('Recargas Yape', case when t is null then 'Abrió las compras con Yape' else 'Pausó las compras con Yape' end, jsonb_build_object('texto', t));
  return t;
end $$;
-- yape_resolver (de 142-yape-semiauto.sql, 1 chequeo/s)
create or replace function public.yape_resolver(p_id bigint, p_aprobar boolean, p_nota text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare r public.yape_recargas;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  select * into r from public.yape_recargas x where x.id = p_id;
  if r.id is null then raise exception 'No existe esa recarga.'; end if;
  if p_aprobar then
    if r.estado = 'aprobada' then raise exception 'Esa recarga ya fue aprobada.'; end if;
    perform public.yape_acreditar(p_id, 'admin', null);
  elsif r.estado = 'aprobada' then
    perform public.yape_quitar(p_id, nullif(left(trim(coalesce(p_nota, '')), 140), ''));
  else
    update public.yape_recargas set estado = 'rechazada', como = 'admin', resuelto = now(),
      nota = coalesce(nullif(left(trim(coalesce(p_nota, '')), 140), ''), 'No llegó el pago.') where id = p_id;
  end if;
  return jsonb_build_object('ok', true);
end $$;
-- accesos_compensar (de 151-panel-imprevistos.sql, 1 chequeo/s)
create or replace function public.accesos_compensar(p_dias integer, p_solo_yape boolean default false)
returns integer language plpgsql volatile security definer set search_path = '' as $$
declare hoy text := to_char((now() at time zone 'America/Lima')::date, 'YYYY-MM-DD'); n integer;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  if p_dias is null or p_dias < 1 or p_dias > 60 then raise exception 'Días: de 1 a 60'; end if;
  update public.accesos_id a set vence = to_char(a.vence::date + p_dias, 'YYYY-MM-DD')
   where a.quitado is null and a.vence ~ '^\d{4}-\d{2}-\d{2}$' and a.vence >= hoy
     and (not coalesce(p_solo_yape, false) or exists (select 1 from public.yape_recargas r where r.acceso = a.id and r.estado = 'aprobada'));
  get diagnostics n = row_count;
  perform public.anotar('Recargas Yape', 'Compensó ' || p_dias || ' días a ' || n || ' accesos', jsonb_build_object('dias', p_dias, 'solo_yape', p_solo_yape));
  return n;
end $$;
-- diamantes_codigos_admin (de 144-diamantes-codigos.sql, 1 chequeo/s)
create or replace function public.diamantes_codigos_admin()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  return coalesce((select jsonb_agg(x order by x.creado desc) from (
    select d.codigo, d.diamantes, d.nota, d.creado, d.usado,
      (select coalesce(nullif(trim(p.apodo), ''), p.nombre) from public.perfiles p where p.id = d.usado_por) as apodo,
      (select j.codigo from public.jugador_id j where j.usuario = d.usado_por) as jid
    from public.diamantes_codigos d order by d.creado desc limit 100) x), '[]'::jsonb);
end $$;
-- diamantes_codigos_borrar (de 144-diamantes-codigos.sql, 1 chequeo/s)
create or replace function public.diamantes_codigos_borrar(p_codigo text)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  delete from public.diamantes_codigos where codigo = upper(trim(p_codigo)) and usado is null;
end $$;
-- diamantes_codigos_crear (de 144-diamantes-codigos.sql, 1 chequeo/s)
create or replace function public.diamantes_codigos_crear(p_diamantes integer, p_cuantos integer default 1, p_nota text default null)
returns setof text language plpgsql volatile security definer set search_path = '' as $$
declare a text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; c text; k int; i int;
begin
  if not (public.es_admin() or public.puede('yape')) then raise exception 'no autorizado'; end if;
  if p_diamantes is null or p_diamantes < 1 or p_diamantes > 100000 then raise exception 'Cantidad de diamantes no válida.'; end if;
  if p_cuantos is null or p_cuantos < 1 or p_cuantos > 50 then raise exception 'Puedes crear de 1 a 50 códigos a la vez.'; end if;
  for k in 1 .. p_cuantos loop
    loop
      c := 'DIA-';
      for i in 1 .. 8 loop
        c := c || substr(a, 1 + floor(random() * length(a))::int, 1);
        if i = 4 then c := c || '-'; end if;
      end loop;
      begin
        insert into public.diamantes_codigos (codigo, diamantes, nota) values (c, p_diamantes, nullif(left(trim(p_nota), 80), ''));
        exit;
      exception when unique_violation then null;
      end;
    end loop;
    return next c;
  end loop;
end $$;

-- ===== Permiso «referidos» =====
-- referidos_admin (de 192-referidos-panel.sql, 1 chequeo/s)
create or replace function public.referidos_admin()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('referidos')) then raise exception 'Solo admin'; end if;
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
-- referidos_ajustes_guardar (de 192-referidos-panel.sql, 1 chequeo/s)
create or replace function public.referidos_ajustes_guardar(p_activo boolean, p_ciclo text, p_maximo integer)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('referidos')) then raise exception 'Solo admin'; end if;
  if coalesce(trim(p_ciclo), '') = '' then raise exception 'Falta el ciclo'; end if;
  update public.referidos_ajustes set activo = coalesce(p_activo, activo), ciclo = left(trim(p_ciclo), 20),
         maximo = greatest(1, least(20, coalesce(p_maximo, maximo)))
   where id = 1;
end $$;
-- referido_anular (de 191-referidos.sql, 1 chequeo/s)
create or replace function public.referido_anular(p_invitado uuid, p_nota text default null)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare rf public.referidos;
begin
  if not (public.es_admin() or public.puede('referidos')) then raise exception 'Solo admin'; end if;
  select * into rf from public.referidos where invitado = p_invitado for update;
  if rf.invitado is null then return; end if;
  if rf.acc_anf is not null then update public.accesos_id set quitado = now() where id = rf.acc_anf and quitado is null; end if;
  update public.referidos set estado = 'anulado', nota = coalesce(p_nota, 'Anulado en el Panel') where invitado = p_invitado;
end $$;

-- ===== Permiso «clanes» =====
-- admin_clan_cerrar (de 89-clanes-guerras.sql, 1 chequeo/s)
create or replace function public.admin_clan_cerrar(p_clan bigint)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('clanes')) then raise exception 'no autorizado'; end if;
  update public.clan_guerras set estado = 'cancelada' where (clan_a = p_clan or clan_b = p_clan) and estado in ('pendiente', 'activa');
  delete from public.clan_miembros where clan = p_clan;
  update public.clanes set cerrado = true where id = p_clan;
  return jsonb_build_object('ok', true);
end $$;
-- admin_clan_crear (de 89-clanes-guerras.sql, 1 chequeo/s)
create or replace function public.admin_clan_crear(p_nombre text, p_tag text, p_forma text, p_simbolo text, p_color text, p_lider integer)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare u uuid := public.usuario_de_codigo(p_lider); c public.clanes;
begin
  if not (public.es_admin() or public.puede('clanes')) then raise exception 'no autorizado'; end if;
  if u is null then raise exception 'lider_no_existe'; end if;
  if exists (select 1 from public.clan_miembros where usuario = u) then raise exception 'lider_en_clan'; end if;
  if char_length(trim(coalesce(p_nombre, ''))) not between 3 and 24 then raise exception 'nombre_largo'; end if;
  if upper(coalesce(p_tag, '')) !~ '^[A-Z0-9]{2,5}$' then raise exception 'tag_mal'; end if;
  if exists (select 1 from public.clanes where lower(nombre) = lower(trim(p_nombre)) and not cerrado) then raise exception 'nombre_usado'; end if;
  insert into public.clanes (nombre, tag, codigo, forma, simbolo, color, oficial)
  values (trim(p_nombre), upper(p_tag), public.clan_codigo_nuevo(), coalesce(p_forma, 'corona'), coalesce(p_simbolo, 'buho'), upper(coalesce(p_color, '#FFC800')), true)
  returning * into c;
  insert into public.clan_miembros (usuario, clan, rol) values (u, c.id, 'lider');
  return jsonb_build_object('id', c.id, 'codigo', c.codigo);
end $$;
-- admin_clan_editar (de 89-clanes-guerras.sql, 1 chequeo/s)
create or replace function public.admin_clan_editar(p_clan bigint, p_nombre text, p_tag text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('clanes')) then raise exception 'no autorizado'; end if;
  if char_length(trim(coalesce(p_nombre, ''))) not between 3 and 24 then raise exception 'nombre_largo'; end if;
  if upper(coalesce(p_tag, '')) !~ '^[A-Z0-9]{2,5}$' then raise exception 'tag_mal'; end if;
  if exists (select 1 from public.clanes where lower(nombre) = lower(trim(p_nombre)) and not cerrado and id <> p_clan) then raise exception 'nombre_usado'; end if;
  update public.clanes set nombre = trim(p_nombre), tag = upper(p_tag) where id = p_clan;
  return jsonb_build_object('ok', true);
end $$;
-- admin_clan_miembros (de 89-clanes-guerras.sql, 1 chequeo/s)
create or replace function public.admin_clan_miembros(p_clan bigint)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('clanes')) then raise exception 'no autorizado'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('apodo', public.duelo_apodo(m.usuario), 'id', public.jugador_codigo(m.usuario), 'rol', m.rol,
      'email', (select u.email from auth.users u where u.id = m.usuario),
      'xp', coalesce((select x.xp from public.xp_semana x where x.usuario = m.usuario and x.semana = public.cz_lunes()), 0)) order by (m.rol = 'lider') desc, (m.rol = 'sub') desc, m.unido)
    from public.clan_miembros m where m.clan = p_clan), '[]'::jsonb);
end $$;
-- admin_clan_oficial (de 89-clanes-guerras.sql, 1 chequeo/s)
create or replace function public.admin_clan_oficial(p_clan bigint, p_si boolean)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('clanes')) then raise exception 'no autorizado'; end if;
  update public.clanes set oficial = coalesce(p_si, false) where id = p_clan;
  return jsonb_build_object('ok', true);
end $$;
-- admin_clanes (de 89-clanes-guerras.sql, 1 chequeo/s)
create or replace function public.admin_clanes()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('clanes')) then raise exception 'no autorizado'; end if;
  perform public.clan_guerras_tick();
  return jsonb_build_object(
    'clanes', coalesce((select jsonb_agg(x order by x.feo desc, x.xp desc, x.creado desc) from (
      select k.id, k.nombre, k.tag, k.codigo, k.forma, k.simbolo, k.color, k.oficial, k.creado,
        (select count(*) from public.clan_miembros m where m.clan = k.id) as miembros,
        public.clan_xp_semana(k.id) as xp, public.clan_victorias(k.id) as victorias,
        public.clan_nombre_feo(k.nombre) or public.clan_nombre_feo(k.tag) as feo,
        k.creado > now() - interval '48 hours' as nuevo,
        (select public.duelo_apodo(m.usuario) from public.clan_miembros m where m.clan = k.id and m.rol = 'lider' limit 1) as lider,
        (select u.email from public.clan_miembros m join auth.users u on u.id = m.usuario where m.clan = k.id and m.rol = 'lider' limit 1) as lider_email,
        (select public.jugador_codigo(m.usuario) from public.clan_miembros m where m.clan = k.id and m.rol = 'lider' limit 1) as lider_id,
        exists (select 1 from public.clan_guerras gg where (gg.clan_a = k.id or gg.clan_b = k.id) and gg.estado = 'activa') as en_guerra
      from public.clanes k where not k.cerrado) x), '[]'::jsonb),
    'alumnos', (select count(*) from public.clan_miembros),
    'guerras_semana', (select count(*) from public.clan_guerras where estado in ('activa', 'terminada') and inicio >= public.cz_lunes())
  );
end $$;
-- guerra_admin_anular (de 138-guerra-reanudar-xp-repite.sql, 1 chequeo/s)
create or replace function public.guerra_admin_anular(p_id bigint)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare g public.guerra_partidas;
begin
  if not (public.es_admin() or public.puede('clanes')) then raise exception 'no autorizado'; end if;
  select * into g from public.guerra_partidas where id = p_id for update;
  if g.id is null then raise exception 'No existe esa partida'; end if;
  update public.guerra_partidas set puntos = 0, correctas = 0, anulada = true where id = g.id;
  perform public.anotar('Clanes', 'Anuló una partida de la guerra (ID ' || public.jugador_codigo(g.usuario) || ', ' || g.puntos || ' pts)',
    jsonb_build_object('partida', g.id, 'jugador', public.jugador_codigo(g.usuario), 'puntos', g.puntos, 'ronda', g.ronda));
end $$;
-- guerra_admin_partidas (de 138-guerra-reanudar-xp-repite.sql, 1 chequeo/s)
create or replace function public.guerra_admin_partidas(p_temp integer default null, p_lim integer default 60)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare t integer := coalesce(p_temp, greatest(1, public.guerra_temp_de(public.guerra_hoy())));
begin
  if not (public.es_admin() or public.puede('clanes')) then raise exception 'no autorizado'; end if;
  return jsonb_build_object('temporada', t, 'partidas', coalesce((
    select jsonb_agg(x order by (x ->> 'puntos')::integer desc, (x ->> 'id')::bigint desc) from (
      select jsonb_build_object('id', g.id, 'jugador', public.jugador_codigo(g.usuario), 'apodo', public.duelo_apodo(g.usuario),
             'clan', (select k.nombre from public.clanes k where k.id = g.clan), 'ronda', public.guerra_ronda_n(g.ronda), 'fecha', g.ronda,
             'puntos', g.puntos, 'correctas', g.correctas, 'combo', g.combo, 'anulada', g.anulada,
             'segundos', round(extract(epoch from g.termino - g.empezo))) as x
        from public.guerra_partidas g
       where g.temporada = t and g.termino is not null and (g.puntos > 0 or g.anulada)
       order by g.puntos desc, g.id desc
       limit least(greatest(coalesce(p_lim, 60), 1), 300)) z), '[]'::jsonb));
end $$;

-- ===== Permiso «musica» =====
-- musica_admin (de 180-musica-canciones.sql, 1 chequeo/s)
create or replace function public.musica_admin()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('musica')) then raise exception 'no autorizado'; end if;
  return jsonb_build_object(
    'modo', coalesce((select a.valor #>> '{}' from public.ajustes a where a.clave = 'musica'), 'beta'),
    'listas', coalesce((select jsonb_agg(to_jsonb(l) order by l.orden, l.creado) from public.musica_listas l), '[]'::jsonb),
    'canciones', coalesce((select jsonb_agg(to_jsonb(c) order by c.orden, c.creado) from public.musica_canciones c), '[]'::jsonb));
end $$;
-- musica_cancion_borrar (de 180-musica-canciones.sql, 1 chequeo/s)
create or replace function public.musica_cancion_borrar(p_id uuid)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare v_arch text;
begin
  if not (public.es_admin() or public.puede('musica')) then raise exception 'no autorizado'; end if;
  delete from public.musica_canciones where id = p_id returning archivo into v_arch;
  perform public.anotar('Música', 'Borró una canción');
  return v_arch;   -- el panel borra el archivo del bucket
end $$;
-- musica_cancion_guardar (de 180-musica-canciones.sql, 1 chequeo/s)
create or replace function public.musica_cancion_guardar(p jsonb)
returns uuid language plpgsql volatile security definer set search_path = '' as $$
declare v_id uuid := nullif(p ->> 'id', '')::uuid; v_arch text := p ->> 'archivo';
begin
  if not (public.es_admin() or public.puede('musica')) then raise exception 'no autorizado'; end if;
  if v_arch is not null and v_arch !~ '^https://[a-z0-9.-]+/storage/v1/object/public/musica/[A-Za-z0-9/_.-]+$' then raise exception 'archivo no válido'; end if;
  if v_id is null then
    if v_arch is null then raise exception 'falta el archivo'; end if;
    insert into public.musica_canciones (lista, titulo, artista, archivo, duracion, portada, letra, activa, orden)
    values ((p ->> 'lista')::uuid, trim(p ->> 'titulo'), coalesce(nullif(trim(p ->> 'artista'), ''), 'Modo Cachimbo'), v_arch,
            coalesce((p ->> 'duracion')::int, 0), coalesce(nullif(p ->> 'portada', ''), 'buho:0'), coalesce(p ->> 'letra', ''),
            coalesce((p ->> 'activa')::boolean, true),
            coalesce((p ->> 'orden')::int, (select coalesce(max(orden), 0) + 1 from public.musica_canciones where lista = (p ->> 'lista')::uuid)))
    returning id into v_id;
  else
    update public.musica_canciones set
      lista = coalesce((p ->> 'lista')::uuid, lista), titulo = coalesce(trim(p ->> 'titulo'), titulo),
      artista = coalesce(nullif(trim(p ->> 'artista'), ''), artista), archivo = coalesce(v_arch, archivo),
      duracion = coalesce((p ->> 'duracion')::int, duracion), portada = coalesce(nullif(p ->> 'portada', ''), portada),
      letra = coalesce(p ->> 'letra', letra), activa = coalesce((p ->> 'activa')::boolean, activa),
      orden = coalesce((p ->> 'orden')::int, orden)
    where id = v_id;
  end if;
  perform public.anotar('Música', 'Guardó la canción ' || coalesce(p ->> 'titulo', ''));
  return v_id;
end $$;
-- musica_lista_borrar (de 180-musica-canciones.sql, 1 chequeo/s)
create or replace function public.musica_lista_borrar(p_id uuid)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('musica')) then raise exception 'no autorizado'; end if;
  delete from public.musica_listas where id = p_id;
  perform public.anotar('Música', 'Borró una lista');
end $$;
-- musica_lista_guardar (de 180-musica-canciones.sql, 1 chequeo/s)
create or replace function public.musica_lista_guardar(p jsonb)
returns uuid language plpgsql volatile security definer set search_path = '' as $$
declare v_id uuid := nullif(p ->> 'id', '')::uuid;
begin
  if not (public.es_admin() or public.puede('musica')) then raise exception 'no autorizado'; end if;
  if v_id is null then
    insert into public.musica_listas (nombre, descripcion, portada, visible, orden)
    values (trim(p ->> 'nombre'), coalesce(p ->> 'descripcion', ''), coalesce(nullif(p ->> 'portada', ''), 'buho:0'),
            coalesce(p ->> 'visible', 'oculta'), coalesce((p ->> 'orden')::int, (select coalesce(max(orden), 0) + 1 from public.musica_listas)))
    returning id into v_id;
  else
    update public.musica_listas set
      nombre = coalesce(trim(p ->> 'nombre'), nombre), descripcion = coalesce(p ->> 'descripcion', descripcion),
      portada = coalesce(nullif(p ->> 'portada', ''), portada), visible = coalesce(p ->> 'visible', visible),
      orden = coalesce((p ->> 'orden')::int, orden)
    where id = v_id;
  end if;
  perform public.anotar('Música', 'Guardó la lista ' || coalesce(p ->> 'nombre', ''));
  return v_id;
end $$;

-- ===== Permiso «anuncios» =====
-- activar_anuncio (de 84-anuncios.sql, 1 chequeo/s)
create or replace function public.activar_anuncio(p_id bigint, p_activo boolean)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('anuncios')) then raise exception 'no autorizado'; end if;
  update public.anuncios set activo = p_activo where id = p_id;
end $$;
-- anuncios_admin (de 84-anuncios.sql, 1 chequeo/s)
create or replace function public.anuncios_admin()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('anuncios')) then raise exception 'no autorizado'; end if;
  return coalesce((select jsonb_agg(to_jsonb(a) || jsonb_build_object(
      'vistas', (select count(*) from public.anuncio_evento e where e.anuncio = a.id and e.visto),
      'clics', (select count(*) from public.anuncio_evento e where e.anuncio = a.id and e.clic),
      'alumnos', (select count(distinct e.usuario) from public.anuncio_evento e where e.anuncio = a.id),
      'hoy', (select count(*) from public.anuncio_evento e where e.anuncio = a.id and e.visto
                and e.dia = (now() at time zone 'America/Lima')::date)
    ) order by a.creado desc) from public.anuncios a), '[]');
end $$;
-- borrar_anuncio (de 84-anuncios.sql, 1 chequeo/s)
create or replace function public.borrar_anuncio(p_id bigint)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('anuncios')) then raise exception 'no autorizado'; end if;
  delete from public.anuncios where id = p_id;
end $$;
-- guardar_anuncio (de 85-anuncios-segmento.sql, 1 chequeo/s)
create or replace function public.guardar_anuncio(p jsonb)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  v_id    bigint := nullif(p ->> 'id', '')::bigint;
  v_tit   text := left(trim(coalesce(p ->> 'titulo', '')), 80);
  v_img   text := trim(coalesce(p ->> 'img', ''));
  v_link  text := nullif(trim(coalesce(p ->> 'link', '')), '');
  v_tipo  text := coalesce(p ->> 'tipo', 'propio');
  v_anun  text := nullif(left(trim(coalesce(p ->> 'anunciante', '')), 60), '');
  v_seg   jsonb := public.anuncio_segmento_limpio(p -> 'segmento');
  v_tope  int := nullif(p ->> 'tope', '')::int;
begin
  if not (public.es_admin() or public.puede('anuncios')) then raise exception 'no autorizado'; end if;
  if v_tit = '' then raise exception 'falta el nombre'; end if;
  if v_img !~ '^https://[a-z0-9.-]+/storage/v1/object/public/anuncios/[A-Za-z0-9/_.-]+$' then raise exception 'imagen no válida'; end if;
  if v_link is not null and v_link !~ '^https://[^\s<>"]+$' then raise exception 'el link debe empezar con https://'; end if;
  if v_tipo = 'patrocinado' and v_anun is null then raise exception 'falta el nombre de la academia'; end if;
  if v_tope is not null and v_tope < 1 then v_tope := null; end if;
  if v_id is null then
    insert into public.anuncios (titulo, tipo, anunciante, img, link, boton, icono, desde, hasta, frecuencia, publico, activo, segmento, tope)
    values (v_tit, v_tipo, v_anun, v_img, v_link, nullif(left(trim(coalesce(p ->> 'boton', '')), 30), ''),
            coalesce(p ->> 'icono', 'web'), (p ->> 'desde')::date, (p ->> 'hasta')::date,
            coalesce(p ->> 'frecuencia', 'dia'), coalesce(p ->> 'publico', 'todos'), coalesce((p ->> 'activo')::boolean, true), v_seg, v_tope)
    returning id into v_id;
  else
    update public.anuncios set titulo = v_tit, tipo = v_tipo, anunciante = v_anun, img = v_img, link = v_link,
      boton = nullif(left(trim(coalesce(p ->> 'boton', '')), 30), ''), icono = coalesce(p ->> 'icono', 'web'),
      desde = (p ->> 'desde')::date, hasta = (p ->> 'hasta')::date, frecuencia = coalesce(p ->> 'frecuencia', 'dia'),
      publico = coalesce(p ->> 'publico', 'todos'), activo = coalesce((p ->> 'activo')::boolean, true),
      segmento = v_seg, tope = v_tope
    where id = v_id;
    if not found then raise exception 'ese anuncio ya no existe'; end if;
  end if;
  return jsonb_build_object('id', v_id);
end $$;

-- ===== Permiso «planes» =====
-- cupon_borrar (de 169-cupones.sql, 1 chequeo/s)
create or replace function public.cupon_borrar(p_codigo text)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('planes')) then raise exception 'no autorizado'; end if;
  delete from public.cupones where codigo = upper(trim(coalesce(p_codigo, '')));
end $$;
-- cupon_guardar (de 169-cupones.sql, 1 chequeo/s)
create or replace function public.cupon_guardar(p jsonb)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare k text := upper(trim(coalesce(p ->> 'codigo', ''))); pl text[];
begin
  if not (public.es_admin() or public.puede('planes')) then raise exception 'no autorizado'; end if;
  if k !~ '^[A-Z0-9_-]{3,20}$' then raise exception 'cupon_codigo'; end if;
  if coalesce(p ->> 'pct', '') !~ '^\d+(\.\d+)?$' or (p ->> 'pct')::numeric <= 0 or (p ->> 'pct')::numeric > 90 then raise exception 'cupon_pct'; end if;
  select array_agg(x) into pl from jsonb_array_elements_text(case when jsonb_typeof(p -> 'planes') = 'array' then p -> 'planes' else '[]'::jsonb end) x
   where x in ('area', 'total', 'descarga');
  insert into public.cupones (codigo, pct, vence, max_usos, uno_por_alumno, planes, activo, nota)
  values (k, (p ->> 'pct')::numeric, nullif(p ->> 'vence', '')::date,
          case when coalesce(p ->> 'max_usos', '') ~ '^\d+$' and (p ->> 'max_usos')::integer > 0 then (p ->> 'max_usos')::integer end,
          coalesce((p ->> 'uno_por_alumno')::boolean, true), pl, coalesce((p ->> 'activo')::boolean, true), left(nullif(trim(p ->> 'nota'), ''), 120))
  on conflict (codigo) do update set pct = excluded.pct, vence = excluded.vence, max_usos = excluded.max_usos,
    uno_por_alumno = excluded.uno_por_alumno, planes = excluded.planes, activo = excluded.activo, nota = excluded.nota;
  return jsonb_build_object('ok', true, 'codigo', k);
end $$;
-- cupones_admin (de 169-cupones.sql, 1 chequeo/s)
create or replace function public.cupones_admin()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('planes')) then raise exception 'no autorizado'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'codigo', c.codigo, 'pct', c.pct, 'vence', c.vence, 'max_usos', c.max_usos, 'uno_por_alumno', c.uno_por_alumno,
      'planes', to_jsonb(coalesce(c.planes, '{}'::text[])), 'activo', c.activo, 'nota', c.nota, 'creado', c.creado,
      'usos', (select count(*) from public.yape_recargas r where r.cupon = c.codigo and r.estado <> 'rechazada'),
      'aprobadas', (select count(*) from public.yape_recargas r where r.cupon = c.codigo and r.estado = 'aprobada'),
      'soles', (select coalesce(sum(r.monto), 0) from public.yape_recargas r where r.cupon = c.codigo and r.estado = 'aprobada'))
    order by c.activo desc, c.creado desc) from public.cupones c), '[]'::jsonb);
end $$;

-- ===== Permiso «subir» =====
-- avance_cfg_guardar (de 82-avance-ciclo.sql, 1 chequeo/s)
create or replace function public.avance_cfg_guardar(p_ciclo text, p_semana int, p_semanas int)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not (public.es_admin() or public.puede('subir')) then raise exception 'Solo el administrador'; end if;
  insert into public.ajustes (clave, valor)
  values ('avance', jsonb_build_object('ciclo', p_ciclo, 'semana', greatest(1, least(p_semana, 30)), 'semanas', greatest(1, least(p_semanas, 30))))
  on conflict (clave) do update set valor = excluded.valor;
end $$;
