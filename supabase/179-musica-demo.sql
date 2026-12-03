-- =========================================================
-- 179 · Música para estudiar (reproductor flotante, assets/musica.js)
-- Interruptor propio, aparte del Arcade. Se cambia en
-- Panel → Influencers → «Música para estudiar»:
--   'beta'    → solo admin + influencers (demo)
--   'todos'   → todos los alumnos con sesión
--   'apagado' → nadie (ni el admin)
-- A mano: update public.ajustes set valor = '"todos"' where clave = 'musica';
-- =========================================================
insert into public.ajustes (clave, valor) values ('musica', '"beta"'::jsonb)
on conflict (clave) do nothing;

create or replace function public.musica_acceso()
returns boolean language sql stable security definer set search_path = '' as $$
  select case coalesce((select a.valor #>> '{}' from public.ajustes a where a.clave = 'musica'), 'beta')
    when 'todos' then true
    when 'apagado' then false
    else public.es_admin()
      or exists (select 1 from public.grupo_miembro g where g.usuario = auth.uid() and g.grupo = 'influencer')
  end;
$$;
revoke all on function public.musica_acceso() from public, anon;
grant execute on function public.musica_acceso() to authenticated;
