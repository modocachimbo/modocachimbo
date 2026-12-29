# Dibujos nuevos

Son SVG hechos con código, sin imágenes. Los primeros están en `assets/teoria-laminas.js` y los de cada tema nuevo, en `assets/laminas/`. Busca una lámina parecida y copia su estructura; no leas los archivos enteros, son largos.

**Un archivo por tema.** Los dibujos de un tema nuevo van en `assets/laminas/<código>.js` (copia el inicio de `assets/laminas/ana-oseo.js`: saca sus ayudas de `window.MCLamKit`) y sus nombres en `LAM_TEMA` de `assets/teoria.js`. El nombre no debe existir en otro archivo. Al cambiar el dibujo, sube su `v`.


**Física:** los archivos `fis-*.js` usan además `assets/laminas/fis-kit.js` (`window.MCFis`; se carga solo). Copia el inicio de `fis-electrodinamica.js`. Ayudas: `V(x,y,"F")` letra con flechita, `M()` texto de fórmula, `F(x1,y1,x2,y2,color,grosor)` flecha, `cota()`, `pil()` etiqueta, `ejes()` gráfica, `bloque()`, `muelle()`, `mueve(dibujo, s=>[x,y], segundos)` para animar con la ecuación real. Las figuras de `[FIGURA]` también pueden ser láminas de estos archivos.
**Movimiento** (regla de ella): en los procesos, las moléculas se mueven con SMIL (`animateMotion`, `animateTransform`, `animate`) dentro del SVG. Debe entenderse también quieto, porque así sale en el PDF; la web lo pausa cuando no se ve. Un `dur` vacío detiene toda la lámina: en `via(d, color, segundos, viajero)` pon siempre los segundos; para un camino sin viajero usa `cam(d, color)`. Que el viajero mire hacia donde camina. No apuntes un rótulo a un viajero que se mueve: apúntalo a uno quieto.

**En el PDF** el fondo oscuro se aclara solo; si una forma oscura queda debajo de letras, ponle `data-papel="#color claro"`, y a un grupo cuyas letras deben seguir blancas, `data-letra="1"`. Los rectángulos (`R`) oscuros o grandes (150 × 90 o más) se vuelven blancos: un cuarto, una puerta o una tumba van con `D` (o el ayudante `hu` de `assets/laminas/hp-cultura-andina-1.js`).

**Sin relleno** se escribe `'none'`: con `0`, círculos y elipses salen negros.

**Lámina con partes** (`[LÁMINA] nombre`)
1. En el archivo del tema, agrega una función a `LAM` que recibe los nombres `N` y devuelve `svg(dibujo, alto, 'descripción')`. El ancho siempre es 440.
2. Señala cada parte con `L(N, k, x, y, px, py)`: k = número de parte desde 0, (x, y) = centro del rótulo, (px, py) = punto señalado.
3. Agrega el nombre a la lista `n` del tema en `LAM_TEMA`, de `assets/teoria.js` (`LAMINAS` solo si el dibujo va en `teoria-laminas.js`).

**Dibujo de acompañamiento** (`[FIGURA] nombre`): igual, sin partes, y el nombre va en la lista `f` del tema (`FIGURAS` si va en `teoria-laminas.js`).

**Portada del PDF:** si la lámina es bonita, agrégala a `FOCO` en `assets/teoria-pdf.js` para que salga en el mural.

Ayudas que ya hay: `T` texto, `C` círculo, `E` elipse, `R` rectángulo, `D` trazo, `G` grupo, `esfera`, `bola`, `tubo`, `hoja`, `HX3`, `mol`, `agua`, `flecha`, `punta`.

