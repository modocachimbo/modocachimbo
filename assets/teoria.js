/* =========================================================
   Modo Cachimbo · Teoría interactiva: formato de texto → partes
   Lo usan teoria.html (para mostrarla) y el panel (Panel → Teoría,
   para revisar errores y contar las partes antes de guardar).

   Cómo se escribe (una marca al inicio de la línea; lo que sigue
   hasta la próxima marca es su contenido):

   [PARTE] Título de la parte
   [ENGANCHE] Pregunta curiosa para antes de leer
   A) opción  B) opción  C) opción   (una por línea)
   CLAVE: B
   POR QUÉ: explicación que se muestra al final de la parte
   [TEMA] Nombre              → las partes siguientes son de otro tema (barra de otro color)
   [CONCEPTO] Título          → párrafos; «- » viñeta, «-- » sub-viñeta; **negrita**, ==resaltado==, _cursiva_, $fórmula$
   [FÓRMULA] $E = \rho g V$   → debajo, una por línea: $símbolo$ | qué es | unidad  (tabla «Donde»); una línea sin | es la nota.
     Título propio: [FÓRMULA: Empuje] $…$ · Más fórmulas del mismo grupo: otra línea que empiece con $…$, con « > cuándo se usa» si hace falta
     Color por letra (igual en la fórmula y en «Donde»): \va{F} \vb{m} \vc{a} … hasta \vf · Química: $\ce{2H2 + O2 -> 2H2O}$ (mhchem) · Valor absoluto: \lvert x \rvert (el | separa columnas)
   [TARJETAS] Título          → una por línea: Nombre | detalle
   [ÁRBOL] Raíz               → una rama por línea: Nombre | detalle
   [PASOS] Título             → un paso por línea
   [OJO] texto que cae en el examen
   [DATO] ¿Sabías que…?
   [GRÁFICO: tipo] … [/GRÁFICO]  (mismos gráficos que en las preguntas)
   [IMAGEN] https://…         → la línea de abajo es el pie
   [FIGURA: fila] nombre     → lista con dibujos en otra forma: fila, ruta (zigzag) o cuadro; [LÁMINA: izquierda|derecha] pone la lámina a un costado; [LÁMINA: zigzag arriba] = dos cards por fila con el dibujo encima; [LÍNEA: fila] = línea horizontal
   [FIGURA] glucosa           → figuras animadas: glucosa, enlace, trigliceridos, fotosintesis, fischer, haworth, anomeros, reserva, estructural (si va justo después de un bloque, se pone al lado)
   [LABORATORIO] lab-celula   → botón al simulador; abajo, el texto
   [ENTENDISTE] pregunta + A) B) C) + CLAVE + POR QUÉ (y si quieres NIVEL: intermedio o avanzado)
   --- bloques del kit (2026-12) ---
   [DEFINICIÓN] Término        → ORIGEN: del griego… (opcional) y párrafos
   [COMPARA] Título: A vs B   → (título opcional) una fila por línea: izquierda | derecha
   [TABLA] Título             → filas con | ; la 1.ª es el encabezado
   [CIFRAS]                   → una por línea: 4 | kcal por gramo
   [TRUCO] CHONPS             → abajo, qué significa
   [GLOSARIO] Título          → tarjetas que giran: Término | definición
   [LÍNEA] Título             → línea de tiempo: 1532 | hecho. Con detalle: 2004 | Facebook | facebook | ejemplo corto, y debajo sus viñetas con -
   [LÁMINA] planta · Título    → dibujo grande con sus partes señaladas; una por línea: Nombre | explicación (los nombres salen en el dibujo; dibujos en assets/teoria-laminas.js)
   [MAPA] Raíz                → mapa conceptual; una rama por línea: Rama | detalle | hijo; hijo; hijo | dibujo (uno, dos, muchos, mixto) | grupo · detalle
                                [MAPA] Raíz · Título; un hijo con ejemplos se escribe  Hijo: ejemplo / ejemplo
   [NEMOTECNIA] Para qué sirve → FRASE: … (opcional) y una por línea: MA | Maltosa | detalle (la sílaba se resalta en la palabra)
   [EJEMPLO] Enunciado        → problema resuelto; un paso por línea: Qué hago | operación; al final RESPUESTA: … (se destapan de uno en uno)
   [FICHA] Nombre · subtítulo → autor o personaje; una por línea: Obra | dato (opcional: FOTO: assets/… | crédito)
   [LEYES] Título              → tarjetas de leyes (Matemática); una por línea: Nombre | $fórmula$ | $ejemplo$ | condición o aclaración (las dos últimas, opcionales)
   [CAUSAS] Hecho             → causas y consecuencias; por línea: C: … o E: …
   [TEXTO] Título · autor     → fragmento para leer, con ==resaltado==; si es un poema, termina cada verso con « /» y sale uno por línea
   [CASO] Título              → caso clínico o de la vida real: la historia; PREGUNTA: … (se piensa) y luego RESPUESTA: … con viñetas «- » (se destapa)
   [ABIERTA] Pregunta         → pregunta para escribir la respuesta (se guarda en el equipo del alumno): PISTA: … (opcional), RESPUESTA: … (modelo, se destapa) y «- » lo que debe tener la respuesta
   [VF]                       → una por línea: V: enunciado | por qué  (o F:)
   ========================================================= */
