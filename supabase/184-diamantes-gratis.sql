-- =========================================================
-- Modo Cachimbo · Diamantes gratis más justos (propuesta 1) + premio al MVP
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 127, 134, 135, 136 y 137.
--
--   Antes → ahora (por alumno)
--   · Cofres del clan 1–5:        0·0·20·40·80  → 0·0·10·20·40  (hasta 70/semana)
--   · Cofre de guerra por ronda:  Bronce 5 · Plata 10 · Oro 20 · Leyenda 30
--                                 → 3 · 5 · 10 · 15  (2 rondas: hasta 30/semana)
--   · Temporada (puesto del clan): 300/150/80/40 → 150/80/40/20
--   · Top 3 individual: 80/50/30 (igual)
--   · Recompensas personales con Fortuna: 10·15·25·50 (igual)
--   · NUEVO: MVP de la Sala de clan (el que más puntos hizo en el clan
--     ganador) gana 10 diamantes. Hasta 3 premios MVP por día.
--   · Los cofres ya no dan tickets de sala (la sala es gratis desde el 135).
-- =========================================================

-- ---------- Cofres del clan y personales ----------
update public.clan_cofres_cfg set diamantes = v.d from (values (1, 0), (2, 0), (3, 10), (4, 20), (5, 40)) as v(n, d)
  where public.clan_cofres_cfg.n = v.n;
update public.clan_cofres_cfg set tickets = 0 where tickets <> 0;
update public.clan_premios_yo_cfg set tickets = 0 where tickets <> 0;

-- ---------- Cofre de guerra por ronda ----------
create or replace function public.guerra_cofre_premio(n text) returns jsonb language sql immutable as $$
  select case n when 'leyenda' then '{"diamantes":15,"xp":250}' when 'oro' then '{"diamantes":10,"xp":150}'
                when 'plata' then '{"diamantes":5,"xp":100}' else '{"diamantes":3,"xp":50}' end::jsonb;
$$;

