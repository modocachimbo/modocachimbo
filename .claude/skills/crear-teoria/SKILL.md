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
2. **Material.** Si mandó pizarra, diapositiva o resumen, **esa es la base** (orden, nivel y estilo) y los libros solo completan. Si no mandó, no esperes: usa los libros de academia en texto. Lee `MAPA-LIBROS.md`, luego el `INDICE.md` del libro y solo el capítulo del tema. Están en `/mnt/project-files/libros-texto/` (en el proyecto) o en su PC, `D:\BIOLOGÍA\libros academia 2000\text`. En cursos con fórmulas ese texto falla: mira la imagen de la página.
   - Los libros traen errores (fechas, nombres, cifras). Corrígelos y dile cuáles.
   - Preguntas reales: `<curso>/libros/data`, `seminarios/data` y `examenes/` del repositorio.
3. Lee `referencias/formato.md` y el ejemplo que más se parezca:
   - `ejemplos/biologia-lipidos.txt`: el modelo más completo y aprobado
   - `ejemplos/historia-poblamiento.txt`: cursos de Sociales (8 partes, con listas ilustradas, rutas y líneas de tiempo)
   - `ejemplos/otros-cursos.txt`: Física, Trigonometría, Literatura, Geografía

## Pasos
1. **Plan corto.** Partes, qué lleva lámina y qué va en texto. En Letras y Sociales son 8 partes por lo general (de 5 a 12, según el tema); en Ciencias, las que pida el material. Título: el nombre completo que tiene el tema en Libros. Enséñale el plan y espera su visto bueno si el tema es nuevo; si ya pidió avanzar con todo el curso, sigue sin preguntar tema por tema.
2. **Escribe el texto** con las reglas de abajo.
3. **Dibujos que falten** (solo con repositorio): `referencias/dibujos.md`.
4. **Arma y revisa:** `node <skill>/scripts/armar.js <repo> <curso> <codigo> "<Título>" <texto.txt> [ciclo tema]`. Valida, escribe `<curso>/teoria/<codigo>.json`, actualiza `index.json` y, si das ciclo y número de tema, lo enlaza en Libros. Corrige hasta que diga 0 errores.
5. **Captura** en claro y oscuro, PC, tablet horizontal y celular: `node <skill>/scripts/captura.js <repo> <curso> <codigo> <parte> <salida>` (necesita Playwright). Mírala antes de mandarla.
6. **Muéstrale las capturas y espera su «súbelo».** Pocas: las partes en PC, una de tablet y una de celular. Dile también qué datos del libro corregiste y qué claves cambiaste. Nunca publiques sin su «súbelo»: ni push a `main`, ni unir un PR. Si tiene varios temas o cursos en revisión, confirma a cuál se refiere.
7. Al publicar: actualiza `MAPA.md` en el mismo commit si creaste un archivo o cambió lo que hace, y sube el número `?v=` de cada JS que tocaste donde se carga. Antes de unir, trae `main`: otros hilos cambian esas mismas líneas, así que quédate con un número mayor que ambos y revisa que ningún nombre de lámina se repita. Si cambiaste `teoria.html`, revisa también el PDF (`assets/teoria-pdf.js` copia sus estilos). Al final recuérdale: Panel → Web → Mantenimiento → «Recargar a todos».

## Cómo se ordena cada parte
Definición → mapa (solo en la parte 1) → concepto con su lámina → características en viñetas con figura al lado → tabla o comparación → `[OJO]` → caso o dato curioso → preguntas (la web las junta al final y salen de una en una).

