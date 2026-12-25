# Dibujos nuevos

Todos están en `assets/teoria-laminas.js` (SVG hecho con código, sin imágenes). Busca una lámina parecida y copia su estructura; no leas el archivo entero, es largo.

**Un archivo por tema.** Los dibujos de un tema nuevo van en `assets/laminas/<código>.js` (copia el inicio de `assets/laminas/ana-oseo.js`: saca sus ayudas de `window.MCLamKit`) y sus nombres en `LAM_TEMA` de `assets/teoria.js`. El nombre no debe existir en otro archivo. Al cambiar el dibujo, sube su `v`.


**Física:** los archivos `fis-*.js` usan además `assets/laminas/fis-kit.js` (`window.MCFis`; se carga solo). Copia el inicio de `fis-electrodinamica.js`. Ayudas: `V(x,y,"F")` letra con flechita, `M()` texto de fórmula, `F(x1,y1,x2,y2,color,grosor)` flecha, `cota()`, `pil()` etiqueta, `ejes()` gráfica, `bloque()`, `muelle()`, `mueve(dibujo, s=>[x,y], segundos)` para animar con la ecuación real. Las figuras de `[FIGURA]` también pueden ser láminas de estos archivos.
**Movimiento** (regla de ella): en los procesos, las moléculas se mueven con SMIL (`animateMotion`, `animateTransform`, `animate`) dentro del SVG. Debe entenderse también quieto, porque así sale en el PDF; la web lo pausa cuando no se ve. Un `dur` vacío detiene toda la lámina: en `via(d, color, segundos, viajero)` pon siempre los segundos; para un camino sin viajero usa `cam(d, color)`. Que el viajero mire hacia donde camina. No apuntes un rótulo a un viajero que se mueve: apúntalo a uno quieto.

**En el PDF** el fondo oscuro se aclara solo; si una forma oscura queda debajo de letras, ponle `data-papel="#color claro"`, y a un grupo cuyas letras deben seguir blancas, `data-letra="1"`. Los rectángulos (`R`) oscuros o grandes (150 × 90 o más) se vuelven blancos: un cuarto, una puerta o una tumba van con `D` (o el ayudante `hu` de `assets/laminas/hp-cultura-andina-1.js`).

**Sin relleno** se escribe `'none'`: con `0`, círculos y elipses salen negros.

**Lámina con partes** (`[LÁMINA] nombre`)
1. En `teoria-laminas.js`, agrega una función a `LAM` que recibe los nombres `N` y devuelve `svg(dibujo, alto, 'descripción')`. El ancho siempre es 440.
2. Señala cada parte con `L(N, k, x, y, px, py)`: k = número de parte desde 0, (x, y) = centro del rótulo, (px, py) = punto señalado.
3. Agrega el nombre a `LAMINAS` en `assets/teoria.js`.

**Dibujo de acompañamiento** (`[FIGURA] nombre`): igual, sin partes, y el nombre va en `FIGURAS`.

**Portada del PDF:** si la lámina es bonita, agrégala a `FOCO` en `assets/teoria-pdf.js` para que salga en el mural.

Ayudas que ya hay: `T` texto, `C` círculo, `E` elipse, `R` rectángulo, `D` trazo, `G` grupo, `esfera`, `bola`, `tubo`, `hoja`, `HX3`, `mol`, `agua`, `flecha`, `punta`.

## Estilo aprobado
- **Muy elaborado**, aunque tome más tiempo: la teoría se arma una sola vez. Modelos: `planta`, `celula`, `digestion`, `membrana`, `reacciones`.
- Degradados radiales con luz arriba a la izquierda, sombras, estructuras internas reales y lupa con el detalle microscópico.
- Colores fijos: glucosa azul, fructosa naranja, galactosa rosa; oxígeno rojo, hidrógeno blanco.
- Enlaces: el α sale por abajo y el β va cruzado, con el agua saliendo.
- Sin filtros SVG: pesan en el celular.
- Los rótulos no tapan el dibujo ni otras letras, y cada línea llega a la parte exacta que nombra.
- La letra es siempre Nunito.
- Las láminas llevan fondo oscuro en ambos modos; lo demás del modo claro va solo con `html[data-modo="claro"]`, sin tocar el oscuro.