(function () {
  if (window.MCTeoria) return;
  var LETRAS = 'ABCDE';
  var NOMBRES = {
    'PARTE': 'parte', 'TEMA': 'tema', 'ENGANCHE': 'enganche', 'CONCEPTO': 'concepto', 'FÓRMULA': 'formula', 'FORMULA': 'formula',
    'TARJETAS': 'tarjetas', 'ÁRBOL': 'arbol', 'ARBOL': 'arbol', 'PASOS': 'pasos', 'OJO': 'ojo', 'DATO': 'dato',
    'GRÁFICO': 'grafico', 'GRAFICO': 'grafico', 'IMAGEN': 'imagen', 'FIGURA': 'figura', 'LABORATORIO': 'laboratorio',
    'ENTENDISTE': 'check', '¿ENTENDISTE?': 'check',
    'DEFINICIÓN': 'definicion', 'DEFINICION': 'definicion', 'COMPARA': 'compara', 'TABLA': 'tabla', 'CIFRAS': 'cifras',
    'TRUCO': 'truco', 'GLOSARIO': 'glosario', 'LÍNEA': 'linea', 'LINEA': 'linea', 'VF': 'vf',
    'LÁMINA': 'lamina', 'LAMINA': 'lamina', 'MAPA': 'mapa',
    'NEMOTECNIA': 'nemo', 'MNEMOTECNIA': 'nemo', 'EJEMPLO': 'ejemplo', 'FICHA': 'ficha', 'CAUSAS': 'causas', 'TEXTO': 'texto', 'CASO': 'caso', 'ABIERTA': 'abierta',
    'LEYES': 'leyes'
  };
  var REDES = ['linkedin', 'facebook', 'youtube', 'x', 'whatsapp', 'instagram', 'pinterest', 'snapchat', 'twitch', 'telegram', 'discord', 'tiktok'];
  var FIGURAS = ['peroxisoma', 'escalaviral', 'pruebavih', 'endospora', 'bacteutil', 'glucosa', 'enlace', 'trigliceridos', 'fotosintesis', 'fischer', 'haworth', 'anomeros', 'reserva', 'estructural', 'reconocimiento', 'acidograso', 'bicapa', 'esteroide', 'rutas', 'rupestre', 'caral', 'mapalitico', 'maparcaico', 'periodos', 'espejo', 'glualimentos', 'glucho', 'gluosas', 'glunombre', 'glusoluble', 'gluoligo', 'gluhomo', 'gluinulina', 'glusalud', 'lipagua', 'omega', 'jabon', 'glucolipido', 'terpenos', 'aspirina', 'sudan', 'cabezacola', 'lipoprot', 'idavuelta', 'nolinguistica', 'chat', 'afiches', 'protealimentos', 'activacion', 'atp', 'empaque', 'dogma', 'zwitterion', 'quiral', 'simbolos', 'articulacion', 'ejes', 'diglosia', 'orgconcep', 'orgmental', 'orgsemantico', 'orgmente', 'orgsinop', 'orgdoble', 'orgpez', 'orgcargos', 'orgvenn', 'orglinea', 'orguve', 'orgcruz', 'redclases', 'publico', 'vocales', 'preguntas', 'letrasbv', 'letrasgj', 'letrash', 'letrasz', 'letrasll', 'familiaflor', 'verbopartes', 'cambiano', 'triangulosig', 'nofumar', 'dosplanos', 'transito', 'nucleosn', 'plurales', 'funcionadj', 'posadj', 'concordadj', 'distancias', 'detpron', 'reemplaza', 'cliticos', 'lelola', 'tiemposverbo', 'vozverbo', 'partesperif', 'lineaverbo', 'oracionpartes', 'arbolsint', 'concuerdasv', 'dospredicados', 'puntofinal', 'vocativo', 'atriblo', 'cambiaye', 'pruebasub', 'origenesp', 'lexicopartes', 'numciclos', 'hipotrampa', 'modusop', 'relsem', 'hiperflor', 'holobici', 'hojapoli', 'arboltexto', 'sombreros', 'pistas', 'extrapola', 'subrayado', 'titulojusto', 'temajusto', 'explimpli', 'cantidades', 'verbosinf', 'ratonera', 'tresojos', 'lineacuento', 'retratogato', 'trespisos', 'pasosreceta', 'dosglobos', 'mesatesis', 'discrepa', 'carastono', 'ejetrampa', 'textomarcado', 'respuestapasos', 'parrafoarg', 'balanzasin', 'partespreg', 'termogrado', 'pesadoctx', 'lupapista', 'piezapalabra', 'familiasin', 'calmafuego', 'dosextremos', 'signocontrario', 'dosformas', 'escalatemp', 'lineadistancia', 'tachados', 'ligeroctx', 'pistapero', 'pareslibro', 'trenserie', 'reglaserie', 'ordenserie', 'afinaregla', 'tresformas', 'intrusoexc', 'formatosexc', 'nivelexc', 'textoserie', 'tijeraoracion', 'partesoracion', 'temaenfoque', 'dosrepetidas', 'cadenapistas', 'tapaoracion', 'cualquieraposicion', 'puenteana', 'estructuraana', 'cogenericosana', 'ordenana', 'gatollanta', 'horvertana', 'cajaconcepto', 'dosmiradas', 'remolinoimp', 'tiposimplicada', 'pruebasin', 'abuelobaston', 'escaleraconc', 'artepalabra', 'tresvoces', 'elemnarr', 'epicasmen', 'lirafig', 'liricasmen', 'medidaverso', 'escenario', 'dramasmen', 'figmapa', 'metosin', 'ideajuego', 'figmueve', 'clasicocar', 'rasgosclas', 'rutaodiseo', 'itacafig', 'teatrogr', 'ciegove', 'romacopia', 'eneasfig', 'medievalfig', 'rasgosmed', 'donnangel', 'tresnum', 'teoantropo', 'rasgosren', 'tresitalia', 'petrarquismo', 'arquetipos', 'veronafig', 'serono', 'lineaneo', 'tresunidades', 'siforzado', 'fabulasfig', 'romneo', 'sturm', 'rasgosrom', 'faustofig', 'otrosrom', 'romespana', 'leyendasfig', 'espejoreal', 'rasgosreal', 'naturalupa', 'emmafig', 'burguesfig', 'bovarismo', 'raskofig', 'temascrimen', 'vangfig', 'causasvang', 'rasgosvang', 'simbfig', 'caligrama', 'samsafig', 'temaskafka', 'rompec', 'viejomar', 'dignidad', 'icebergfig', 'dossiglos', 'puentexv', 'italiaespana', 'tiposnov', 'picarofig', 'amoslaz', 'quijsancho', 'barrocofig', 'temasbarr', 'comedianueva', 'suenofig', 'desastren', 'rasgosn', 'nivolafig', 'simbmachado', 'unionv', 'rasgosv', 'simblorca', 'conflictol', 'oralidad', 'rasgosinca', 'mitoley', 'ollantafig', 'tesisoll', 'cronicafig', 'coplafig', 'garcimundo', 'trescolonia', 'emancipa', 'costumfig', 'rasgoscost', 'catitafig', 'romperu', 'rasgosromp', 'tradicionfig', 'rasgospalma', 'realismope', 'modernope', 'temaschoc', 'posmoderno', 'trilcefig', 'pacofig', 'indigenafig', 'ciudadfig', 'tecnicasnn'];
  var LAMINAS = ['hojafoto', 'respira', 'metabol', 'vias', 'atp', 'pigmentos', 'faseluz', 'calvin', 'plantasc', 'glucolisis', 'fermenta', 'krebs', 'cadenaresp', 'integra', 'teoriacel', 'historiacel', 'mosaico', 'movfosfo', 'porte', 'celanimal', 'celvegetal', 'paredveg', 'uniones', 'transporte', 'osmosis', 'vesiculas', 'citoesq', 'centrocilio', 'endomembranas', 'vacuolas', 'mitocondria', 'cloroplasto', 'endosimbiosis', 'nucleo', 'cromatina', 'cromosomas', 'virus', 'capsides', 'baltimore', 'cicloviral', 'vih', 'viroprion', 'bacteria', 'formasbact', 'flagelo', 'flagelotipos', 'gram', 'fision', 'recombina', 'arqueas', 'planta', 'celula', 'osa', 'epimeros', 'anillo', 'osas', 'disacaridos', 'digestion', 'almidon', 'glucogeno', 'celulosa', 'seres', 'glucemia', 'lactosa', 'grasos', 'adipocito', 'ceras', 'membrana', 'mielina', 'esteroides', 'vitaminas', 'arteria', 'digegrasa', 'enlaces', 'componentes', 'reacciones', 'circuito', 'funciones', 'organizadores', 'proteformas', 'aminoacido', 'peptidico', 'niveles', 'desnatura', 'falciforme', 'enzima', 'factores', 'inhibidores', 'nucleotido', 'bases', 'fosfodiester', 'dobleh', 'arn', 'replicacion', 'transcripcion', 'traduccion', 'protefunciones', 'redes', 'nivelengua', 'ciencias', 'caracteres', 'triada', 'variedades', 'lenguasperu', 'romances', 'acentos', 'vocalicas', 'diacritica', 'casostilde', 'mayus', 'homofonas', 'comas', 'puntos', 'dobles', 'morfemas', 'afijos', 'formacion', 'otrosproc', 'tiposigno', 'propsigno', 'denota', 'clasesnom', 'formanom', 'generonom', 'clasesadj', 'gradosadj', 'determinat', 'numerales', 'personasgram', 'usosse', 'clasespron', 'relaint', 'accidverbo', 'modosverbo', 'verboides', 'clasesverbo', 'conjugverbo', 'actitudhab', 'partessujeto', 'complverbo', 'coordinadas', 'subordinadas', 'prefgriegos', 'sufgriegos', 'preflatinos', 'elemlatinos', 'clasesin', 'clasesant', 'homografas', 'paronimas', 'nivelesleer', 'intenciones', 'sentidoctx', 'incompat', 'contenidotx', 'ubicaidea', 'argumentos', 'discontinuos', 'cuerpogriego', 'preguntasin', 'clasesinx', 'distractores', 'clasesantx', 'criteriosant', 'trampasant', 'clasesserie', 'criteriosexc', 'criterioselim', 'trampaselim', 'relana1', 'relana2', 'trampasana', 'relconcept', 'epicasmay', 'liricasmay', 'dramasmay', 'simet', 'figrepite', 'partesodisea', 'tragicos', 'trescantares', 'tresreinos', 'tragshakes', 'rimastemas', 'ismosz', 'tecnicasz', 'ascmist', 'salidasq', 'nivolasz', 'librosl', 'trilogiar', 'huevosz', 'renacol', 'melgarz', 'pradaz', 'vallejoz'];
  // Láminas que viven en su propio archivo, assets/laminas/<código>.js: v = versión que se baja; n = nombres de [LÁMINA]; f = nombres de [FIGURA]
  var LAM_TEMA = {
    'eco-ciencia-economica': { v: 1, n: ['ekobjeto', 'ekescasez', 'ekcosto', 'ekfpp', 'ekpreg', 'eksist', 'ekfines', 'ekfenom', 'ekmetodo', 'ekotros', 'ekramas', 'ekmima', 'ekagente', 'ekpolit', 'ekhierro'] },
    'eco-doctrinas': { v: 2, n: ['ekantig', 'ekbalanza', 'ekmerc', 'ekfisio', 'ekclases', 'ekalfiler', 'ekmano', 'ekventaja', 'ekmalthus', 'ekplusvalia', 'ekmarx', 'ekutil', 'ekequil', 'ekkeynes', 'ekcuatro'], f: ['ejplusval'] },
    'eco-necesidades-bienes': { v: 3, n: ['ekproceso', 'eksatis', 'ekrasgos', 'ekcambian', 'ekimporta', 'eknatura', 'ekmaslow', 'eklibre', 'ekmesa', 'ekdura', 'ekrelacion', 'ekingreso', 'ekley', 'ektocar', 'ekusuca', 'ekserv', 'ekquien'], f: ['ejpanes'] },
    'eco-proceso-economico': { v: 2, n: ['ekcinco', 'eksector', 'ekcadena', 'ekfactor', 'ekmateria', 'ekdivtra', 'ekpea', 'ekcapital', 'ekproduc', 'ekrendim', 'ekcostos', 'ekcurva', 'ekunit', 'ekescala', 'ekahorro', 'ekcapac'], f: ['ejchacra', 'ejpea'] },
    'eco-empresa': { v: 1, n: ['ekempresa', 'ekfin', 'ekpropie', 'ekactiva', 'ektalla', 'ekunico', 'ekorgano', 'eksaca', 'eksocied', 'eknacer', 'ekmarca', 'ekcierre', 'ekalianza', 'ekgrupo'] },
    'eco-mercados': { v: 2, n: ['ekinterc', 'ekpartes', 'ekflujo', 'ekclasmer', 'eklegal', 'ekespecial', 'ekaccion', 'ekperfecta', 'ekmonop', 'ekmonclase', 'ekconcentra', 'ekoligo', 'ekestruc', 'ekcompite'], f: ['ejflujo'] },
    'eco-precios': { v: 2, n: ['ekprecio', 'ekdemanda', 'ekefecto', 'ekmovim', 'ekfacdem', 'eksustcomp', 'ekoferta', 'ekfacof', 'ekpunto', 'ekcambeq', 'ekelast', 'ekingtot', 'ekotrelas'], f: ['ejpescado', 'ejmenu', 'ejequil', 'ejrosas', 'ejcine'] },
    'eco-dinero': { v: 2, n: ['ekdinero', 'ekhistdin', 'ekcaracd', 'ekvalord', 'ekliquidez', 'ekmotivo', 'ekcuanti', 'ekcanasta', 'ekclainf', 'ekcausinf', 'ekbcrpinf', 'ekganapier'], f: ['ejarroz'] },
    'eco-financiero': { v: 2, n: ['ekagentes', 'ekinterm', 'ektasas', 'ekbanco', 'ekpasivas', 'ekactivas', 'ekbcrbn', 'ekfunbcr', 'ekcajas', 'ekotrasent', 'ekprimsec', 'ekbolsa', 'ekgarantia', 'ektitulos', 'ekfmibm'], f: ['ejencaje'] },
    'eco-comercio-ciclos': { v: 2, n: ['ekcausacom', 'ekventajas', 'ekexportar', 'ekimportar', 'ekincoterm', 'ekregimen', 'ekdolar', 'ekarancel', 'ekefecaran', 'ekbalpagos', 'ekintegra', 'ekbloques', 'ekchancay', 'ekpbi', 'ekcrece', 'ekciclo', 'ekcausaciclo', 'ekpolciclo'], f: ['ejventaja', 'ejfob', 'ejpbi'] },
    'ciu-garantias': { v: 1, n: ['cdgarantia', 'cddonde', 'cdrapido', 'cdtiposhc', 'cdamparo', 'cdcondi', 'cddata', 'cdexcep', 'cdcumplir', 'cdrango', 'cdlegit', 'cdpopular', 'cdconflic', 'cdtc'] },
    'ciu-familia': { v: 2, n: ['cdayllu', 'cdtipofam', 'cdcambio', 'cdfunfam', 'cddebpad', 'cdparentes', 'cdgrados', 'cddebmat', 'cdregimen', 'cddivorcio', 'cdunion', 'cdfiguras', 'cdalimen', 'cdtestam', 'cdlegitima'], f: ['ejprima'] },
    'ciu-constitucion': { v: 2, n: ['cdfincon', 'cdconstit', 'cdclacon', 'cdpartes', 'cdtrescon', 'cddoscon', 'cdnuevo', 'cdbicam', 'cdtitulos', 'cdarticu', 'cdpiramide', 'cdchoque', 'cdreforma', 'cdinicia', 'cdcontrol', 'cdregeco'], f: ['ejnorma'] },
    'ciu-sistema-democratico': { v: 1, n: ['cddemohis', 'cdprinci', 'cdtipodem', 'cdperudem', 'cdestder', 'cdautorit', 'cdvoto', 'cdsuspen', 'cdpartici', 'cdnorefe', 'cdorgele', 'cdpleno', 'cdqueelige', 'cddiavot', 'cdotrasp', 'cdpartido'] },
    'ciu-estado-peruano': { v: 1, n: ['cdelement', 'cdestgob', 'cdterrit', 'cdvecinos', 'cdnaciona', 'cdsimbol', 'cdformest', 'cdformgob', 'cdpoderes', 'cddeberes', 'cdniveles', 'cdregion', 'cdmunici', 'cdservmun', 'cdfuerzas', 'cdreglas', 'cdriesgo'] },
    'ciu-ejecutivo-legislativo': { v: 1, n: ['cddoscam', 'cdregcong', 'cdelige', 'cdorganos', 'cdinileg', 'cdpromulga', 'cdcontrolp', 'cdpremier', 'cdacusa', 'cdpermanente', 'cdatribu', 'cdvacan', 'cdminist', 'cdrefren', 'cdexcepc', 'cddisolu'] },
    'ciu-judicial-autonomos': { v: 2, n: ['cdautono', 'cdgobjud', 'cdprinjus', 'cdrerere', 'cdescalera', 'cdfueros', 'cdjnj', 'cdjefes', 'cdfisdef', 'cddefenso', 'cdgarante', 'cdecono', 'cdbcrno', 'cddiez', 'cdtrucos'], f: ['ejjuicio'] },
    'ciu-derechos-humanos': { v: 1, n: ['cdrasgo', 'cdorigen', 'cddeclara', 'cdgenera', 'cdcuarta', 'cdfunda', 'cdpondera', 'cdcamino', 'cdcapaci', 'cddeber', 'cdlimite', 'cdgrupos', 'cdinterno', 'cdinter'] },
    'ciu-conflictos-sociales': { v: 1, n: ['cdactores', 'cdcausacon', 'cdtiposcon', 'cdfases', 'cdescala', 'cdmedios', 'cdhabil', 'cdtiposdis', 'cddenudis', 'cdcorrup', 'cdpreveni', 'cddelitos', 'cdsegur', 'cdpazdia'] },
    'ciu-identidad-cultural': { v: 1, n: ['cdcultura', 'cdpueblos', 'cdmigran', 'cdinterc', 'cdactitud', 'cdclasepat', 'cdporque', 'cdsitios', 'cdinmater', 'cdvivatrad', 'cdenemigos', 'cdcuidar', 'cdanp', 'cdtresanp'] },
    'psi-aspectos-basicos': { v: 2, n: ['pkobjeto', 'pkciencia', 'pkprocesos', 'pkrasgos', 'pkalmas', 'pklab', 'pkprecur', 'pkobjetivos', 'pkmetodos', 'pkbasicas', 'pkaplicadas', 'pkotras'], f: ['ejsueno'] },
    'psi-enfoques': { v: 2, n: ['pmperro', 'pmdos', 'pmrio', 'pmtodo', 'pmgest', 'pmiceberg', 'pmvias', 'pmer', 'pmcond', 'pmeor', 'pmneo', 'pmhumcog', 'pmhoy', 'pmbps'], f: ['ejabc'] },
    'psi-desarrollo-humano': { v: 3, n: ['dhcrecer', 'dhfactores', 'dhprenatal', 'dhutero', 'dhreflejos', 'dhapego', 'dhsocial', 'dhpiaget', 'dherikson', 'dhayuda', 'dhkohl', 'dhadol', 'dhmarcia', 'dhproyecto', 'dhadulto', 'dhvejez'], f: ['ejvasos'] },
    'psi-sensacion-percepcion': { v: 2, n: ['spcamino', 'spelementos', 'spumbral', 'sppesos', 'spadapta', 'spcinco', 'spdentro', 'spcaminos', 'sprasgos', 'spgestalt', 'spfondo', 'spconst', 'sptresd', 'spfalla', 'spilusion'], f: ['ejweber'] },
    'psi-memoria': { v: 2, n: ['mefases', 'mealmac', 'mesens', 'metrabajo', 'meserial', 'melargo', 'merecup', 'mepistas', 'mecurva', 'meinter', 'meamnes', 'medeja', 'mealzh', 'mecereb', 'meestra'], f: ['ejagrupa'] },
    'psi-inteligencia': { v: 2, n: ['inrasgos', 'infactores', 'incurva', 'inunovar', 'incattell', 'inguil', 'intriar', 'inadapta', 'ingardner', 'ingoleman', 'inaserti', 'inapoyo', 'inanillos', 'inpensar', 'inrazona', 'increa'] },
    'psi-procesos-afectivos': { v: 2, n: ['afrasgos', 'afavisan', 'afcompo', 'afseis', 'afteor', 'afcereb', 'afselye', 'afregula', 'aftres', 'afsenti', 'aftriang', 'afciclo', 'afmaslow', 'afvolun', 'afhabito', 'afalter', 'afayuda'], f: ['ejsusto'] },
    'psi-personalidad': { v: 2, n: ['perasgos', 'peauto', 'pecomp', 'peapti', 'pehipo', 'pekrets', 'pejung', 'pespran', 'peallport', 'pebig', 'peiceb', 'pefreud', 'pemecan', 'pepruebas', 'pesana'], f: ['ejcelu'] },
    'psi-aprendizaje': { v: 2, n: ['aprasgos', 'apfactores', 'apvida', 'apfenom', 'apmiedo', 'apcuatro', 'apprograma', 'aptriple', 'apmolde', 'apbandura', 'apauto', 'apcogni', 'apzona', 'apestra', 'apmeta'], f: ['ejpavlov'] },
    'psi-bases-biologicas': { v: 4, n: ['bbneurona', 'bbtipos', 'bbsinapsis', 'bbviaja', 'bbsn', 'bbarco', 'bbauto', 'bbencefalo', 'bbdanos', 'bblimbico', 'bbmangue', 'bblobulos', 'bbusos', 'bbhemis', 'bbafasia', 'bbendo', 'bbgenes'] },
    'fil-introduccion': { v: 1, n: ['fiafuentes', 'fiamileto', 'fiacondi', 'fiarasgos', 'fiadisci', 'fiaactit', 'fiarasact', 'fiasirve', 'fiaantig', 'fiamoder'], f: ['ejfiacausas'] },
    'fil-cosmologica': { v: 1, n: ['fibclave', 'fibmileto', 'fibpita', 'fibvida', 'fibherac', 'fibser', 'fibraices', 'fibanax', 'fibatom', 'fibmapa', 'fibherencia'], f: ['ejfibaquiles'] },
    'fil-antropologica-ontologica': { v: 1, n: ['ficcambio', 'ficsofis', 'ficmetodo', 'ficetica', 'ficcaverna', 'ficalma', 'ficestado', 'ficser', 'ficmedio', 'ficpolis', 'ficabstra'], f: ['ejficdialogo', 'ejficsilog'] },
    'fil-helenistica': { v: 1, n: ['fidcrisis', 'fidcinicos', 'fiddeseos', 'fidestoicos', 'fidromanos', 'fidroma', 'fidescep', 'fidemana', 'fidretorno', 'fidcolas', 'fidciencia'], f: ['ejfidcontrol'] },
    'fil-moderna': { v: 1, n: ['fifcausas', 'fifrenace', 'fifmetodo', 'fifracion', 'fifidolos', 'fifempi', 'fifhume', 'fifilustra', 'fifkant', 'fifdeber'], f: ['ejfifcogito', 'ejfifbillar'] },
    'fil-contemporanea': { v: 1, n: ['figcontexto', 'figdialec', 'figestados', 'figutil', 'figmarx', 'figclaves', 'fignietz', 'figtransf', 'figpragma', 'figdasein', 'figciencia', 'figposmo'], f: ['ejfigobra', 'ejfigepoje'] },
    'fil-antropologia': { v: 1, n: ['fiiproble', 'fiiorigen', 'fiihomini', 'fiidual', 'fiialmas', 'fiinatural', 'fiitrabajo', 'fiimarx', 'fiisimbolos', 'fiicultura', 'fiigrados', 'fiiespiritu', 'fiisartre'], f: ['ejfiimente', 'ejfiisenal'] },
    'fil-gnoseologia': { v: 1, n: ['fijacto', 'fijcarac', 'fijposib', 'fijorigen', 'fijesencia', 'fijniveles', 'fijrasgos', 'fijverdad', 'fijbunge', 'fijavanza', 'fijetica'], f: ['ejfijcafe', 'ejfijlapiz', 'ejfijfecha', 'ejfijplanta'] },
    'fil-medieval': { v: 1, n: ['fiecambio', 'fiepadres', 'fieagus', 'fiemal', 'fieciudad', 'fiearabes', 'fievias', 'fieuniver', 'fiefin'], f: ['ejfieanselmo', 'ejfienavaja'] },
    'fil-peruana': { v: 1, n: ['fihrasgos', 'fihpachas', 'fihandino', 'fihvalla', 'fihescola', 'fihilustra', 'fihdebate', 'fihvoto', 'fihespir', 'fihcoinc', 'fihpropia', 'fihmiro'], f: ['ejfihurna', 'ejfihtierra'] },
    'geo-economica': { v: 2, n: ['ghsector', 'ghinten', 'ghexten', 'ghagro', 'ghirriga', 'ghcria', 'ghrazas', 'ghaflora', 'ghpesca', 'ghpeligro', 'ghminas', 'ghmina', 'ghenerg', 'ghindus', 'ghfactor', 'ghvias', 'ghtrans', 'ghturis'] },
    'geo-geodesia': { v: 3, n: ['gomide', 'gocenit', 'goparal', 'goecuad', 'gomerid', 'gogreen', 'golinea', 'gocoord', 'goextre', 'goantip', 'gohusos', 'goregla', 'gomagne', 'gorosa', 'goorien', 'godocs', 'goproy', 'gocurvas', 'goreglas'], f: ['ejantipoda', 'ejhusoeste', 'ejhusooeste'] },
    'geo-ocho-regiones': { v: 2, n: ['gwperfil', 'gwpistas', 'gwchala', 'gwyunga', 'gwyungas', 'gwquechua', 'gwsuni', 'gwpuna', 'gwjanca', 'gwrupa', 'gwomagua', 'gwpisos'] },
    'geo-hidrografia-peru': { v: 2, n: ['gvciclo', 'gvcuenca', 'gvtipos', 'gvvert', 'gvalim', 'gvrasgos', 'gvcosta', 'gvforma', 'gvselva', 'gvfront', 'gvtiti', 'gvpuna', 'gvrepre', 'gvcuida', 'gvmar', 'gvcadena'] },
    'geo-geomorfologia-peru': { v: 2, n: ['gyperfil', 'gymar', 'gycosta', 'gycoste', 'gylito', 'gyformas', 'gyandes', 'gypicos', 'gysierra', 'gycampe', 'gyselalta', 'gyselbaja', 'gyagua'] },
    'geo-peru-politico': { v: 2, n: ['gdcaras', 'gdterri', 'gdvecino', 'gdlimit', 'gdtacna', 'gdmar', 'gdantar', 'gdnivel', 'gddepas', 'gdrecor', 'gdcentro', 'gdlima', 'gdhuaura', 'gdregion', 'gdmigra'] },
    'geo-geodinamica': { v: 2, n: ['gifuerza', 'giagent', 'gipangea', 'gipruebas', 'gihess', 'giplacas', 'gilimit', 'giplieg', 'gifallas', 'gihorst', 'gisismo', 'giondas', 'gifisica', 'giquim', 'girio', 'gimar', 'giviento', 'giglac', 'gikarst'] },
    'geo-geosfera': { v: 2, n: ['grcapas', 'grmetod', 'grcorteza', 'grconvec', 'grescudo', 'grsirve', 'grdisc', 'grondas', 'grmin', 'grciclo', 'grigneas', 'grsedi', 'grvolcan', 'grintru', 'grsecun'] },
    'geo-la-tierra': { v: 2, n: ['gtgeoide', 'gtpruebas', 'gtbigbang', 'gtteorias', 'gtlactea', 'gtsolar', 'gtsol', 'gtmodelos', 'gtrota', 'gtrotcon', 'gtorbita', 'gtperi', 'gtrayos', 'gtzonas', 'gtfases', 'gteclipse', 'gtmareas', 'gtatmos', 'gtinverna', 'gtelem'] },
    'geo-ciencia-geografica': { v: 3, n: ['gcgeosis', 'gcutil', 'gcpaisaje', 'gcelem', 'gcprin', 'gclocal', 'gcnino', 'gcformas', 'gceratos', 'gchumb', 'gccorr', 'gcaux', 'gcmetodo'], f: ['ejcircunf'] },
    'hu-guerra-fria': { v: 2, n: ['gfmundo', 'gfrasgos', 'gfeuropa', 'gfpaso', 'gfcorea', 'gfvietnam', 'gfviet', 'gfcuba', 'gfmisiles', 'gflatino', 'gfespacio', 'gfluna', 'gfmuro', 'gfrebel', 'gfsal', 'gfafrica', 'gfhunde', 'gfcaida', 'gfurss', 'gfactual', 'gfue', 'gfglobal'] },
    'hu-segunda-guerra': { v: 2, n: ['sgmundo', 'sgcausas', 'sgmarcha', 'sgrasgos', 'sgascenso', 'sgradio', 'sgcrisis', 'sgmadre', 'sgtreinta', 'sgeuropa', 'sggolpes', 'sgpearl', 'sgmarea', 'sgdiad', 'sgbomba', 'sgshoa', 'sgyalta', 'sgonu', 'sglarga', 'sgmao'] },
    'hu-primera-guerra': { v: 2, n: ['pgbandos', 'pgcausas', 'pgafrica', 'pgpaz', 'pgsarajevo', 'pgcadena', 'pgmarne', 'pgtrinchera', 'pgfoto', 'pgarmas', 'pgbarco', 'pgfinal', 'pgversalles', 'pgdiktat', 'pgnuevo', 'pgoctubre', 'pgsoviet', 'pgmexico', 'pgarticulos'] },
    'hu-revolucion-francesa': { v: 2, n: ['rfestamentos', 'rfestados', 'rfpasos', 'rfbastilla', 'rfvarennes', 'rfsimbolos', 'rfterror', 'rfmedidas', 'rfobras', 'rfcorona', 'rfimperio', 'rferrores', 'rfviena', 'rfolas', 'rfunion', 'rfsecesion'] },
    'hu-ilustracion': { v: 2, n: ['iluideas', 'ilumapa', 'ilubases', 'iluversalles', 'iluinglesas', 'ilugloriosa', 'ilupoderes', 'iluarbol', 'iluciencia', 'iludespotas', 'ilureformas', 'ilucolonias', 'ilucamino', 'iludeclara', 'ilufabrica', 'iluinventos'] },
    'hu-edad-moderna': { v: 2, n: ['rninventos', 'rnrutas', 'rnimprenta', 'rnhumanismo', 'rnflorencia', 'rnrasgos', 'rnleonardo', 'rnmiguel', 'rnatenas', 'rnpaises', 'rncosmos', 'rntesis', 'rnhechos', 'rnreligion', 'rnanglicana', 'rntrento', 'rnmedios'] },
    'hu-edad-media': { v: 2, n: ['emetapas', 'emmapa', 'emhuno', 'emreinos', 'emclodoveo', 'emvisigodos', 'emcoronacion', 'emcargos', 'emverdun', 'emjustiniano', 'emcorpus', 'emsofia', 'emmeca', 'empilares', 'emislam', 'emaportes', 'emfeudo', 'emvasallaje', 'emestamentos', 'emcanossa', 'emcruzadas', 'emordenes', 'emciudad', 'emgremio', 'emcrisis'] },
    'hu-grecia': { v: 2, n: ['gkmapa', 'gketapas', 'gkcnosos', 'gkesparta', 'gkgobierno', 'gkasamblea', 'gkmedicas', 'gkhoplita', 'gktrirreme', 'gkpartenon', 'gkordenes', 'gkdioses', 'gkalejandro', 'gkfalange', 'gkhelen', 'gkitalia', 'gkromanos', 'gksenado', 'gkpunicas', 'gkcrisis', 'gkcesar', 'gkimperio', 'gkciudad', 'gkfinal'] },
    'hu-estados-teocraticos': { v: 2, n: ['etrios', 'etrasgos', 'etmeso', 'etpueblos', 'etzigurat', 'ethammurabi', 'etciencia', 'etnilo', 'etperiodos', 'etpiramide', 'etsociedad', 'etescrituras', 'etmomia', 'etjuicio', 'ethebreos', 'etfenicio', 'etbarco', 'etpersia', 'etreyes', 'etsatrapia', 'etindia', 'etcastas', 'etchina'] },
    'hu-hominizacion': { v: 2, n: ['hheras', 'hhetapas', 'hhfuentes', 'hhauxiliar', 'hhedades', 'hhcambios', 'hhrift', 'hhmarcha', 'hhaustral', 'hherectus', 'hhneander', 'hhsapiens', 'hhpaleo', 'hhtalla', 'hhmobiliar', 'hhaltamira', 'hhlevante', 'hhmeso', 'hhaldea', 'hhmedialuna', 'hhmegalito', 'hhmetales', 'hhotzi', 'hhfundicion', 'hhbronce'] },
    'hp-ultimos-gobiernos': { v: 1, n: ['ugperiodos', 'ugprado', 'ugjunta', 'ugmarginal', 'ugbelaunde', 'ugtalara', 'ugagraria', 'ugvelasco', 'ugyungay', 'ugmorales', 'ugconstituyente', 'ugderechos', 'ugdemocracia', 'ugchuschi', 'uguchuraccay', 'ugbalcon', 'uggarcia', 'uginflacion', 'ugshock', 'ugautogolpe', 'ugterror', 'ugcenepa', 'ugchavin', 'ugsegundo', 'ugcaida', 'ugpaniagua', 'ugcvr', 'ugtoledo', 'ugcamisea', 'ugpisco', 'ughumala', 'ughaya', 'ugppk', 'ugvizcarra', 'ugmarchas', 'ugvacuna', 'ugcastillo', 'ugboluarte', 'ugchancay', 'ugkeiko', 'ugmeses'] },
    'hp-segundo-militarismo': { v: 1, n: ['smperiodos', 'smposguerra', 'smiglesias', 'smatusparia', 'smgrace', 'smcocharcas', 'smreformas', 'smsal', 'smexporta', 'smoligarquia', 'smcaucho', 'smleguia', 'smpangrande', 'smobreros', 'smrumi', 'smpardo', 'smpatria', 'smvial', 'smfronteras', 'smhaya', 'smcerro', 'smbenavides', 'smanula', 'smguerra', 'smquinones', 'smprado', 'smbustamante', 'smmillas', 'smodria'] },
    'hp-guerra-pacifico': { v: 1, n: ['gpmapa', 'gpsalitre', 'gppardo', 'gpescuela', 'gpcrisis', 'gppacocha', 'gpdiez', 'gplavalle', 'gpiquique', 'gpgrau', 'gpangamos', 'gpsur', 'gpdictador', 'gpalianza', 'gprespuesta', 'gparica', 'gplynch', 'gplima', 'gpocupa', 'gpmagdalena', 'gpcaceres', 'gpbrena', 'gpgalgas', 'gphuama', 'gpmontan', 'gpancon', 'gpconsec', 'gptacna'] },
    'hp-inicio-republica': { v: 1, n: ['irpais', 'irbolivar', 'irgrancol', 'irgamarra', 'irmaquin', 'irsalaverry', 'irconfed', 'irrestaura', 'irhuancayo', 'iringavi', 'irpresid', 'irvivanco', 'irtren', 'irliberal', 'irobras', 'irguano', 'irconsig', 'irculies', 'irechenique', 'irespana', 'iralianza', 'irdosmayo', 'irdreyfus', 'ircentral', 'irlima', 'irgutierrez'] },
    'hp-corrientes-libertadoras': { v: 3, n: ['clcausas', 'clmapa', 'cljuansantos', 'cltinta', 'clrebelion', 'clplaza', 'clcastigo', 'clcarta', 'clseparat', 'clreform', 'clespana', 'clabascal', 'clcriollas', 'clcusco', 'clandes', 'clchile', 'clescuadra', 'clarenales', 'clcamino', 'clproclama', 'clobras', 'clguayaquil', 'clcongreso', 'clcrisis', 'clllegada', 'cljunin', 'clayacucho', 'clcapitul', 'clheroes'] },
    'hp-virreinato': { v: 1, n: ['vrorigen', 'vrmapa', 'vrcorte', 'vrautor', 'vrtoledo', 'vrreduc', 'vrobras', 'vrpotosi', 'vrazogue', 'vrecon', 'vrflota', 'vrferia', 'vrpirata', 'vrrepub', 'vrcastas', 'vrtrabajo', 'vrpalenque', 'vrinqui', 'vrorden', 'vreduc', 'vrarte', 'vrborbon', 'vrreform', 'vrinten', 'vrcientif'] },
    'hp-invasion-europea': { v: 1, n: ['ivrutas', 'ivviajes', 'ivgallo', 'ivcajamarca', 'ivrescate', 'ivmarcha', 'ivarmas', 'ivsitio', 'ivvilca', 'ivtaki', 'ivcusco', 'ivgonzalo', 'ivcausas', 'ivcolon', 'ivsocios', 'ivjuicio', 'ivquito', 'ivciudades', 'ivaliados', 'ivefectos', 'ivincas', 'ivmensaje', 'ivcronistas', 'ivguerras'] },
    'hp-tahuantinsuyo': { v: 1, n: ['tiorigen', 'ticusco', 'tichanca', 'tiexpansion', 'tigobierno', 'tisuyos', 'tichasqui', 'tiinca', 'tiayllu', 'tiredis', 'titierras', 'timundos', 'timuro', 'timachu', 'tiayar', 'tihurin', 'tihanan', 'tiguerra', 'tiherra', 'tinobleza', 'tipueblo', 'titrabajo', 'titecnica', 'tidioses', 'tifiestas', 'tieducar', 'tiobras', 'tiartes'] },
    'hp-cultura-andina-1': { v: 1, n: ['hcsocied', 'hcmoche', 'hcsipan', 'hcregion', 'hcwaru', 'hctiwa', 'hcpisos', 'hcsintesis', 'hcwari', 'hcwarigob', 'hcreinos', 'hcchanchan', 'hcchincha', 'hcteorias', 'hcorigen', 'hctemplo', 'hcpiedra', 'hcchavin', 'hctumbas', 'hcfardo', 'hcparacas', 'hcpuquio', 'hclineas', 'hcnasca'] },
    'hp-poblamiento': { v: 3, n: ['hpbering', 'hpantart', 'hprutas', 'hpalgas', 'hpchaku', 'hptalla', 'hpband', 'hpcaral', 'hptrueque', 'hpkotosh', 'hprowe'],
      f: ['hprasgos', 'hprivet', 'hpsolut', 'hpclovis', 'hpvida', 'hpmaplit', 'hpsierra', 'hpcosta', 'hpmaparc', 'hpcultivo', 'hpgana', 'hpaldea', 'hptardio'] },
    'bio-ciclo-celular': { v: 2, n: ['ciclocel', 'controlciclo', 'apopnec', 'mitosis', 'citocin', 'profaseuno', 'meiosis', 'gametogen', 'nodisyun'] },
    'bio-genetica': { v: 11, n: ['locusgen', 'perrosmendel', 'guisantes', 'uniforme', 'leyuno', 'leydos', 'cruceprueba', 'domincompleta', 'codominancia', 'conejosalelos', 'sistemaabo', 'factorrh', 'reactivos', 'eritroblasto', 'cruceabo', 'crucerh', 'donacion', 'epistasis', 'poligenia', 'pleiotropia', 'letales', 'ligados', 'dalmata', 'ojosgato', 'gatoblanco', 'moscamorgan', 'cariotipo', 'cromxy', 'coagula', 'visiondalt', 'influida', 'detsexo', 'ligadox', 'daltonismo', 'pedigri', 'mutacrom', 'recombinante', 'pcr'], f: ['figconejos'] },
    'bio-plantas': { v: 2, n: ['placarac', 'plarbol', 'plalter', 'briofg', 'pteridog', 'gimnog', 'monodi', 'monodiej', 'meristemo', 'epidermis', 'fundam', 'xilfloe', 'raizpartes', 'raiztipos', 'tallopartes', 'hojapartes', 'frutsem', 'frutosg', 'hauxina', 'hgibere', 'hcitoq', 'hetileno', 'habscisico', 'poliniz', 'asexnat', 'asexart', 'sexoflor', 'raizmod', 'tallomod', 'hojamod', 'tropismos', 'nastias'] },
    'bio-animales': { v: 1, n: ['embrionani', 'ramaszoo', 'simetriani', 'protodeut', 'arbolani', 'animcarac', 'filosinv', 'clasescnid', 'clasesplat', 'ciclotenia', 'cicloascaris', 'clasesanel', 'clasesmol', 'clasesart', 'metamorf', 'clasesequi', 'subfilos', 'vertarbol', 'mamifani', 'corazonani', 'circtipos', 'excretani', 'desechos', 'respirani'] },
    'bio-taxonomia': { v: 12, n: ['protameba', 'protciliado', 'protflagelo', 'protesporo', 'protenf', 'proteuglena', 'cromistas', 'bactcel', 'bactformas', 'bactusos', 'bactenf', 'cianocel', 'cianofil', 'cianoesp', 'cianousos', 'arqueacel', 'arqueadif', 'bacteriorrod', 'arqueagrupos', 'arqueausos', 'criteriostax', 'reinoshist', 'categorias', 'cincoreinos', 'ciclomalaria', 'algas', 'hongoseta', 'fungizigo', 'fungiasco', 'fungiasg', 'fungibasi', 'fungibasg', 'fungideut', 'fungiusos', 'fungienf', 'ciclomusgo', 'ciclohelecho', 'ciclopino', 'florpartes', 'cicloflor', 'celomas', 'cordado'],
      f: ['figpori', 'figcnid', 'figplat', 'fignema', 'figanel', 'figmolu', 'figartro', 'figequi', 'figcartil', 'figoseo', 'figanfi', 'figrept', 'figave', 'figmami'] },
    'bio-ambiente': { v: 1, n: ['ramaseco', 'terminoeco', 'nivelfin', 'luzplanta', 'fotoperi', 'luzbaja', 'termotol', 'termocon', 'vidagua', 'lagozon', 'pezmigra', 'horizonte', 'plantagua', 'intrarel', 'familias', 'interrel', 'comensal', 'distrib', 'flujopob', 'estratrk', 'cadenae', 'cicloagua', 'ciclofosf', 'cicloazuf', 'sucsecun', 'sucregre', 'biomatip', 'ecoperu', 'alterglob', 'contamin', 'nivbiodi', 'amenazad', 'areasnat', 'sosteni'] },
    'bio-ecologia': { v: 2, n: ['zonasmar', 'crecpob', 'redmar', 'piramide', 'magnifica', 'nitrogeno', 'carbono', 'sucesion', 'elnino', 'eutrof'] },
    'bio-evolucion': { v: 2, n: ['etapasevo', 'corrabio', 'creenabio', 'defabio', 'rediexp', 'spalltyn', 'cisnefino', 'panspermi', 'meteoritos', 'apoyoquim', 'otrasteo', 'lamdarwin', 'postdarwin', 'pinzonfino', 'fuerzafin', 'selecfin', 'derivafin', 'linajes', 'converge', 'paralelo', 'coevoluc', 'adaptipo', 'defensab', 'especfin', 'analogos', 'vestigios', 'embrio', 'fosilfin', 'adncomp', 'evohumana'] },
    'bio-origen-evolucion': { v: 2, n: ['quimicaevo', 'miller', 'tiempovida', 'homologos'] },
    'ana-epitelial-conectivo': { v: 4, n: ['histocomp', 'gastrulahi', 'cuatrotej', 'regenhi', 'epiregion', 'unioneshi', 'funepihi', 'simpleshi', 'seudohi', 'estrathi', 'glanuni', 'glanorig', 'secrecionhi', 'adenomhi', 'anficrinhi', 'conechi', 'embrionhi', 'laxodenso', 'elasreti', 'linfohi', 'adiposohi', 'cartcelhi', 'cartiposhi', 'oseocelhi', 'oseotiphi', 'pielhi', 'estratoshi', 'quemahi'] },
    'ana-muscular-nervioso': { v: 6, n: ['funmus', 'promus', 'tipmus', 'orgmus', 'fibmus', 'sarcodet', 'sarcocon', 'acopmus', 'proneu', 'neuest', 'neutip', 'neufun', 'grisbl', 'gliatip', 'impfas', 'impcur', 'sinqui'] },
    'ana-oseo': { v: 2, n: ['funose', 'matrizos', 'quimicahueso', 'celoseas', 'resorcio', 'esponjos', 'osteona', 'madurez', 'huesolargo', 'capashue', 'tiposhueso', 'osifmem', 'osifica', 'fractura', 'calciohueso', 'craneo', 'columna', 'vertebras', 'esqueleto', 'mano', 'articul'] },
    'ana-sangre': { v: 4, n: ['artven', 'funsangre', 'tubosangre', 'plasuero', 'oncotica', 'etapashemato', 'linsangre', 'eritro', 'transgases', 'vidaeritro', 'anemias', 'granulo', 'agranulo', 'linfoc', 'fagocita', 'megacario', 'hemostasia', 'cascada', 'gruposabo', 'pruebagrupo', 'aglutina', 'rhfetal', 'orglinf', 'defensas', 'estructig', 'adquirida', 'vasos', 'intercambio'] },
    'ana-cardiovascular': { v: 2, n: ['ubicor', 'corext', 'corazon', 'valvulas', 'paredcor', 'coronarias', 'conduccion', 'ecg', 'ciclocar', 'tiposcap', 'cayado', 'circula', 'fetal', 'presarte', 'placa'] },
    'ana-respiratorio': { v: 2, n: ['viasresp', 'epiresp', 'nasal', 'senos', 'faringe', 'laringe', 'cuerdas', 'traquea', 'cortetraq', 'pulmones', 'pleura', 'acino', 'alveolo', 'membrana6', 'ventila', 'espiro', 'gasestrans', 'controlresp', 'enfresp'] },
    'ana-digestivo': { v: 3, n: ['tubodig', 'capasdig', 'boca', 'diente', 'dentadura', 'lengua', 'deglucion', 'esofago', 'estomago', 'glandgas', 'hclpar', 'intdelg', 'vellosidad', 'mueveint', 'grueso', 'salivales', 'higado', 'lobulillo', 'biliar', 'acinopan', 'digquim', 'absorbe'] },
    'ana-excretor': { v: 4, n: ['viasuri', 'excranim', 'rinonext', 'cubrinon', 'rinoncorte', 'lobuloren', 'nefrona', 'epitubulo', 'tiponef', 'corpusren', 'filtroren', 'yuxta', 'pelvisren', 'urotelio', 'vejigacorte', 'uretravm', 'pasosorina', 'reabsorb', 'contracorr', 'raas', 'adhagua', 'componeorina', 'colororina'] },
    'ana-reproductor': { v: 2, n: ['gametos2', 'mascul', 'penecorte', 'escrotofc', 'testiculo', 'celtest', 'espermatog', 'espermio', 'viasesp', 'semenpor', 'femen', 'vulva', 'ovarioc', 'ovogenesis', 'trompa', 'uterocapas', 'vaginaph', 'ciclomen', 'fecunda', 'viajecig', 'placenta', 'crecebebe', 'mamacorte', 'lactancia'] },
    'ana-endocrino': { v: 2, n: ['glandendo', 'tiposgland', 'alcance', 'quimhor', 'retroneg', 'mechidro', 'meclipo', 'hipotal', 'neurohip', 'portahip', 'adenoblan', 'ghtallas', 'tiroides', 'folitiro', 'tiropato', 'paratir', 'calciohor', 'suprarren', 'luchahuida', 'suprapato', 'islote', 'glucosahor', 'diabetesti', 'pineal', 'otrashor'] },
    'qui-materia-atomo': { v: 16, n: ['clasnano', 'divide', 'formasmat', 'densi', 'fenomat', 'conserva', 'matener', 'separasol', 'separaliq', 'propgen', 'proppart', 'sistemasq', 'fisfus', 'serieshid', 'zeeman', 'otrosmod', 'evolmod', 'estadosag', 'plasmaq', 'cambiosest', 'curvacal', 'fasesagua', 'postdalton', 'tubocat', 'thomcampos', 'gotaaceite', 'laminaoro', 'chadneut', 'atomozonas', 'quarksn', 'nuclidolee', 'ionespar', 'tiposnuc', 'isotopos', 'ondapartes', 'espectro'], f: ['democ', 'aristo', 'thomsonat', 'rutherat', 'bohrat', 'cuantat', 'ondat', 'modact', 'ejprobeta', 'ejfases', 'ejbohr'] },
    'fis-vectores': { v: 3, n: ['vemagnitud', 'venota', 'elemvector', 'vedirec', 'tiposvector', 'poligono', 'vecerrado', 'paralelog', 'vetriang', 'casosres', 'vediferen', 'vesumadif', 'vecamino', 'vemediana', 'compovector', 'notables', 'venula', 'unitarios', 'veespacio'], f: ['porescalar', 'abanico', 'ejcuadricula', 'ejiguales', 'ejcolineal', 'ejvideojuego', 'ejsesenta', 'ejmaxmin', 'ejminima', 'ejbote', 'ejdiferencia', 'ejcuadrado', 'ejapice', 'ejmaleta', 'ejejes', 'ejnula', 'ejcinco', 'ejsumaij', 'ejcubo'] },
    'fis-cinematica-1': { v: 2, n: ['elemmov', 'cinrelativo', 'cintipos', 'cindespl', 'cincasos', 'encuentros', 'cincruce', 'signoacel', 'galileo', 'cinencac', 'cingrafmru', 'cinareas', 'grafmov', 'areavt'], f: ['velocimetro', 'mrutira', 'cinkepler', 'trenpuente', 'cinacel', 'cindatos', 'cinenesimo', 'cinmisma', 'ejposicion', 'ejhormiga', 'ejmediavuelta', 'ejidavuelta', 'ejposmru', 'ejrio', 'ejencuentro', 'ejalcance', 'ejcamion', 'ejtrenes', 'ejacel', 'ejfrena', 'ejtramos', 'ejenesimo', 'ejreves', 'ejalcanceac', 'ejperro', 'ejpendiente', 'ejcruce', 'ejtrapecio', 'ejregresa'] },
    'fis-cinematica-2': { v: 2, n: ['lanzavertical', 'parabola', 'tirohorizontal', 'circular', 'transmision', 'doscaida', 'tiroespecial', 'mcuvel', 'acelmcuv'], f: ['plumapiedra', 'angulostiro', 'caidaseg', 'radian', 'ejllave', 'ejsubida', 'ejazotea', 'ejabajo', 'ejdosbolas', 'ejcocos', 'ejcomponentes', 'ejbalon', 'ejangulo', 'ejhoyo', 'ejavion', 'ejacantilado', 'ejpendientetiro', 'ejventilador', 'ejhonda', 'ejfrenarueda', 'ejatotal', 'ejpoleas'] },
    'fis-dinamica': { v: 2, n: ['segundaley', 'ascensor', 'sistemas', 'planodin', 'centripeta', 'gravita', 'juntoatado', 'planosube', 'girohoriz', 'girovert', 'kepler'], f: ['galtura', 'ejcajaocho', 'ejdisco', 'ejfriccion', 'ejjalado', 'ejascensor', 'ejcontacto', 'ejdosempujes', 'ejatwood', 'ejmesapolea', 'ejbajaplano', 'ejplanopolea', 'ejhilo', 'ejcurvaplana', 'ejconico', 'ejbalde', 'ejmontanarusa', 'ejnulagrav', 'ejaltura', 'ejsatelites'] },
    'fis-trabajo-energia': { v: 2, n: ['signotrabajo', 'areafd', 'energias', 'montana', 'eficiencia', 'trabajofuerzas', 'resortetrabajo', 'potenciales', 'teorematrabajo', 'casosenergia', 'energiafriccion', 'potvel'], f: ['caminospeso', 'pendulo', 'potenciafig', 'frenado', 'ejmaletaw', 'ejneto', 'ejbajatrabajo', 'ejareavar', 'ejdron', 'ejsobreresorte', 'ejteorema', 'ejbala', 'ejacantienergia', 'ejtobogan', 'ejdispara', 'ejsueltahilo', 'ejzonaaspera', 'ejrampapiso', 'ejescalerasube', 'ejmotorascensor', 'ejvelmax', 'ejcemento'] },
    'fis-hidrostatica': { v: 2, n: ['densidades', 'chorros', 'tubou', 'prensa', 'flota', 'mezclas', 'fondopresion', 'atados', 'torricelli'], f: ['ladrillos', 'iceberg', 'continuidad', 'atmosfera', 'barometro', 'empujefig', 'bernoulli', 'ejcubodens', 'ejmezclaliq', 'ejtacon', 'ejpresionplano', 'ejbuzo', 'ejdoscapas', 'ejtubou', 'ejmanometro', 'ejprensa', 'ejcorona', 'ejdosliquidos', 'ejcubocapas', 'ejboya', 'ejresorteagua', 'ejbalde12', 'ejagujero', 'ejventuri'] },
    'fis-termicos': { v: 2, n: ['termometros', 'dilata', 'propaga', 'curvafase', 'particulas', 'agujero', 'calentar', 'estados', 'mezclahielo'], f: ['junta', 'equilibrio', 'lagohielo', 'joulefig', 'termofig', 'ejdosvasos', 'ejescalanueva', 'ejriel', 'ejdosbarras', 'ejplancha', 'ejderrame', 'ejvasocalor', 'ejaguaagua', 'ejcalorimetro', 'ejbalaplomo', 'ejhervidor', 'ejvaporhielo', 'ejtramoscalor', 'ejnoalcanza', 'ejsialcanza'] },
    'fis-estatica': { v: 2, n: ['fuerzasdcl', 'dclplano', 'semaforo', 'poleas', 'friccion', 'momento', 'palancas', 'inercia', 'accionreac', 'resortes', 'dclcasos', 'fricplano', 'vuelco'], f: ['hooke', 'lamyfig', 'planoangulo', 'subibaja', 'cupla', 'ejempujes', 'ejbalanza', 'ejresortes', 'ejplanodcl', 'ejfuerzaplano', 'ejdoscajas', 'ejesfera', 'ejcuadro', 'ejsilla', 'ejmovil', 'ejropero', 'ejladrillos', 'ejrango', 'ejlibro', 'ejtorque', 'ejbarracuerda', 'ejescalera', 'ejpintor'] },
    'fis-electrostatica': { v: 2, n: ['signocarga', 'electriza', 'lineascampo', 'condensador', 'asociacond', 'conductaisla', 'tresfuerzas', 'campoentre', 'trabajocarga', 'capfactores'], f: ['grafcoulomb', 'campopunto', 'campounif', 'equipot', 'ejpierde', 'ejcontactoesf', 'ejcoulomb', 'ejtrescargas', 'ejequicarga', 'ejcampofuerza', 'ejcampoperp', 'ejcampomedio', 'ejpendulocampo', 'ejgota', 'ejpotencial', 'ejcuadradopot', 'ejvoltajeangulo', 'ejtrabajoq', 'ejacercar', 'ejcapacitor', 'ejseriecap', 'ejmixtocap'] },
    'fis-electrodinamica': { v: 2, n: ['circuitosimple', 'factoresres', 'serieparal', 'kirchhoff', 'trucoscirc', 'fuentesmalla', 'focos'], f: ['graficaohm', 'medidores', 'efectojoule', 'ejelectrones', 'ejcablecobre', 'ejestira', 'ejohm', 'ejtresserie', 'ejdosparalelo', 'ejmixtores', 'ejnodo', 'ejmalla', 'ejmedidores', 'ejfocopot', 'ejcalentador', 'ejterma'] },
    'qui-configuracion': { v: 4, n: ['orgzona', 'capasq', 'orbitales', 'orbestado', 'numcuant', 'gatosch', 'mlcajas', 'girosp', 'arbolnq', 'notacq', 'energiarel', 'reglasconf', 'serrucho', 'piramq', 'valbromo', 'anomalas', 'bypass', 'ionesconf', 'isoelec', 'magnetismo'], f: ['reempe', 'tamn', 'formal', 'orienta', 'revisanq', 'comparaiso', 'ejcuatro', 'ejcasillas', 'ejenergia', 'ejfosforo', 'ejcloro', 'ejhierro'] },
    'qui-tabla-periodica': { v: 6, n: ['porclasif', 'triadas', 'telurico', 'octavas', 'volmeyer', 'tablacorta', 'moseleyrx', 'rectamos', 'tpaq', 'natart', 'estadosel', 'periodosq', 'gruposa', 'familiasb', 'tablabloques', 'ubica', 'tablametal', 'metalprop', 'nometalq', 'zefec', 'radiocat', 'radioion', 'ionizali', 'afinli', 'sucesivas', 'graficaei', 'enhcl', 'resumtend'], f: ['berzprout', 'periodoc', 'semimet', 'tiporadio', 'varradio', 'carmetal', 'variaei', 'variaae', 'variaen', 'moseleypasos', 'ubicaejem', 'ejtriada', 'ejradio', 'ejionizacion', 'ejelectroneg'] },
    'qui-enlace': { v: 2, n: ['sustcasa', 'curvaenl', 'valenciaq', 'lewisgrupos', 'enpauling', 'octetona', 'transfiere', 'redcris', 'comparte', 'escalaen', 'covalentes', 'origenpar', 'polarenl', 'sigmapi', 'parenlace', 'resonan', 'marelec', 'cizalla', 'hibridos', 'geometrias', 'polaridad', 'intraenter', 'dipdip', 'puenteh', 'london', 'iondip', 'ebullhid'], f: ['excepoct', 'reticular', 'propion', 'propcov', 'variaenl', 'propmetal', 'dondeph', 'licua', 'ejlewis', 'ejbf3', 'ejiones', 'ejagua', 'ejsigma', 'ejgeom', 'ejpolar', 'ejebull'] },
    'qui-nomenclatura': { v: 25, n: ['nemhal', 'nemoxi', 'crucehalo', 'hdrusos', 'oxaus', 'ionusos', 'salusos', 'crucehac', 'crucesal', 'cruceoh', 'crucehnm', 'hnmusos', 'crucehid', 'hidusos', 'superusos', 'crucesup', 'cruceper', 'perusos', 'cruceac', 'anhusos', 'mapafunc', 'valhid', 'mapahid', 'prefijos', 'cuantosel', 'cargaeo', 'tablaeo', 'anfotero', 'tresnomb', 'cruceval', 'hidespec', 'hidacid', 'oxusos', 'oxdoble', 'lluviaac', 'puenteo', 'formahid', 'basescasa', 'gasagua', 'formaoxac', 'polihidrata', 'poliac', 'tioac', 'cationanion', 'neutral', 'clasesal', 'salescasa'], f: ['propbase', 'propacid', 'ejaspa', 'ejestado', 'ejescala', 'ejperox', 'ejoxacido', 'ejpiro', 'ejanion', 'ejneutra'] },
    'qui-gases': { v: 6, n: ['gaestado', 'gatres', 'gaprop', 'gavar', 'gakelvin', 'gabaro', 'gareal', 'gaenerg', 'ganemo', 'gacn', 'gaavog', 'gageneral', 'gaboyle', 'gacharles', 'gagay', 'ganemley', 'gaboyus', 'gachaus', 'gagayus', 'gamezcla', 'gaaire', 'gadalton', 'gagraham'], f: ['ejgas', 'ejmezcla', 'ejgraham'] },
    'qui-reacciones': { v: 2, n: ['rxenlace', 'rxevid', 'rxecuacion', 'rxzinc', 'rxbaile1', 'rxbaile2', 'rxbaile3', 'rxbaile4', 'rxadic', 'rxdesc', 'rxserie', 'rxsimple', 'rxdoble', 'rxenerg', 'rxperfil', 'rxcatal', 'rxsent', 'rxcomb', 'rxredox', 'rxescala', 'rxredusos', 'rxtipos', 'rxelec', 'rxmedio'], f: ['ejbal', 'ejarcos', 'ejperfil'] },
    'ari-logica': { v: 1, n: [], f: ['logjuez', 'logsimple', 'lognega', 'logtres', 'logpromesa', 'logvuelta', 'logtraduce', 'logarbol', 'logfilas', 'logtipos', 'logbaja', 'logmorgan', 'logflecha', 'logabsorbe', 'logserie', 'logparalelo', 'logdomino', 'logtodos', 'ejlogtablauno', 'ejlogtablados', 'ejlogbaja', 'ejlogciruno', 'ejlogcirdos'] },
    'ari-conjuntos': { v: 1, n: [], f: ['conbolsa', 'conpertenece', 'condosformas', 'connumeros', 'conincluido', 'concasos', 'conclases', 'conuniversal', 'conpotencia', 'conunion', 'coninter', 'condif', 'concomple', 'consime', 'conpuente', 'conmorgan', 'conregiones', 'concarroll', 'contres', 'ejconrecta', 'ejcondos', 'ejconcarroll', 'ejcontres'] },
    'ari-numeracion': { v: 1, n: [], f: ['numidea', 'numlugar', 'numgrupos', 'numcifras', 'numpoli', 'numbloque', 'numpesos', 'numruf', 'numdiv', 'numpuente', 'numgrupo', 'numbalanza', 'numcapicua', 'nummayor', 'numsucesivas', 'numrango', 'numcasillas', 'numsuma', 'ejnumruf', 'ejnumdiv', 'ejnumgrupo', 'ejnumsuces', 'ejnumcasillas', 'ejnumsuma', 'ejnumresta'] },
    'ari-divisibilidad': { v: 1, n: [], f: ['dvbgrupos', 'dvbrecta', 'dvbresto', 'dvbcuenta', 'ejdvbvenn', 'dvbsobra', 'dvbcoincide', 'dvbfraccion', 'dvbfinal', 'dvbsuma', 'ejdvbtreinta', 'dvbonce', 'dvbsiete', 'ejdvbsiete', 'dvbnewton', 'dvbciclo', 'ejdvbciclo', 'dvbpago', 'ejdvbdio'] },
    'ari-primos': { v: 1, n: [], f: ['prmfilas', 'prmcriba', 'prmraiz', 'ejprmtest', 'prmpesi', 'prmdosados', 'prmarbol', 'ejprmcolumna', 'prmtabla', 'prmfiltra', 'ejprmcuadrados', 'prmsuma', 'prmparejas', 'prmformas', 'prmrect', 'prmcuadrado', 'ejprmcasilleros', 'prmeuler', 'prmfactorial', 'ejprmceros'] },
    'ari-racionales': { v: 1, n: [], f: ['racpartes', 'racrecta', 'racpropia', 'racequiv', 'racsuma', 'racarea', 'racentero', 'racqueda', 'ejracqueda', 'ractipos', 'racrueda', 'ejracdivide', 'raccifras', 'racgenera', 'ejracgenera', 'racaval', 'ejracaval', 'ractanque', 'ejractanque'] },
    'ari-mcm-mcd': { v: 1, n: [], f: ['mcdvenn', 'mcdsaltos', 'mcdfactores', 'mcdsimul', 'ejmcdcolumna', 'mcdeuclides', 'mcdrect', 'ejmcdeuclides', 'mcdproducto', 'mcdescala', 'mcdnueves', 'mcdbloques', 'ejmcdpares', 'mcdcuerdas', 'ejmcdcortes', 'mcdluces', 'ejmcdvueltas', 'mcdlosetas', 'ejmcdloseta', 'mcdresiduo'] },
    'ari-razones': { v: 1, n: [], f: ['rzncompara', 'rznpartes', 'ejrznpartes', 'rzncambio', 'ejrznpasa', 'rznaritm', 'ejrznmedia', 'rzngeom', 'rznmedia', 'rznsuma', 'ejrznsumdif', 'rznserie', 'ejrzncadena', 'rznentera', 'ejrzncuad', 'rznedades', 'ejrznedad', 'rznmezcla', 'ejrznmezcla', 'rznfiesta', 'ejrznfiesta'] },
    'ari-magnitudes': { v: 1, n: [], f: ['magdp', 'ejmagcuad', 'magip', 'ejmagrect', 'maggraf', 'ejmaghiper', 'magvarias', 'ejmagcambio', 'magengra', 'ejmagtren', 'magregla', 'ejmagcubo', 'magobra', 'ejmagdific', 'magbloque', 'ejmagatraso', 'magreparto', 'ejmaginverso', 'magcompa', 'ejmagsocios'] },
    'ari-porcentajes': { v: 1, n: [], f: ['pctgrid', 'ejpctbarra', 'pctdepct', 'ejpctdos', 'pctgrupo', 'ejpctlentes', 'pctdesc', 'ejpctsube', 'pctarea', 'ejpctrect', 'pctprecio', 'ejpctreloj', 'pctmezcla', 'ejpctbalanza', 'pctsimple', 'ejpctanios', 'pcttasas', 'ejpctlinea', 'pctcompuesto', 'ejpctsemes'] },
    'geom-segmentos-angulos': { v: 1, n: [], f: ['gmtres', 'gmpartes', 'ejgmrectas', 'gmsuma', 'ejgmtramos', 'ejgmtraslape', 'gmmedio', 'ejgmmitades', 'ejgmdifer', 'gmrazon', 'gmarmonica', 'ejgmocho', 'gmangulo', 'gmbisec', 'ejgmbisec', 'ejgmrayos', 'gmclases', 'ejgmtriple', 'gmcomple', 'ejgmcinco', 'gmposicion', 'ejgmopuestos', 'gmdosbis', 'ejgmcuatro', 'gmsecante', 'ejgmcorres', 'ejgmconju', 'gmzigzag', 'ejgmpunta', 'ejgmserrucho', 'ejgmlado'] },
    'geom-triangulos': { v: 1, n: [], f: ['gmtrielem', 'gmtriregion', 'ejgmtricuenta', 'gmtrisuma', 'gmtriext', 'ejgmtriext', 'ejgmceviang', 'gmtrilados', 'gmtriangulos', 'gmisos', 'ejgmcadena', 'gmexiste', 'gmmayor', 'ejgmcuantos', 'ejgmladoang', 'gmmariposa', 'ejgmmariposa', 'gmbumeran', 'ejgmbumeran', 'ejgmestrella', 'gmlineas', 'gmalturas', 'ejgmaltbis', 'ejgmmediatriz', 'gmbisint', 'gmbistres', 'ejgmincen', 'ejgmexcen', 'gmcongru', 'gmcasos', 'ejgmcruce', 'ejgmperpen', 'gmequidista', 'gmmitades', 'ejgmmedios', 'ejgmhipot', 'gmpitagoras', 'gmnotables', 'ejgmescalera', 'ejgmaltura'] },
    'geom-analitica': { v: 1, n: [], f: ['gaplano', 'ejgadist', 'ejgadiv', 'gapend', 'ejgapend', 'garecta', 'ejgarecta', 'ejgaejes', 'gadistrec', 'ejgadistrec', 'gazapato', 'ejgaarea', 'gacirc', 'ejgacirc', 'gaparab', 'ejgaparab', 'ejgapuente'] },
    'trig-medidas-angulares': { v: 1, n: [], f: ['tagiro', 'ejtagiro', 'tasexa', 'tacent', 'taradian', 'tanotab', 'ejtatri', 'tafactor', 'ejtarect', 'tascr', 'taarco', 'ejtaarco', 'ejtapend', 'ejtatierra', 'tasector', 'ejtasector', 'ejtacampo', 'tatrap', 'ejtalimpia', 'ejtajardin', 'taimpar', 'tarueda', 'tapoleas', 'ejtabici', 'ejtafaja', 'ejtacarga'] },
    'trig-inversas': { v: 1, n: [], f: ['tjregreso', 'ejtjescalera', 'tjrangos', 'ejtjvuelta', 'tjcomplemento', 'ejtjsepara', 'tjtriangulo', 'ejtjcuatro', 'ejtjcamara', 'tjmaquina', 'ejtjbrazo', 'tjgraficas', 'ejtjbaja', 'ejtjmarco', 'tjecuacion', 'ejtjdos', 'tjfactores', 'ejtjcuatropuntos', 'ejtjtiro'] },
    'trig-funciones': { v: 1, n: [], f: ['tiola', 'ejtipunto', 'tidominio', 'ejtiraiz', 'tirango', 'ejtirango', 'tiperiodo', 'ejtifaro', 'ticinco', 'ejticurva', 'ejticruce', 'tiamplitud', 'ejtimedia', 'titangente', 'ejtiasintota', 'tiarea', 'ejtiarco', 'ejtimarea'] },
    'trig-circunferencia': { v: 1, n: [], f: ['thpunto', 'ejthciento', 'thlineas', 'ejthradianes', 'thtangente', 'ejthfaro', 'ejthmarco', 'thcaja', 'ejthregla', 'thtramo', 'ejthtramo', 'tharea', 'ejthvela', 'ejthrectangulo', 'thmaximo', 'ejthparabola', 'thnoria', 'ejthcabina', 'ejthcemento'] },
    'trig-transformaciones': { v: 1, n: [], f: ['tgpromedio', 'ejtgsetenta', 'tgcosenos', 'ejtgochenta', 'tgcociente', 'ejtgescalera', 'tgregreso', 'ejtgsepara', 'tgtriangulo', 'ejtgmitades', 'tgserie', 'ejtgsiete', 'tgsenos', 'ejtglado', 'tgcoseno', 'ejtgparque'] },
    'trig-angulo-doble': { v: 1, n: [], f: ['tfdoble', 'ejtfveinticuatro', 'tftri', 'ejtframpa', 'tfdegrada', 'ejtftres', 'tfmitad', 'ejtfcuadrante', 'tftriple', 'ejtffiesta', 'tfsesenta', 'ejtftrio', 'tffiguras', 'ejtftubos', 'ejtfposte', 'tfmaximo', 'ejtfterreno'] },
    'trig-identidades': { v: 1, n: [], f: ['tebase', 'ejteuno', 'tepita', 'ejteplaca', 'teaux', 'ejtecadena', 'tesimpl', 'teelim', 'ejteelipse', 'tecomp', 'ejtesetenta', 'tetan', 'ejtevista', 'teonda', 'ejteola'] },
    'trig-reduccion': { v: 1, n: [], f: ['tdref', 'ejtddoscuarenta', 'ejtdtresquince', 'tdhorizontal', 'ejtdcuatro', 'tdvertical', 'ejtdveinte', 'tdvueltas', 'ejtdmil', 'tdpi', 'ejtdresiduo', 'tdnegativo', 'ejtdreflejo', 'tdparejas', 'ejtdsuple', 'tdrueda', 'ejtdrueda', 'ejtdnoria'] },
    'trig-posicion-normal': { v: 1, n: [], f: ['tcnormal', 'ejtcquinientos', 'ejtcnegativo', 'tcpunto', 'ejtcocho', 'ejtcmenos', 'tcsignos', 'ejtcproducto', 'ejtcdonde', 'tcuna', 'ejtctercero', 'ejtccuarto', 'tccuad', 'ejtcejes', 'tccoter', 'ejtcmismo', 'tcfigura', 'ejtcmedio', 'ejtccuadrado', 'tcradar', 'ejtcradar', 'ejtcregador'] },
    'trig-angulos-agudos': { v: 1, n: [], f: ['tblados', 'ejtbcinco', 'ejtbletras', 'tbuna', 'ejtbocho', 'ejtbperim', 'tbrecip', 'tbcomp', 'tbnotab', 'ejtbnotab', 'tbmitad', 'ejtbmitad', 'tbresol', 'ejtbaltura', 'ejtbrampa', 'tbarea', 'ejtbarea', 'ejtbcuadrado', 'tbvert', 'ejtbarbol', 'ejtbfaro', 'ejtbtorre', 'tbrumbo', 'ejtbbarco', 'ejtblanchas', 'ejtbinverso'] },
    'est-frecuencias': { v: 1, n: [], f: ['xapobla', 'ejxamuestra', 'xavaria', 'ejxalibros', 'xaconteo', 'ejxahermanos', 'xarelativa', 'ejxadesayuno', 'xaclase', 'ejxamarcas', 'xalectura', 'ejxatrabaja', 'xaborrada', 'ejxaancho', 'ejxaempleados', 'xasimetria', 'ejxatramo', 'ejxasimetrica'] },
    'est-graficos': { v: 1, n: [], f: ['xbbarras', 'ejxbmotos', 'xbdobles', 'ejxbapilada', 'ejxbtiendas', 'xbcircular', 'ejxbceviche', 'ejxbcursos', 'xblineas', 'ejxbventas', 'xbhisto', 'ejxbhisto', 'ejxbtramos', 'xbpoligono', 'ejxbarea', 'ejxbvertices', 'xbojiva', 'ejxbojiva', 'xbplan', 'ejxbmarcos', 'ejxbobreros'] },
    'est-media': { v: 1, n: [], f: ['xcmedia', 'ejxcnotas', 'xcpropiedad', 'ejxcsueldo', 'xcbalanza', 'ejxcpollo', 'ejxcsalon', 'xcagrupada', 'ejxctabla', 'xcsimetrica', 'ejxccentro', 'ejxcfaltan', 'xcgeometrica', 'ejxcfactor', 'xcarmonica', 'ejxcbus', 'xccompara', 'ejxcdos'] },
    'est-moda': { v: 1, n: [], f: ['xdtipos', 'ejxdzapatos', 'xdclase', 'ejxdmodal', 'xdformula', 'ejxdveinte', 'xdcompletar', 'ejxdtrescientos', 'xddiagonal', 'ejxdprimera', 'ejxdfinal', 'xdsesgo', 'ejxdpearson'] },
    'est-mediana': { v: 1, n: [], f: ['xecentro', 'ejxeorden', 'xetabla', 'ejxehijos', 'ejxenotas', 'xeformula', 'ejxeagrupada', 'xeplan', 'ejxealumnos', 'xeojiva', 'ejxeojiva', 'ejxearea', 'xecasillas', 'ejxefamilia', 'ejxehermanos'] },
    'est-posicion': { v: 1, n: [], f: ['xfcortes', 'ejxftalla', 'xflugar', 'ejxftardanzas', 'xfagrupada', 'ejxfcuartil', 'xfdeciles', 'ejxfdecil', 'xfpercentil', 'ejxfpesos', 'xfcuatro', 'ejxffamilias', 'xfinverso', 'ejxfexamen', 'ejxfempresas'] },
    'est-dispersion': { v: 1, n: [], f: ['xgidea', 'ejxgpuno', 'xgdistancias', 'ejxgdesvia', 'xgcuadrados', 'ejxgvarianza', 'xgestandar', 'ejxgtrabajadores', 'xgtabla', 'ejxgagrupados', 'xgescala', 'ejxgsueldos', 'xgcoef', 'ejxgparejo', 'xgjuntar', 'ejxgjuntos'] },
    'est-combinatorio': { v: 1, n: [], f: ['xhropa', 'ejxhbuses', 'ejxhcifras', 'xhfactorial', 'ejxhcorta', 'xhpodio', 'ejxhbloque', 'xhrepite', 'ejxhcarretera', 'xhmesa', 'ejxhparejas', 'xhgrupo', 'ejxhequipo', 'xhalmenos', 'ejxhcomite', 'xhhelados', 'ejxhpasteles', 'xhpuntos', 'ejxhlinea', 'ejxhcaminos'] },
    'est-probabilidades': { v: 1, n: [], f: ['xidado', 'ejxisuma', 'xiurna', 'ejxicaramelos', 'xicomplemento', 'ejximonedas', 'xiunion', 'ejxicartas', 'xigrupos', 'ejxifocos', 'xireposicion', 'ejxirojas', 'xiensayos', 'ejxiaros', 'xiruleta', 'ejxijuego'] },
    'est-bayes': { v: 1, n: [], f: ['xjachica', 'ejxjpar', 'xjtabla', 'ejxjpersonas', 'xjarbol', 'ejxjbolas', 'xjtotal', 'ejxjpiezas', 'xjbayes', 'ejxjfallada', 'xjurnas', 'ejxjurnaab', 'ejxjcofres', 'xjprueba', 'ejxjpositivo', 'ejxjalarma'] },
    'geom-espacio': { v: 1, n: [], f: ['geplano', 'getresp', 'gediedro', 'ejgetresp', 'gepoli', 'ejgecubo', 'geprisma', 'ejgeprisma', 'ejgecilindro', 'gepiramide', 'ejgepiramide', 'ejgecono', 'geesfera', 'ejgeesfera', 'getronco', 'ejgetronco'] },
    'geom-areas': { v: 1, n: [], f: ['arcuadros', 'artri', 'ejartri', 'arceviana', 'ejarceviana', 'ejarangulo', 'arsemej', 'ejarsemej', 'arcuad', 'ejartrap', 'ardiag', 'ejardiag', 'ejarparal', 'arcirc', 'ejarcorona', 'ejarsegm', 'arsombra', 'ejarhoja', 'ejarlunula'] },
    'geom-relaciones': { v: 1, n: [], f: ['rmproy', 'ejrmproy', 'rmrect', 'ejrmrect', 'rmeucl', 'ejrmeucl', 'rmheron', 'ejrmheron', 'rmmediana', 'ejrmmediana', 'rmbisec', 'ejrmbisec', 'ejrmstewart', 'rmpotencia', 'ejrmcuerdas', 'ejrmtangente', 'rmptolomeo', 'ejrmptolomeo'] },
    'geom-semejanza': { v: 1, n: [], f: ['pyrazon', 'ejpyrazon', 'ejpyarmonica', 'pytales', 'ejpytales', 'ejpytriang', 'pybisec', 'ejpybisec', 'ejpyexter', 'pymenceva', 'ejpyceva', 'ejpymenelao', 'pysemej', 'ejpysemej', 'pyformas', 'ejpycuadrado', 'ejpypostes', 'pysombra', 'ejpysombra', 'ejpyfarol'] },
    'geom-puntos-notables': { v: 1, n: [], f: ['pnlineas', 'pnbari', 'ejpnbari', 'ejpnhipo', 'pninc', 'ejpninc', 'ejpnparal', 'pnexc', 'ejpnexc', 'pncirc', 'ejpncirc', 'pnorto', 'ejpnorto', 'pneuler', 'ejpneuler', 'pnangulos'] },
    'geom-circunferencia': { v: 1, n: [], f: ['gqelem', 'ejgqpunto', 'gqcuerda', 'ejgqflecha', 'ejgqparal', 'gqtangente', 'ejgqdostan', 'ejgqtercera', 'gqpitot', 'ejgqponcelet', 'ejgqtramos', 'gqposic', 'ejgqtancom', 'gqcentral', 'ejgqsemi', 'gqinter', 'ejgqinter', 'gqinscr', 'ejgqalturas', 'gqlong', 'ejgqrueda', 'gqborde', 'ejgqcorrea', 'ejgqhoja'] },
    'geom-poligonos': { v: 1, n: [], f: ['gpelem', 'gpconvexo', 'gpdesde', 'ejgpcuenta', 'gpsuma', 'gpvuelta', 'ejgpequi', 'gpregular', 'ejgppenta', 'gpclases', 'ejgpbisec', 'gpcometa', 'gptrapecios', 'gpmediana', 'ejgptrapecio', 'ejgpdoble', 'gpparalelo', 'ejgpbisecpar', 'gpespeciales', 'ejgprombo', 'ejgpcuadeq', 'gpvarignon', 'ejgpmedios'] },
    'alg-exponentes': { v: 2, n: ['algpartes', 'algraizpartes'], f: ['algescalera', 'algcadena', 'algcubo', 'algbloques', 'algdentro', 'algbalanza', 'algespejo', 'ejalgtorre', 'ejalgradical', 'ejalgbacter'] },
    'alg-polinomios': { v: 1, n: ['polpartes'], f: ['polfichas', 'polrect', 'polgrados', 'polmaquina', 'polcadena', 'polescalon', 'polparejas', 'ejpolpelota'] },
    'alg-complejos': { v: 1, n: [], f: ['comejes', 'comciclo', 'comsuma', 'comgiro', 'comconj', 'commodulo', 'comcirculo', 'comraiz', 'compolar', 'comhexa', 'ejcompolar', 'ejcomraices'] },
    'alg-ecuaciones': { v: 1, n: [], f: ['ecubalanza', 'ecurecta', 'ecucompleta', 'ecudiscri', 'ecueje', 'ecumulti', 'ecuvieta', 'ecubicua', 'ecuradical', 'ecurectas', 'ecutraduce', 'ejecuruf', 'ejecubarra'] },
    'alg-inecuaciones': { v: 1, n: [], f: ['ineintervalo', 'ineopera', 'inegira', 'inerecta', 'ineparab', 'inesiempre', 'inesignos', 'ejinecuad', 'ejinepuntos', 'inehueco', 'ineabs', 'ineraiz', 'inefrases'] },
    'alg-funciones': { v: 1, n: [], f: ['funsagital', 'funvertical', 'funmaquina', 'fundominio', 'funrango', 'funlineal', 'funcuadra', 'ejfuncua', 'funbasicas', 'funpiso', 'funmueve', 'funrefleja', 'ejfuntras', 'funcompone', 'funhoriz', 'funinversa', 'funexpo'] },
    'alg-radicacion': { v: 1, n: [], f: ['radlado', 'radsaca', 'radsuma', 'radgrado', 'raddoble', 'radfin', 'radcompleta', 'radconj', 'ejradpoli'] },
    'alg-factorizacion': { v: 1, n: [], f: ['facrect', 'faccomun', 'facguia', 'facaspa', 'facdoble', 'facespecial', 'facceros', 'faccambio', 'facvenn', 'faccancela', 'ejfacaspa', 'ejfacdoble', 'ejfacespecial', 'ejfaccero'] },
    'alg-division-cocientes': { v: 2, n: [], f: ['divbarra', 'horpartes', 'rufcamino', 'restoruta', 'factoranillo', 'cnescalera', 'cnregla', 'cnlugares', 'ejdivlarga', 'ejhorner', 'ejruffini', 'ejruffinidos'] },
    'alg-productos-notables': { v: 1, n: [], f: ['pncuadrado', 'pndifcuad', 'pncubo', 'pncubos', 'pninverso', 'pntrinomio', 'pnargand', 'pncero'] },
    'qui-estequiometria': { v: 3, n: ['esuma', 'esisot', 'esmasa', 'escuenta', 'esunmol', 'espuente', 'escompo', 'eseq', 'eslavoi', 'esleer', 'esleyes', 'esvolu', 'eslimit', 'espureza', 'esrend'], f: ['ejprom', 'ejsuma', 'ejcadena', 'ejbarra', 'ejtres', 'ejlimit', 'ejpureza', 'ejrend'] },
    'qui-soluciones': { v: 3, n: ['sosal', 'soestado', 'sohidra', 'sosemeja', 'socalor', 'socurva', 'sogaseosa', 'soclases', 'soconduce', 'somasa', 'sovolm', 'soppm', 'somolar', 'sotheta', 'somolal', 'sodiluc', 'somezcla', 'sotitula', 'socamino'], f: ['ejcristal', 'ejmasa', 'ejsoprobeta', 'ejmolar', 'ejnormal', 'ejmolal', 'ejdiluye', 'ejsomezcla', 'ejsoneutra', 'ejcamino'] },
    'qui-organica': { v: 5, n: ['qohistoria', 'qocristal', 'qoprop', 'qohibri', 'qosigma', 'qoaleno', 'qotipos', 'qoformula', 'qoclases', 'qoresumen', 'qoradical', 'qoramas', 'qoalcano', 'qoalqueno', 'qoenino', 'qocombus', 'qooxig', 'qooxida', 'qonitro'], f: ['ejfaltan', 'ejsigmapi', 'ejcuentac', 'ejtopo', 'ejramas', 'ejdobla', 'ejdificil', 'ejalcano', 'ejalqueno', 'ejalquino', 'ejenino', 'ejagua4', 'ejaire'] },
  };
  Object.keys(LAM_TEMA).forEach(function (k) { LAMINAS = LAMINAS.concat(LAM_TEMA[k].n); FIGURAS = FIGURAS.concat(LAM_TEMA[k].f || []); });
  var KITS = [[/^(alg-|ari-|geom-|trig-|est-)/, 'assets/laminas/mat-kit.js?v=7'], [/^fis-/, 'assets/laminas/fis-kit.js?v=3'], [/^(hu-|eco-|ciu-|psi-|fil-|qui-materia-atomo|qui-configuracion|qui-tabla-periodica|qui-enlace|qui-nomenclatura|qui-gases|qui-reacciones|qui-estequiometria|qui-soluciones|qui-organica)/, 'assets/laminas/hu-kit.js?v=1'], [/^(eco-|ciu-|psi-|fil-)/, 'assets/laminas/eco-kit.js?v=2'], [/^(ciu-|psi-|fil-)/, 'assets/laminas/ciu-kit.js?v=1'], [/^(psi-|fil-)/, 'assets/laminas/psi-kit.js?v=4'], [/^fil-/, 'assets/laminas/fil-kit.js?v=1'], [/^geo-/, 'assets/laminas/geo-kit.js?v=2']];   // piezas que comparten los temas de Física, Historia Universal, Economía (usa dos, en este orden), Ciudadanía (usa tres), Psicología (usa cuatro), Filosofía (usa cinco) y Geografía
  function archivos(texto) {   // qué archivos de dibujos necesita este texto
    var m, rx = /(?:\[\s*(?:L[ÁA]MINA|FIGURA)[^\]]*\]|DIBUJO\s*:)\s*([a-z0-9]+)/gi, usa = {};
    while ((m = rx.exec(texto || ''))) usa[m[1].toLowerCase()] = 1;
    var ks = Object.keys(LAM_TEMA).filter(function (k) { return LAM_TEMA[k].n.concat(LAM_TEMA[k].f || []).some(function (x) { return usa[x]; }); });
    return KITS.filter(function (q) { return ks.some(function (k) { return q[0].test(k); }); }).map(function (q) { return q[1]; }).concat(ks.map(function (k) { return 'assets/laminas/' + k + '.js?v=' + LAM_TEMA[k].v; }));
  }
  var RX_MARCA = /^\s*\[\s*(\/?)\s*([¿?A-Za-zÁÉÍÓÚÑáéíóúñ]+)\s*(?::\s*([^\]]*))?\]\s*(.*)$/;
  var RX_OPC = /^\s*([A-Ea-e])\s*[\)\.]\s+(.+)$/;

  function mayus(s) { return String(s || '').toUpperCase(); }
  function limpiar(l) { return String(l || '').replace(/\s+$/, ''); }

  function pregunta(b, n, errores) {
    var preg = [], opciones = [], clave = null, explica = [], modo = 'preg', fuente = '', nivel = '';
    if (b.resto) preg.push(b.resto);
    b.lineas.forEach(function (l) {
      var t = l.trim(), m;
      if (!t) { if (modo === 'explica') explica.push(''); return; }
      if ((m = t.match(/^CLAVE\s*:\s*([A-Ea-e])\b/i))) { clave = LETRAS.indexOf(m[1].toUpperCase()); modo = 'fin'; return; }
      if ((m = t.match(/^FUENTE\s*:\s*(.+)$/i))) { fuente = m[1].trim(); return; }
      if ((m = t.match(/^NIVEL\s*:\s*(.+)$/i))) { nivel = /^inter/i.test(m[1]) ? 'intermedio' : /^avan/i.test(m[1]) ? 'avanzado' : ''; if (!nivel) errores.push('NIVEL: escribe intermedio o avanzado (línea ' + n + ')'); return; }
      if ((m = t.match(/^POR\s*QU[EÉ]\s*:\s*(.*)$/i))) { if (m[1]) explica.push(m[1]); modo = 'explica'; return; }
      if (modo === 'explica') { explica.push(t); return; }
      if ((m = t.match(RX_OPC)) && modo !== 'fin') { opciones.push(m[2].trim()); modo = 'opc'; return; }
      if (modo === 'preg') preg.push(t);
      else if (modo === 'opc' && opciones.length) opciones[opciones.length - 1] += ' ' + t;
    });
    var nombre = b.tipo === 'enganche' ? 'El enganche' : 'El ¿Entendiste?';
    var donde = ' (línea ' + n + ')';
    if (!preg.join(' ').trim()) errores.push(nombre + ' no tiene pregunta' + donde);
    if (opciones.length < 2) errores.push(nombre + ' necesita al menos 2 opciones (A) … B) …)' + donde);
    if (clave == null || clave < 0) errores.push(nombre + ' no tiene CLAVE: (por ejemplo CLAVE: B)' + donde);
    else if (clave >= opciones.length) errores.push(nombre + ': la CLAVE ' + LETRAS[clave] + ' no está entre las opciones' + donde);
    return { tipo: b.tipo, pregunta: preg.join(' ').trim(), opciones: opciones, correcta: clave, explica: explica.join('\n').trim(), fuente: fuente, nivel: nivel };
  }

  function items(lineas) {
    return lineas.map(function (l) { return l.trim().replace(/^[-•*]\s+/, '').replace(/^\d+[\.\)]\s+/, ''); }).filter(Boolean).map(function (l) {
      var k = l.indexOf('|'); if (k < 0) k = l.indexOf(':');
      return k < 0 ? { t: l, d: '' } : { t: l.slice(0, k).trim(), d: l.slice(k + 1).trim() };
    });
  }
  function parrafos(lineas) {
    var out = [], cur = [];
    // Viñetas: «- texto» (y «-- texto» para una sub-viñeta) quedan como líneas sueltas
    lineas.forEach(function (l) {
      var t = l.trim();
      if (/^(--|[-•])\s+/.test(t)) { if (cur.length) { out.push(cur.join(' ')); cur = []; } out.push(t.replace(/^•/, '-')); return; }
      if (t) cur.push(t); else if (cur.length) { out.push(cur.join(' ')); cur = []; }
    });
    if (cur.length) out.push(cur.join(' '));
    return out;
  }

  function armar(b, errores) {
    var t = b.tipo, n = b.linea, L = b.lineas;
    if (t === 'enganche' || t === 'check') return pregunta(b, n, errores);
    if (t === 'concepto') {
      var foto = '', cre = '';
      L = L.filter(function (l) { var m = l.trim().match(/^FOTO\s*:\s*(.+)$/i); if (!m) return true; var c = m[1].split('|'); foto = c[0].trim(); cre = (c[1] || '').trim(); return false; });
      if (foto && !/^assets\//.test(foto)) errores.push('[CONCEPTO] FOTO necesita una ruta assets/… (línea ' + n + ')');
      var ps = parrafos(L);
      if (!ps.length) errores.push('[CONCEPTO] sin texto (línea ' + n + ')');
      return { tipo: t, titulo: b.resto || 'Concepto clave', parrafos: ps, foto: foto, credito: cre };
    }
    if (t === 'formula') {
      var f = b.resto, resto = L.slice();
      if (!f) { while (resto.length && !resto[0].trim()) resto.shift(); f = (resto.shift() || '').trim(); }
      if (!f) errores.push('[FÓRMULA] vacía (línea ' + n + ')');
      var FS = [], donde = [], notas = [], suma = function (l) { var c = l.split(/\s+>\s+/); FS.push({ f: c[0].trim(), d: c.slice(1).join(' > ').trim() }); };
      var aspa = null, esAspa = function (l) { var q = l.match(/^ASPA:\s*(\S+)\s+(\S+)\s+(\S+)\s+(\S+)$/i); if (q) aspa = q.slice(1); return !!q; };   // ASPA: E n+ O 2-  (símbolo y carga de cada uno)
      if (f && !esAspa(f)) suma(f);
      resto.forEach(function (l) {
        var s = l.trim();
        if (esAspa(s)) return;
        if (s.charAt(0) === '$' && s.indexOf('|') > 0) { var c = s.split('|').map(function (x) { return x.trim(); }); donde.push({ s: c[0], q: c[1] || '', u: c[2] || '' }); }
        else if (s.charAt(0) === '$') suma(s);
        else notas.push(l);
      });
      return { tipo: t, titulo: (b.arg || '').trim(), f: f, formulas: FS, donde: donde, nota: parrafos(notas).join(' '), aspa: aspa };
    }
    if (t === 'tarjetas' || t === 'arbol' || t === 'pasos') {
      var it = items(L);
      if (!it.length) errores.push('[' + ({ tarjetas: 'TARJETAS', arbol: 'ÁRBOL', pasos: 'PASOS' })[t] + '] sin elementos (línea ' + n + ')');
      return t === 'arbol' ? { tipo: t, raiz: b.resto || 'Tipos', items: it } : { tipo: t, titulo: b.resto || '', items: it };
    }
    if (t === 'ojo' || t === 'dato') {
      var tx = [b.resto].concat(parrafos(L)).filter(Boolean);
      if (!tx.length) errores.push('[' + mayus(t) + '] vacío (línea ' + n + ')');
      return { tipo: t, parrafos: tx };
    }
    if (t === 'grafico') return { tipo: t, grafico: b.arg || '', lineas: L.filter(function (l) { return l.trim(); }) };
    if (t === 'imagen') {
      var src = b.resto || '', pie = L.slice();
      if (!src) { while (pie.length && !pie[0].trim()) pie.shift(); src = (pie.shift() || '').trim(); }
      if (!/^(https:\/\/|assets\/)/.test(src)) errores.push('[IMAGEN] necesita un enlace https:// o una ruta assets/… (línea ' + n + ')');
      return { tipo: t, src: src, pie: parrafos(pie).join(' ') };
    }
    if (t === 'figura') {
      var nom = (b.resto || '').trim().toLowerCase().replace(/[^a-z]/g, '');
      if (FIGURAS.indexOf(nom) < 0 && LAMINAS.indexOf(nom) < 0) errores.push('[FIGURA] «' + b.resto + '» no existe. Hay: ' + FIGURAS.join(', ') + ' (línea ' + n + ')');
      var fo = (b.arg || '').trim().toLowerCase(), rf = { tipo: t, figura: nom, pie: parrafos(L).join(' ') };
      if (fo && ['fila', 'ruta', 'cuadro'].indexOf(fo) < 0) errores.push('[FIGURA] no existe la forma «' + fo + '»: usa fila, ruta o cuadro (línea ' + n + ')');
      if (fo) rf.forma = fo;
      return rf;
    }
    if (t === 'definicion') {
      var org = '', ps2 = parrafos(L.filter(function (x) { var m2 = x.trim().match(/^ORIGEN\s*:\s*(.*)$/i); if (m2) { org = m2[1]; return false; } return true; }));
      if (!b.resto) errores.push('[DEFINICIÓN] escribe el término al lado (línea ' + n + ')');
      return { tipo: t, termino: b.resto, origen: org, parrafos: ps2 };
    }
    if (t === 'compara') {
      var tit = '', rr = b.resto || '', kk = rr.lastIndexOf(':');
      if (kk > 0) { tit = rr.slice(0, kk).trim(); rr = rr.slice(kk + 1).trim(); }
      var lados = rr.split(/\s+vs\.?\s+/i), filas = L.filter(function (l) { return l.trim(); }).map(function (l) { return l.split('|').map(function (c) { return c.trim(); }); });
      if (lados.length !== 2) errores.push('[COMPARA] escribe «A vs B» al lado (línea ' + n + ')');
      if (!filas.length) errores.push('[COMPARA] sin filas (línea ' + n + ')');
      return { tipo: t, titulo: tit, a: lados[0] || '', b: lados[1] || '', filas: filas };
    }
    if (t === 'tabla') {
      var fs = L.filter(function (l) { return l.trim() && !/^\s*\|?\s*:?-{2,}/.test(l); }).map(function (l) { return l.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map(function (c) { return c.trim(); }); });
      if (fs.length < 2) errores.push('[TABLA] necesita encabezado y al menos 1 fila (línea ' + n + ')');
      return { tipo: t, titulo: b.resto || '', filas: fs, columnas: /^columnas$/i.test(b.arg), tarjetas: /^tarjetas$/i.test(b.arg) || undefined };
    }
    // Línea de tiempo con detalle: 2004 | Facebook | facebook | ejemplo, y debajo sus viñetas
    if (t === 'linea' && L.some(function (l) { return /^\s*-/.test(l); })) {
      var hitos = [], cred = '';
      L.forEach(function (l) {
        if (!l.trim()) return;
        var mc = l.trim().match(/^FOTOS\s*:\s*(.+)$/i); if (mc) { cred = mc[1]; return; }
        if (/^\s*-/.test(l)) { if (hitos.length) hitos[hitos.length - 1].l.push(l); else errores.push('[LÍNEA] la primera línea debe ser: año | nombre (línea ' + n + ')'); return; }
        var c = l.split('|').map(function (x) { return x.trim(); });
        if (!c[1]) errores.push('[LÍNEA] escribe año | nombre en «' + l.trim() + '» (línea ' + n + ')');
        if (c[2] && REDES.indexOf(c[2]) < 0 && !/^assets\//.test(c[2])) errores.push('[LÍNEA] no existe el ícono «' + c[2] + '» (línea ' + n + ')');
        hitos.push({ t: c[0], n: c[1] || '', ico: c[2] || '', ej: c[3] || '', l: [] });
      });
      return { tipo: t, titulo: b.resto || '', detalle: true, credito: cred, items: hitos.map(function (h) { return { t: h.t, d: h.n, ico: h.ico, ej: h.ej, parrafos: parrafos(h.l) }; }) };
    }
    if (t === 'cifras' || t === 'glosario' || t === 'linea') {
      var it2 = items(L);
      if (!it2.length) errores.push('[' + mayus(t) + '] sin elementos (línea ' + n + ')');
      var rl = { tipo: t, titulo: b.resto || '', items: it2 };
      if (t === 'cifras' && /^chicas$/i.test((b.arg || '').trim())) rl.chicas = true;
      if (t === 'linea' && /^fila$/i.test((b.arg || '').trim())) rl.fila = true;
      return rl;
    }
    if (t === 'truco') {
      if (!b.resto) errores.push('[TRUCO] escribe la palabra clave al lado, por ejemplo [TRUCO] CHONPS (línea ' + n + ')');
      return { tipo: t, palabra: b.resto, parrafos: parrafos(L) };
    }
    if (t === 'vf') {
      var af = [];
      L.forEach(function (l, j) {
        var m3 = l.trim().match(/^([VF])\s*[:\)]\s*(.+)$/i); if (!l.trim()) return;
        if (!m3) { errores.push('[VF] cada línea empieza con V: o F: (línea ' + (n + j + 1) + ')'); return; }
        var k2 = m3[2].indexOf('|');
        af.push({ v: m3[1].toUpperCase() === 'V', t: (k2 < 0 ? m3[2] : m3[2].slice(0, k2)).trim(), d: k2 < 0 ? '' : m3[2].slice(k2 + 1).trim() });
      });
      if (!af.length) errores.push('[VF] sin enunciados (línea ' + n + ')');
      return { tipo: t, items: af };
    }
    if (t === 'nemo') {
      var fr = '', nm = [];
      L.forEach(function (l) {
        var m4 = l.trim().match(/^FRASE\s*:\s*(.+)$/i); if (m4) { fr = m4[1]; return; } if (!l.trim()) return;
        var c = l.split('|').map(function (x) { return x.trim(); }); nm.push({ s: c[0], t: c[1] || '', d: c[2] || '' });
      });
      if (!nm.length) errores.push('[NEMOTECNIA] escribe una por línea: MA | Maltosa | detalle (línea ' + n + ')');
      return { tipo: t, titulo: b.resto || '', frase: fr, items: nm };
    }
    if (t === 'ejemplo') {
      var rp = '', dj = null, ps3 = L.filter(function (l) { var md = l.trim().match(/^DIBUJO\s*:\s*([a-z0-9]+)\s*(.*)$/i); if (md) { dj = { n: md[1].toLowerCase(), a: md[2].trim() }; return false; } var m5 = l.trim().match(/^(?:RESPUESTA|RPTA\.?)\s*:\s*(.+)$/i); if (m5) rp = m5[1]; return l.trim() && !m5; });
      if (!b.resto) errores.push('[EJEMPLO] escribe el enunciado al lado (línea ' + n + ')');
      if (!ps3.length || !rp) errores.push('[EJEMPLO] necesita pasos y RESPUESTA: (línea ' + n + ')');
      if (dj && FIGURAS.indexOf(dj.n) < 0) errores.push('[EJEMPLO] DIBUJO: «' + dj.n + '» no existe (línea ' + n + ')');
      return { tipo: t, dibujo: dj || undefined, enunciado: b.resto, pasos: ps3.map(function (l) { var k5 = l.indexOf('|'); return k5 < 0 ? { t: l.trim(), d: '' } : { t: l.slice(0, k5).trim(), d: l.slice(k5 + 1).trim() }; }), respuesta: rp };
    }
    if (t === 'ficha' || t === 'texto') {
      var kf = (b.resto || '').indexOf('·'), fi = { tipo: t, nombre: (kf < 0 ? b.resto : b.resto.slice(0, kf)).trim(), sub: kf < 0 ? '' : b.resto.slice(kf + 1).trim() };
      if (t === 'ficha') {
        L = L.filter(function (l) {
          var mf = l.trim().match(/^FOTO\s*:\s*(.+)$/i); if (!mf) return true;
          var c = mf[1].split('|'); fi.foto = c[0].trim(); fi.credito = (c[1] || '').trim();
          if (!/^(https:\/\/|assets\/)/.test(fi.foto)) errores.push('[FICHA] FOTO necesita un enlace https:// o una ruta assets/… (línea ' + n + ')');
          return false;
        });
        fi.items = items(L); if (!fi.nombre || !fi.items.length) errores.push('[FICHA] necesita nombre y datos (línea ' + n + ')');
      }
      else { fi.parrafos = parrafos(L).map(function (p) { return p.replace(/ \/ /g, '\n'); }); if (!fi.parrafos.length) errores.push('[TEXTO] vacío (línea ' + n + ')'); }
      return fi;
    }
    if (t === 'leyes') {
      var fl = L.filter(function (l) { return l.trim(); }).map(function (l) { return l.split('|').map(function (x) { return x.trim(); }); });
      if (!fl.length) errores.push('[' + mayus(t) + '] sin elementos (línea ' + n + ')');
      fl.forEach(function (c) { if (!c[1]) errores.push('[' + mayus(t) + '] escribe nombre | fórmula | ejemplo en «' + c[0] + '» (línea ' + n + ')'); });
      return { tipo: t, titulo: b.resto || '', items: fl };
    }
    if (t === 'causas') {
      var ca = [], ef = [];
      L.forEach(function (l) { var m6 = l.trim().match(/^([CE])\s*:\s*(.+)$/i); if (m6) (m6[1].toUpperCase() === 'C' ? ca : ef).push(m6[2]); else if (l.trim()) errores.push('[CAUSAS] cada línea empieza con C: o E: (línea ' + n + ')'); });
      if (!ca.length || !ef.length) errores.push('[CAUSAS] necesita al menos una C: y una E: (línea ' + n + ')');
      return { tipo: t, hecho: b.resto || '', causas: ca, efectos: ef };
    }
    if (t === 'caso') {
      var zona = 'h', cs = { h: [], r: [] }, pg = '';
      L.forEach(function (l) {
        var m7 = l.trim().match(/^PREGUNTA\s*:\s*(.+)$/i), m8 = l.trim().match(/^RESPUESTA\s*:\s*(.*)$/i);
        if (m7) { pg = m7[1]; return; } if (m8) { zona = 'r'; if (m8[1]) cs.r.push(m8[1], ''); return; } cs[zona].push(l);
      });
      if (!cs.h.join('').trim() || !cs.r.join('').trim()) errores.push('[CASO] necesita la historia y RESPUESTA: (línea ' + n + ')');
      return { tipo: t, titulo: b.resto || 'Caso', historia: parrafos(cs.h), pregunta: pg || '¿Qué le pasa?', respuesta: parrafos(cs.r) };
    }
    if (t === 'abierta') {
      var ab = { tipo: t, pregunta: b.resto || '', pista: '', respuesta: '', debe: [] };
      L.forEach(function (l) {
        l = l.trim(); var m9 = l.match(/^(PISTA|RESPUESTA)\s*:\s*(.+)$/i);
        if (m9) ab[m9[1].toLowerCase()] = m9[2]; else if (/^- /.test(l)) ab.debe.push(l.slice(2)); else if (l) errores.push('[ABIERTA] cada línea empieza con PISTA:, RESPUESTA: o «- » (línea ' + n + ')');
      });
      if (!ab.pregunta || !ab.respuesta || !ab.debe.length) errores.push('[ABIERTA] necesita la pregunta, RESPUESTA: y al menos una viñeta «- » (línea ' + n + ')');
      return ab;
    }
    if (t === 'lamina') {
      var kl = (b.resto || '').search(/[·:]/), nl = (kl < 0 ? b.resto || '' : b.resto.slice(0, kl)).trim().toLowerCase(), crl = '', il;
      L = L.filter(function (l) { var m = l.trim().match(/^FOTOS\s*:\s*(.+)$/i); if (m) crl = m[1]; return !m; }); il = items(L);
      if (LAMINAS.indexOf(nl) < 0) errores.push('[LÁMINA] «' + nl + '» no existe. Hay: ' + LAMINAS.join(', ') + ' (línea ' + n + ')');
      if (!il.length) errores.push('[LÁMINA] escribe sus partes, una por línea: Nombre | explicación (línea ' + n + ')');
      return { tipo: t, lamina: nl, zigzag: /^zig/i.test(b.arg || ''), arriba: /^zig.*arriba/i.test(b.arg || '') || undefined, titulo: kl < 0 ? '' : b.resto.slice(kl + 1).trim(), items: il, credito: crl, lado: /^(izquierda|derecha)$/i.test((b.arg || '').trim()) ? b.arg.trim().toLowerCase() : undefined };
    }
    if (t === 'mapa') {
      var rm = L.filter(function (l) { return l.trim(); }).map(function (l) {
        var c = l.split('|').map(function (x) { return x.trim(); });
        return { t: c[0], d: c[1] || '', hijos: (c[2] || '').split(';').map(function (x) { return x.trim(); }).filter(Boolean), dib: (c[3] || '').toLowerCase(), grupo: c[4] || '' };
      });
      if (!rm.length) errores.push('[MAPA] sin ramas (línea ' + n + ')');
      var kr = (b.resto || '').indexOf('·');
      return { tipo: t, raiz: (kr < 0 ? b.resto : b.resto.slice(0, kr).trim()) || 'Mapa', titulo: kr < 0 ? '' : b.resto.slice(kr + 1).trim(), ramas: rm };
    }
    if (t === 'laboratorio') {
      var sim = (b.resto || '').trim().toLowerCase().replace(/\.html$/, '').replace(/^lab-/, '');
      if (!/^[a-z0-9-]+$/.test(sim)) errores.push('[LABORATORIO] escribe el simulador, por ejemplo lab-celula (línea ' + n + ')');
      return { tipo: t, sim: sim, texto: parrafos(L).join(' ') };
    }
    return null;
  }

  function parsear(texto) {
    var lineas = String(texto || '').replace(/\r/g, '').split('\n');
    var partes = [], errores = [], parte = null, blk = null, graf = false, tema = '', ti = 0, tc = null, TINTES = { verde: 0, naranja: 1, celeste: 2, rosa: 3, morado: 4 };
    function cerrar() {
      if (!blk) return;
      if (blk.tipo === 'parte') { blk = null; return; }
      var b = armar(blk, errores);
      if (b) {
        if (b.tipo === 'enganche') {
          if (parte.enganche) errores.push('La parte «' + parte.titulo + '» tiene dos [ENGANCHE]; deja solo uno (línea ' + blk.linea + ')');
          parte.enganche = b;
        } else parte.bloques.push(b);
      }
      blk = null;
    }
    lineas.forEach(function (raw, i) {
      var l = limpiar(raw), m = l.match(RX_MARCA), n = i + 1;
      if (graf) {
        if (m && m[1] === '/' && NOMBRES[mayus(m[2])] === 'grafico') { cerrar(); graf = false; return; }
        blk.lineas.push(l); return;
      }
      var tipo = m && !m[1] ? NOMBRES[mayus(m[2])] : null;
      if (!tipo) {
        if (m && m[1]) return; // cierre suelto, se ignora
        if (blk) blk.lineas.push(l);
        else if (l.trim() && !parte) errores.push('Línea ' + n + ': escribe [PARTE] Título antes del texto');
        else if (l.trim()) errores.push('Línea ' + n + ': este texto no está dentro de ninguna marca ([CONCEPTO], [OJO]…)');
        return;
      }
      cerrar();
      // [TEMA] Nombre: las partes que siguen son de otro tema (su barra va de otro color). [TEMA: rosa] Nombre fija el color
      if (tipo === 'tema') { if (tema || partes.length) ti++; tema = (m[4] || '').trim(); tc = TINTES[(m[3] || '').trim().toLowerCase()]; if (m[3] && tc == null) errores.push('Línea ' + n + ': el color de [TEMA] puede ser verde, naranja, celeste, rosa o morado'); blk = null; return; }
      if (tipo === 'parte') {
        parte = { titulo: (m[4] || '').trim() || 'Parte ' + (partes.length + 1), enganche: null, bloques: [], linea: n, tema: tema, ti: ti }; if (tc != null) parte.tc = tc;
        partes.push(parte);
        blk = { tipo: 'parte' };
        return;
      }
      if (!parte) { errores.push('Línea ' + n + ': escribe [PARTE] Título antes de [' + m[2] + ']'); parte = { titulo: 'Parte 1', enganche: null, bloques: [], linea: n }; partes.push(parte); }
      blk = { tipo: tipo, arg: (m[3] || '').trim(), resto: (m[4] || '').trim(), lineas: [], linea: n };
      if (tipo === 'grafico') {
        if (!blk.arg) errores.push('[GRÁFICO] necesita el tipo, por ejemplo [GRÁFICO: barras] (línea ' + n + ')');
        graf = true;
      }
    });
    if (graf) errores.push('Falta cerrar el gráfico con [/GRÁFICO]');
    cerrar();
    if (!partes.length) errores.push('La teoría no tiene ninguna [PARTE]');
    partes.forEach(function (p) {
      if (!p.bloques.length) errores.push('La parte «' + p.titulo + '» (línea ' + p.linea + ') no tiene contenido');
    });
    return { partes: partes, errores: errores };
  }

  // Avance del alumno: { vista: partes vistas, eng: { "0": "B", … }, fin: true }
  function claveAvance(curso, codigo) { return 'mc_teo_' + curso + '_' + codigo; }
  function avance(curso, codigo) { try { return JSON.parse(localStorage.getItem(claveAvance(curso, codigo)) || '{}') || {}; } catch (e) { return {}; } }
  function guardarAvance(curso, codigo, a) { try { localStorage.setItem(claveAvance(curso, codigo), JSON.stringify(a)); } catch (e) {} }

  window.MCTeoria = { parsear: parsear, archivos: archivos, figuras: FIGURAS, laminas: LAMINAS, letras: LETRAS, avance: avance, guardarAvance: guardarAvance };
})();
