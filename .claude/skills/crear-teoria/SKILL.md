---
name: crear-teoria
description: Crea o mejora la teoría ilustrada de un tema de Modo Cachimbo (19 cursos, admisión UNJFSC). Úsala cuando pidan teoría, resumen, láminas, ejemplos o preguntas de un tema, o manden una pizarra o diapositiva.
---
# Crear teoría de Modo Cachimbo

Modo Cachimbo (modocachimbo.com) prepara para el examen de admisión de la UNJFSC. La teoría se escribe en un **texto con marcas** (`[PARTE]`, `[CONCEPTO]`, `[LÁMINA]`…) que la web convierte en pantallas, y también en el PDF.

Habla en español, claro y corto. La dueña cuida el gasto de tokens: lee solo lo necesario y manda pocas capturas.

## Antes de empezar
1. Mira si tienes el repositorio `modocachimbo/modocachimbo` (carpeta con `teoria.html` y `assets/teoria.js`).
   - **Con repositorio:** trabaja desde la última versión de `main` y lee `MAPA.md` primero. Puede haber cambios hechos desde otra cuenta.
   - **Sin repositorio:** entrega solo el texto `.txt`. Ella lo pega en Panel → Teoría, que marca los errores. Usa solo láminas y figuras que ya existen (lista en `referencias/formato.md`).
2. Pide el tema y su material si no lo mandó: pizarra, diapositiva o resumen. **Su material es la base** (orden, nivel y estilo). Los libros solo completan. Si no tiene, usa el temario preuniversitario completo.
3. Lee `referencias/formato.md` y el ejemplo que más se parezca:
   - `ejemplos/biologia-lipidos.txt`: el modelo más completo y aprobado
   - `ejemplos/historia-poblamiento.txt`: cursos de Sociales
   - `ejemplos/otros-cursos.txt`: Física, Trigonometría, Literatura, Geografía

## Pasos
1. **Plan corto.** Partes (4 a 6), qué lleva lámina y qué va en texto. Enséñaselo y espera su visto bueno si el tema es nuevo.
2. **Escribe el texto** con las reglas de abajo.
3. **Dibujos que falten** (solo con repositorio): `referencias/dibujos.md`.
4. **Arma y revisa:** `node <skill>/scripts/armar.js <repo> <curso> <codigo> "<Título>" <texto.txt> [ciclo tema]`. Valida, escribe `<curso>/teoria/<codigo>.json`, actualiza `index.json` y, si das ciclo y número de tema, lo enlaza en Libros. Corrige hasta que diga 0 errores.
5. **Captura** en claro y oscuro, PC y celular: `node <skill>/scripts/captura.js <repo> <curso> <codigo> <parte> <salida>` (necesita Playwright). Mírala antes de mandarla.
6. **Muéstrale la imagen y espera su «súbelo».** Nunca publiques sin eso: ni push a `main`, ni unir un PR.
7. Al publicar: actualiza `MAPA.md` en el mismo commit si creaste un archivo o cambió lo que hace, y sube el número `?v=` de cada JS que tocaste donde se carga.

## Cómo se ordena cada parte
Definición → mapa (solo en la parte 1) → concepto con su lámina → características en viñetas con figura al lado → tabla o comparación → `[OJO]` → caso o dato curioso → preguntas (la web las junta al final y salen de una en una).

