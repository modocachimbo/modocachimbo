/* =========================================================
   Modo Cachimbo · Los 3 tests vocacionales (vocacional.html?t=…)
   - riasec  : Holland (assets/vocacional.js, 48 actividades, caritas 1–5)
   - chaside : modelo CHASIDE (7 áreas, intereses + aptitudes, Sí / No).
               Es el más usado en colegios del Perú. Frases propias,
               10 por área (7 de intereses y 3 de aptitudes).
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
    var ORDEN = def.ORDEN, PREGUNTAS = [], max = 0;
    ORDEN.forEach(function (t) { max = Math.max(max, def.ITEMS[t].length); });
    for (var i = 0; i < max; i++) ORDEN.forEach(function (t) { if (def.ITEMS[t][i]) PREGUNTAS.push({ tipo: t, texto: def.ITEMS[t][i] }); });
    var vals = def.escala.map(function (x) { return x.v; }), vMin = Math.min.apply(null, vals), vMax = Math.max.apply(null, vals);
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

  var CHASIDE = crear({
    id: 'chaside', nombre: 'CHASIDE', titulo: 'Intereses y aptitudes', corto: 'CHASIDE',
    desc: 'Marca Sí o No. Mide lo que te gusta y para qué eres bueno.',
    lbl: '¿Esto va contigo?', minutos: 6, color: '#FF6FA8',
    nota: 'Basado en el modelo CHASIDE (7 áreas, intereses y aptitudes), muy usado en orientación vocacional en el Perú. Es una guía, no un diagnóstico.',
    escala: [{ tx: 'No', v: 0, c: '#FF4B4B', ic: 'no' }, { tx: 'Sí', v: 1, c: '#58CC02', ic: 'si' }],
    TIPOS: {
      C: { nombre: 'Administrativa', color: '#58CC02', frase: 'te va lo administrativo y contable: organizar, manejar dinero, planificar y dirigir con orden.' },
      H: { nombre: 'Humanística', color: '#FF6FA8', frase: 'te van las humanidades y lo social: las personas, las leyes, la historia, comunicar y enseñar.' },
      A: { nombre: 'Artística', color: '#CE82FF', frase: 'te va lo artístico: crear, diseñar y expresarte con imágenes, música, palabras o espacios.' },
      S: { nombre: 'Salud', color: '#FF4B4B', frase: 'te van las ciencias de la salud: cuidar, curar y entender el cuerpo humano.' },
      I: { nombre: 'Ingeniería', color: '#1CB0F6', frase: 'te van las ingenierías y la computación: diseñar, construir, programar y resolver problemas técnicos.' },
      D: { nombre: 'Defensa', color: '#7C8CFF', frase: 'te va la defensa y la seguridad: proteger a otros, actuar en emergencias y vivir con disciplina.' },
      E: { nombre: 'Ciencias y agro', color: '#FF9600', frase: 'te van las ciencias exactas y agrarias: investigar, observar la naturaleza y trabajar con la tierra y los animales.' }
    },
    ORDEN: ['C', 'H', 'A', 'S', 'I', 'D', 'E'],
    ICONOS: {
      C: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h3M13 12h3M8 16h3M13 16h3"/>',
      H: '<path d="M12 3l9 5H3zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
      A: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.7 0-1.4-1.2-1.6-1.2-2.8 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15.5" cy="7.5" r="1.2"/>',
      S: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
      I: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
      D: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
      E: '<path d="M12 21V11M12 14c-4 0-6-3-6-7 4 0 6 3 6 7zM12 11c4 0 6-3 6-7-4 0-6 3-6 7z"/>'
    },
    // 7 de intereses + 3 de aptitudes por área
    ITEMS: {
      C: ['Me gustaría llevar la contabilidad de una empresa', 'Me gustaría manejar el presupuesto de un evento o un proyecto', 'Me interesaría trabajar en un banco o una caja',
          'Me gustaría organizar la planilla de los trabajadores de una empresa', 'Me interesa saber por qué una empresa gana o pierde dinero', 'Me gustaría hacer el plan de negocio de una empresa',
          'Me gustaría trabajar en una oficina con tareas claras y ordenadas',
          'Soy ordenado con mis cosas y mis apuntes', 'Se me dan bien las cuentas y los porcentajes', 'Cumplo los plazos sin que me lo recuerden'],
      H: ['Me gustaría defender a una persona en un juicio', 'Me interesa la historia y por qué pasan los conflictos sociales', 'Me gustaría trabajar con comunidades para mejorar su calidad de vida',
          'Me gustaría ser periodista o reportero', 'Me interesan las leyes y los derechos de las personas', 'Me gustaría estudiar cómo piensan y se comportan los grupos humanos',
          'Me gustaría enseñar en un colegio',
          'Me expreso bien al hablar y al escribir', 'Me resulta fácil ponerme en el lugar de otros', 'Leo con gusto textos largos'],
      A: ['Me gustaría diseñar logos y publicidad', 'Me gustaría componer música o tocar en una banda', 'Me gustaría actuar o dirigir una obra de teatro',
          'Me gustaría diseñar espacios, casas o escenarios', 'Me gustaría trabajar haciendo fotos o videos', 'Me gustaría ilustrar libros o hacer animaciones',
          'Iría a una exposición de arte por puro gusto',
          'Tengo buen ojo para combinar colores y formas', 'Se me ocurren ideas originales con facilidad', 'Dibujo, canto o toco algo mejor que la mayoría'],
      S: ['Me gustaría atender pacientes en un hospital', 'Me interesa saber cómo actúan los medicamentos en el cuerpo', 'Me gustaría trabajar en una posta de salud en una zona alejada',
          'Me gustaría preparar dietas para mejorar la salud de las personas', 'Me gustaría dar primeros auxilios en una emergencia', 'Me interesa la anatomía del cuerpo humano',
          'Me gustaría participar en campañas de vacunación',
          'No me asusto ni me mareo al ver sangre', 'Mantengo la calma cuando alguien se siente mal', 'Me va bien en biología y química'],
      I: ['Me gustaría programar una app o un videojuego', 'Me gustaría diseñar un puente o un edificio', 'Me gustaría mejorar cómo funciona una fábrica',
          'Me gustaría armar robots o circuitos', 'Me interesa cómo funcionan las redes e internet', 'Me gustaría trabajar en una planta que procesa alimentos o minerales',
          'Me gustaría dirigir una obra de construcción',
          'Entiendo rápido cómo funciona un aparato', 'Me va bien en matemática y física', 'Sigo con un problema hasta encontrar la solución'],
      D: ['Me gustaría ser policía o militar', 'Me gustaría rescatar personas en desastres naturales', 'Me gustaría proteger las fronteras o el mar del país',
          'Me interesa investigar delitos', 'Me gustaría ser bombero', 'Me gustaría prevenir accidentes en una empresa o una mina',
          'Me atrae una vida con disciplina, uniforme y orden',
          'Tengo buena condición física', 'Tomo decisiones rápidas en situaciones de riesgo', 'Sigo las reglas aunque nadie me vigile'],
      E: ['Me gustaría mejorar cultivos para que den más cosecha', 'Me gustaría criar animales o peces en una granja', 'Me gustaría investigar en un laboratorio',
          'Me gustaría estudiar los suelos, el agua y el clima', 'Me interesan la biotecnología y los genes', 'Me gustaría trabajar con estadísticas y modelos matemáticos',
          'Me gustaría cuidar el medio ambiente y los recursos naturales',
          'Noto detalles que otros no ven', 'Tengo paciencia para trabajos largos y precisos', 'Me va bien en ciencias']
    },
    CODIGOS: {
      'Ingeniería civil': 'IEC', 'Ingeniería ambiental': 'EIS', 'Ingeniería de sistemas': 'IEC', 'Ingeniería industrial': 'ICE',
      'Ingeniería informática': 'IEA', 'Ingeniería agronómica': 'EIC', 'Ingeniería electrónica': 'IEC',
      'Ingeniería en industrias alimentarias': 'IES', 'Ingeniería metalúrgica': 'IED', 'Ingeniería pesquera': 'EID',
      'Ingeniería zootécnica': 'EIS', 'Ingeniería química': 'IES', 'Ingeniería acuícola': 'EIC', 'Matemática aplicada': 'EIC',
      'Estadística e informática': 'ECI',
      'Medicina humana': 'SEH', 'Enfermería': 'SHD', 'Bromatología y nutrición': 'SEC', 'Educación física y deportes': 'HSD',
      'Biología con mención en biotecnología': 'ESI',
      'Derecho y ciencias políticas': 'HDC', 'Trabajo social': 'HSC', 'Ciencias de la comunicación': 'HAC', 'Sociología': 'HCE',
      'Educación inicial y arte': 'HAS', 'Educación primaria y problemas del aprendizaje': 'HSA',
      'Biología, química y tecnología de los alimentos': 'HES', 'Ciencias sociales y turismo': 'HCA',
      'Lengua, comunicación e idioma inglés': 'HAC', 'Matemática, física e informática': 'HEI', 'Construcciones metálicas': 'IHD',
      'Administración': 'CHE', 'Ciencias contables y financieras': 'CEH', 'Economía y finanzas': 'CEI',
      'Gestión en turismo y hotelería': 'CHA', 'Negocios internacionales': 'CHI'
    },
    POR_BLOQUE: { A: 'IEC', B: 'SEH', C: 'HSA', D: 'CHE' }
  });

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

  window.MCVocTests = { orden: ['riasec', 'chaside', 'im'], riasec: RIASEC, chaside: CHASIDE, im: IM };
})();