## Reglas de ella (no las cambies)
- **Termina cada idea donde empieza.** No repartas un tema en dos sitios ni lo repitas: nada de mapa más tabla con lo mismo. Los ejemplos de una clasificación van dentro de cada grupo.
- **Lámina y texto de lo mismo van en un solo bloque:** `[CONCEPTO]` y debajo `[LÁMINA] nombre`, sin título.
- **Ilustra solo donde ayuda.** Datos, características y cuadros van como texto. Pero un bloque de puras viñetas se ve vacío: **toda lista lleva su `[FIGURA]`** justo debajo y saldrá al lado, mejor una `tira` con un dibujo por viñeta.
- **Definición en párrafo; lo demás en viñetas de una línea.** Lo clave entre `==…==`. Subviñetas con `--`.
- **Nivel preuniversitario completo:** ni muy básico ni de universidad, pero con todo lo necesario para responder un examen de admisión. En teorías, obras, organizadores y redes, pon autor o creador y año.
- **Título de la parte 1 = nombre del tema** («El Tahuantinsuyo»). Los demás, cortos y directos («Economía colonial»), no frases como «Lo que se sabe hoy…».
- **Cada tipo en su propia card.** Si el tema trae varios tipos importantes, cada uno lleva su `[CONCEPTO]` (autor, año, características, uso) y debajo su `[FIGURA]`. Solo los poco usados van juntos en una tabla.
- **Verifica en la web lo dudoso, no todo.** Compruébalo en una fuente seria (INEI, IGN, ANA, ministerios, universidades, Britannica) y entrega el dato con su enlace; no lo dejes «de memoria». Si no se confirma, quítalo.
- **Terminología correcta y sencilla.** También la leen estudiantes de medicina: usa el nombre propio del curso (en Biología, «cadena lateral» o «grupo R», no «radical R») y acláralo en pocas palabras la primera vez: «eritrocito (glóbulo rojo)». Sin tecnicismos de más. Antes de mandar la muestra, repasa todos los términos.
- **Biomoléculas:** siempre explica e ilustra la formación del enlace, justo después de los componentes, y debajo lo contrario. Ya están: glucosídico (condensación e hidrólisis), éster (esterificación y saponificación), peptídico y fosfodiéster (condensación e hidrólisis).
- **Ahorra espacio: la teoría se imprime.** Listas largas (10 aminoácidos) van en un `[COMPARA]` compacto, con la abreviatura entre paréntesis.
- **Sin nemotecnias:** no uses tarjetas de `[NEMOTECNIA]`, ni `[TRUCO]` con siglas para memorizar; ocupan espacio y repiten contenido. Si una guardaba un dato útil, pásalo a una tabla o viñeta. Solo si ella pide una, va en una línea debajo del cuadro («**Nemo aa esenciales:** ==frase==»).
- **Un ejemplo en cada punto que lo necesite:** cada regla, tipo o uso lleva su oración o caso corto: `- regla > ejemplo` (sale debajo, con su color), columna «Ejemplo» en las tablas y `Nombre | detalle > ejemplo` en las láminas en zigzag. Si se comparan usos (tú/tu), un ejemplo para cada uno. No lo pongas si la viñeta ya es un ejemplo.
- **Ejemplo resuelto con dibujo que avanza, solo donde haga falta.** En cada `[EJEMPLO]` pregúntate si el alumno necesita **ver** algo para entenderlo: una posición (casilla, tabla, mapa), un conteo, un orden, un cambio o un movimiento. Si es así, ponle un dibujo animado con la línea `DIBUJO:`, que avanza con cada «Ver paso». Si el paso es puro cálculo (reemplazar en una fórmula, convertir unidades), déjalo sin dibujo, porque distrae. Al enseñar la muestra, di qué ejemplos llevan dibujo y por qué. Cómo se hace: `referencias/dibujos.md`, «Ejemplos con dibujo por pasos».
- **Casos y datos curiosos** de la vida real, mejor del Perú. Verifica lo médico en una fuente seria (NIDDK, Manual MSD) antes de escribirlo.
- **Preguntas por parte:** 3 a 5 básicas (el `[ENGANCHE]` y cada línea de `[VF]` cuentan), 2 con `NIVEL: intermedio` y 2 con `NIVEL: avanzado`. Usa las de exámenes pasados con `FUENTE: CPU 2025-I`; **nunca inventes una fuente**. Si la pregunta es tuya, no pongas FUENTE. Reparte las claves entre A, B, C, D y E.
- **Clave segura o no va.** Si una pregunta de examen no trae clave oficial, o la suya es dudosa, no la uses: crea otra propia, sin FUENTE, con respuesta comprobada. Revisa además las claves de las preguntas del tema en Libros y dile cada una que corregirías; cámbialas con su visto bueno.
- **Claves y datos de un enunciado** (A–E, I–V, 1–5) se escriben seguidos en la misma línea: la web los pone debajo, en cuadros.
- **Temas de lectura:** un texto desarrollado con todo identificado y preguntas `[ABIERTA]`.
- **Personajes con foto.** Si una ficha, línea de tiempo o concepto presenta a un autor, pon su foto (`FOTO:`), solo con licencia libre (Wikimedia Commons). El crédito va en la línea `FOTO:` pero **no se muestra** en la teoría; si la licencia es CC BY o CC BY-SA, agrega al autor en `creditos.html`. Si no hay foto libre, elige otro autor que sí la tenga; si ese es imprescindible, déjalo sin foto. Wikimedia limita las descargas: baja pocas, de una en una y a 500 px.
- **Láminas de varias partes en zigzag** (`[LÁMINA: zigzag]`): una card por parte. Las que forman un solo dibujo quedan enteras.
- **Tablas a todo el ancho y de 3 columnas como máximo**, sin palabras cortadas en celular. Títulos de `[COMPARA]` de unas 14 letras. `[MAPA]` con 4 ramas como máximo si los títulos son largos. Nunca pongas una `[FIGURA]` después de una tabla: la encoge y deja un hueco. Ponla junto a la definición o a unas viñetas.
- **Dibujos con mucho detalle desde el primer intento:** cada viñeta con su escena, fondo, personas completas y objetos (`referencias/dibujos.md`). Los simples los hizo rehacer.
- **Dibujo proporcional al texto.** El zigzag elige solo su tamaño en PC según el texto (`claseZz` en teoria.html): 3 partes van en fila, texto corto dos por fila, texto largo una por fila con dibujo chico.
- **Listas con dibujo sin espacio vacío.** Una `tira` de 2 a 6 viñetas cortas, sin « > ejemplo», sale sola en tarjetas de 2 o 3 columnas con número, título y color (`.vi.tira.corta` en teoria.html). El título es el primer `==resaltado==` de la viñeta: que sea corto (`- ==Nómadas==: se movían…`).
- **Mezcla formas: el ojo se cansa de un solo patrón.** En una misma parte no repitas la misma forma dos veces seguidas. Alterna tarjetas de color, `[FIGURA: fila]`, `[FIGURA: ruta]`, `[FIGURA: cuadro]`, tabla con mapa al lado, `[LÍNEA: fila]` y láminas a lo ancho o a un costado (`[LÁMINA: izquierda]` / `derecha`). Máximo dos láminas a todo lo ancho por parte; las de 4 o 5 partes van a un costado.
- **Optimiza el espacio en todo el tema, no solo donde ella lo señale.** Antes de mandar la muestra, mira las partes completas en PC y busca huecos: listas de palabras sueltas (pasan a línea de tiempo), un párrafo corto junto a un mapa (pasa a tabla), columnas disparejas y tarjetas más altas que su dibujo.
- **Dibujos finos** (2026-12-25, Química): nada de letras ni líneas gordas. Letras en peso 700 y tamaño moderado, trazos delgados. Copia `fino()` y `chico()` de `assets/laminas/qui-materia-atomo.js`.
- **Fórmulas** (2026-12-25, Química): de un solo color, negro en modo claro y blanco en oscuro; en fila, con su nombre o uso debajo, y «Donde» en una línea.
- **Matemática** (2026-12-28; modelo: `algebra/teoria/alg-exponentes.json`): lo propio es solo el formato de las ecuaciones; lo demás va igual que en los otros cursos. Propiedades en `[LEYES]`, nunca en viñetas; la expresión de un `[EJEMPLO]` o pregunta va entre `$$…$$`, en su propia línea; errores comunes en una `[TABLA]` con columnas `Mal | Bien | Por qué` (✗ y ✓ antes de cada ecuación: la web pinta ✗ en rojo y ✓ en verde). Una ecuación nunca se parte en dos líneas: baja la explicación, no ella (la web ya lo hace; pon el razonamiento completo dentro de un solo `$…$`). Dibujos con `assets/laminas/mat-kit.js`. Comprueba con cálculo cada respuesta. Todo ejemplo resuelto va animado: cada paso repite la ecuación completa y lo que cambia baja y se transforma (piezas `\va{…}` en `referencias/formato.md`).
- **Rótulos y líneas finos.** Las letras de un dibujo se ven del tamaño del texto, nunca más grandes, y las líneas que señalan, delgadas. La web ya lo hace en PC y tablet con `L()` (`referencias/dibujos.md`, Rótulos); mide otros textos del dibujo en la captura.
- **Ningún dibujo tapa letras.** Compruébalo en la captura.
- **Escribe con tus palabras.** No copies párrafos de libros.
- Si su material tiene un error o algo dudoso, dilo y propone la corrección; no lo cambies callado.

