/* =========================================================
   Modo Cachimbo · Los 3 tests vocacionales (vocacional.html?t=…)
   - riasec  : Holland (assets/vocacional.js, 48 actividades, caritas 1–5)
   - mc      : Test Modo Cachimbo (propio): 24 situaciones + 6 prioridades,
               4 opciones cada una, que suman a 8 rutas; al final se mezcla
               con el rendimiento real del alumno en la app (vocacional.html).
   - im      : Inteligencias múltiples de Gardner (8 inteligencias,
               «¿qué tanto se parece a ti?» de 1 a 5). Frases propias.
   Cada test da un código de 3 letras y cada carrera de la UNJFSC tiene
   el suyo en cada modelo; el parecido se calcula igual en los tres
   (assets/vocacional.js), así se pueden comparar.
   ========================================================= */
(function () {
  var V = window.MCVocacional;

  // Motor común (mismo cálculo que Holland) para un test definido por datos
  function crear(def) {
    var ORDEN = def.ORDEN, PREGUNTAS = def.PREGUNTAS || [], max = 0;
    if (!def.PREGUNTAS) {
      ORDEN.forEach(function (t) { max = Math.max(max, def.ITEMS[t].length); });
      for (var i = 0; i < max; i++) ORDEN.forEach(function (t) { if (def.ITEMS[t][i]) PREGUNTAS.push({ tipo: t, texto: def.ITEMS[t][i] }); });
    }
    var vals = (def.escala || [{ v: 0 }, { v: 1 }]).map(function (x) { return x.v; }), vMin = Math.min.apply(null, vals), vMax = Math.max.apply(null, vals);
    function puntajes(resp) {
      var suma = {}, n = {};
      ORDEN.forEach(function (t) { suma[t] = 0; n[t] = 0; });
      // resp guarda 1..k (posición del botón); el valor sale de la escala
      PREGUNTAS.forEach(function (p, i) { var r = resp[i]; if (r >= 1 && r <= def.escala.length) { suma[p.tipo] += def.escala[r - 1].v; n[p.tipo]++; } });
      var out = {};
      ORDEN.forEach(function (t) { out[t] = n[t] ? Math.round((suma[t] / n[t] - vMin) / (vMax - vMin) * 100) : 0; });
      return out;
    }
    function codigo(p) {
      return ORDEN.slice().sort(function (a, b) { return p[b] - p[a] || ORDEN.indexOf(a) - ORDEN.indexOf(b); }).slice(0, 3).join('');
    }
    function codigoDe(carrera, bloqueId) {
      var norm = window.MCCarreras ? window.MCCarreras.norm : function (x) { return x; }, n = norm(carrera);
      for (var k in def.CODIGOS) if (norm(k) === n) return def.CODIGOS[k];
      return def.POR_BLOQUE[bloqueId] || def.POR_BLOQUE.A;
    }
    function parecidoExacto(p, cod) {
      var w = [3, 2, 1], s = 0, bono = 0, top = codigo(p);
      for (var i = 0; i < 3; i++) {
        s += w[i] * (p[cod[i]] || 0);
        var j = top.indexOf(cod[i]);
        if (j === i) bono += w[i] * 1.6; else if (j >= 0) bono += w[i] * 0.8;
      }
      return Math.max(0, Math.min(99, s / 6 * 0.9 + bono));
    }
    function ranking(p) {
      var lista = [];
      (window.MCCarreras ? window.MCCarreras.bloques : []).forEach(function (b) {
        (b.carreras || []).forEach(function (c) {
          var cod = codigoDe(c, b.id), x = parecidoExacto(p, cod);
          lista.push({ carrera: c, bloque: b.id, bloqueNombre: b.nombre, codigo: cod, pct: Math.round(x), exacto: x });
        });
      });
      lista.sort(function (a, b) { return b.exacto - a.exacto || a.carrera.localeCompare(b.carrera); });
      return lista;
    }
    def.PREGUNTAS = PREGUNTAS; def.puntajes = puntajes; def.codigo = codigo; def.codigoDe = codigoDe; def.ranking = ranking;
    return def;
  }

  var CARAS5 = null; // la página pone sus caritas a Holland e Inteligencias

  // ===== Test Modo Cachimbo (propio): situaciones con 4 opciones → 8 rutas =====
  // Cada opción suma 1 a sus rutas. El puntaje de una ruta es cuántas veces la
  // eligió entre las preguntas donde podía elegirla (0–100).
  var SIT = [
    ['Se malogra el proyector en plena exposición. ¿Qué haces?', [['Reviso los cables y lo hago funcionar', 'TI'], ['Sigo explicando con dibujos en la pizarra', 'A'], ['Reparto rápido quién dice qué', 'N'], ['Calmo a mi compañero que se puso nervioso', 'E']]],
    ['Tienes un día libre en la universidad. ¿A dónde vas?', [['Al laboratorio a ver un experimento', 'SC'], ['Al centro de cómputo', 'T'], ['A la biblioteca de derecho e historia', 'L'], ['Al taller de teatro y fotografía', 'A']]],
    ['Tu barrio se inunda por las lluvias. ¿Qué te nace hacer?', [['Atender a los heridos y enfermos', 'S'], ['Ver cómo reparar el desagüe y las pistas', 'I'], ['Organizar a los vecinos y pedir ayuda al municipio', 'L'], ['Averiguar por qué se desbordó el río', 'C']]],
    ['Te dan S/ 1000 para un proyecto. ¿Qué haces?', [['Pongo un pequeño negocio y lo hago crecer', 'N'], ['Compro piezas y armo un robot', 'T'], ['Hago un taller gratis para niños del barrio', 'E'], ['Siembro un biohuerto o crío cuyes', 'C']]],
    ['En un trabajo grupal, ¿qué parte tomas?', [['Hago los cálculos y las tablas', 'NT'], ['Diseño las diapositivas y los dibujos', 'A'], ['Explico el tema a los que no entendieron', 'E'], ['Investigo las leyes o la historia del tema', 'L']]],
    ['En la feria de ciencias, ¿qué proyecto presentas?', [['Una app que resuelva un problema del colegio', 'T'], ['Un puente de palitos que aguante peso', 'I'], ['Un estudio del agua del río de tu ciudad', 'C'], ['Una campaña de alimentación saludable', 'S']]],
    ['Ves a alguien desmayarse en la calle. Tú:', [['Me acerco a darle primeros auxilios', 'S'], ['Llamo a emergencias y ordeno a la gente', 'L'], ['Aviso por redes para que llegue ayuda rápido', 'A'], ['Me quedo tranquilizando a su familia', 'E']]],
    ['Tu fin de semana ideal es…', [['En el campo, el río o la playa', 'C'], ['Desarmando y arreglando algo en casa', 'I'], ['Viendo un documental de juicios o noticias', 'L'], ['Dibujando, tocando o editando videos', 'A']]],
    ['La bodega de tu tío vende poco. ¿Cómo lo ayudas?', [['Ordeno sus cuentas y veo qué deja ganancia', 'N'], ['Le hago un catálogo con fotos para WhatsApp', 'A'], ['Le armo un sistema en Excel o una app', 'T'], ['Le enseño a atender mejor a sus clientes', 'E']]],
    ['¿Qué noticia te llama más la atención?', [['Un nuevo tratamiento contra el cáncer', 'S'], ['Un nuevo puerto o carretera en la región', 'I'], ['Un juicio importante en el Congreso', 'L'], ['Una empresa peruana que exporta al mundo', 'N']]],
    ['En el colegio, ¿qué cargo te gustaría?', [['Delegado del salón', 'L'], ['Encargado del periódico mural', 'A'], ['Tesorero de la promoción', 'N'], ['Monitor que ayuda en las clases', 'E']]],
    ['¿Qué problema de tu ciudad te gustaría resolver?', [['La basura y la contaminación del mar', 'C'], ['El tráfico y las pistas rotas', 'I'], ['Los jóvenes sin orientación ni oportunidades', 'EL'], ['Las postas sin médicos ni medicinas', 'S']]],
    ['¿Qué video verías completo?', [['Cómo se fabrica un celular por dentro', 'T'], ['Cómo se produce el azúcar o la harina de pescado', 'I'], ['Un documental de animales y ecosistemas', 'C'], ['Cómo emprender con poco dinero', 'N']]],
    ['Un amigo te cuenta un problema en su familia. Tú:', [['Lo escucho y lo acompaño', 'E'], ['Le explico sus derechos y qué puede hacer', 'L'], ['Le busco ayuda de un psicólogo o un médico', 'S'], ['Le escribo algo para levantarle el ánimo', 'A']]],
    ['En un viaje a la sierra, ¿qué te interesa más?', [['Cómo cultivan la papa y crían animales', 'C'], ['Las minas y cómo sacan los metales', 'I'], ['La historia y las costumbres de los pueblos', 'L'], ['Abrir un hospedaje para turistas', 'N']]],
    ['¿Con qué herramienta te sientes más cómodo?', [['Una computadora', 'T'], ['Un estetoscopio', 'S'], ['Una cámara o un micrófono', 'A'], ['Una pizarra y plumones', 'E']]],
    ['Te toca organizar la fiesta de la promo:', [['Manejo el presupuesto y las cuotas', 'N'], ['Me encargo del sonido, las luces y los cables', 'T'], ['Diseño la decoración y la invitación', 'A'], ['Animo a todos para que participen', 'E']]],
    ['¿Qué curso te gustaría estudiar a fondo?', [['Biología y anatomía', 'S'], ['Física y matemática', 'TI'], ['Historia y ciudadanía', 'L'], ['Economía', 'N']]],
    ['Encuentras un animal herido en la carretera:', [['Lo curo y lo llevo al veterinario', 'CS'], ['Pienso cómo evitar que crucen más animales ahí', 'I'], ['Aviso a las autoridades para que lo protejan', 'L'], ['Lo publico para encontrarle un hogar', 'A']]],
    ['Te ofrecen prácticas de verano. ¿Cuál eliges?', [['En una fábrica de alimentos', 'I'], ['En un estudio de abogados', 'L'], ['En un banco', 'N'], ['En una radio o un canal de TV', 'A']]],
    ['¿Cómo prefieres aprender algo nuevo?', [['Haciéndolo con mis propias manos', 'I'], ['Viendo un video y luego explicándolo a otros', 'E'], ['Leyendo y sacando mis conclusiones', 'L'], ['Practicando con datos y ejercicios', 'T']]],
    ['Si pudieras inventar algo, sería…', [['Un robot que ayude en casa', 'T'], ['Una vacuna o un medicamento', 'S'], ['Una semilla que crezca con poca agua', 'C'], ['Un juego que enseñe a los niños', 'E']]],
    ['En una discusión entre amigos, tú:', [['Pongo orden y busco un acuerdo justo', 'L'], ['Pienso cuánto cuesta cada opción', 'N'], ['Hago un meme para bajar la tensión', 'A'], ['Escucho a cada uno con paciencia', 'E']]],
    ['Tu cuarto ideal tiene…', [['Una computadora potente y luces LED', 'T'], ['Una mesa con herramientas', 'I'], ['Plantas, una pecera o una mascota', 'C'], ['Un póster del cuerpo humano', 'S']]]
  ];
  var PRIO = [
    ['¿Dónde te imaginas trabajando?', [['En una oficina o un banco', 'N'], ['En el campo, el mar o una planta', 'CI'], ['En un hospital o una clínica', 'S'], ['En un colegio o con comunidades', 'EL']]],
    ['¿Qué te haría sentir orgulloso de tu trabajo?', [['Salvar o mejorar vidas', 'S'], ['Construir algo que dure años', 'I'], ['Que la gente vea lo que creé', 'A'], ['Que se haga justicia', 'L']]],
    ['¿Con qué trabajarías todo el día?', [['Con personas', 'E'], ['Con máquinas y sistemas', 'T'], ['Con números y dinero', 'N'], ['Con plantas, animales o el ambiente', 'C']]],
    ['¿Qué ritmo de trabajo prefieres?', [['Emergencias y decisiones rápidas', 'S'], ['Proyectos largos y bien planificados', 'I'], ['Reuniones, ventas y negociaciones', 'N'], ['Crear con libertad, a mi manera', 'A']]],
    ['En 10 años, ¿qué te gustaría que digan de ti?', [['«Es un crack de la tecnología»', 'T'], ['«Defiende a la gente y sus derechos»', 'L'], ['«Sus alumnos siempre lo recuerdan»', 'E'], ['«Cuida nuestra tierra y nuestro mar»', 'C']]],
    ['¿Qué prefieres para tu futuro?', [['Ganar bien en una empresa grande', 'N'], ['Servir en el Estado ayudando a la gente', 'L'], ['Investigar en un laboratorio', 'SC'], ['Crear contenido y que me conozcan', 'A']]]
  ];
  var MC = (function () {
    var PREG = [];
    SIT.forEach(function (x, i) { PREG.push({ texto: x[0], op: x[1], parte: 1, n: i + 1 }); });
    PRIO.forEach(function (x, i) { PREG.push({ texto: x[0], op: x[1], parte: 2, n: i + 1 }); });
    var def = {
      id: 'mc', nombre: 'Test Modo Cachimbo', titulo: 'Tu ruta', corto: 'Modo Cachimbo', propio: true,
      desc: 'Situaciones reales + tu rendimiento en la app. Hecho por nosotros.',
      lbl: 'Situación', minutos: 5, color: '#C6E000',
      nota: 'Test propio de Modo Cachimbo: situaciones, prioridades y tu rendimiento real en la app. Es una guía, no un diagnóstico.',
      TIPOS: {
        T: { nombre: 'Tecnología', color: '#1CB0F6', frase: 'lo tuyo son las computadoras, los sistemas y los números que resuelven problemas.' },
        I: { nombre: 'Industria y obras', color: '#FF9600', frase: 'lo tuyo es construir, fabricar y hacer que las cosas funcionen en la vida real.' },
        S: { nombre: 'Salud', color: '#FF4B4B', frase: 'lo tuyo es cuidar a las personas y entender cómo funciona el cuerpo.' },
        C: { nombre: 'Campo y mar', color: '#58CC02', frase: 'lo tuyo es la naturaleza: el campo, los animales, el mar y el ambiente.' },
        N: { nombre: 'Negocios', color: '#FFC800', frase: 'lo tuyo es el dinero, las empresas, vender y organizar.' },
        L: { nombre: 'Leyes y sociedad', color: '#7C8CFF', frase: 'lo tuyo es la justicia, los derechos y entender cómo funciona la sociedad.' },
        A: { nombre: 'Arte y comunicación', color: '#CE82FF', frase: 'lo tuyo es crear y comunicar: imágenes, videos, palabras y diseño.' },
        E: { nombre: 'Educación', color: '#FF6FA8', frase: 'lo tuyo es enseñar, acompañar y sacar lo mejor de los demás.' }
      },
      ORDEN: ['T', 'I', 'S', 'C', 'N', 'L', 'A', 'E'],
      ICONOS: {},
      PREGUNTAS: PREG,
      CODIGOS: {
        'Ingeniería civil': 'ITN', 'Ingeniería ambiental': 'CIL', 'Ingeniería de sistemas': 'TNI', 'Ingeniería industrial': 'INT',
        'Ingeniería informática': 'TIA', 'Ingeniería agronómica': 'CIN', 'Ingeniería electrónica': 'TIN',
        'Ingeniería en industrias alimentarias': 'ICS', 'Ingeniería metalúrgica': 'ITC', 'Ingeniería pesquera': 'CIN',
        'Ingeniería zootécnica': 'CSI', 'Ingeniería química': 'ISC', 'Ingeniería acuícola': 'CIS', 'Matemática aplicada': 'TNE',
        'Estadística e informática': 'TNI',
        'Medicina humana': 'SCE', 'Enfermería': 'SEL', 'Bromatología y nutrición': 'SCI', 'Educación física y deportes': 'ESA',
        'Biología con mención en biotecnología': 'CST',
        'Derecho y ciencias políticas': 'LNA', 'Trabajo social': 'LES', 'Ciencias de la comunicación': 'ALT', 'Sociología': 'LEA',
        'Educación inicial y arte': 'EAS', 'Educación primaria y problemas del aprendizaje': 'ELS',
        'Biología, química y tecnología de los alimentos': 'ESC', 'Ciencias sociales y turismo': 'ELN',
        'Lengua, comunicación e idioma inglés': 'EAL', 'Matemática, física e informática': 'ETN', 'Construcciones metálicas': 'IET',
        'Administración': 'NLE', 'Ciencias contables y financieras': 'NTL', 'Economía y finanzas': 'NLT',
        'Gestión en turismo y hotelería': 'NAL', 'Negocios internacionales': 'NLA'
      },
      POR_BLOQUE: { A: 'TIN', B: 'SCE', C: 'ELA', D: 'NLE' }
    };
    crear(def);
    // Puntaje propio: veces elegida / veces que se podía elegir
    def.puntajes = function (resp) {
      var hit = {}, pos = {};
      def.ORDEN.forEach(function (t) { hit[t] = 0; pos[t] = 0; });
      PREG.forEach(function (q, i) {
        var en = {}; q.op.forEach(function (o) { o[1].split('').forEach(function (t) { en[t] = 1; }); });
        Object.keys(en).forEach(function (t) { pos[t]++; });
        var r = resp[i]; if (r >= 1 && r <= q.op.length) q.op[r - 1][1].split('').forEach(function (t) { hit[t]++; });
      });
      var out = {}; def.ORDEN.forEach(function (t) { out[t] = pos[t] ? Math.round(Math.min(1, hit[t] / pos[t] * 2.2) * 100) : 0; });
      return out;
    };
    return def;
  })();

  var IM = crear({
    id: 'im', nombre: 'Inteligencias múltiples', titulo: 'Tus talentos', corto: 'Inteligencias',
    desc: '¿Qué tanto se parece a ti? Mide en qué eres más hábil.',
    lbl: '¿Qué tanto se parece a ti?', minutos: 5, color: '#FFC800',
    nota: 'Basado en la teoría de las inteligencias múltiples de Howard Gardner (8 inteligencias). Es una guía, no un diagnóstico.',
    escala: [
      { tx: 'Nada que ver conmigo', v: 1, c: '#FF4B4B', cara: 0 }, { tx: 'Poco', v: 2, c: '#FF9600', cara: 1 }, { tx: 'Más o menos', v: 3, c: '#A99FC8', cara: 2 },
      { tx: 'Bastante', v: 4, c: '#2EE6D6', cara: 3 }, { tx: '¡Así soy yo!', v: 5, c: '#C6E000', cara: 4 }
    ],
    TIPOS: {
      L: { nombre: 'Lingüística', color: '#FF6FA8', frase: 'eres hábil con las palabras: leer, escribir, explicar y convencer hablando.' },
      M: { nombre: 'Lógico-matemática', color: '#1CB0F6', frase: 'eres hábil con los números y la lógica: calcular, razonar y resolver problemas paso a paso.' },
      V: { nombre: 'Visual-espacial', color: '#CE82FF', frase: 'eres hábil con las imágenes y el espacio: imaginar, dibujar, ubicarte y diseñar.' },
      U: { nombre: 'Musical', color: '#FFC800', frase: 'eres hábil con los sonidos y el ritmo: escuchar, cantar, tocar y crear música.' },
      K: { nombre: 'Corporal', color: '#FF9600', frase: 'eres hábil con tu cuerpo y tus manos: moverte, hacer deporte, armar y reparar.' },
      P: { nombre: 'Interpersonal', color: '#2EE6D6', frase: 'eres hábil con las personas: entenderlas, trabajar en equipo, liderar y ayudar.' },
      N: { nombre: 'Intrapersonal', color: '#7C8CFF', frase: 'te conoces bien: sabes lo que quieres, te pones metas y aprendes de tus errores.' },
      Z: { nombre: 'Naturalista', color: '#58CC02', frase: 'eres hábil con la naturaleza: observar, clasificar y cuidar plantas, animales y el ambiente.' }
    },
    ORDEN: ['L', 'M', 'V', 'U', 'K', 'P', 'N', 'Z'],
    ICONOS: {
      L: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
      M: '<path d="M5 5h5M7.5 2.5v5M14 5h5M5 16l4 4M9 16l-4 4M14 16h5M14 20h5"/>',
      V: '<path d="M3 20l6-12 4 7 3-4 5 9z"/><circle cx="17" cy="6" r="2"/>',
      U: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
      K: '<circle cx="14" cy="4.5" r="2"/><path d="M6 21l4-6 3 2 1 4M10 15l1-5 4 3 4-1M11 10l-4 2-2 3"/>',
      P: '<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.3c3 .1 6 1.9 6 5.7"/>',
      N: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
      Z: '<path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16zM5 21l8-8"/>'
    },
    ITEMS: {
      L: ['Me gusta leer libros, revistas o historias', 'Me resulta fácil explicar algo con palabras', 'Disfruto escribir textos, cuentos o mensajes largos',
          'Aprendo palabras nuevas con facilidad', 'Me gustan los debates y defender mis ideas', 'Recuerdo mejor lo que leo o escucho'],
      M: ['Me gustan los acertijos y los problemas de lógica', 'Hago cálculos mentales con rapidez', 'Siempre busco el porqué de las cosas',
          'Ordeno la información en pasos o categorías', 'Disfruto los juegos de estrategia, como el ajedrez', 'Me gusta comprobar las cosas con datos'],
      V: ['Me ubico fácil en lugares nuevos y con mapas', 'Imagino cómo se verá algo antes de hacerlo', 'Hago dibujos o esquemas para entender un tema',
          'Armo rompecabezas o maquetas con facilidad', 'Recuerdo mejor con imágenes y colores', 'Noto enseguida si algo está torcido o mal alineado'],
      U: ['Me aprendo canciones con facilidad', 'Noto cuando alguien desafina', 'Estudio o trabajo mejor con música',
          'Toco un instrumento o canto con gusto', 'Sigo el ritmo con las manos o los pies sin darme cuenta', 'Reconozco sonidos que otros no notan'],
      K: ['Practico algún deporte o baile con gusto', 'Aprendo mejor haciendo que escuchando', 'Me cuesta quedarme quieto mucho rato',
          'Soy hábil con las manos para armar o reparar cosas', 'Tengo buena coordinación', 'Me gustan las actividades al aire libre y de movimiento'],
      P: ['Mis amigos me piden consejos', 'Me gusta trabajar en grupo', 'Hago amigos con facilidad',
          'Me doy cuenta cuando alguien está triste aunque no lo diga', 'Sé poner de acuerdo a personas que discuten', 'Me gusta organizar actividades con otros'],
      N: ['Sé cuáles son mis fortalezas y mis debilidades', 'Me gusta pasar tiempo a solas pensando', 'Me pongo metas y las cumplo',
          'Reconozco lo que siento y por qué', 'Aprendo de mis errores', 'Tomo mis propias decisiones aunque otros opinen distinto'],
      Z: ['Me gusta observar plantas, animales o el cielo', 'Me interesa cuidar el medio ambiente', 'Reconozco distintos tipos de plantas o animales',
          'Disfruto el campo, el río o la playa', 'Me gusta clasificar cosas: piedras, hojas, insectos…', 'Me preocupan la contaminación y el cambio climático']
    },
    CODIGOS: {
      'Ingeniería civil': 'MVK', 'Ingeniería ambiental': 'ZMP', 'Ingeniería de sistemas': 'MVN', 'Ingeniería industrial': 'MPV',
      'Ingeniería informática': 'MVN', 'Ingeniería agronómica': 'ZKM', 'Ingeniería electrónica': 'MKV',
      'Ingeniería en industrias alimentarias': 'MZK', 'Ingeniería metalúrgica': 'MKV', 'Ingeniería pesquera': 'ZKM',
      'Ingeniería zootécnica': 'ZKP', 'Ingeniería química': 'MZN', 'Ingeniería acuícola': 'ZKM', 'Matemática aplicada': 'MNV',
      'Estadística e informática': 'MNL',
      'Medicina humana': 'MPK', 'Enfermería': 'PKN', 'Bromatología y nutrición': 'ZMP', 'Educación física y deportes': 'KPU',
      'Biología con mención en biotecnología': 'ZMN',
      'Derecho y ciencias políticas': 'LPM', 'Trabajo social': 'PNL', 'Ciencias de la comunicación': 'LPV', 'Sociología': 'PLM',
      'Educación inicial y arte': 'PUV', 'Educación primaria y problemas del aprendizaje': 'PLN',
      'Biología, química y tecnología de los alimentos': 'PZM', 'Ciencias sociales y turismo': 'PLZ',
      'Lengua, comunicación e idioma inglés': 'LPU', 'Matemática, física e informática': 'MPL', 'Construcciones metálicas': 'KVM',
      'Administración': 'PML', 'Ciencias contables y financieras': 'MNL', 'Economía y finanzas': 'MLN',
      'Gestión en turismo y hotelería': 'PLV', 'Negocios internacionales': 'PLM'
    },
    POR_BLOQUE: { A: 'MVK', B: 'MPZ', C: 'PLN', D: 'PML' }
  });

  // Holland (ya existe): se le agregan los datos de presentación
  var RIASEC = {};
  Object.keys(V).forEach(function (k) { RIASEC[k] = V[k]; });
  RIASEC.id = 'riasec'; RIASEC.nombre = 'Test de Holland'; RIASEC.titulo = 'Tus intereses'; RIASEC.corto = 'Holland';
  RIASEC.desc = '¿Qué tanto te gustaría…? Mide qué actividades te atraen.';
  RIASEC.lbl = '¿Qué tanto te gustaría…'; RIASEC.signo = '?'; RIASEC.minutos = 6; RIASEC.color = '#2EE6D6';
  RIASEC.nota = 'Basado en el modelo de intereses de Holland (RIASEC), el más usado en orientación vocacional. Es una guía, no un diagnóstico.';
  RIASEC.escala = null; // caritas de la página

  window.MCVocTests = { orden: ['riasec', 'mc', 'im'], riasec: RIASEC, mc: MC, im: IM };
})();
