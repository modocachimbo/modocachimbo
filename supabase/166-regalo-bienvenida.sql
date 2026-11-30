-- =========================================================
-- Modo Cachimbo · Regalo de bienvenida: 1 día de Doble XP + 100 diamantes
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo
-- este archivo → Run. Se puede volver a correr sin problema.
--
--   · Al completar sus datos por primera vez (pantalla «Completa tus
--     datos» del inicio, assets/datos-nuevo.js) el alumno NUEVO recibe
--     24 horas de Doble XP (igual que la tarjeta de la tienda) y
--     100 diamantes para la tienda (movimiento en diamantes_mov).
--   · Solo cuentas creadas hace 7 días o menos, y una sola vez por cuenta.
--   · Solo si su perfil ya tiene nombre, apodo, carrera y modalidad.
-- =========================================================

create table if not exists public.regalo_bienvenida (
  usuario uuid primary key references auth.users (id) on delete cascade,
  creado  timestamptz not null default now()
);
alter table public.regalo_bienvenida enable row level security;
-- Sin políticas: solo se entra por la función de abajo.

create or replace function public.regalo_bienvenida()
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  p   public.perfiles;
  alta timestamptz;
begin
  if uid is null then raise exception 'sin sesión'; end if;
  select created_at into alta from auth.users where id = uid;
  if alta is null or alta < now() - interval '7 days' then
    return jsonb_build_object('ok', false, 'motivo', 'no_es_nuevo');
  end if;
  select * into p from public.perfiles where id = uid;
  if p.id is null or coalesce(trim(p.nombre), '') = '' or coalesce(trim(p.apodo), '') = ''
     or coalesce(trim(p.carrera), '') = '' or coalesce(trim(p.modalidad), '') = '' then
    return jsonb_build_object('ok', false, 'motivo', 'faltan_datos');
  end if;
  insert into public.regalo_bienvenida (usuario) values (uid) on conflict do nothing;
  if not found then return jsonb_build_object('ok', false, 'motivo', 'ya_recibido'); end if;
  perform public.cz_estado(uid);   -- crea su fila de corazones si aún no existe
  update public.corazones
     set doble_xp_hasta = greatest(coalesce(doble_xp_hasta, now()), now()) + interval '1 day', actualizado = now()
   where usuario = uid;
  insert into public.diamantes_mov (usuario, cantidad, motivo) values (uid, 100, 'Regalo de bienvenida');
  return jsonb_build_object('ok', true, 'horas', 24, 'diamantes', 100);
end $$;
revoke all on function public.regalo_bienvenida() from public, anon;
grant execute on function public.regalo_bienvenida() to authenticated;