create or replace function public.guerra_cerrar(t integer)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare r record; dia integer; xp integer; ray integer; nom text; clanes jsonb := '[]'::jsonb; jug jsonb := '[]'::jsonb; u uuid;
begin
  if t < 1 or public.guerra_hoy() <= public.guerra_inicio(t) + 27 then return; end if;
  perform pg_advisory_xact_lock(hashtext('guerra_cerrar'));
  if exists (select 1 from public.guerra_cierres where temporada = t) then return; end if;

  -- Todos los clanes que jugaron, por puesto
  for r in select x.clan, x.puesto from (
             select g.clan, row_number() over (order by sum(g.puntos) desc, min(g.termino)) as puesto
               from public.guerra_puntos g join public.clanes c on c.id = g.clan and not c.cerrado
              where g.temporada = t and g.termino is not null group by g.clan) x
           order by x.puesto loop
    dia := case r.puesto when 1 then 150 when 2 then 80 when 3 then 40 else 20 end;
    xp  := case r.puesto when 1 then 1000 when 2 then 700 when 3 then 500 else 200 end;
    ray := case r.puesto when 1 then 30 when 2 then 20 when 3 then 15 else 5 end;
    select k.nombre into nom from public.clanes k where k.id = r.clan;
    if r.puesto <= 3 then
      insert into public.guerra_copas (clan, temporada, puesto) values (r.clan, t, r.puesto) on conflict do nothing;
      clanes := clanes || jsonb_build_object('clan', r.clan, 'nombre', nom, 'puesto', r.puesto);
    end if;
    -- A cada miembro que jugó por ese clan esta temporada
    for u in select distinct g.usuario from public.guerra_puntos g where g.temporada = t and g.clan = r.clan and g.termino is not null loop
      perform public.diamantes_dar(u, dia, left('Guerra de clanes T' || t || ': ' || r.puesto || '.° puesto con ' || nom, 80));
      perform public.cz_estado(u);
      insert into public.xp_semana (usuario, semana, xp) values (u, public.cz_lunes(), xp)
      on conflict (usuario, semana) do update set xp = public.xp_semana.xp + excluded.xp;
      update public.corazones set xp_saldo = xp_saldo + xp, actualizado = now() where usuario = u;
      insert into public.lab_rayos (usuario, clave, cantidad) values (u, 'guerra-t' || t, ray) on conflict do nothing;
      insert into public.guerra_premios (usuario, temporada, premio)
      values (u, t, jsonb_build_object('clan_puesto', r.puesto, 'clan', nom, 'diamantes', dia, 'xp', xp, 'rayos', ray))
      on conflict (usuario, temporada) do update set premio = public.guerra_premios.premio || excluded.premio;
    end loop;
    if r.puesto = 1 then
      insert into public.coleccion_mia (usuario, item, origen, mensaje)
      select distinct g.usuario, 'pin-guerra-campeon-t' || t, 'evento', 'Campeones de la Guerra de clanes T' || t
        from public.guerra_puntos g where g.temporada = t and g.clan = r.clan and g.termino is not null
      on conflict do nothing;
    end if;
  end loop;

  -- Top 3 individual
  for r in select x.usuario, x.puesto from (
             select g.usuario, row_number() over (order by sum(g.puntos) desc, min(g.termino)) as puesto
               from public.guerra_puntos g where g.temporada = t and g.termino is not null group by g.usuario) x
           where x.puesto <= 3 loop
    dia := case r.puesto when 1 then 80 when 2 then 50 else 30 end;
    perform public.diamantes_dar(r.usuario, dia, 'Guerra de clanes T' || t || ': ' || r.puesto || '.° individual');
    jug := jug || jsonb_build_object('codigo', public.jugador_codigo(r.usuario), 'apodo', public.duelo_apodo(r.usuario), 'puesto', r.puesto);
    insert into public.guerra_premios (usuario, temporada, premio)
    values (r.usuario, t, jsonb_build_object('ind_puesto', r.puesto, 'ind_diamantes', dia))
    on conflict (usuario, temporada) do update set premio = public.guerra_premios.premio || excluded.premio;
  end loop;

  -- Emblema para todos los que jugaron
  insert into public.coleccion_mia (usuario, item, origen, mensaje)
  select distinct g.usuario, 'pin-guerra-t' || t, 'evento', 'Jugaste la Guerra de clanes T' || t
    from public.guerra_puntos g where g.temporada = t and g.termino is not null
  on conflict do nothing;
  insert into public.guerra_premios (usuario, temporada, premio)
  select distinct g.usuario, t, '{"emblema":true}'::jsonb from public.guerra_puntos g where g.temporada = t and g.termino is not null
  on conflict (usuario, temporada) do update set premio = public.guerra_premios.premio || excluded.premio;

  insert into public.guerra_cierres (temporada, clanes, jugadores) values (t, clanes, jug);
end $$;
revoke all on function public.guerra_cerrar(integer) from public, anon, authenticated;

-- ---------- MVP de la Sala de clan ----------
create table if not exists public.clan_mvp_premios (
  duelo   uuid primary key references public.duelos (id) on delete cascade,
  usuario uuid not null references auth.users (id) on delete cascade,
  diamantes integer not null,
  creado  timestamptz not null default now()
);
create index if not exists clan_mvp_premios_u on public.clan_mvp_premios (usuario, creado);
alter table public.clan_mvp_premios enable row level security;
revoke all on public.clan_mvp_premios from public, anon, authenticated;

-- Paga una sola vez por duelo al MVP del clan ganador (sin empate). Devuelve a quién y cuánto.
create or replace function public.clan_mvp_pagar(d public.duelos, info jsonb)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare ganador bigint; mvp uuid; hoy date := (now() at time zone 'America/Lima')::date; ya record;
begin
  select * into ya from public.clan_mvp_premios p where p.duelo = d.id;
  if found then return jsonb_build_object('usuario', ya.usuario, 'diamantes', ya.diamantes); end if;
  ganador := (info ->> 'ganador')::bigint;
  if ganador is null or not coalesce((info ->> 'listo')::boolean, false) then return null; end if;
  select j.usuario into mvp from public.duelo_jugadas j
   where j.duelo = d.id and j.clan = ganador and coalesce(j.puntos, 0) > 0
   order by j.puntos desc, j.ms asc limit 1;
  if mvp is null then return null; end if;
  perform pg_advisory_xact_lock(hashtext('clan_mvp:' || d.id));
  if exists (select 1 from public.clan_mvp_premios p where p.duelo = d.id) then return null; end if;
  -- Hasta 3 premios MVP por día por alumno
  if (select count(*) from public.clan_mvp_premios p where p.usuario = mvp and (p.creado at time zone 'America/Lima')::date = hoy) >= 3 then
    insert into public.clan_mvp_premios (duelo, usuario, diamantes) values (d.id, mvp, 0);
    return jsonb_build_object('usuario', mvp, 'diamantes', 0);
  end if;
  insert into public.clan_mvp_premios (duelo, usuario, diamantes) values (d.id, mvp, 10);
  perform public.diamantes_dar(mvp, 10, 'MVP de la Sala de clan');
  return jsonb_build_object('usuario', mvp, 'diamantes', 10);