## Bloques que mejor van por curso
| Cursos | Bloques |
|---|---|
| Biología, Anatomía | LÁMINA, MAPA, TABLA, CASO |
| Química, Física | LÁMINA, FÓRMULA, EJEMPLO, LABORATORIO |
| Álgebra, Aritmética, Geometría, Trigonometría, Estadística | LEYES, FÓRMULA, EJEMPLO (2 o más por parte), PASOS, GRÁFICO, TABLA |
| Raz. Verbal, Lenguaje, Literatura | TEXTO, COMPARA, FICHA, MAPA |
| Historias, Geografía, Economía, Ciudadanía | LÍNEA, CAUSAS, FICHA, MAPA, FIGURA |
| Psicología, Filosofía | FICHA, COMPARA, LÍNEA, CASO |

Carpetas de curso: algebra, anatomia, aritmetica, biologia, ciudadania, economia, estadistica, filosofia, fisica, geografia, geometria, historia-peru, historia-universal, lenguaje, literatura, psicologia, quimica, raz-verbal, trigonometria.

Código del tema: prefijo del curso y nombre corto, en minúsculas y con guiones (`bio-glucidos-lipidos`, `hp-poblamiento`). Si el tema junta dos (Glúcidos y lípidos), van en el mismo texto, cada uno con `[TEMA] Nombre` antes de sus partes. Para agregar uno a una teoría que ya existe, parte del campo `texto` de su JSON y no borres lo que hay.

## Revisión final
- [ ] `armar.js` da 0 errores
- [ ] Fechas, fórmulas, cifras y claves comprobadas; lo dudoso, con su fuente
- [ ] Claves del tema en Libros revisadas
- [ ] Dibujos con fondo, detalle y nadie flotando; toda lista con su figura
- [ ] Términos revisados uno por uno: correctos y con aclaración corta
- [ ] Sin nemotecnias y con ejemplo en cada regla, tipo o uso
- [ ] Ejemplos resueltos: con dibujo por pasos donde hay algo que ver, sin dibujo donde es puro cálculo
- [ ] Nada repetido ni partido en dos sitios
- [ ] Preguntas de los tres niveles, con claves repartidas
- [ ] Capturas vistas en claro y oscuro (PC, tablet y celular), y el PDF, sin letras tapadas ni cortadas
- [ ] Ella dijo «súbelo» antes de publicar
- [ ] Si dio una regla nueva, quedó escrita en este skill
