-- Precios nuevos (2026-12-08). Pegar a mano en el SQL Editor de Supabase DESPUÉS del 186, 187 y 188.
-- Normal (tachado): Amatista 7.90 / 12.90 / 29.90 · Leyenda 14.90 / 24.90 / 62.90 (2 semanas / mensual / 3 meses)
-- Con la Oferta en Planes de 20 % el alumno paga: Amatista 5.90 / 9.90 / 23.90 · Leyenda 11.90 / 19.90 / 49.90

-- 1) Precios normales de Amatista (area) y Leyenda (total)
update public.ajustes a
   set valor = jsonb_set(a.valor, '{planes}', (
     select jsonb_agg(case e ->> 'id'
       when 'area'  then e || '{"quince": 7.90, "mes": 12.90, "ciclo": 29.90}'::jsonb
       when 'total' then e || '{"quince": 14.90, "mes": 24.90, "ciclo": 62.90}'::jsonb
       else e end order by n)
     from jsonb_array_elements(a.valor -> 'planes') with ordinality as t(e, n)))
 where a.clave = 'planes' and jsonb_typeof(a.valor -> 'planes') = 'array';

-- 2) Oferta en Planes: 20 %, para todos los planes y duraciones, sin fecha de fin
update public.ajustes a
   set valor = jsonb_set(a.valor, '{ofertas,planes}',
     coalesce(a.valor -> 'ofertas' -> 'planes', '{}'::jsonb) || '{"activa": true, "pct": 20, "hasta": "", "solo": {"planes": [], "periodos": []}}'::jsonb, true)
 where a.clave = 'planes' and jsonb_typeof(a.valor -> 'ofertas') = 'object';

-- Revisar: debe mostrar los precios nuevos y la oferta activa
select e ->> 'id' as plan, e ->> 'quince' as dos_semanas, e ->> 'mes' as mensual, e ->> 'ciclo' as tres_meses
  from public.ajustes a, jsonb_array_elements(a.valor -> 'planes') e where a.clave = 'planes';
select valor -> 'ofertas' -> 'planes' as oferta_planes, valor -> 'preventa' ->> 'activa' as preventa_activa from public.ajustes where clave = 'planes';
