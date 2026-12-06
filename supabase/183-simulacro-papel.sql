-- Modo Cachimbo · Simulacros descargados en papel (para el botón Escanear)
-- ---------------------------------------------------------
-- En «Mis simulacros» → Ver, el PDF del simulacro se descarga con la
-- referencia 'simulacro/<id>/papel' (assets/descarga-pdf.js · pedir_descarga).
-- Esta función devuelve los id de los simulacros del alumno que ya
-- descargó así, para mostrarles el botón «Escanear» (simulacro.html).
-- La tabla descargas no tiene políticas de lectura: se lee solo por aquí.

create or replace function public.sims_en_papel()
returns table (simulacro uuid) language sql stable security definer set search_path = '' as $$
  select distinct s.id
  from public.descargas d
  join public.simulacros s
    on s.usuario = d.usuario
   and d.ref = 'simulacro/' || s.id::text || '/papel'
  where d.usuario = auth.uid() and d.tipo = 'simulacro';
$$;
revoke all on function public.sims_en_papel() from public, anon;
grant execute on function public.sims_en_papel() to authenticated;
