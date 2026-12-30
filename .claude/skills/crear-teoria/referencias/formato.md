# Formato del texto

Una marca al inicio de la línea; lo que sigue hasta la próxima marca es su contenido. Copiado de `assets/teoria.js` (revisado el 2026-12-25): si tienes el repositorio, manda lo que diga ese archivo.

```
Cómo se escribe (una marca al inicio de la línea; lo que sigue
hasta la próxima marca es su contenido):

[PARTE] Título de la parte   → corto y directo; el de la parte 1 es igual al nombre del tema («El Tahuantinsuyo»)
[ENGANCHE] Pregunta curiosa para antes de leer
A) opción  B) opción  C) opción   (una por línea)
CLAVE: B
POR QUÉ: explicación que se muestra al final de la parte
[TEMA] Nombre              → las partes siguientes son de otro tema (barra de otro color). Para fijar el color: [TEMA: rosa] Nombre (verde, naranja, celeste, rosa o morado)
[CONCEPTO] Título          → párrafos; «- » viñeta, «-- » sub-viñeta; **negrita**, ==resaltado==, _cursiva_ (nombres científicos: _Vibrio cholerae_), $fórmula$
  Foto del autor opcional: FOTO: assets/img/<curso>/autores/x.webp | crédito
[FÓRMULA] $E = \rho g V$   → debajo, una por línea: $símbolo$ | qué es | unidad  (tabla «Donde»); una línea sin | es la nota.
  Título propio: [FÓRMULA: Empuje] $…$ · Más fórmulas del mismo grupo: otra línea que empiece con $…$, con « > cuándo se usa» si hace falta
  Formación y formulación en dos mitades: debajo de la fórmula, la línea `ASPA: E n+ O 2-` (símbolo y carga de cada uno); el producto se arma solo. Con `_` en el nombre (`ASPA: M x+ ion_del_hidrácido y-`) sale la forma práctica
  Color por letra (igual en la fórmula y en «Donde»): \va{F} \vb{m} \vc{a} … hasta \vf · Química: $\ce{2H2 + O2 -> 2H2O}$ (mhchem) · Valor absoluto: \lvert x \rvert (el | separa columnas)
[TARJETAS] Título          → una por línea: Nombre | detalle
[ÁRBOL] Raíz               → una rama por línea: Nombre | detalle
[PASOS] Título             → un paso por línea
[OJO] texto que cae en el examen
[DATO] ¿Sabías que…?
[GRÁFICO: tipo] … [/GRÁFICO]  (mismos gráficos que en las preguntas)
[IMAGEN] https://…         → la línea de abajo es el pie
[FIGURA] glucosa           → figuras animadas: glucosa, enlace, trigliceridos, fotosintesis, fischer, haworth, anomeros, reserva, estructural (si va justo después de un bloque, se pone al lado)
[LABORATORIO] lab-celula   → botón al simulador; abajo, el texto
[ENTENDISTE] pregunta + A) B) C) + CLAVE + POR QUÉ (y si quieres NIVEL: intermedio o avanzado)
Ejemplo dentro de una viñeta: - regla ==clave== > oración de ejemplo   («>» con espacios; sale debajo, con barra de color y «Ejemplo:» puesto por la web: no lo escribas. También con --, en [TARJETAS] y en las partes de una [LÁMINA])
--- bloques del kit (2026-12) ---
[DEFINICIÓN] Término        → ORIGEN: del griego… (opcional) y párrafos
[COMPARA] Título: A vs B   → (título opcional) una fila por línea: izquierda | derecha
  Para ahorrar filas: «dato // dato» pone dos en la misma celda. Última fila «Nemo: ==frase==» si la lista tiene nemotecnia
[TABLA] Título             → filas con | ; la 1.ª es el encabezado
[TABLA: columnas] Título   → 3 columnas que valen igual (sólido | líquido | gas): en celular no usa la 1.ª como título
[TABLA: tarjetas] Título   → una tarjeta por fila que se voltea (compuestos): adelante la 1.ª celda (la reacción, $\ce{… -> …}$) y la 2.ª (un nombre); atrás las demás, con el nombre de su columna. En el PDF van abiertas. Con dibujo: última columna «Dibujo» (lámina en rejilla y número: `oxusos 1`) y la 2.ª «Común»; adelante salen dibujo, nombre común, reacción e IUPAC; la fila sin dibujo sale debajo, en tarjeta simple
[CIFRAS]                   → una por línea: 4 | kcal por gramo
[CIFRAS: chicas] Título    → pares cortos en tarjetitas, 6 por fila (3 en celular): 300 K | 27 °C; sale arriba lo que va después de la barra. Úsalo en vez de una [TABLA] de 2 columnas con datos cortos
[TRUCO] CHONPS             → abajo, qué significa
[GLOSARIO] Título          → tarjetas que giran: Término | definición
[LÍNEA] Título             → línea de tiempo: 1532 | hecho. Con detalle: 2004 | Facebook | facebook | ejemplo corto, y debajo viñetas con - (íconos: linkedin, facebook, youtube, x, whatsapp, instagram, pinterest, snapchat, twitch, telegram, discord, tiktok)
  En vez del ícono puede ir la foto del personaje: assets/img/<curso>/autores/x.webp (dos: «a.webp + b.webp») y una línea FOTOS: créditos
[LÁMINA] planta · Título    → dibujo grande con sus partes señaladas; una por línea: Nombre | explicación (los nombres salen en el dibujo; dibujos en assets/teoria-laminas.js)
  [LÁMINA: zigzag arriba] nombre → igual, pero en PC van dos cards por fila con el dibujo encima: úsala con 4 o 6 partes de texto corto, que al costado dejan franjas oscuras
  [LÁMINA: zigzag] nombre → una card por parte, con su dibujo a un lado y al otro (láminas de paneles en 2 columnas: ciencias, caracteres, funciones, variedades, acentos, vocalicas, diacritica, casostilde, mayus, homofonas, comas, puntos, dobles, morfemas, afijos, formacion, otrosproc, tiposigno, propsigno, denota, clasesnom, formanom, generonom, clasesadj, gradosadj, determinat, numerales, personasgram, usosse, clasespron, relaint, accidverbo, modosverbo, verboides, clasesverbo, conjugverbo, actitudhab, partessujeto, complverbo, coordinadas, subordinadas, prefgriegos, sufgriegos, preflatinos, elemlatinos, clasesin, clasesant, homografas, paronimas, nivelesleer, intenciones, sentidoctx, incompat, contenidotx, ubicaidea, argumentos, discontinuos, preguntasin, clasesinx, distractores, clasesantx, criteriosant, trampasant, clasesserie, criteriosexc, criterioselim, trampaselim, relana1, relana2, trampasana, relconcept, epicasmay, liricasmay, dramasmay, simet, figrepite, partesodisea, tragicos, trescantares, tresreinos, tragshakes, rimastemas, ismosz, tecnicasz, ascmist, salidasq, nivolasz, librosl, trilogiar, huevosz, renacol, melgarz, pradaz, vallejoz)
    El tamaño en PC se elige solo según el texto: 3 partes van en fila; con texto corto (hasta unas 104 letras por parte) van dos por fila; con texto largo, una por fila con el dibujo chico.
    Con ejemplos (mejor si compara usos): Nombre | ==Tú==: la persona. > ==Tú== lees. / ==Tu==: de quién es. > ==Tu== libro. («/» separa usos; «>» abre la oración)
[MAPA] Raíz                → mapa conceptual; una rama por línea: Rama | detalle | hijo; hijo; hijo | dibujo (uno, dos, muchos, mixto) | grupo · detalle
                             [MAPA] Raíz · Título; un hijo con ejemplos se escribe  Hijo: ejemplo / ejemplo
[NEMOTECNIA] (ya NO se usa en temas nuevos; la web aún la lee) → FRASE: … (opcional) y una por línea: MA | Maltosa | detalle (la sílaba se resalta en la palabra)
[FIGURA] tira              → «un dibujo por viñeta»: si la lámina se crea con tira('nombre', …) y da tantos dibujos (escena 240×135) como viñetas tiene el bloque de arriba, la web pone cada uno al lado de la suya (PC: columna a la derecha; celular: chico, junto al nombre). Preferirla en listas de 2 o más viñetas
[FIGURA: fila] tira        → la misma lista en otra forma (PC y tablet; el celular no cambia). fila: 3 o 4 dibujos en columnas · ruta: zigzag, el dibujo cambia de lado (3 viñetas) · cuadro: filas con dibujo chico, nombre, lugar y dato (4 a 6 sitios o autores; no para mapas con nombres, que ahí no se leen: usa la forma sin nombre) · sin forma: tarjetas de color. Viñeta: - ==Nombre== (lugar, fecha): dato
[LÁMINA: izquierda] nombre → lámina ancha a media columna con sus tarjetas al costado (izquierda o derecha = lado del dibujo); con 4 o 5 partes ahorra la mitad del alto
[LÍNEA: fila] Título       → línea de tiempo horizontal en PC, para 3 a 6 etapas cortas: Nombre | fecha
[EJEMPLO] Enunciado        → problema resuelto; un paso por línea: Qué hago | operación; al final RESPUESTA: … (se destapan de uno en uno)
  Animado (solo Matemática): marca con la misma letra lo que cambia en una línea y en lo que se convierte: `$$E=\va{8}^{4}$$` y luego `… | $E=\left(\va{2^{3}}\right)^{4}$` (de \va a \vl). Al destapar el paso, la pieza se ilumina, baja y se transforma. En mayúscula (\vA) no se mueve: solo marca de dónde saldrá el paso siguiente. Una letra sin origen aparece al final, como resultado. No metas el `=`, `+` o `-` sueltos en una pieza.
  Ecuación larga (solo Matemática): `\begin{gathered}E=A\\ {}+B\end{gathered}`, con `{}` o `=` al empezar cada renglón: sale en una sola línea si entra (PC) y se parte ahí solo si no entra (celular). Dos ecuaciones distintas, sin `{}`, quedan siempre una debajo de la otra.
                             Con dibujo que avanza con los pasos: después de RESPUESTA, una línea «DIBUJO: nombre» o «DIBUJO: nombre dato» (ej.: «DIBUJO: ubicaejem Fe»). Solo si hay algo que ver; cómo se hace: dibujos.md, «Ejemplos con dibujo por pasos»
                             Las claves van seguidas en la misma línea (A) … B) …, I. … II. … o 1) … 2) …): la web las pone debajo del enunciado, cada una en su cuadro. En [ENTENDISTE] y [ABIERTA] hace lo mismo con los datos (Relaciona: I. …, II. … / A. …, B. … sale en dos columnas)
[FICHA] Nombre · subtítulo → autor o personaje; una por línea: Obra | dato. Foto opcional: FOTO: assets/img/<curso>/autores/nombre.webp | crédito (solo licencia libre)
[LEYES] Título              → tarjetas de leyes o propiedades (Matemática): la ecuación grande y su ejemplo debajo; una por línea: Nombre | $fórmula$ | $ejemplo$ | condición corta (las dos últimas, opcionales). 2 o 4 van de dos en dos; 3, 5 o 6, de tres en tres. Si el título lleva datos o ecuaciones, ponlos de subtítulo: `[LEYES] Ejemplo | Con $A=…$` (también en [TABLA]); así el índice «En esta parte» queda corto
[CAUSAS] Hecho             → causas y consecuencias; por línea: C: … o E: … (nunca justo antes del [OJO] final: en el PDF se encoge y corta palabras)
[TEXTO] Título · autor     → fragmento para leer, con ==resaltado==; si es un poema, termina cada verso con « /» y sale uno por línea
[CASO] Título              → caso clínico o de la vida real: la historia; PREGUNTA: … (se piensa) y luego RESPUESTA: … con viñetas «- » (se destapa)
[ABIERTA] Pregunta         → pregunta para escribir la respuesta (se guarda en el equipo del alumno): PISTA: … (opcional), RESPUESTA: … (modelo, se destapa) y «- » lo que debe tener la respuesta
[VF]                       → una por línea: V: enunciado | por qué  (o F:)
```