## Rótulos
- En las láminas anchas (`LAM.x.ancha = true`) los rótulos de `L()` y sus líneas se achican solos; un nombre de lugar en un mapa también, si va dentro de `<g class="lp-r">`. Pasa en PC y tablet, para que no se vean gigantes. Liseth los quiere de un tamaño parecido al del texto: compruébalo en la captura de PC.
- Piezas de época colonial en `assets/laminas/hp-invasion-europea.js`: `esp` (español con peto y morrión; `g` sombrero y gorguera, `n` sin casco, `e` espada), `jinete`, `cab` (caballo), `nave` (carabela), `fraile`, `canon`, `arcab`, `iglesia`, `casaE`, `cofre`. Mapas reales ya recortados: `ATLA` (Atlántico), `COSTA` (Panamá a Perú), `PERUM`, `GOBER` (Sudamérica) y `CARIBE`.
- Más piezas coloniales en `assets/laminas/hp-virreinato.js`: `rey`, `juez`, `dama`, `afro` (afrodescendiente), `ilus` (ilustrado del siglo XVIII, con peluca), `mula` (con carga en el último dato), `mesaV`, `papelV`, `abiertoP`, `barraP` y `pilaP` (plata), `moneP`, `salon` (interior). Mapas: `SUDA` (Sudamérica), `FLOTA` (América a España) y `PERU5` (Perú); para pintar regiones, `clipPath` con el contorno y polígonos dentro (`vrinten`, `vrborbon`).
- Piezas de la Independencia en `assets/laminas/hp-corrientes-libertadoras.js`: `sold(x, y, k, {…})` (soldado u oficial; con `...SM`, `...BO` o `...SU` es San Martín, Bolívar o Sucre), `jinS` (jinete militar), `civ` (político; `v: 1` le pone la banda presidencial), `curaN`, `tupac`, `micaela`, `ashan`, `pueblo([[x, y, k, 'i|a|c|d'], …])` (gente del pueblo), `band`, `bandSM` (primera bandera) y `bandE`, `fuerteP`, `fusil`, `lanzaS`, `mulaC`. Entre jinetes, los rótulos van arriba o debajo de los cascos, nunca sobre las caras.
- **Que nadie flote ni resbale** (pedido de Liseth): un grupo que se mueve nunca va como un solo bloque rígido, porque en las curvas unos quedan en el aire. Usa `columna(puntos, segundos, [[figura, avance 0-1], …])` de `hp-corrientes-libertadoras.js`: cada uno pisa el camino por su cuenta. Con `marcha(desfase)` en `an` los soldados mueven las piernas; `cab`, `jinS` y `mulaC` las mueven con su último dato `w`. En primer plano, pon `sombra` bajo los pies y haz correr el suelo (huellas, piedras) hacia atrás, como en `clandes`. Mira 3 o 4 momentos de la animación, no solo el primero.
- Piezas de la República en `assets/laminas/hp-inicio-republica.js`: `loco` y `vagon` (tren de vapor; el último número hace girar las ruedas), `fragata` (barco de guerra a vapor), `isla` y `ave` (guano), `marG` (mar de lado a lado para dibujos anchos; `mar` solo cubre 240), `marino`, `chino`, `persC` (civil con sombrero de copa), banderas `bandCh`, `bandBo`, `espB`, y `mapa(id, transform, [[zona(g, puntos), color]…])` con `NOR`, `SUR`, `BOL`, `ECU`, `CHI`, `PER` para colorear países; `geo(k, ox, oy)` da el punto exacto de una longitud y latitud. Para hacer entrar un tren en un túnel, recórtalo con `clipPath`.
- Piezas de la Guerra del Pacífico en `assets/laminas/hp-guerra-pacifico.js`: soldados con quepis `pru` (peruano, blanco y rojo), `chi` (chileno, azul y rojo) y `bol` (boliviano); con `...GRAU`, `...BOLO`, `...CACE`, `...PIER`, `...PRAD` o `...IGLE` en `solq` salen los personajes; `huascar` (monitor), `camp` (montonero con chullo; `lanz` u `honda` en `z`), `rabo` (rabona), `galga` (piedra que rueda), `tiro` y `humo` (cañonazos), `mece` (barco que sube y baja), banderas chicas `peB` y `chB`, y `tierra(g, colores)` (mapa del sur con costa fina: úsalo en acercamientos, porque `SUDA` se ve tosca). Si las figuras salen cortadas arriba, sube `alto` y mete todo en `G('translate(0 44)', …)`. Lo que se mueve con `animateMotion` (balas, piedras) lleva `transform="translate(x y)"` en su punto de partida y una ruta relativa: sin eso, en el PDF sale suelto en la esquina.
- Piezas del siglo XX en `assets/laminas/hp-segundo-militarismo.js`: `mil` (militar con gorra; `u` color del uniforme, `o` galones), `obr` (obrero con gorra y overol), `muj` (mujer con vestido), sombreros `sarita` y `fedora(color)`, `lentes`, `auto`, `avion`, `vapor`, `ovej`, `edif` (edificio con ventanas), `urna`, `cart` (cartel de protesta), `goma` (bola de caucho) y `paraC` (paracaidista que baja). Un cartel se dibuja después de las personas y sin nadie delante; el rótulo repetido sobre el mapa sobra si ya hay ficha con ese nombre.
- Piezas de 1956 a 2026 en `assets/laminas/hp-ultimos-gobiernos.js`: `civ` (civil con terno; `v: 1` pone la banda presidencial), `seno` (señora con vestido), presidentes `bela`, `vela`, `alan`, `fuji`, `pani`, `tole`, `huma`, `ppk`, `vizc`, `cast`, `jov` (joven), `coma` (comando), `masc` (mascarilla), `casco`, `heli`, `tanq`, `camio`, `tv(x, y, k, dibujo)`, `vela1` (vela encendida), `papel` y `palacio`.
- Piezas de la Prehistoria en `assets/laminas/hu-hominizacion.js`: `perf(x, y, k, {…})` (homínido de perfil; `t` inclina, `a`/`a2` brazos, `z` lo que lleva en la mano), `chimp`, `acacia`, `pasto`, `bisonP`, `manoP`, `cabraP`, `perroP`, `buey`, `trigoP`, `vasijaP`, `casaN` (casa de adobe), `pdr` (piedra), `sap` (persona de pie de frente) y los mapas reales `AFRI` (África) y `CREC` (Media Luna Fértil).
- Piezas de Oriente en `assets/laminas/hu-estados-teocraticos.js`: `fara` (faraón), `egi` (egipcio), `mes` (mesopotámico), `heb` (hebreo), `pers` (persa), `ind` (indio), `chn` (chino), `terra` (soldado de terracota), `piraP`, `ziguP`, `plE` (columna egipcia), `esfin`, `carroE`, `barF` (barco fenicio), `ovejP`, `estelM` y los mapas reales `MRIO` (Asia y sus ríos), `MESO`, `NILM`, `MEDI` (Mediterráneo) y `PERS`.
- Piezas de «Grecia» en `assets/laminas/hu-grecia.js`: `colG` (columna dórica, jónica o corintia), `temG` (templo), `gri` (griego), `hop` (hoplita), `escG`, `lanG`, `triG` (trirreme), `mac` (macedonio), `rom` (romano con toga), `legi` (legionario), `emp` (emperador), `elefP`, `lobaP`, `muro`, `fasc`, `cruP` y los mapas reales `GREC`, `ITAL`, `WMED` (Mediterráneo occidental), `IMPR` (Imperio romano) y `HELE` (de Grecia a la India).
- Letrero de letra blanca o amarilla sobre fondo oscuro: usa `claro(...)` (mismos datos que `T`) y dibuja el fondo con `D`, no con `hu`: el PDF oscurece el texto claro y blanquea los `rect` oscuros. Un `<svg>` dentro de otro lleva `style="overflow:hidden"`, porque en la web se sale de su marco.
- Si dos barcos o viajeros salen del mismo punto, empieza la animación de uno más adelante en su ruta para que no se tapen al inicio ni en el PDF.