## Reglas de ella (no las cambies)
- **Termina cada idea donde empieza.** No repartas un tema en dos sitios ni lo repitas: nada de mapa más tabla con lo mismo. Los ejemplos de una clasificación van dentro de cada grupo.
- **Lámina y texto de lo mismo van en un solo bloque:** `[CONCEPTO]` y debajo `[LÁMINA] nombre`, sin título.
- **Ilustra solo donde ayuda.** Datos, características y cuadros van como texto. Pero un bloque de puras viñetas se ve vacío: ponle una `[FIGURA]` justo debajo y saldrá al lado.
- **Definición en párrafo; lo demás en viñetas de una línea.** Lo clave entre `==…==`. Subviñetas con `--`.
- **Nivel preuniversitario completo:** ni muy básico ni de universidad.
- **Terminología correcta y sencilla.** También la leen estudiantes de medicina: usa el nombre propio del curso (en Biología, «cadena lateral» o «grupo R», no «radical R») y acláralo en pocas palabras la primera vez: «eritrocito (glóbulo rojo)». Sin tecnicismos de más. Antes de mandar la muestra, repasa todos los términos.
- **Biomoléculas:** siempre explica e ilustra la formación del enlace, justo después de los componentes, y debajo lo contrario. Ya están: glucosídico (condensación e hidrólisis), éster (esterificación y saponificación), peptídico y fosfodiéster (condensación e hidrólisis).
- **Ahorra espacio: la teoría se imprime.** Listas largas (10 aminoácidos) van en un `[COMPARA]` compacto, con la abreviatura entre paréntesis.
- **Sin nemotecnias:** no uses tarjetas de `[NEMOTECNIA]`, ni `[TRUCO]` con siglas para memorizar; ocupan espacio y repiten contenido. Si una guardaba un dato útil, pásalo a una tabla o viñeta. Solo si ella pide una, va en una línea debajo del cuadro («**Nemo aa esenciales:** ==frase==»).
- **Un ejemplo en cada punto que lo necesite:** cada regla, tipo o uso lleva su oración o caso corto: `- regla > ejemplo` (sale debajo, con su color), columna «Ejemplo» en las tablas y `Nombre | detalle > ejemplo` en las láminas en zigzag. Si se comparan usos (tú/tu), un ejemplo para cada uno. No lo pongas si la viñeta ya es un ejemplo.
- **Casos y datos curiosos** de la vida real, mejor del Perú. Verifica lo médico en una fuente seria (NIDDK, Manual MSD) antes de escribirlo.
- **Preguntas por parte:** 3 a 5 básicas (el `[ENGANCHE]` y cada línea de `[VF]` cuentan), 2 con `NIVEL: intermedio` y 2 con `NIVEL: avanzado`. Usa las de exámenes pasados con `FUENTE: CPU 2025-I`; **nunca inventes una fuente**. Si la pregunta es tuya, no pongas FUENTE. Reparte las claves entre A, B, C, D y E.
- **Personajes con foto.** Si una ficha, línea de tiempo o concepto presenta a un autor, pon su foto (`FOTO:`), solo con licencia libre (Wikimedia Commons). El crédito va en la línea `FOTO:` pero **no se muestra** en la teoría; si la licencia es CC BY o CC BY-SA, agrega al autor en `creditos.html`. Si no hay, déjalo sin foto.
- **Láminas de varias partes en zigzag** (`[LÁMINA: zigzag]`): una card por parte. Las que forman un solo dibujo quedan enteras.
- **Tablas a todo el ancho.** Nunca pongas una `[FIGURA]` después de una tabla: la encoge y deja un hueco. Ponla junto a la definición o a unas viñetas.
- **Dibujo proporcional al texto.** El zigzag elige solo su tamaño en PC según el texto (`claseZz` en teoria.html): 3 partes van en fila, texto corto dos por fila, texto largo una por fila con dibujo chico.
- **Listas con dibujo sin espacio vacío.** Una `tira` de 2 a 6 viñetas cortas, sin « > ejemplo», sale sola en tarjetas de 2 o 3 columnas con número, título y color (`.vi.tira.corta` en teoria.html). El título es el primer `==resaltado==` de la viñeta: que sea corto (`- ==Nómadas==: se movían…`).
- **Mezcla formas: el ojo se cansa de un solo patrón.** En una misma parte no repitas la misma forma dos veces seguidas. Alterna tarjetas de color, `[FIGURA: fila]`, `[FIGURA: ruta]`, `[FIGURA: cuadro]`, tabla con mapa al lado, `[LÍNEA: fila]` y láminas a lo ancho o a un costado (`[LÁMINA: izquierda]` / `derecha`). Máximo dos láminas a todo lo ancho por parte; las de 4 o 5 partes van a un costado.
- **Optimiza el espacio en todo el tema, no solo donde ella lo señale.** Antes de mandar la muestra, mira las partes completas en PC y busca huecos: listas de palabras sueltas (pasan a línea de tiempo), un párrafo corto junto a un mapa (pasa a tabla), columnas disparejas y tarjetas más altas que su dibujo.
- **Sin créditos dentro de la teoría.** El crédito va en `FOTO: ruta | crédito` y no se muestra; si la licencia es CC BY o CC BY-SA, agrega a la persona en `creditos.html`.
- **Rótulos y líneas finos.** Las letras de un dibujo se ven del tamaño del texto, nunca más grandes, y las líneas que señalan, delgadas. La web ya lo hace en PC y tablet con `L()` (`referencias/dibujos.md`, Rótulos); mide otros textos del dibujo en la captura.
- **Ningún dibujo tapa letras.** Compruébalo en la captura.
- **Escribe con tus palabras.** No copies párrafos de libros.
- Si su material tiene un error o algo dudoso, dilo y propone la corrección; no lo cambies callado.

## Bloques que mejor van por curso
| Cursos | Bloques |
|---|---|
| Biología, Anatomía | LÁMINA, MAPA, TABLA, CASO |
| Química, Física | LÁMINA, FÓRMULA, EJEMPLO, LABORATORIO |
| Álgebra, Aritmética, Geometría, Trigonometría, Estadística | FÓRMULA, EJEMPLO (2 o más por parte), PASOS, GRÁFICO, TABLA |
| Raz. Verbal, Lenguaje, Literatura | TEXTO, COMPARA, FICHA, MAPA |
| Historias, Geografía, Economía, Ciudadanía | LÍNEA, CAUSAS, FICHA, MAPA, FIGURA |
| Psicología, Filosofía | FICHA, COMPARA, LÍNEA, CASO |

Carpetas de curso: algebra, anatomia, aritmetica, biologia, ciudadania, economia, estadistica, filosofia, fisica, geografia, geometria, historia-peru, historia-universal, lenguaje, literatura, psicologia, quimica, raz-verbal, trigonometria.

Código del tema: prefijo del curso y nombre corto, en minúsculas y con guiones (`bio-glucidos-lipidos`, `hp-poblamiento`). Si el tema junta dos (Glúcidos y lípidos), van en el mismo texto, cada uno con `[TEMA] Nombre` antes de sus partes. Para agregar uno a una teoría que ya existe, parte del campo `texto` de su JSON y no borres lo que hay.

## Revisión final
- [ ] `armar.js` da 0 errores
- [ ] Fechas, fórmulas, cifras y claves comprobadas una por una
- [ ] Términos revisados uno por uno: correctos y con aclaración corta
- [ ] Sin nemotecnias y con ejemplo en cada regla, tipo o uso
- [ ] Nada repetido ni partido en dos sitios
- [ ] Preguntas de los tres niveles, con claves repartidas
- [ ] Capturas vistas en claro y oscuro, sin letras tapadas
- [ ] Ella dijo «súbelo» antes de publicar
