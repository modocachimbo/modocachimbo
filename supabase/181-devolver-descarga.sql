-- =========================================================
-- 181 · Descargas PDF: si el PDF no se pudo armar, se devuelve el cupo
-- pedir_descarga (supabase/53) cuenta la descarga ANTES de armar el PDF
-- (el N.º único va impreso en cada hoja). Si después el navegador falla
-- (p. ej. «Tainted canvases may not be exported»), assets/descarga-pdf.js
-- llama a devolver_descarga con ese N.º y deja de contar para hoy.
-- · Solo el mismo alumno, solo una descarga de los últimos 15 minutos.
-- · Máximo 3 devoluciones por día (para que no se use como truco).
-- · No se borra: pasa a descargas_fallidas (se ve qué falló y en qué equipo).
-- Necesita antes supabase/53-descargas-pdf.sql.
-- =========================================================

create table if not exists public.descargas_fallidas (
  id      bigint primary key,
  num     text not null,
  usuario uuid not null references auth.users (id) on delete cascade,
  email   text,
  apodo   text,
  tipo    text not null,
  ref     text,
  titulo  text,
  equipo  text,
  creado  timestamptz not null,
  fallo   timestamptz not null default now(),
  motivo  text
);
create index if not exists descargas_fallidas_usuario on public.descargas_fallidas (usuario, fallo desc);
alter table public.descargas_fallidas enable row level security;   -- sin políticas: solo las funciones

create or replace function public.devolver_descarga(p_num text, p_motivo text default null)
returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  hoy timestamptz := ((now() at time zone 'America/Lima')::date)::timestamp at time zone 'America/Lima';
  d public.descargas;
begin
  if uid is null then return jsonb_build_object('ok', false); end if;
  perform pg_advisory_xact_lock(hashtext('descarga:' || uid::text));
  select * into d from public.descargas x
  where x.num = p_num and x.usuario = uid and x.creado >= now() - interval '15 minutes';
  if not found then return jsonb_build_object('ok', false); end if;
  if (select count(*) from public.descargas_fallidas f where f.usuario = uid and f.fallo >= hoy) >= 3 then
    return jsonb_build_object('ok', false, 'motivo', 'limite'); end if;
  insert into public.descargas_fallidas (id, num, usuario, email, apodo, tipo, ref, titulo, equipo, creado, motivo)
  values (d.id, d.num, d.usuario, d.email, d.apodo, d.tipo, d.ref, d.titulo, d.equipo, d.creado, left(p_motivo, 300));
  delete from public.descargas x where x.id = d.id;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.devolver_descarga(text, text) from public, anon;
grant execute on function public.devolver_descarga(text, text) to authenticated;