## Detalle desde el primer intento
Liseth hizo rehacer cursos enteros porque los dibujos «estaban flojos». Hazlo así desde el inicio:
- **Una escena por viñeta**, con `tira(nombre, …)` (240×135, en el mismo orden que las viñetas): fondo propio, suelo, y dos o tres objetos del tema. Nada de un ícono suelto sobre color plano.
- **Personas de cuerpo entero**, con cuello, ropa de su época y los pies en el suelo. Suelo de `escena` en y≈114; `munE(x, y, k)` tiene los pies en y+36k.
- **Textura y volumen** en cerros, agua, paredes y telas: luz arriba a la izquierda y sombra abajo.
- **Usa el kit del curso** antes de dibujar de cero: `hu-kit.js` (Historia Universal), `geo-kit.js` (Geografía), `fis-kit.js` (Física). Si el curso no tiene y son varios temas, crea uno con sus fondos y objetos.
- **Toda flecha se ve entera y con punta.** Animación solo en rutas, procesos y donde ayude a entender.
- Medidas: tarjeta de zigzag 216×176, dibujo desde y=36 y fichas en y≈149. Rótulos de 11 o más.
- Mira una hoja con todos los dibujos del tema antes de armar las capturas finales. Un nombre de pieza repetido en dos temas puede cambiarte un dibujo por otro.

## Estilo aprobado
- **Muy elaborado**, aunque tome más tiempo: la teoría se arma una sola vez. Modelos: `planta`, `celula`, `digestion`, `membrana`, `reacciones`.
- Degradados radiales con luz arriba a la izquierda, sombras, estructuras internas reales y lupa con el detalle microscópico.
- Colores fijos: glucosa azul, fructosa naranja, galactosa rosa; oxígeno rojo, hidrógeno blanco.
- Enlaces: el α sale por abajo y el β va cruzado, con el agua saliendo.
- Sin filtros SVG: pesan en el celular.
- Los rótulos no tapan el dibujo ni otras letras, y cada línea llega a la parte exacta que nombra.
- La letra es siempre Nunito.
- Las láminas llevan fondo oscuro en ambos modos; lo demás del modo claro va solo con `html[data-modo="claro"]`, sin tocar el oscuro.

## Ejemplos con dibujo por pasos
En el texto, dentro del `[EJEMPLO]`, después de `RESPUESTA:` va una línea `DIBUJO: nombre` (o `DIBUJO: nombre dato`, si la figura recibe un dato). La figura se dibuja en `assets/laminas/<codigo>.js` y se registra en `f:` de `LAM_TEMA` (`assets/teoria.js`).

```js
const capa = (n, h) => `<g class="oculto" data-ver="${n}">${h}</g>`;   // sale con el paso n
LAM.ejnombre = () => cel(
  /* lo que da el enunciado, visible desde el inicio */ +
  capa(1, /* paso 1 */) + capa(2, /* paso 2 */) + capa(3, /* respuesta */),
  'Descripción corta', 320, 210);
```