## Preguntas
```
[ENTENDISTE] ¿Qué enlace une dos glucosas en la maltosa?
FUENTE: CPU 2025-I        ← solo si de verdad salió ahí
NIVEL: intermedio         ← intermedio o avanzado; sin esta línea es básica
A) β(1→4)
B) α(1→4)
CLAVE: B
POR QUÉ: explicación corta.
```
De 2 a 5 opciones. En una pregunta de relacionar, separa las líneas con ` / `.

## Láminas que ya existen (`[LÁMINA] nombre`)
De Biología 6 a 10 y de Anatomía: ciclocel, controlciclo, apopnec, mitosis, citocin, profaseuno, meiosis, gametogen, nodisyun · locusgen, guisantes, uniforme, leyuno, leydos, domincompleta, codominancia, cruceabo, crucerh, donacion, epistasis, poligenia, pleiotropia, letales, ligados, detsexo, ligadox, daltonismo, pedigri, mutacrom, recombinante, pcr · categorias, cincoreinos, protozoos, ciclomalaria, algas, hongoseta, hongosg, plantasg, ciclomusgo, ciclohelecho, ciclopino, florpartes, cicloflor, monodi, simetrias, celomas, artropodos, cordado; figuras (`f`, van con [FIGURA]): figpori, figcnid, figplat, fignema, figanel, figmolu, figartro, figequi, figcartil, figoseo, figanfi, figrept, figave, figmami · zonasmar, crecpob, redmar, piramide, magnifica, nitrogeno, carbono, sucesion, elnino, eutrof, ramaseco, terminoeco, nivelfin, luzplanta, fotoperi, luzbaja, termotol, termocon, vidagua, lagozon, pezmigra, horizonte, plantagua, intrarel, familias, interrel, comensal, distrib, flujopob, estratrk, cadenae, cicloagua, ciclofosf, cicloazuf, sucsecun, sucregre, biomatip, ecoperu, alterglob, contamin, nivbiodi, amenazad, areasnat, sosteni · quimicaevo, miller, tiempovida, homologos · corrabio, creenabio, defabio, rediexp, spalltyn, cisnefino, panspermi, meteoritos, apoyoquim, otrasteo, lamdarwin, postdarwin, pinzonfino, fuerzafin, selecfin, derivafin, linajes, converge, paralelo, coevoluc, adaptipo, defensab, especfin, analogos, vestigios, embrio, fosilfin, adncomp, evohumana · epicelula, epitelios, glandulas, secrecion, conectivo, tiposconec, cartilagos, adiposo, piel · musculos, fibramus, sarcomero, acopla, neurona, tiponeu, reflejo, neuroglia, impulso, sinapsis · funose, matrizos, quimicahueso, celoseas, resorcio, esponjos, osteona, madurez, huesolargo, capashue, tiposhueso, osifmem, osifica, fractura, calciohueso, craneo, columna, vertebras, esqueleto, mano, articul · tubosangre, eritro, epoaltura, leucos, fagocita, hemostasia, gruposabo, llaveabo, aglutina, rhfetal, vasos, intercambio · corazon, paredcor, coronarias, conduccion, ciclocar, ecg, circula, cayado, placa · viasresp, laringe, alveolo, ventila, espiro, gasestrans, controlresp · tubodig, dientes, capasdig, estomago, glandgas, biliar, vellosidad, grueso · viasuri, rinoncorte, vejigacorte, nefrona, pasosorina, yuxta, raas, adhagua · mascul, testiculo, celtest, femen, ovarioc, ciclomen, viajecig, placenta · glandendo, mecanismo, hipofisis, tiroides, retroneg, suprarren, islote, glucosahor.

