-- 220 · Clave de los PDF de teoría ya armados (libro a dos columnas).
-- Cómo usarlo: Supabase → SQL Editor → New query → pega todo → Run. Se puede correr dos veces.
-- Necesita 53 y 211. No borra nada.
--   · Los PDF están cifrados en la web (<curso>/teoria/pdf/*.bin). Esta función da la clave de UN tema
--     solo al alumno que registró esa descarga (su N.º) y que sigue teniendo el paquete.
--   · El secreto NO va aquí, porque este archivo es público: se guarda con la línea que Claude entrega aparte.
--   · Mientras no se corra, la web entrega el PDF de teoría de siempre.

create table if not exists public.teoria_secreto (
  uno     boolean primary key default true check (uno),
  secreto text not null
);
alter table public.teoria_secreto enable row level security;   -- sin políticas: solo la función
revoke all on table public.teoria_secreto from public, anon, authenticated;

create or replace function public.clave_teoria(p_num text)
returns text language plpgsql stable security definer set search_path = '' as $$
declare v_ref text; e jsonb; s text;
begin
  if auth.uid() is null then return null; end if;
  select d.ref into v_ref from public.descargas d
   where d.num = p_num and d.usuario = auth.uid() and d.tipo = 'teoria';
  if v_ref is null then return null; end if;
  e := public.descargas_estado();
  if coalesce((e ->> 'bloqueado')::boolean, false) or not coalesce((e ->> 'acceso')::boolean, false) then return null; end if;
  select t.secreto into s from public.teoria_secreto t;
  if s is null then return null; end if;
  return encode(sha256(convert_to(s || ':' || v_ref || ':' || s, 'UTF8')), 'hex');
end $$;
revoke all on function public.clave_teoria(text) from public, anon;
grant execute on function public.clave_teoria(text) to authenticated;

select 'Clave de los PDF de teoría' as cambio, 'listo' as estado;