- **Una capa por paso y la última es la respuesta:** con 3 pasos, la respuesta es `capa(4, …)`. Las capas se suman, no se borran: reserva el sitio de cada una para que no se tapen.
- **Lo que se ve al inicio no da la solución:** solo los datos del enunciado, con las casillas vacías o un «?».
- **Colores iguales a los números de los pasos:** los primeros en celeste, el penúltimo en amarillo y el último en verde; la respuesta, en una pastilla verde.
- **El dibujo muestra lo que dice el paso**, con sus mismos números. No agregues datos que no estén en el ejemplo.
- **Animación corta y con sentido:** el marco que parpadea señala dónde mirar, la flecha indica el cambio. Quieto (t = 0) debe verse completo, porque así sale en el PDF.
- **Fondo oscuro con letras o flechas encima:** ponle `data-papel="#FFF3C4"` (u otro claro) para que se lea en el PDF.
- **Tamaño:** unos 320 × 210. En PC va a la izquierda de los pasos y en celular, arriba. Todo junto cabe en una pantalla.
- **Revisa** cada paso, no solo el final, en PC y celular, y la hoja del PDF.
- Modelos: `ejcuatro`, `ejcasillas`, `ejenergia`, `ejfosforo`, `ejcloro`, `ejhierro` (`qui-configuracion.js`); `ejprobeta`, `ejfases`, `ejbohr` (`qui-materia-atomo.js`); `ubicaejem`, `ejtriada`, `ejradio`, `ejionizacion`, `ejelectroneg` (`qui-tabla-periodica.js`). En Sociales: gráficos de oferta y demanda `ejpescado`, `ejmenu`, `ejequil`, `ejrosas`, `ejcine` (`eco-precios.js`); barras `ejchacra` y conteo `ejpea` (`eco-proceso-economico.js`); `ejfob`, `ejventaja`, `ejpbi` (`eco-comercio-ciclos.js`); husos y mapa `ejhusoeste`, `ejantipoda` (`geo-geodesia.js`); árbol familiar `ejprima` (`ciu-familia.js`); escalera `ejjuicio` y pirámide `ejnorma`.
- Piezas listas en `window.MCLamKit.EJ` (`teoria-laminas.js`): `cua` (cuadro 320×210), `capa(n, …)` (sale con el paso n), `late` (parpadea para guiar la vista), `pas` (pastilla con letra oscura), `fle` (flecha), `ejes` (gráfico; el último dato baja el nombre del eje si choca con los números), `guia` (línea punteada), `tx` y los colores `CE`, `YA`, `VE`, `GR`.
- En el PDF, un texto de menos de 4 letras escrito justo después de un `circle` se queda blanco: encierra el círculo en `<g>`. A un fondo oscuro que no sea el cuadro grande, ponle `data-papel="#E6ECFA"`.
- Movimiento que pasa UNA vez con el último paso (el émbolo baja, el gas avanza): envuelve la pieza en `<g class="ejm" style="--i:translate(0px,0px);--f:translate(0px,20px)">` (i = inicio, f = final; siempre con px o deg). `ejm3` pasa antes por `--m`; `ejm lin` va a velocidad pareja; `ejw` en el PDF se queda en el inicio; `ejd` se apaga. La capa `data-ver="3"` y la respuesta salen 2 s después. Lo hace `teoria.html` (.antes / .corre); ejemplo: `ejgas` y `ejgraham` en qui-gases.js.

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
- **Historia Universal:** los `hu-*.js` usan `assets/laminas/hu-kit.js` (`window.MCHistU`; se carga solo). Pinta luz y sombra en cada pieza y recorta cada viñeta. `FO` pone el fondo, justo antes de las personas: `mont(y,c,h)`, `col`, `bos(y,c,'p')` (pinos), `ciu(y,c,estilo)` (eur, mod, ori, rom, med, fab, rui, ado, rus), `mar`, `dun`, `cam`, `hum`, `sal(estilo,c,y)` (salones: pal, est, igl, tal, egi, gre, mes, cav, lis); `y` es la línea del suelo y el último valor el ancho (440 en láminas anchas). `OB` agrega objetos (`vent, cuad, lib, cort, arana, antor, reloj, herr` en la pared, detrás de la gente; `barr, caj, sac, ces, vas, arb, roc, hier, flo, far, pap, libs, mac, esco` en el suelo). Toda viñeta lleva fondo propio y dos o tres objetos, sin tapar caras ni letras.
- Piezas de la Prehistoria en `assets/laminas/hu-hominizacion.js`: `perf(x, y, k, {…})` (homínido de perfil; `t` inclina, `a`/`a2` brazos, `z` lo que lleva en la mano), `chimp`, `acacia`, `pasto`, `bisonP`, `manoP`, `cabraP`, `perroP`, `buey`, `trigoP`, `vasijaP`, `casaN` (casa de adobe), `pdr` (piedra), `sap` (persona de pie de frente) y los mapas reales `AFRI` (África) y `CREC` (Media Luna Fértil).
- Piezas de Oriente en `assets/laminas/hu-estados-teocraticos.js`: `fara` (faraón), `egi` (egipcio), `mes` (mesopotámico), `heb` (hebreo), `pers` (persa), `ind` (indio), `chn` (chino), `terra` (soldado de terracota), `piraP`, `ziguP`, `plE` (columna egipcia), `esfin`, `carroE`, `barF` (barco fenicio), `ovejP`, `estelM` y los mapas reales `MRIO` (Asia y sus ríos), `MESO`, `NILM`, `MEDI` (Mediterráneo) y `PERS`.
- Piezas de «Grecia» en `assets/laminas/hu-grecia.js`: `colG` (columna dórica, jónica o corintia), `temG` (templo), `gri` (griego), `hop` (hoplita), `escG`, `lanG`, `triG` (trirreme), `mac` (macedonio), `rom` (romano con toga), `legi` (legionario), `emp` (emperador), `elefP`, `lobaP`, `muro`, `fasc`, `cruP` y los mapas reales `GREC`, `ITAL`, `WMED` (Mediterráneo occidental), `IMPR` (Imperio romano) y `HELE` (de Grecia a la India).
- Piezas de «Edad Media y Europa feudal» en `assets/laminas/hu-edad-media.js`: `ger` (guerrero germano), `reyM`, `monj`, `obiM` (obispo o papa), `camM` (campesino), `musM` (musulmán), `cabM` (caballero con cota), `jinM` (jinete), `senM` (señor feudal), `bizM`, `jurM`, `casM` (castillo), `choM`, `iglM`, `mezM`, `camP` (camello), `arbM` y los mapas reales `EURM` (Europa), `VERD`, `BIZM`, `ISLM` y `CRUZ`. Mahoma no se dibuja.
- Piezas de «Edad Moderna» en `assets/laminas/hu-edad-moderna.js`: `humR` (humanista), `jubR` (artesano), `damR` (dama), `lutR` (Lutero), `carR` (Enrique VIII), `priR` (príncipe), `minR` (cardenal), `jesR` (jesuita), `papR`, `libR`, `mesR`. Cuadros reales: `obra(clave, texto)` devuelve un `<img>` 16:9 y sirve en una `tira`; con rótulos encima, `<div class="lam-obra">` + `obra` + `svg` transparente (ver `rnatenas`). Sale también en el PDF.
- Piezas de «La Ilustración y la Independencia de las Trece Colonias» en `assets/laminas/hu-ilustracion.js`: personas del siglo XVIII `cabI` (peluca `pe`, sombrero `tr`), `damI`, rey `reyI`, soldado con fusil `solI`, puritano `puri`, soldado con casco `casR`, colono `colI`, obrero `obrI`, `pelI triI hojI lamI mesI cerI`.
- Piezas de «Revolución Francesa» en `assets/laminas/hu-revolucion-francesa.js`: sans-culotte `sanI`, campesino `camF`, bandera tricolor `triF`, gorro frigio `gorF`, soldado napoleónico `solF`, Napoleón `napF`, cañón `canF`, levita `pelC`, sombrero de copa `chaA`; mapas `IMPM UNIM SECM`.
- Piezas de «Primera Guerra Mundial» en `assets/laminas/hu-primera-guerra.js`: `solG` (soldado por país), `banG` y `ukG` (banderas), `barG` (acorazado), `tanG` (tanque), `expG`, `humG`, `leyG` (leyenda de mapa), `vagG`, `obrG` (obrero), `camG` (campesino mexicano), `torP` (torre de petróleo)
- Piezas de «Segunda Guerra Mundial» en `assets/laminas/hu-segunda-guerra.js`: `solU` (soldado aliado o japonés), `avG` (avión alemán, japonés o de Estados Unidos), `bomG` (bomba), `panG` (tanque), `casB` (casa bombardeada), `mussG` (Mussolini), `camN` (camisa negra), `fasG` (fasces), `honG` (hongo atómico), `maoG` (Mao), `chiG` (campesino chino)
- Piezas de «Guerra Fría» en `assets/laminas/hu-guerra-fria.js`: `letC` (letra clara que el PDF respeta), `trajG` (persona con terno), `damM` (mujer moderna), `usaG` (bandera de Estados Unidos), `misG` (misil o cohete), `heliG` (helicóptero), `vieG` (Vietcong), `palG` (palmera), `cheG` (guerrillero), `jetG` (avión a reacción), `torB` (torre de vigilancia), `gandG` (Gandhi), `indG` (indio con turbante), `contG` (contenedor)
- Piezas comunes de Geografía en `assets/laminas/geo-kit.js` (se baja solo antes de `geo-*.js`): árbol, cerro, casa, edificio, palmera, nubes, sol, barco, pez, volcán, aves, piedras, flores. `detalla(nombres, MAS)` pone textura y volumen a las superficies grandes según su color y agrega escenas al fondo o al frente; `data-liso="1"` deja un trazo plano y `data-tx="agua"` fuerza la textura.
- Piezas de «Ciencia geográfica» en `assets/laminas/geo-ciencia-geografica.js`: `gloW` (globo terrestre), `cerW` (cerro con nieve), `volW` (volcán), `pinW` (marcador), `olaW` (olas), `casW` (casa), `surW` (campo de cultivo), `geoW` (geógrafo con sombrero), `humbW` (Humboldt); mapas reales `ORTA SURM PERS1 HUMM`.
- Piezas de «La Tierra» en `assets/laminas/geo-la-tierra.js`: `espW` (cielo del espacio), `plaW` (planeta), `solW` (Sol), `nocW` (mitad de noche), `lunW` (Luna), `galW` (galaxia), `fleW` (flecha); globos reales `ORTN ORTE`.
- Piezas de «Geodesia» en `assets/laminas/geo-geodesia.js`: `ptG linG parG merG` (puntos y líneas sobre un globo visto desde cualquier lado), `relW` (reloj), `satW` (satélite), `teoW` (teodolito), `bruW` (brújula); mapas reales `PACM WORH GREM EXTM EXTP`.
- Piezas de «Geósfera» en `assets/laminas/geo-geosfera.js`: corW (Tierra cortada), crisW (cristal), llamaW, vapW (vapor), rocW (roca)
- Piezas de «Geodinámica» en `assets/laminas/geo-geodinamica.js`: panW (globo con Pangea, Laurasia/Gondwana u hoy: PANG LAUG HOYG), PLAX/PLAM (mapa de placas), nubW, lluW (lluvia), estr (foco sísmico), bloq (bloques de falla)
- Piezas de «Perú Político» en `assets/laminas/geo-peru-politico.js`: depG (departamentos en 25 trozos: DEPX DEPL), vecG (países vecinos), LIMP y HUAD (provincias de Lima y distritos de Huaura), MARZ (200 millas), SAMA/SAMP (Sudamérica y Antártida), banW (bandera), hitoW, barP (buque), pinW, maleW
- Piezas de «Geomorfología Peruana» en `assets/laminas/geo-geomorfologia-peru.js`: pezW cactW torW barcW lobW aguaj; mapas DEPS y cadenas ANA…ASB
- Piezas de «Hidrografía Peruana» en `assets/laminas/geo-hidrografia-peru.js`: rioW punR presW; mapas VTP/VTA/VTT, RIA RIO RIC, DEPO, DEPA, DEPC, PUN/LAGT, MARA/MARU
- Piezas de «Las Ocho Regiones Naturales del Perú» en `assets/laminas/geo-ocho-regiones.js`: huacW molW algW maizW pajW guacW galW9 paiW caiW lupW parW yarW alpW
- Piezas de «Geografía Económica» en `assets/laminas/geo-economica.js`: `tracW` tractor, `camW` camión, `volqW` volquete, `excW` excavadora, `vacaW` (h/p/z/c: Holstein, Brown Swiss, cebú, criollo), `ovejaW`, `minW` minero, `portW` barco con contenedores, `gruW` grúa, `avioW` avión, `trenW` tren, `fabW` fábrica, `chalaW` chalana, `redW` red, `mapaW` mapa del Perú por departamentos.
- Letrero de letra blanca o amarilla sobre fondo oscuro: usa `claro(...)` (mismos datos que `T`) y dibuja el fondo con `D`, no con `hu`: el PDF oscurece el texto claro y blanquea los `rect` oscuros. Un `<svg>` dentro de otro lleva `style="overflow:hidden"`, porque en la web se sale de su marco.
- Si dos barcos o viajeros salen del mismo punto, empieza la animación de uno más adelante en su ruta para que no se tapen al inicio ni en el PDF.