Escribe las partes en este orden: cada nombre va a un punto fijo del dibujo.

- `planta`: Luz solar, CO₂, Agua, Cloroplasto, Oxígeno, Glucosa
- `celula`: Glucocálix, ADN, ARN, Glucógeno, Mitocondria, Glucosa
- `osa`: Carbonilo, C quirales, Último quiral, Grupo –OH, Alcohol primario
- `epimeros`: Manosa, Glucosa, Galactosa
- `anillo`: O del anillo, C anomérico, –OH anomérico, C6, Borde grueso
- `osas`: Glucosa, Fructosa, Galactosa, Ribosa, Desoxirribosa, Ribulosa
- `disacaridos`: Maltosa, Lactosa, Sacarosa
- `digestion`: Boca, Estómago, Páncreas, I. delgado, I. grueso
- `almidon`: Papa, Amiloplasto, Amilosa, Amilopectina
- `glucogeno`: Hígado, Músculo, Glucogenina, Ramas
- `celulosa`: Pared celular, Fibra, Microfibrilla, β-glucosas, Puentes de H
- `seres`: Planta, Hongo, Artrópodo, Bacteria
- `glucemia`: Páncreas, Insulina, Célula, Glucagón, Hígado
- `lactosa`: Lactosa, Lactasa, Se absorben, Bacterias, Sin lactosa
- `grasos`: Saturado, Cis, Trans, Carboxilo, Doble enlace
- `adipocito`: Tejido adiposo, Adipocito, Gota de grasa, Núcleo, Triglicérido, Enlace éster
- `ceras`: De abeja, Lanolina, Cerumen, Cutina, Suberina, Espermaceti
- `membrana`: Cabeza polar, Colas apolares, Colesterol, Proteína, Glucocálix, Fosfolípido
- `mielina`: Soma, Axón, Vaina de mielina, Nodo de Ranvier, Capas de membrana
- `esteroides`: Colesterol, H. sexuales, Cortisol, Sales biliares, Vitamina D, Ecdisona
- `vitaminas`: Vitamina A, Vitamina D, Vitamina E, Vitamina K
- `arteria`: Arteria sana, LDL, HDL, Placa, Coágulo
- `digegrasa`: Grasa, Bilis, Lipasa, Vellosidad, Quilomicrón
- `enlaces`: Alfa α(1→4), Beta β(1→4), C1, C4, Agua
- `componentes`: Alcohol, Ácido graso, Carboxilo
- `reacciones`: Esterificación, Enlace éster, Agua, Saponificación, Jabón, Glicerol
- `circuito`: Emisor, Receptor, Mensaje, Código, Canal, Referente, Contexto, Ruido
- `funciones`: Expresiva, Apelativa, Referencial, Fática, Poética, Metalingüística
- `organizadores`: Mapa conceptual, Mapa mental, Ishikawa, Diagrama de flujo, Diagrama de Venn, Organigrama, Línea de tiempo, Cuadro sinóptico
- `redes`: LinkedIn, Facebook, YouTube, X (Twitter), WhatsApp, Instagram, Pinterest, Snapchat, Twitch, Telegram, Discord, TikTok
- `nivelengua`: Pragmática, Semántica, Sintaxis, Morfología, Fonología
- `ciencias`: Sociolingüística, Psicolingüística, Neurolingüística, Etnolingüística, Computacional, Aplicada
- `caracteres`: Universal, Innato, Racional, Aprendible, Doble articulación, Creativo
- `triada`: Lenguaje, Lengua, Norma, Habla
- `variedades`: Diatópica, Diastrática, Diafásica, Diacrónica
- `lenguasperu`: Awajún, Kukama, Shipibo-konibo, Asháninka, Quechua, Jaqaru, Aimara
- `romances`: Latín vulgar, Rumano, Italiano, Francés, Catalán, Español, Portugués
- `acentos`: Aguda, Grave, Esdrújula, Sobresdrújula
- `vocalicas`: Diptongo creciente, Diptongo decreciente, Diptongo homogéneo, Triptongo, Hiato simple, Hiato acentual
- `diacritica`: Tú / tu, Él / el, Mí / mi, Sí / si, Té / te, Dé / de, Sé / se, Más / mas
- `casostilde`: Adverbios en -mente, Compuesta sin guion, Compuesta con guion, Verbo con pronombre
- `mayus`: Al empezar, Personas y animales, Lugares, Instituciones, Fiestas y épocas, Siglas
- `homofonas`: Vaca / baca, Tubo / tuvo, Hola / ola, Casa / caza, Cocer / coser, Ciervo / siervo
- `comas`: Enumerativa, Vocativa, Explicativa, Elíptica, Hiperbática, Conjuntiva
- `puntos`: Punto, Punto y coma, Dos puntos, Puntos suspensivos
- `dobles`: Interrogación y exclamación, Paréntesis, Comillas, Raya, Guion, Diéresis
- `proteformas`: Hemoglobina, Anticuerpo, Colágeno, Queratina
- `aminoacido`: Carbono alfa, Amino, Carboxilo, Hidrógeno, Cadena lateral
- `peptidico`: Condensación, Enlace peptídico, Agua, Hidrólisis, Aminoácidos
- `protefunciones` (en **zigzag**: un dibujo por función y sus ejemplos al lado, alternando izquierda y derecha; va con título propio y cada línea es `Nombre | qué hace | **Ejemplo**: dónde / **Ejemplo**: dónde`): Estructural, Catalítica, Reguladora, Reserva, Defensa, Contráctil, Transporte. Para otra lámina en zigzag: su función recibe `(N, _, k)`, devuelve el dibujo k y lleva `.zigzag = true`
- `niveles` (en **zigzag**; `# Enlaces` y `# Ejemplos` hacen de subtítulos dentro de la lista): Primaria, Secundaria, Terciaria, Cuaternaria
- `desnatura`: Proteína nativa, Calor o ácido, Desnaturalizada, Enlaces peptídicos, Renaturalización
- `falciforme`: Glóbulo normal, Glutámico, Valina, Glóbulo en hoz, Capilar tapado
- `enzima`: Sitio activo, Sustrato, Complejo E–S, Productos, Enzima libre
- `factores`: Temperatura óptima, Desnaturalización, Pepsina, Amilasa, Tripsina
- `inhibidores`: Sin inhibidor, Competitivo, No competitivo
- `nucleotido`: Fosfato, Pentosa, Base nitrogenada, Nucleósido, Nucleótido
- `bases`: Adenina, Guanina, Citosina, Timina, Uracilo
- `fosfodiester`: Condensación, Enlace fosfodiéster, Agua, Hidrólisis, Nucleótidos
- `dobleh`: Esqueleto, Par A = T, Par G ≡ C, Una vuelta, Ancho
- `arn`: ARN mensajero, ARN de transferencia, Anticodón, ARN ribosómico
- `replicacion`: Helicasa, ADN polimerasa, Cadena líder, Fragmentos de Okazaki, Ligasa
- `transcripcion`: ARN polimerasa, ADN molde, Intrones, Exones, ARNm maduro
- `traduccion`: Ribosoma, ARNm, Codón, Anticodón, ARNt, Polipéptido
- `virus` (desnudo y VIH): Ácido nucleico, Capsómero, Cápside, Envoltura, gp120, gp41, Transcriptasa inversa
- `capsides` (zigzag, con título): Icosaédrica, Helicoidal, Compleja
- `cicloviral`: Fijación, Penetración, Síntesis, Ensamblaje, Lisis, Profago, División, Inducción
- `vih`: Fijación, Transcriptasa inversa, Integrasa, Provirus, Síntesis, Gemación
- `viroprion`: Viroide, Proteína normal, Prión, Contagia su forma, Fibras, Placas
- `bacteria`: Cápsula, Pared celular, Membrana, Nucleoide, Plásmido, Ribosomas 70S, Pili, Flagelo, Inclusiones
- `baltimore`: ADN bicatenario, ADN monocatenario, ARN bicatenario, ARN (+), ARN (–), Retrovirus, Hepadnavirus (grupos I a VII y su camino al ARNm)
- `flagelo`: Filamento, Gancho, Cuerpo basal
- `flagelotipos` (en **rejilla**: cada parte es una caja con su dibujo y debajo su característica, sin tarjetas aparte; va con título propio): Átrica, Monótrica, Lofótrica, Anfítrica, Anfilofótrica, Perítrica. Para otra en rejilla: su función recibe `(N, _, k)`, devuelve `celda(dibujo)` y lleva `.rejilla = columnas`
- `formasbact` (en rejilla, con título): Cocos, Diplococos, Tétradas, Sarcinas, Estreptococos, Estafilococos, Bacilos, Vibrios, Espirilos, Espiroquetas
- `gram`: Peptidoglucano, Ácidos teicoicos, Membrana externa, LPS, Porina
- `fision`: Duplica su ADN, Se alarga, Tabique, Dos células
- `recombina` (zigzag, con título): Transformación, Transducción, Conjugación
- `arqueas` (zigzag, con título): Metanógenas, Halófilas, Termófilas
- `celanimal`: Núcleo, Nucléolo, Retículo, Golgi, Mitocondria, Centriolos, Membrana
- `celvegetal`: Pared celular, Plasmodesmos, Cloroplasto, Vacuola central, Amiloplasto, Dictiosoma
- `paredveg`: Lámina media, Pared primaria, Pared secundaria, Membrana, Plasmodesmo
- `uniones` (rejilla, con título): Estrecha, Adherente, Desmosoma, Hemidesmosoma, Comunicante (gap)
- `transporte`: Difusión simple, Canal, Transportador, Bomba Na⁺/K⁺, Cotransporte
- `osmosis` (rejilla, con título): Hipotónico, Isotónico, Hipertónico
- `vesiculas` (rejilla, con título): Fagocitosis, Pinocitosis, Por receptor, Exocitosis
- `citoesq` (rejilla, con título): Microfilamentos, Filamentos intermedios, Microtúbulos
- `centrocilio`: Centriolo, Material pericentriolar, Axonema, Dineína, Cuerpo basal
- `endomembranas`: Carioteca, RER, REL, Vesícula, Golgi, Lisosoma, Secreción
- `vacuolas` (rejilla, con título): Central, Digestiva, Contráctil
- `mitocondria`: Membrana externa, Espacio intermembrana, Membrana interna, Cresta, ATP sintasa, Matriz, ADN circular
- `cloroplasto`: Membrana externa, Membrana interna, Tilacoide, Grana, Lumen, Estroma, ADN circular, Almidón
- `historiacel` (historia en **zigzag**: una card ancha por autor y el dibujo cambia de lado; cada línea es `Año · Autor | hecho | dato / dato | foto opcional assets/…webp`; tiene 20 dibujos en este orden: Janssen, Hooke, Leeuwenhoek, Dutrochet, Brown, Schleiden, Schwann, Purkinje, Virchow, Schultze, Miescher, Flemming, Altmann, Golgi, Ruska, Watson y Crick, Palade, De Duve, Margulis, Singer y Nicolson)
- `teoriacel` (4 postulados con foto de sus autores: `Idea | explicación | Autor, año = assets/img/…webp; Autor, año = …`, y al final `FOTOS: crédito`)
- `mosaico` (membrana detallada, 8 partes): Monocapa externa, Monocapa interna, Fosfolípido, Colesterol, Proteína integral, Proteína periférica, Glucolípido, Glucoproteína
- `movfosfo` (rejilla, con título): Rotación, Traslación, Flip-flop, Micela, Liposoma
- `porte` (rejilla, con título): Uniporte, Simporte, Antiporte
- `endosimbiosis` (rejilla, con título): Célula ancestral, Mitocondria, Cloroplasto
- `nucleo`: Carioteca, Poro nuclear, Lámina nuclear, Nucléolo, Eucromatina, Heterocromatina, Retículo
- `cromatina`: Doble hélice, Nucleosoma, Fibra de 30 nm, Bucles, Cromosoma
- `cromosomas` (rejilla, con título): Metacéntrico, Submetacéntrico, Acrocéntrico, Telocéntrico
- `metabol` (rejilla, con título): Anabolismo, Catabolismo, Anfibolismo
- `hojafoto` (con título): Haz y cutícula, Mesófilo, Tejido vascular, Estoma, Célula vegetal, Cloroplasto, Tilacoide, Estroma
- `respira` (resumen vertical en movimiento): Glucólisis, Lanzaderas, Acetilación, Ciclo de Krebs, Cadena respiratoria, Agua, ATP sintasa, Total
- `vias` (rejilla, con título): Lineal, Cíclica, Ramificada
- `atp`: Adenina, Ribosa, Tres fosfatos, Enlaces de alta energía, Hidrólisis, Fosforilación
- `pigmentos` (rejilla, con título): Clorofila a, Clorofila b, Carotenoides, Ficobilinas
- `faseluz`: Fotosistema II, Fotólisis, Citocromo b₆f, Fotosistema I, NADP⁺ reductasa, ATP sintasa
- `calvin`: Fijación, RuBisCO, Reducción, Sale un G3P, Regeneración
- `plantasc` (rejilla, con título): C3, C4, CAM
- `glucolisis`: Hexocinasa, Isomerasa, Fosfofructocinasa, Aldolasa, Triosa isomerasa, G3P deshidrogenasa, Fosfoglicerato cinasa, Mutasa, Enolasa, Piruvato cinasa
- `fermenta` (rejilla, con título): Láctica, Alcohólica
- `krebs`: Citrato, Isocitrato, α-cetoglutarato, Succinil-CoA, Succinato, Fumarato, Malato, Oxalacetato
- `cadenaresp`: Complejo I, Complejo II, Coenzima Q, Complejo III, Citocromo c, Complejo IV, ATP sintasa
- `integra`: Glúcidos, Lípidos, Proteínas, Acetil-CoA, Ciclo de Krebs, Cadena respiratoria
- `morfemas`: Lexema, Derivativo, Flexivo, Libre
- `afijos`: Prefijo, Sufijo, Interfijo
- `formacion`: Yuxtaposición, Composición propiamente dicha, Parasíntesis con prefijo, Parasíntesis con dos raíces
- `otrosproc`: Onomatopeya, Acortamiento, Sigla, Acrónimo
- `tiposigno`: Indicio, Ícono, Símbolo, Señal
- `propsigno`: Arbitrario, Lineal, Inmutable, Mutable
- `denota`: Denotación, Connotación
- `clasesnom`: Común y propio, Concreto y abstracto, Individual y colectivo, Contable y no contable
- `formanom`: Primitivo, Derivado, Simple, Compuesto
- `generonom`: Heterónimo, Común de dos, Epiceno, Ambiguo, Distingüendo
- `clasesadj`: Especificativo, Explicativo, Relacional, Gentilicio
- `gradosadj`: Positivo, Comparativo, Superlativo absoluto, Superlativo relativo
- `determinat`: Demostrativo, Posesivo, Numeral, Indefinido, Interrogativo, Exclamativo
- `numerales`: Cardinal, Ordinal, Multiplicativo, Fraccionario
- `personasgram`: Primera persona, Segunda persona, Tercera persona
- `usosse`: Reflexivo, Recíproco, Reemplaza a «le», Impersonal
- `clasespron`: Demostrativo, Posesivo, Numeral, Indefinido
- `relaint`: Relativo, Interrogativo, Exclamativo
- `accidverbo`: Persona, Número, Tiempo, Modo, Aspecto, Voz
- `modosverbo`: Indicativo, Subjuntivo, Imperativo
- `verboides`: Infinitivo, Gerundio, Participio
- `clasesverbo`: Copulativo, Transitivo, Intransitivo, Reflexivo, Recíproco, Impersonal
- `conjugverbo`: Regular, Irregular, Defectivo
- `actitudhab`: Enunciativa, Interrogativa, Exclamativa, Exhortativa, Desiderativa, Dubitativa
- `partessujeto`: Núcleo, Modificador directo, Modificador indirecto, Aposición
- `complverbo`: Objeto directo, Objeto indirecto, Circunstancial, Agente, De régimen, Predicativo
- `coordinadas`: Copulativa, Disyuntiva, Adversativa, Explicativa, Consecutiva
- `subordinadas`: Sustantiva, Adjetiva, Adverbial
- `prefgriegos`: Anfi-, Peri-, Epi-, Anti-, Hiper- / Hipo-, Endo- / Exo-
- `sufgriegos`: -fobia, -filia, -teca, -itis
- `preflatinos`: Sub-, Circun-, Inter-, Extra-, Retro-, Ex- / In-
- `elemlatinos`: -voro, -cida, -cultura, -fero
- `clasesin`: Conceptual, Referencial, Contextual, Connotativa
- `clasesant`: Propia, Complementaria, Recíproca
- `homografas`: Llama, Vino, Río, Nada
- `paronimas`: Abeja / Oveja, Absolver / Absorber, Actitud / Aptitud, Aprender / Aprehender
- `nivelesleer`: Literal, Inferencial, Crítico
- `intenciones`: Informar, Explicar, Convencer, Entretener
- `sentidoctx`: Sinónimo, Antónimo, Expresión
- `incompat`: Niega, Tergiversa, Generaliza, Se aparta
- `contenidotx`: Científico, Humanístico, Literario, Filosófico
- `ubicaidea`: Analizante, Sintetizante, Encuadrado, Sintetizante-analizante, Paralelo
- `argumentos`: De autoridad, De datos, De ejemplo, De analogía
- `preguntasin`: Por definición, Palabra sola, En contexto
- `clasesinx`: Total, Parcial, De grado, Sintáctica
- `distractores`: El contrario, El parecido, De otra categoría, Del mismo tema, De otro grado
- `clasesantx`: Gradual, Complementaria, Recíproca, Por prefijo
- `criteriosant`: Misma categoría, Mismo rasgo, Mayor oposición
- `trampasant`: El sinónimo, El parecido, El tibio, Otra categoría
- `clasesserie`: Sinónimos, Contrarios, Del mismo grupo, Parte y todo, Causa y efecto, En orden
- `criteriosexc`: Por sinonimia, Por grupo, Por afinidad, Por las partes, Por causa, Por el rasgo exacto
- `criterioselim`: Disociación, Redundancia, Contradicción
- `trampaselim`: La muy general, La muy particular, La que repite palabras, La que opina
- `relana1`: Sinonimia, Antonimia, Intensidad, Especie y género, Parte y todo, Elemento y conjunto
- `relana2`: Causa y efecto, Agente e instrumento, Agente y lugar, Materia y producto, Instrumento y función, Objeto y característica
- `trampasana`: El orden al revés, El mismo tema, La relación amplia, Otra categoría
- `relconcept`: Inclusión necesaria, Inclusión posible, Complementarios, Equivalentes
- `rimastemas`: La poesía, El amor ilusionado, El desengaño, La soledad y la muerte
- `ismosz`: Futurismo, Cubismo, Dadaísmo, Expresionismo, Surrealismo, Creacionismo
- `tecnicasz`: Monólogo interior, Ruptura del tiempo, Perspectiva múltiple, Dato escondido
- `tragshakes`: Otelo, Macbeth, El rey Lear, Julio César
- `partesodisea`: Telemaquia, Aventuras, Venganza
- `tragicos`: Esquilo, Sófocles, Eurípides
- `trescantares`: Destierro, Bodas, Afrenta de Corpes
- `tresreinos`: Infierno, Purgatorio, Paraíso
- `epicasmay`: Epopeya, Cantar de gesta, Poema épico
- `liricasmay`: Oda, Elegía, Égloga
- `dramasmay`: Tragedia, Comedia, Drama
- `simet`: Símil, Metáfora impura, Metáfora pura
- `figrepite`: Anáfora, Polisíndeton, Aliteración
- `nivolasz`: Niebla, Abel Sánchez, La tía Tula, San Manuel Bueno, mártir
- `librosl`: Romancero gitano, Poeta en Nueva York, Llanto por Ignacio Sánchez Mejías
- `trilogiar`: Bodas de sangre, Yerma, La casa de Bernarda Alba
- `huevosz`: Huevo de oro, Huevo de plata, Huevo de cobre
- `renacol`: Amarilis, Clarinda, Fray Diego de Hojeda
- `melgarz`: Yaravíes, Odas y elegías, Carta a Silvia, Fábulas
- `pradaz`: Contra la herencia colonial, A favor del indio, Por la ciencia y los jóvenes
- `vallejoz`: Modernista y posmodernista, Vanguardista, Social y humana
- `ascmist`: Ascética, Mística
- `salidasq`: Primera salida, Segunda salida, Tercera salida
- `discontinuos`: Lista, Tabla, Gráfico, Mapa, Infografía, Aviso
- `cuerpogriego` (rejilla, con título): Cefalo-, Oftalmo-, Rino-, Cardio-, Hepato-, Gastro-, Nefro-, Podo-

