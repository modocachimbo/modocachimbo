/* =========================================================
   Modo Cachimbo · Células (lab-celulas.html): textos de las tarjetas
   grupos: [id, nombre, color]
   fichas: [id (= dibujo), grupo, nombre, dónde está, función, dato que se confunde, pista opcional]
   La pista sale delante, bajo la pregunta, cuando el dibujo solo no alcanza para reconocerla.
   Los id que empiezan con t_ son tejidos: la pregunta es «¿Qué tejido es?».
   ========================================================= */
window.MC_CELULAS = window.MC_CELULAS || {};
MC_CELULAS.grupos = [
  ['sangre', 'Sangre', '#FF5C5C'], ['nervioso', 'Nervioso', '#FFC800'], ['sentidos', 'Sentidos', '#9B6BFF'], ['muscular', 'Muscular', '#E8705F'],
  ['oseo', 'Óseo', '#D8B66A'], ['conectivo', 'Conectivo', '#4FA3A9'], ['digestivo', 'Digestivo', '#FF9600'], ['respiratorio', 'Respiratorio', '#6FB1F0'],
  ['urinario', 'Urinario', '#E0A12E'], ['endocrino', 'Endocrino', '#7DAE45'], ['reproductor', 'Reproductor', '#F07FB0'], ['piel', 'Piel', '#D9A878'], ['tejidos', 'Tejidos', '#58CC02']
];
MC_CELULAS.fichas = [
  ['eritrocito', 'sangre', 'Eritrocito (glóbulo rojo)', 'Sangre', 'Transporta oxígeno con la hemoglobina', 'En los mamíferos no tiene núcleo. Vive unos 120 días.'],
  ['plaqueta', 'sangre', 'Plaqueta (trombocito)', 'Sangre', 'Inicia la coagulación', 'No es una célula completa: es un pedacito del megacariocito, sin núcleo.'],
  ['neutrofilo', 'sangre', 'Neutrófilo', 'Sangre y tejidos infectados', 'Fagocita bacterias', 'Es el leucocito más abundante. Su núcleo tiene de 3 a 5 lóbulos.'],
  ['eosinofilo', 'sangre', 'Eosinófilo', 'Sangre, intestino y pulmón', 'Combate parásitos', 'Núcleo de 2 lóbulos y gránulos naranjas. Aumenta en alergias y parasitosis.'],
  ['basofilo', 'sangre', 'Basófilo', 'Sangre', 'Libera histamina y heparina', 'Es el leucocito menos abundante. Sus gránulos oscuros tapan el núcleo.'],
  ['linfocito', 'sangre', 'Linfocito', 'Sangre, ganglios y bazo', 'Da la defensa específica', 'El núcleo ocupa casi toda la célula. El B da anticuerpos; el T ataca o coordina.'],
  ['monocito', 'sangre', 'Monocito', 'Sangre', 'Sale al tejido y se vuelve macrófago', 'Es el leucocito más grande. Su núcleo parece un riñón.'],
  ['macrofago', 'sangre', 'Macrófago', 'Tejidos de todo el cuerpo', 'Fagocita microbios y restos', 'Viene del monocito. En el hígado se llama célula de Kupffer.', 'Se está comiendo bacterias'],
  ['plasmatica', 'sangre', 'Célula plasmática (plasmocito)', 'Ganglios, médula ósea y mucosas', 'Fabrica anticuerpos', 'Viene del linfocito B. Su núcleo parece la esfera de un reloj.', 'Fabrica anticuerpos'],
  ['mastocito', 'sangre', 'Mastocito', 'Tejido conectivo, junto a los vasos', 'Libera histamina en la alergia', 'Se parece al basófilo, pero vive en los tejidos y su núcleo no tiene lóbulos.', 'Vive en el tejido, no en la sangre'],
  ['megacariocito', 'sangre', 'Megacariocito', 'Médula ósea roja', 'Se fragmenta y forma las plaquetas', 'Es gigante, con un solo núcleo de muchos lóbulos.'],
  ['endotelial', 'sangre', 'Célula endotelial', 'Interior de los vasos y del corazón', 'Tapiza el vaso y regula lo que pasa', 'Es un epitelio plano simple. El capilar es casi solo endotelio.', 'Mira las células amarillas'],

  ['neurona', 'nervioso', 'Neurona multipolar', 'Encéfalo y médula espinal', 'Recibe y transmite impulsos nerviosos', 'Tiene un axón y varias dendritas. La mielina acelera el impulso.'],
  ['bipolar', 'nervioso', 'Neurona bipolar', 'Retina y mucosa olfatoria', 'Lleva señales de los sentidos', 'Tiene solo dos prolongaciones: una dendrita y un axón.', 'Cuenta sus prolongaciones'],
  ['pseudounipolar', 'nervioso', 'Neurona pseudounipolar', 'Ganglios espinales', 'Lleva la sensibilidad a la médula', 'Sale una sola prolongación que se divide en T. Es sensitiva.'],
  ['piramidal', 'nervioso', 'Neurona piramidal', 'Corteza cerebral', 'Envía órdenes, como el movimiento voluntario', 'Su cuerpo es un triángulo. Las más grandes son las de Betz.'],
  ['purkinje', 'nervioso', 'Célula de Purkinje', 'Corteza del cerebelo', 'Coordina los movimientos', 'Sus dendritas forman un abanico. No es la fibra de Purkinje, que está en el corazón.'],
  ['astrocito', 'nervioso', 'Astrocito', 'Encéfalo y médula espinal', 'Nutre y sostiene a las neuronas', 'Sus pies rodean los capilares y ayudan a formar la barrera hematoencefálica.'],
  ['oligodendrocito', 'nervioso', 'Oligodendrocito', 'Sistema nervioso central', 'Forma la mielina', 'Uno solo cubre varios axones. La de Schwann hace mielina, pero en los nervios.'],
  ['microglia', 'nervioso', 'Microglía', 'Sistema nervioso central', 'Fagocita: es la defensa del encéfalo', 'Es la única glía que no viene del ectodermo, sino del mesodermo.', 'Defiende al encéfalo'],
  ['schwann', 'nervioso', 'Célula de Schwann', 'Nervios periféricos', 'Forma la mielina del axón', 'Cada una cubre un solo tramo de un solo axón.', 'Corte: rodea a un solo axón'],
  ['ependimaria', 'nervioso', 'Célula ependimaria', 'Ventrículos y conducto de la médula', 'Mueve el líquido cefalorraquídeo', 'Es glía con cilios. En los plexos coroideos produce el líquido.', 'Mueve el líquido cefalorraquídeo'],

  ['baston', 'sentidos', 'Bastón', 'Retina del ojo', 'Ve con poca luz, en blanco y negro', 'Es alargado y contiene rodopsina, que necesita vitamina A.'],
  ['cono', 'sentidos', 'Cono', 'Retina, sobre todo en la fóvea', 'Ve los colores y el detalle', 'Hay 3 tipos: rojo, verde y azul. Necesita buena luz.'],
  ['ciliada', 'sentidos', 'Célula ciliada del oído', 'Órgano de Corti, en la cóclea', 'Cambia el sonido en señal nerviosa', 'Sus estereocilios van en escalera. Si se pierden, no se recuperan.', 'Capta el sonido'],
  ['gustativa', 'sentidos', 'Células gustativas', 'Botones gustativos de la lengua', 'Detectan los sabores', 'Son 5 sabores: dulce, salado, ácido, amargo y umami.', 'Forman un botón en la lengua'],

  ['miocito', 'muscular', 'Fibra muscular esquelética', 'Músculos unidos a los huesos', 'Se contrae de forma voluntaria', 'Es estriada, larga y con muchos núcleos en el borde.'],
  ['cardiomiocito', 'muscular', 'Cardiomiocito', 'Miocardio (corazón)', 'Se contrae sin parar, de forma involuntaria', 'Es estriada y ramificada. Los discos intercalares la unen a las demás.'],
  ['liso', 'muscular', 'Fibra muscular lisa', 'Paredes de vísceras y vasos', 'Contracción lenta e involuntaria', 'Tiene forma de huso, un núcleo central y no tiene estrías.'],

  ['osteoblasto', 'oseo', 'Osteoblasto', 'Superficie del hueso', 'Forma hueso nuevo', 'Blasto = construye. Cuando queda encerrado se vuelve osteocito.', 'Son las azules, sobre el hueso'],
  ['osteocito', 'oseo', 'Osteocito', 'Lagunas del hueso', 'Mantiene la matriz ósea', 'Viene del osteoblasto y se comunica por canalículos.'],
  ['osteoclasto', 'oseo', 'Osteoclasto', 'Superficie del hueso', 'Destruye (reabsorbe) el hueso', 'Es gigante, con muchos núcleos. Viene de la línea de los monocitos.'],
  ['condrocito', 'oseo', 'Condrocito', 'Lagunas del cartílago', 'Mantiene la matriz del cartílago', 'Suele estar en parejas o grupos. El cartílago no tiene vasos.', 'Vive en una matriz sin vasos'],

  ['fibroblasto', 'conectivo', 'Fibroblasto', 'Tejido conectivo de todo el cuerpo', 'Fabrica colágeno y otras fibras', 'Es la célula más común del conectivo. Cierra las heridas.', 'Fabrica las fibras rosadas'],
  ['adipocito', 'conectivo', 'Adipocito blanco', 'Bajo la piel y alrededor de órganos', 'Almacena grasa y conserva el calor', 'Una sola gota de grasa empuja el núcleo al borde.'],
  ['pardo', 'conectivo', 'Adipocito pardo', 'Cuello y espalda, sobre todo en bebés', 'Quema grasa para dar calor', 'Tiene muchas gotas pequeñas y muchas mitocondrias.', 'Muchas gotas de grasa y mitocondrias'],

  ['parietal', 'digestivo', 'Célula parietal (oxíntica)', 'Glándulas del estómago', 'Secreta HCl y factor intrínseco', 'El factor intrínseco permite absorber la vitamina B12.', 'Secreta ácido en el estómago'],
  ['principal', 'digestivo', 'Célula principal', 'Fondo de las glándulas del estómago', 'Secreta pepsinógeno', 'El HCl convierte el pepsinógeno en pepsina, que digiere proteínas.', 'Es la del centro; está en el estómago'],
  ['enterocito', 'digestivo', 'Enterocito', 'Intestino delgado', 'Absorbe los nutrientes', 'Sus microvellosidades aumentan la superficie de absorción.'],
  ['caliciforme', 'digestivo', 'Célula caliciforme', 'Intestino y vías respiratorias', 'Secreta moco', 'Tiene forma de copa. Es una glándula de una sola célula.'],
  ['paneth', 'digestivo', 'Célula de Paneth', 'Fondo de las criptas del intestino delgado', 'Secreta lisozima contra bacterias', 'Sus gránulos rojos miran hacia la luz del intestino.', 'Defiende el fondo de la cripta'],
  ['hepatocito', 'digestivo', 'Hepatocito', 'Hígado', 'Produce bilis, guarda glucógeno y desintoxica', 'A menudo tiene 2 núcleos. La bilis se guarda en la vesícula, pero se hace aquí.', 'En verde, los canalículos biliares'],
  ['acinar', 'digestivo', 'Células acinares del páncreas', 'Páncreas exocrino', 'Fabrican el jugo pancreático', 'Son exocrinas: sus enzimas salen por un conducto al duodeno.', 'Fabrican enzimas digestivas'],

  ['neumocito1', 'respiratorio', 'Neumocito tipo I', 'Pared del alvéolo', 'Deja pasar el oxígeno y el CO₂', 'Es plano y cubre casi todo el alvéolo (cerca del 95 %).', 'Es la delgada, entre el aire y la sangre'],
  ['neumocito2', 'respiratorio', 'Neumocito tipo II', 'Pared del alvéolo', 'Produce surfactante', 'El surfactante evita que el alvéolo se cierre. Falta en los prematuros.', 'Sus cuerpos laminares guardan surfactante'],
  ['respiratoria', 'respiratorio', 'Célula ciliada respiratoria', 'Tráquea y bronquios', 'Sus cilios barren el moco y el polvo', 'El humo del cigarro paraliza sus cilios.', 'Barre el moco con sus cilios'],

  ['podocito', 'urinario', 'Podocito', 'Glomérulo del riñón', 'Filtra la sangre con sus pies', 'Es la capa interna de la cápsula de Bowman.', 'Abraza los capilares con sus pies'],
  ['tubular', 'urinario', 'Células del túbulo proximal', 'Nefrona del riñón', 'Reabsorben agua, glucosa y sales', 'Tienen borde en cepillo. Aquí se reabsorbe casi toda la glucosa.', 'Corte de un tubo de la nefrona'],

  ['beta', 'endocrino', 'Célula beta del páncreas', 'Islotes de Langerhans', 'Produce insulina', 'La insulina baja la glucosa. La célula alfa hace glucagón, que la sube.', 'Baja la glucosa de la sangre'],
  ['folicular', 'endocrino', 'Células foliculares', 'Tiroides', 'Producen T3 y T4', 'Rodean al coloide y necesitan yodo. La calcitonina la hacen las parafoliculares.', 'Rodean al coloide'],
  ['cromafin', 'endocrino', 'Célula cromafín', 'Médula de la glándula suprarrenal', 'Libera adrenalina y noradrenalina', 'La corteza suprarrenal hace cortisol y aldosterona; la médula, adrenalina.', 'Libera adrenalina'],

  ['espermatozoide', 'reproductor', 'Espermatozoide', 'Testículos y vías genitales', 'Fecunda al óvulo', 'Es haploide (23 cromosomas). El acrosoma lo ayuda a entrar al óvulo.'],
  ['ovocito', 'reproductor', 'Ovocito (óvulo)', 'Ovario y trompa de Falopio', 'Al ser fecundado forma el cigoto', 'Es la célula más grande del cuerpo. La rodean la zona pelúcida y la corona radiada.'],
  ['sertoli', 'reproductor', 'Célula de Sertoli', 'Túbulos seminíferos del testículo', 'Sostiene y nutre a los futuros espermatozoides', 'Se activa con la FSH. Sertoli = sostén.', 'Es la verde: sostiene a las demás'],
  ['leydig', 'reproductor', 'Célula de Leydig', 'Testículo, entre los túbulos', 'Produce testosterona', 'Se activa con la LH: Leydig con L de LH.', 'Produce testosterona'],

  ['queratinocito', 'piel', 'Queratinocito', 'Epidermis', 'Fabrica queratina y protege', 'Es la célula más abundante de la epidermis. Se une por desmosomas.', 'Es la más abundante de la epidermis'],
  ['melanocito', 'piel', 'Melanocito', 'Capa basal de la epidermis', 'Produce melanina', 'Reparte la melanina a los queratinocitos y protege de los rayos UV.', 'Reparte pigmento'],
  ['langerhans', 'piel', 'Célula de Langerhans', 'Epidermis', 'Defiende: avisa a los linfocitos', 'No la confundas con los islotes de Langerhans, que son del páncreas.', 'Es la defensa de la epidermis'],
  ['merkel', 'piel', 'Célula de Merkel', 'Capa basal, sobre todo en los dedos', 'Siente el tacto fino', 'Está unida a una terminación nerviosa.', 'Unida a un nervio: siente el tacto'],

  ['t_plano', 'tejidos', 'Epitelio plano simple', 'Alvéolos, vasos y serosas', 'Deja pasar sustancias con facilidad', 'Una sola capa de células delgadas. En los vasos se llama endotelio.'],
  ['t_cubico', 'tejidos', 'Epitelio cúbico simple', 'Túbulos del riñón y tiroides', 'Secreta y absorbe', 'Una capa de células tan altas como anchas, con núcleo redondo.'],
  ['t_cilindrico', 'tejidos', 'Epitelio cilíndrico simple', 'Estómago e intestino', 'Absorbe y secreta', 'Una capa de células altas, con el núcleo cerca de la base.'],
  ['t_estratificado', 'tejidos', 'Epitelio plano estratificado', 'Piel, boca, esófago y vagina', 'Protege del roce', 'Se nombra por la capa de arriba, que es plana. En la piel tiene queratina.'],
  ['t_pseudo', 'tejidos', 'Epitelio pseudoestratificado ciliado', 'Tráquea y bronquios', 'Atrapa y expulsa el polvo', 'Parece de varias capas, pero todas sus células tocan la base.'],
  ['t_transicion', 'tejidos', 'Epitelio de transición (urotelio)', 'Vejiga y uréteres', 'Se estira cuando se llena', 'Sus células de arriba tienen forma de cúpula y se aplanan al estirarse.'],
  ['t_laxo', 'tejidos', 'Tejido conectivo laxo', 'Bajo los epitelios y entre órganos', 'Rellena, sostiene y nutre', 'Pocas fibras, en desorden, y muchas células.'],
  ['t_denso', 'tejidos', 'Tejido conectivo denso regular', 'Tendones y ligamentos', 'Resiste los jalones', 'Muchas fibras de colágeno en paralelo. El tendón une músculo con hueso.'],
  ['t_adiposo', 'tejidos', 'Tejido adiposo', 'Hipodermis y alrededor de órganos', 'Reserva energía y aísla del frío', 'Es un tejido conectivo especializado.'],
  ['t_cartilago', 'tejidos', 'Tejido cartilaginoso (hialino)', 'Tráquea, nariz y articulaciones', 'Sostiene y reduce el roce', 'No tiene vasos ni nervios. Lo nutre el pericondrio.'],
  ['t_oseo', 'tejidos', 'Tejido óseo compacto', 'Diáfisis de los huesos largos', 'Sostiene y protege', 'Se organiza en osteonas, con un conducto de Havers en el centro.'],
  ['t_sangre', 'tejidos', 'Tejido sanguíneo', 'Vasos y corazón', 'Transporta, defiende y coagula', 'Es un conectivo de matriz líquida: el plasma.'],
  ['t_nervioso', 'tejidos', 'Tejido nervioso', 'Encéfalo, médula y nervios', 'Recibe y transmite información', 'Tiene neuronas y células de la glía, que les dan soporte.']
].map(function (f) { return { id: f[0], g: f[1], n: f[2], d: f[3], f: f[4], c: f[5], p: f[6] || '' }; });