end $$;
revoke all on function public.clan_mvp_pagar(public.duelos, jsonb) from public, anon, authenticated;

-- guerra_duelo_cerrar (copia de 136) + paga al MVP en cualquier horario
create or replace function public.guerra_duelo_cerrar(p_codigo text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare d public.duelos; info jsonb; dia date; hora time; ganador bigint; uid uuid := auth.uid(); mio jsonb; mvp jsonb;
begin
  select * into d from public.duelos x where x.codigo = upper(trim(coalesce(p_codigo, '')));
  if d.id is null or d.clan_a is null or d.clan_b is null or d.empieza is null then return null; end if;
  -- MVP: el que más puntos hizo en el clan ganador gana 10 diamantes (una vez por duelo)
  info := public.duelo_clan_info(d);
  if coalesce((info ->> 'listo')::boolean, false) then mvp := public.clan_mvp_pagar(d, info); end if;
  if mvp is not null then mvp := jsonb_build_object('yo', (mvp ->> 'usuario')::uuid = uid, 'diamantes', (mvp ->> 'diamantes')::integer); end if;
  dia := (d.empieza at time zone 'America/Lima')::date; hora := (d.empieza at time zone 'America/Lima')::time;
  if public.guerra_ronda_n(dia) is null or hora < time '08:00' or hora >= time '20:00' then return jsonb_build_object('cuenta', false, 'listo', coalesce((info ->> 'listo')::boolean, false), 'mvp', mvp); end if;
  if not exists (select 1 from public.guerra_duelos g where g.duelo = d.id) then
    info := public.duelo_clan_info(d);
    if not coalesce((info ->> 'listo')::boolean, false) then return jsonb_build_object('cuenta', true, 'listo', false); end if;
    perform pg_advisory_xact_lock(hashtext('guerra_duelo:' || d.id));
    if not exists (select 1 from public.guerra_duelos g where g.duelo = d.id) then
      ganador := (info ->> 'ganador')::bigint;
      insert into public.guerra_aportes (usuario, clan, temporada, ronda, puntos, duelo, resultado)
      select j.usuario, j.clan, public.guerra_temp_de(dia), dia,
             -- Por pregunta: gana 125 · empate 75 · pierde 50 (40 preguntas: 5 000 · 3 000 · 2 000)
             (case when ganador is null then 75 when j.clan = ganador then 125 else 50 end) * least(d.n, 40), d.id,
             case when ganador is null then 'empate' when j.clan = ganador then 'gana' else 'pierde' end
        from public.duelo_jugadas j
       where j.duelo = d.id and j.clan in (d.clan_a, d.clan_b) and coalesce(j.actual, 0) > 0
         -- Hasta 3 duelos por jugador en cada ronda
         and (select count(*) from public.guerra_aportes a where a.usuario = j.usuario and a.ronda = dia) < 3
      on conflict (duelo, usuario) do nothing;
      insert into public.guerra_duelos (duelo) values (d.id) on conflict do nothing;
    end if;
  end if;
  select jsonb_build_object('puntos', a.puntos, 'resultado', a.resultado) into mio from public.guerra_aportes a where a.duelo = d.id and a.usuario = uid;
  return jsonb_build_object('cuenta', true, 'listo', true, 'mio', mio, 'ronda', public.guerra_ronda_n(dia), 'mvp', mvp);
end $$;
revoke all on function public.guerra_duelo_cerrar(text) from public, anon;
grant execute on function public.guerra_duelo_cerrar(text) to authenticated;
