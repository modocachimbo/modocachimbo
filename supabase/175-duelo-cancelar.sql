-- =========================================================
-- Modo Cachimbo · Duelo: botón «Cancelar duelo» (termina para todos)
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
-- Necesita 136 (sala de clan: cierre del duelo).
--
--   · Cualquier jugador que está en el duelo puede cancelarlo (por si se
--     congela o alguien se fue). Pide confirmación en la página.
--   · El duelo se cierra ya para todos, como si se acabara el tiempo: queda
--     con los puntos de ese momento y todos pasan a la pantalla final.
--   · Los demás ven «Fulano canceló el duelo».
-- =========================================================

alter table public.duelos add column if not exists cancelado timestamptz;
alter table public.duelos add column if not exists cancelado_por uuid references auth.users (id) on delete set null;

create or replace function public.cancelar_duelo(p_codigo text)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare uid uuid := auth.uid(); d public.duelos;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  select * into d from public.duelos x where x.codigo = upper(trim(coalesce(p_codigo, ''))) for update;
  if d.id is null then raise exception 'No existe ese duelo.'; end if;
  if not exists (select 1 from public.duelo_jugadas j where j.duelo = d.id and j.usuario = uid) and d.creador <> uid then
    raise exception 'Solo los que están en el duelo pueden cancelarlo.';
  end if;
  if d.cancelado is not null then return jsonb_build_object('ok', true, 'ya', true); end if;
  update public.duelos x set
    empieza = coalesce(x.empieza, (select min(j.inicio) from public.duelo_jugadas j where j.duelo = d.id), now()),
    cierre = least(coalesce(x.cierre, now()), now()),
    cancelado = now(), cancelado_por = uid
  where x.id = d.id;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.cancelar_duelo(text) from public, anon;
grant execute on function public.cancelar_duelo(text) to authenticated;

-- El sondeo de cierre también avisa si alguien canceló
create or replace function public.duelo_cierre(p_codigo text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('cierre', d.cierre, 'ahora', now(),
    'cancelado', d.cancelado is not null,
    'por', case when d.cancelado_por is not null then public.duelo_apodo(d.cancelado_por) end,
    'yo', d.cancelado_por = auth.uid(),
    'terminaron', (select count(*) from public.duelo_jugadas j where j.duelo = d.id and j.terminado is not null),
    'total', (select count(*) from public.duelo_jugadas j where j.duelo = d.id))
  from public.duelos d where d.codigo = upper(trim(coalesce(p_codigo, '')));
$$;
revoke all on function public.duelo_cierre(text) from public, anon;
grant execute on function public.duelo_cierre(text) to authenticated;