## Figuras que ya existen (`[FIGURA] nombre`)
`peroxisoma`, `escalaviral`, `pruebavih`, `endospora`, `bacteutil`, `zwitterion`, `quiral`, `glucosa`, `enlace`, `trigliceridos`, `fotosintesis`, `fischer`, `haworth`, `anomeros`, `reserva`, `estructural`, `reconocimiento`, `acidograso`, `bicapa`, `esteroide`, `rutas`, `rupestre`, `caral`, `mapalitico`, `maparcaico`, `periodos`, `espejo`, `glualimentos`, `glucho`, `gluosas`, `glunombre`, `glusoluble`, `gluoligo`, `gluhomo`, `gluinulina`, `glusalud`, `lipagua`, `omega`, `jabon`, `glucolipido`, `terpenos`, `aspirina`, `sudan`, `cabezacola`, `lipoprot`, `idavuelta`, `publico`, `vocales`, `preguntas`, `letrasbv`, `letrasgj`, `letrash`, `letrasz`, `letrasll`, `familiaflor`, `verbopartes`, `cambiano`, `triangulosig`, `nofumar`, `dosplanos`, `transito`, `nucleosn`, `plurales`, `funcionadj`, `posadj`, `concordadj`, `distancias`, `detpron`, `reemplaza`, `cliticos`, `lelola`, `tiemposverbo`, `vozverbo`, `partesperif`, `lineaverbo` (vertical), `oracionpartes`, `arbolsint`, `concuerdasv`, `dospredicados`, `puntofinal`, `vocativo`, `atriblo`, `cambiaye`, `pruebasub`, `origenesp`, `lexicopartes`, `numciclos`, `hipotrampa`, `modusop`, `relsem`, `hiperflor`, `holobici`, `hojapoli`, `arboltexto`, `sombreros`, `pistas`, `extrapola`, `subrayado`, `titulojusto`, `temajusto`, `explimpli`, `cantidades`, `verbosinf`, `ratonera`, `tresojos`, `lineacuento`, `retratogato`, `trespisos`, `pasosreceta`, `dosglobos`, `mesatesis`, `discrepa`, `carastono`, `ejetrampa`, `textomarcado`, `respuestapasos`, `parrafoarg`, `tecnicasnn`, `ciudadfig`, `indigenafig`, `pacofig`, `trilcefig`, `posmoderno`, `temaschoc`, `modernope`, `realismope`, `rasgospalma`, `tradicionfig`, `rasgosromp`, `romperu`, `catitafig`, `rasgoscost`, `costumfig`, `emancipa`, `trescolonia`, `garcimundo`, `coplafig`, `cronicafig`, `tesisoll`, `ollantafig`, `mitoley`, `rasgosinca`, `oralidad`, `conflictol`, `simblorca`, `rasgosv`, `unionv`, `simbmachado`, `nivolafig`, `rasgosn`, `desastren`, `suenofig`, `comedianueva`, `temasbarr`, `barrocofig`, `quijsancho`, `amoslaz`, `picarofig`, `tiposnov`, `italiaespana`, `puentexv`, `dossiglos`, `icebergfig`, `dignidad`, `viejomar`, `rompec`, `temaskafka`, `samsafig`, `caligrama`, `simbfig`, `rasgosvang`, `causasvang`, `vangfig`, `temascrimen`, `raskofig`, `bovarismo`, `burguesfig`, `emmafig`, `naturalupa`, `rasgosreal`, `espejoreal`, `leyendasfig`, `romespana`, `otrosrom`, `faustofig`, `rasgosrom`, `sturm`, `romneo`, `fabulasfig`, `siforzado`, `tresunidades`, `lineaneo`, `serono`, `veronafig`, `arquetipos`, `petrarquismo`, `tresitalia`, `rasgosren`, `teoantropo`, `tresnum`, `donnangel`, `rasgosmed`, `medievalfig`, `eneasfig`, `romacopia`, `ciegove`, `teatrogr`, `itacafig`, `rutaodiseo`, `rasgosclas`, `clasicocar`, `figmueve`, `ideajuego`, `metosin`, `figmapa`, `dramasmen`, `escenario`, `medidaverso`, `liricasmen`, `lirafig`, `epicasmen`, `elemnarr`, `tresvoces`, `artepalabra`, `escaleraconc`, `abuelobaston`, `pruebasin`, `tiposimplicada`, `remolinoimp`, `dosmiradas`, `cajaconcepto`, `horvertana`, `gatollanta`, `ordenana`, `cogenericosana`, `estructuraana`, `puenteana`, `cualquieraposicion`, `tapaoracion`, `cadenapistas`, `dosrepetidas`, `temaenfoque`, `partesoracion`, `tijeraoracion`, `textoserie`, `nivelexc`, `formatosexc`, `intrusoexc`, `tresformas`, `afinaregla`, `ordenserie`, `reglaserie`, `trenserie`, `pareslibro`, `pistapero`, `ligeroctx`, `tachados`, `lineadistancia`, `escalatemp`, `dosformas`, `signocontrario`, `dosextremos`, `calmafuego`, `familiasin`, `piezapalabra`, `lupapista`, `pesadoctx`, `termogrado`, `partespreg`, `balanzasin`, `nolinguistica`, `chat`, `afiches`, `protealimentos`, `activacion`, `atp`, `empaque`, `dogma`, `simbolos`, `articulacion`, `ejes`, `diglosia`, `orgconcep`, `orgmental`, `orgsemantico`, `orgmente`, `orgsinop`, `orgdoble`, `orgpez`, `orgcargos`, `orgvenn`, `orglinea`, `orguve`, `orgcruz`, `redclases`

## Simuladores para `[LABORATORIO]`
`lab-atlas`, `lab-atomo`, `lab-balanceo`, `lab-celula`, `lab-circuito`, `lab-funciones`, `lab-mitosis`, `lab-mru`, `lab-optica`, `lab-parabolico`, `lab-plano-inclinado`, `lab-punnett`, `lab-tabla`, `lab-triangulos`, `lab-trigo`

**Que no se corte en celular:** en viñetas con dibujo escribe los ordinales con letras («segundo», no «2.°»: el signo salta de línea) y no pongas una coma pegada a una palabra resaltada larga.
