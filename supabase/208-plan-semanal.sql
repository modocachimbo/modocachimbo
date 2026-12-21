-- 208 · Plan por 1 semana (periodo 'semanal', 7 días) para Amatista y Leyenda: para los alumnos que pagan poco a poco.
--       Precio de fábrica: Amatista S/ 4.90 y Leyenda S/ 8.90 (se cambia en Panel → Web → Planes y precios).
-- Copia de yape_plan_precio de 201 + 'semanal'. Pegar a mano en el SQL Editor de Supabase; se puede correr dos veces.

create or replace function public.yape_plan_precio(p_plan text, p_periodo text, p_area text)
returns table (monto numeric, producto text, dias integer, detalle text, antes numeric)
language plpgsql stable security definer set search_path = '' as $$
declare
  v jsonb := coalesce((select a.valor from public.ajustes a where a.clave = 'planes'), '{}'::jsonb);
  pl jsonb; x text; m numeric; pv jsonb := coalesce(v -> 'preventa', '{}'::jsonb); de jsonb := coalesce(v -> 'descuento', '{}'::jsonb);
  areas text[] := array['matematica', 'ciencia-tecnologia', 'comunicacion', 'ciencias-sociales'];
  nom text[] := array['Matemática', 'Ciencia y Tecnología', 'Comunicación', 'Ciencias Sociales'];
  k integer; nombre text; extra boolean := p_plan = 'descarga'; pct numeric; paq jsonb; n integer; semana boolean := false;
begin
  if not (p_plan in ('area', 'total') or extra) then return; end if;
  if (p_plan in ('area', 'total') and p_periodo not in ('semanal', 'quince', 'mes', 'ciclo')) or (extra and coalesce(p_periodo, '') !~ '^p\d{1,3}$') then return; end if;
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
      when 'area:semanal' then 4.90 when 'total:semanal' then 8.90
      when 'area:quince' then 7.90 when 'total:quince' then 11.90 when 'area:mes' then 12.90 when 'area:ciclo' then 34.90 when 'total:mes' then 19.90 else 49.90 end;
    end if;
  end if;
  if m is null or m <= 0 then return; end if;
  antes := null;
  if p_plan in ('area', 'total') and coalesce(pv ->> 'activa', 'true') = 'true' and coalesce(pv ->> 'pct', '20') ~ '^\d+(\.\d+)?$'
     and (coalesce(pv ->> 'pct', '20'))::numeric between 1 and 90 then
    -- Preventa: % de descuento en Amatista y Leyenda. Precio exacto, sin redondear
    antes := m;
    m := round(m * (100 - (coalesce(pv ->> 'pct', '20'))::numeric) / 100, 2);
    if m <= 0 then m := antes; antes := null; end if;
  else
    -- Oferta: la mayor entre la General y la de Planes (si aplica a este plan/duración, supabase/187) o PDF
    pct := greatest(public.oferta_pct('general'), case when extra then public.oferta_pct('pdf') when public.oferta_aplica(p_plan, p_periodo) then public.oferta_pct('planes') else 0 end);
    -- Precio exacto, sin redondear (5.00 con -50 % → 2.50)
    if pct > 0 then antes := m; m := round(m * (100 - pct) / 100, 2); end if;
  end if;
  dias := case p_periodo when 'ciclo' then 90 when 'quince' then 14 when 'semanal' then 7 else 30 end;
  -- Oferta en Planes con «solo 1 semana» (ofertas.planes.semana): el plan de 2 semanas dura 7 días
  semana := p_periodo = 'quince' and p_plan in ('area', 'total') and coalesce(v -> 'ofertas' -> 'planes' ->> 'semana', 'false') = 'true'
            and public.oferta_aplica(p_plan, p_periodo) and public.oferta_pct('planes') > 0;
  if semana then dias := 7; end if;
  if p_plan = 'area' then
    k := array_position(areas, p_area);
    if k is null then return; end if;
    producto := 'area-' || p_area || ',biblioteca-VIP'; nombre := 'Plan Amatista · ' || nom[k];
  else
    -- Leyenda (Total) trae también las Descargas sin internet
    producto := case p_plan when 'total' then 'TODO-VIP,offline-VIP' else 'descarga-VIP' end;
    nombre := case p_plan when 'total' then 'Plan Leyenda' else 'Descargas PDF' end;
  end if;
  detalle := nombre || ' · ' || case when extra then n || ' al día, 30 días' when p_periodo = 'semanal' then '1 semana' when p_periodo = 'quince' and semana then '1 semana (oferta)' when p_periodo = 'quince' then '2 semanas' when p_periodo = 'mes' then '1 mes' else '3 meses' end;
  monto := round(m, 2);
  return next;
end $$;
revoke all on function public.yape_plan_precio(text, text, text) from public, anon;
grant execute on function public.yape_plan_precio(text, text, text) to authenticated;
