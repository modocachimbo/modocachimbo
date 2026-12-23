/* =========================================================
   Modo Cachimbo · Anuncios de la web para los PDF de la Teoría
   ---------------------------------------------------------
   Lo carga assets/teoria-pdf.js en todas las descargas. Máximo 3 por documento.
   LISTA = un anuncio por cosa de la web: todos se dibujan en 4 tamaños (cinta, mediano, grande y página)
   y el tamaño lo decide el espacio que sobró. En cada descarga salen los siguientes de la lista.
     est  = estilo: solido · claro · ticket · globo · sol
     gratis = solo si de verdad es gratis (assets/planes.js · detalle). No poner precios: el papel no se actualiza.
     pausa = no sale todavía (Arcade y Cachimbo Music pueden estar solo para admin e influencers); quitarlo cuando se abran a todos
     cursos = en estos cursos puede salir como el anuncio del curso (los demás de cada curso: assets/teoria-anuncios-curso.js)
     dib  = dibujo de 300 × 220; F(clave) = foto de FOTOS
   ========================================================= */
(function () {
  if (window.MCAnuncios) return;
  var WEB = 'https://modocachimbo.com/', TX = '#1B2A4A';
  var FOTOS = { nova1: 'buho/simulacro/nova-1', nova2: 'buho/simulacro/nova-2', nova3: 'buho/simulacro/nova-3', nova4: 'buho/simulacro/nova-4', nova5: 'buho/simulacro/nova-5', nova6: 'buho/simulacro/nova-6', nova7: 'buho/simulacro/nova-7', nova8: 'buho/simulacro/nova-8', nova9: 'buho/simulacro/nova-9',
    astra2: 'buho/simulacro/astra-2', astra3: 'buho/simulacro/astra-3', astra6: 'buho/simulacro/astra-6', astra8: 'buho/simulacro/astra-8', astra9: 'buho/simulacro/astra-9', atlas: 'laboratorio/atlas-portada', celula: 'laboratorio/celula-animal', vegetal: 'laboratorio/celula-vegetal', aventura: 'arcade/portada-nova-adventure' };
  var DATOS = {};   // foto → data URI ya bajada

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function F(k, x, y, w, h) { return '<image href="' + DATOS[k] + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>'; }
  function R(x, y, w, h, r, f, mas) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '" ' + (mas || '') + '/>'; }
  function C(x, y, r, f, mas) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" ' + (mas || '') + '/>'; }
  function T(x, y, t, s, f, a) { return '<text x="' + x + '" y="' + y + '" font-family="Nunito" font-weight="1000" font-size="' + s + '" fill="' + (f || TX) + '" text-anchor="' + (a || 'middle') + '">' + esc(t) + '</text>'; }
  function P(d, f, mas) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke-linecap="round" stroke-linejoin="round" ' + (mas || '') + '/>'; }
  function rep(n, f) { var s = '', i; for (i = 0; i < n; i++) s += f(i); return s; }

  var LISTA = [
    { id: 'simulacro', est: 'solido', c: '#0A6EB4', url: 'simulacro.html', cara: 'nova3', t: '¿Cuánto sacarías hoy?', x: 'Simulacro de 80 preguntas, como el día del examen.', p: ['Puntaje por bloque', 'Ranking con otros postulantes', 'Ves en qué fallaste'], fotos: ['nova3'],
      dib: function () { return R(8, 14, 142, 196, 12, '#fff') + R(20, 26, 118, 16, 5, '#FFCD00') + rep(7, function (i) { return T(27, 66 + i * 21, i + 1, 12) + rep(5, function (k) { var on = [1, 3, 0, 4, 2, 1, 3][i] === k; return C(48 + k * 20, 62 + i * 21, 7, on ? TX : '#fff', 'stroke="' + TX + '" stroke-width="1.6"'); }); }) + F('nova3', 128, 32, 180, 180); } },
    { id: 'reto', est: 'claro', c: '#C2570C', reto: true, cara: 'nova2', t: '¿La sabes?', x: 'Responde aquí y comprueba en la web.', p: [], fotos: ['nova9'], dib: function () { return F('nova9', 30, 0, 240, 220); } },
    { id: 'atlas', est: 'solido', c: '#7B3FBF', url: 'lab-atlas.html', gratis: true, cara: 'nova5', t: 'El cuerpo humano en\u00a03D', x: 'Gíralo, acércate y toca cada hueso, músculo y órgano.', p: ['Sistemas óseo, muscular y órganos', 'Lámina rotulada para repasar', 'Reto para ponerte a prueba'], fotos: ['atlas'],
      dib: function () { return C(150, 112, 104, '#fff', 'fill-opacity=".16"') + C(150, 112, 84, '#fff', 'fill-opacity=".9"') + '<svg x="66" y="8" width="168" height="206" viewBox="205 40 228 350" preserveAspectRatio="xMidYMin slice">' + F('atlas', 0, 0, 638, 398) + '</svg>' + P('M40 150C70 206 230 206 260 150M260 150l4 18M260 150l-18 5', '', 'stroke="#FFCD00" stroke-width="7"'); } },
    { id: 'duelo', est: 'globo', c: '#C2256B', url: 'duelo.html', cara: 'nova4', t: '¡Te reto!', x: 'Las mismas preguntas para todos. Gana quien suma más puntos.', p: ['Hasta 5 amigos', 'Cartas y reacciones', 'Final Todo o nada'], fotos: ['nova1', 'astra6'],
      dib: function () { return P('M0 0H172L128 220H0Z', '#16A82B', '') + P('M178 0H300V220H134Z', '#FF5FA2', '') + F('nova1', -12, 40, 160, 176) + F('astra6', 150, 40, 160, 176) + C(152, 106, 33, '#FFCD00', 'stroke="#fff" stroke-width="6"') + T(152, 118, 'VS', 32); } },
    { id: 'examenes', est: 'ticket', c: '#0F7A1F', url: 'examenes/ordinario/', gratis: true, cara: 'nova8', t: 'Lo que ya tomaron, practícalo', x: 'Exámenes de admisión pasados, con sus claves.', p: ['Ordinario y CPU', 'Por año y por curso', 'Sin pagar nada'], fotos: ['nova8'],
      dib: function () { return '<g transform="rotate(-9 90 120)">' + R(28, 30, 118, 158, 8, '#DDF3E0', 'stroke="#0F7A1F" stroke-width="3"') + '</g><g transform="rotate(5 110 120)">' + R(46, 26, 122, 164, 8, '#fff', 'stroke="#0F7A1F" stroke-width="3"') + R(58, 40, 98, 20, 5, '#0F7A1F') + T(107, 55, 'EXAMEN', 14, '#fff') + rep(5, function (i) { return C(66, 80 + i * 21, 6, '#FFCD00') + P('M80 ' + (80 + i * 21) + 'h' + [66, 52, 70, 44, 60][i], '', 'stroke="#B9C2CF" stroke-width="6"'); }) + '</g>' + F('nova8', 148, 52, 152, 160); } },
    { id: 'flash', est: 'solido', c: '#16A82B', url: 'tarjetas.html', cara: 'astra3', t: 'Memoriza sin aburrirte', x: 'Flashcards: lee, piensa y voltea la tarjeta.', p: ['Vuelven las que te cuestan', 'Tarjetas por tema', 'Ideales para la combi'], fotos: ['astra3'],
      dib: function () { return '<g transform="rotate(-10 90 90)">' + R(22, 22, 126, 92, 14, '#FFCD00') + T(85, 62, '¿Reserva de', 17) + T(85, 84, 'las plantas?', 17) + '</g><g transform="rotate(7 120 150)">' + R(40, 112, 126, 88, 14, '#fff') + T(103, 164, 'Almidón', 25, '#0F7A1F') + '</g>' + F('astra3', 160, 34, 146, 176); } },
    { id: 'racha', est: 'sol', c: '#FFCD00', url: 'index.html', gratis: true, cara: 'nova4', t: 'Reto de 7 días', x: 'Marca aquí cada día que estudies. En la web, tu racha se cuenta sola.', xs: 'Estudia un poco cada día: en la web tu racha se cuenta sola.', p: ['Un ratito también cuenta', 'Suma XP y sube de rango', 'No rompas la cadena'], fotos: ['nova4'],
      dib: function () { return rep(7, function (i) { var x = 8 + i % 4 * 48, y = i < 4 ? 30 : 100; return R(x, y, 42, 60, 9, '#fff', 'stroke="' + TX + '" stroke-width="2.6"') + T(x + 21, y + 16, 'Día ' + (i + 1), 11) + R(x + 10, y + 26, 22, 22, 5, '#fff', 'stroke="' + TX + '" stroke-width="2.4"'); }) + F('nova4', 168, 78, 134, 134); } },
    { id: 'lab', est: 'claro', c: '#0A6EB4', url: 'laboratorio.html', gratis: true, cara: 'nova5', t: 'Experimenta sin mandil', x: 'Simuladores para ver lo que el libro solo cuenta.', p: ['Célula, mitosis y Punnett', 'Átomo y tabla periódica', 'Circuitos, MRU y óptica'], fotos: ['celula'],
      dib: function () { return C(150, 110, 106, '#E4F2FC') + F('celula', 22, 16, 256, 191); } },
    { id: 'tutor', est: 'globo', c: '#0F7A1F', url: 'precios.html', cara: 'nova5', t: '«¿No te salió? Yo te la explico»', x: 'Tu Búho tutor resuelve la pregunta paso a paso.', p: ['Un paso a la vez', 'Como tener al profe al lado', 'Viene en el plan Leyenda (beta)'], fotos: ['nova5'],
      dib: function () { return F('nova5', 14, 0, 272, 220); } },
    { id: 'vocacional', est: 'solido', c: '#C2570C', url: 'vocacional.html', gratis: true, cara: 'astra8', t: '¿Aún no sabes qué carrera?', x: 'Haz el test vocacional y descubre qué va contigo.', p: ['Tres tests para elegir', 'Resultado al instante', 'Sin costo'], fotos: ['astra8'],
      dib: function () { return C(150, 114, 104, '#fff', 'fill-opacity=".16"') + F('astra8', 40, 0, 222, 220); } },
    { id: 'fijos', est: 'ticket', c: '#7B3FBF', url: 'temas-fijos.html', gratis: true, cara: 'nova7', t: '¿Qué temas caen siempre?', x: 'Los temas que más se repiten en el examen de admisión.', p: ['Curso por curso', 'Sacados de exámenes pasados', 'Para saber por dónde empezar'], fotos: ['nova7'],
      dib: function () { return rep(5, function (i) { var h = [150, 118, 92, 62, 40][i]; return R(10 + i * 31, 196 - h, 24, h, 6, ['#7B3FBF', '#0A6EB4', '#16A82B', '#FFCD00', '#FF5FA2'][i]); }) + P('M4 200H166', '', 'stroke="' + TX + '" stroke-width="4"') + F('nova7', 158, 44, 146, 160); } },
    { id: 'arcade', pausa: true, est: 'claro', c: '#C2256B', url: 'arcade.html', cara: 'nova4', t: 'Juega. También cuenta como repaso', x: 'Salta, avanza y responde para seguir en Nova Adventure.', p: ['Plataformas con preguntas', 'Islas del Saber: Historia del Perú', 'En versión beta'], fotos: ['aventura'],
      dib: function () { return R(4, 20, 292, 172, 24, TX) + '<svg x="42" y="32" width="216" height="148" viewBox="70 0 410 282" preserveAspectRatio="xMidYMid slice">' + F('aventura', 0, 0, 590, 282) + '</svg>' + P('M23 92v28M9 106h28', '', 'stroke="#C5F209" stroke-width="9"') + C(277, 92, 9, '#FF5FA2') + C(277, 120, 9, '#FFCD00'); } },
    { id: 'planes', est: 'solido', c: '#0F7A1F', url: 'precios.html', cara: 'nova1', t: 'Elige hasta dónde llegar', x: 'Un área o todos los cursos. Tú decides.', p: ['Bronce: gratis para empezar', 'Amatista: el área que más te cuesta', 'Leyenda: las 4 áreas y todo lo demás'], fotos: [],
      dib: function () { return [['Bronce', 'Gratis', '#E8A878', 74, 120], ['Leyenda', 'Todo', '#FFCD00', 18, 176], ['Amatista', 'Un área', '#D9BFFF', 50, 144]].map(function (q, i) { var x = 8 + i * 98; return R(x, q[3], 88, q[4], 14, q[2]) + P('M' + (x + 44) + ' ' + (q[3] + 18) + 'l7 14 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2z', '#fff') + T(x + 44, q[3] + 84, q[0], 17) + T(x + 44, q[3] + 105, q[1], 15); }).join(''); } },
    { id: 'clanes', est: 'globo', c: '#0A6EB4', url: 'clanes.html', gratis: true, cara: 'astra6', t: 'Arma tu clan', x: 'Tu salón, tu grupo o tus patas: juntos suman puntos.', p: ['Sala del clan', 'Guerra de clanes', 'Ranking de clanes'], fotos: ['nova4', 'astra6'],
      dib: function () { return P('M150 6l96 30v70c0 56-44 90-96 108-52-18-96-52-96-108V36z', '#0A6EB4', 'stroke="#FFCD00" stroke-width="8"') + F('nova4', 48, 48, 112, 124) + F('astra6', 142, 48, 112, 124); } },
    { id: 'musica', pausa: true, est: 'sol', c: '#FFCD00', url: 'index.html', cara: 'nova2', t: 'Ponle música a tu estudio', x: 'Cachimbo Music: estaciones para concentrarte y Pomodoro.', p: ['También tus propios MP3', 'Suena mientras navegas', 'Pomodoro a tu ritmo'], fotos: ['nova2'],
      dib: function () { return F('nova2', 30, 2, 240, 150) + R(28, 146, 244, 62, 18, '#fff', 'stroke="' + TX + '" stroke-width="3"') + C(62, 177, 19, '#16A82B') + P('M56 167l16 10-16 10z', '#fff') + rep(14, function (i) { var h = [10, 22, 34, 18, 28, 38, 24, 14, 30, 20, 36, 26, 16, 10][i]; return R(94 + i * 12, 177 - h / 2, 6, h, 3, i < 6 ? '#16A82B' : '#C3CBD6'); }); } },
    { id: 'gratis', est: 'ticket', c: '#C2256B', url: 'index.html', gratis: true, cara: 'nova9', t: 'Vale por empezar hoy', x: 'Crea tu cuenta gratis y entra con lo de ciclos pasados.', p: ['Libros y práctica de ciclos pasados', 'Exámenes pasados y Temas fijos', 'Laboratorio y test vocacional'], fotos: ['nova9'],
      dib: function () { return C(150, 112, 104, '#FFE3EF') + F('nova9', 40, 2, 220, 214); } },
    { id: 'cursos', est: 'claro', c: '#16A82B', url: 'index.html', cara: 'nova6', t: '19 cursos en un solo lugar', x: 'Todo el temario de admisión de la UNJFSC.', p: ['Libros y teoría', 'Práctica con preguntas', 'Repaso y simulacro'], fotos: [],
      dib: function () { return [['Biología', '#16A82B'], ['Química', '#16A82B'], ['Física', '#16A82B'], ['Álgebra', '#0A6EB4'], ['Aritmética', '#0A6EB4'], ['Geometría', '#0A6EB4'], ['Lenguaje', '#7B3FBF'], ['Literatura', '#7B3FBF'], ['Raz. Verbal', '#7B3FBF'], ['Historia', '#C2570C'], ['Geografía', '#C2570C'], ['y 8 más', '#FFCD00']].map(function (q, i) { var x = 4 + i % 3 * 99, y = 10 + (i / 3 | 0) * 52; return R(x, y, 93, 44, 12, q[1]) + T(x + 46.5, y + 28, q[0], 15.5, i === 11 ? TX : '#fff'); }).join(''); } },
    { id: 'vocabulario', cursos: ['raz-verbal', 'lenguaje', 'literatura'], est: 'ticket', c: '#0A6EB4', url: 'vocabulario.html', cara: 'astra2', t: 'Que ninguna palabra te gane', x: 'Vocabulario con sinónimos, antónimos y ejemplos.', p: ['Sinónimos y antónimos', 'Ejemplos de uso', 'Viene en el plan Leyenda'], fotos: ['astra2'],
      dib: function () { return R(6, 12, 176, 196, 18, '#fff', 'stroke="#0A6EB4" stroke-width="4"') + R(6, 12, 176, 56, 18, '#0A6EB4') + R(6, 50, 176, 18, 0, '#0A6EB4') + T(94, 50, 'efímero', 30, '#fff') + T(22, 96, 'que dura poco', 17, TX, 'start') + R(20, 112, 148, 38, 11, '#DDF3E0') + T(94, 137, '= pasajero', 19, '#0F7A1F') + R(20, 158, 148, 38, 11, '#FFE3EF') + T(94, 183, '≠ duradero', 19, '#C2256B') + F('astra2', 158, 50, 146, 160); } },
    { id: 'grupo', est: 'claro', c: '#0F7A1F', url: 'index.html', gratis: true, cara: 'nova8', t: 'No estudies solo', x: 'Únete al grupo de WhatsApp desde la web.', p: ['Comparte tus dudas', 'Con otros postulantes', 'Entra desde el inicio de la web'], fotos: ['nova1', 'astra9'],
      dib: function () { return P('M34 10H176q18 0 18 18v44q0 18-18 18H70l-26 22 4-22H34q-18 0-18-18V28q0-18 18-18z', '#DDF3E0', 'stroke="#0F7A1F" stroke-width="3.5"') + T(105, 44, '¿Alguien resolvió', 17) + T(105, 66, 'la pregunta 12?', 17) + P('M206 60h66q16 0 16 16v18q0 16-16 16h-4l4 18-22-18h-44q-16 0-16-16V76q0-16 16-16z', '#0F7A1F') + T(239, 92, '¡Yo! Mira', 17, '#fff') + F('nova1', 10, 112, 118, 104) + F('astra9', 160, 112, 118, 104); } }
  ], CURSOS = [];   // los llena assets/teoria-anuncios-curso.js

  // Todas las clases llevan «an-»: teoria.html ya usa .globo, .op, .reto… y sus estilos se mezclaban
  var CSS = '.an{position:absolute;left:0;box-sizing:border-box;width:752px;border-radius:20px;overflow:hidden;font-family:Nunito;color:#fff;background:var(--c);display:flex;align-items:center;transform-origin:0 0}.an *{box-sizing:border-box}' +
    '.an b{display:block;font:1000 24px/1.08 Nunito}.an span{display:block;font:800 15.5px/1.3 Nunito;margin-top:4px}.an em{display:inline-block;font:1000 13px/1 Nunito;letter-spacing:.08em;background:#FFCD00;color:#1B2A4A;border-radius:7px;padding:5px 9px;margin-bottom:6px}' +
    '.an ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:7px}.an li{display:flex;gap:9px;align-items:center;font:900 16px/1.2 Nunito;margin:0!important}.an li:before{content:"";flex:none;width:9px;height:9px;border-radius:3px;background:#FFCD00;transform:rotate(45deg)}' +
    '.an-t{flex:1;min-width:0}.an-d svg{display:block;width:100%;height:100%}.an-q{flex:none;text-align:center}.an-q i{display:block;background:#fff;border-radius:12px;padding:5px}.an-q i svg{display:block;width:100%;height:100%}.an-q small{display:block;font:1000 12.5px Nunito;margin-top:5px}' +
    // estilos
    '.an.an-claro,.an.an-globo,.an.an-ticket{background:#fff;color:#1B2A4A;border:3px solid var(--c)}.an.an-claro b,.an.an-ticket b{color:var(--c)}.an.an-claro{border-left-width:14px}.an.an-claro li:before,.an.an-ticket li:before,.an.an-globo li:before{background:var(--c)}' +
    '.an.an-ticket{border-style:dashed}.an.an-ticket .an-q{align-self:stretch;display:grid;align-content:center;border-left:3px dashed var(--c);background:color-mix(in srgb,var(--c) 10%,#fff)}' +
    '.an.an-sol{color:#1B2A4A}.an.an-sol li:before{background:#1B2A4A}.an.an-sol em{background:#1B2A4A;color:#FFCD00}' +
    '.an.an-globo{overflow:visible}.an.an-globo .an-t{background:var(--c);color:#fff;border-radius:18px;padding:12px 18px;position:relative}.an.an-globo .an-t:before{content:"";position:absolute;left:-15px;top:50%;margin-top:-11px;border:11px solid transparent;border-left:0;border-right:17px solid var(--c)}.an.an-globo li:before{background:#FFCD00}' +
    // cinta
    '.an.an-S{padding:0 9px 0 12px;gap:14px}.an.an-S .an-d{width:92px;height:92px;flex:none;align-self:flex-end}.an.an-S .an-d img{width:100%;height:100%;object-fit:contain;object-position:50% 100%;display:block}.an.an-S .an-q i{width:98px;height:98px}.an.an-S ul,.an.an-S .an-q small{display:none}.an.an-S em{margin:0 0 0 9px;vertical-align:3px;font-size:11.5px;padding:4px 7px}.an.an-S b{display:inline}.an.an-S.an-ticket .an-q{padding:0 0 0 9px;margin-right:-9px;padding-right:9px;border-radius:0 16px 16px 0}.an.an-S.an-globo .an-t{padding:9px 16px}' +
    // mediano
    '.an.an-M{padding:12px 16px;gap:18px}.an.an-M .an-d{width:236px;height:100%;max-height:210px;flex:none}.an.an-M .an-q i{width:118px;height:118px}.an.an-M ul{display:none}.an.an-M b{font-size:28px}.an.an-M span{font-size:17px}.an.an-M.an-ticket .an-q{margin:-12px -16px -12px 0;padding:0 16px;border-radius:0 16px 16px 0}' +
    // grande
    '.an.an-L{padding:16px 24px;gap:22px}.an.an-L .an-d{width:290px;height:100%;max-height:290px;flex:none}.an.an-L .an-t{display:grid;grid-template-columns:1fr 128px;column-gap:16px;align-items:end}.an.an-L .an-t>div:first-child{grid-column:1/3}.an.an-L b{font-size:33px}.an.an-L span{font-size:17.5px;margin-top:6px}.an.an-L ul{margin-top:10px}.an.an-L em{margin-bottom:4px}.an.an-L .an-q{position:static;align-self:end}.an.an-L .an-q i{width:116px;height:116px;margin:0 auto}.an.an-L.an-ticket .an-q{border:0;background:none;display:block}.an.an-L.an-globo .an-t{padding:12px 18px}.an.an-L ul{align-self:center}' +
    '.an.an-L.an-alto b{font-size:42px}.an.an-L.an-alto span{font-size:21px}.an.an-L.an-alto li{font-size:19px}.an.an-L.an-alto .an-t{grid-template-columns:1fr 150px;row-gap:14px}.an.an-L.an-alto .an-q i{width:150px;height:150px}.an.an-L.an-alto .an-q small{font-size:15.5px}.an.an-L.an-alto .an-d{width:300px;max-height:none}.an.an-L.an-alto.an-reto .pr,.an.an-L.an-alto.an-reto .aop{font-size:20.5px}' +
    // página completa
    '.an.an-P{flex-direction:column;padding:40px 44px 36px;gap:22px;text-align:center;border-radius:28px}.an.an-P .an-t{display:contents}.an.an-P .an-t>div:first-child{order:1}.an.an-P .an-t:before{display:none!important}.an.an-P em{font-size:19px;padding:8px 15px;margin-bottom:12px}.an.an-P b{font-size:62px;line-height:1.02;letter-spacing:-.01em}.an.an-P span{font-size:25px;margin-top:14px}.an.an-P .an-d{order:2;flex:1;min-height:0;width:100%}.an.an-P ul{order:3;margin:0;gap:10px;text-align:left}.an.an-P li{font-size:23px;gap:14px}.an.an-P li:before{width:13px;height:13px}.an.an-P .an-q{order:4}.an.an-P .an-q i{width:200px;height:200px;padding:10px;margin:0 auto}.an.an-P .an-q small{font-size:23px;margin-top:9px}.an.an-P.an-ticket .an-q{align-self:stretch;margin:0 -44px -36px;padding:20px 0 26px;border-left:0;border-top:3px dashed var(--c)}.an.an-P.an-globo{background:var(--c);color:#fff}' +
    // Es para imprimir: los grandes van con fondo claro y borde de color (menos tinta y no se traspasa la hoja)
    '.an.an-L.an-solido,.an.an-P.an-solido,.an.an-L.an-sol,.an.an-P.an-sol,.an.an-P.an-globo{background:color-mix(in srgb,var(--c) 11%,#fff);color:#1B2A4A;border:4px solid var(--c)}.an.an-L.an-solido b,.an.an-P.an-solido b,.an.an-P.an-globo b{color:var(--c)}.an.an-P.an-globo .an-t{color:#1B2A4A}.an.an-L.an-solido li:before,.an.an-P.an-solido li:before,.an.an-P.an-globo li:before{background:var(--c)}' +
    // reto con pregunta del tema
    '.an .aop{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:7px;font:850 15px/1.25 Nunito;color:#1B2A4A}.an .aop u{text-decoration:none;display:flex;gap:6px;align-items:center}.an .aop u:before{content:"";width:13px;height:13px;border-radius:50%;border:2px solid var(--c);flex:none}.an.an-reto .pr{font:900 16.5px/1.28 Nunito;color:#1B2A4A;margin-top:5px}.an.an-reto.an-S .aop{display:none}.an.an-reto.an-S .pr{font-size:14px;line-height:1.2}.an.an-reto.an-M .an-d{width:150px}.an.an-reto.an-M b{font-size:23px}.an.an-reto.an-L b{font-size:30px}.an.an-reto.an-L .pr,.an.an-reto.an-L .aop{font-size:18px}.an.an-reto.an-L .aop{flex-direction:column;gap:5px;margin:8px 0 0}.an.an-reto.an-P .pr{font-size:30px}.an.an-reto.an-P .aop{font-size:26px;flex-direction:column;gap:12px;align-items:flex-start;width:max-content;margin:18px auto 0}.an.an-reto.an-P .aop u:before{width:22px;height:22px}';

  function cual(id) { return LISTA.filter(function (a) { return a.id === id; })[0]; }
  // Tamaño según el alto libre (en px de un anuncio de 752 de ancho)
  function tam(alto) { return alto >= 620 ? 'P' : alto >= 312 ? 'L' : alto >= 176 ? 'M' : 'S'; }
  function plano(s) { return esc(String(s || '').replace(/\*\*|==|__/g, '')); }
  function html(a, t, qr, reto, url) {
    var titulo = a.t, ops = '', texto = '<span>' + esc(t === 'S' && a.xs || a.x) + '</span>', S = t === 'S';
    if (a.reto) ops = '<div class="aop">' + reto.op.map(function (o, i) { return '<u>' + 'ABCDE'[i] + ') ' + plano(o) + '</u>'; }).join('') + '</div>', texto = '<div class="pr">' + plano(reto.q) + '</div>' + (t === 'L' ? '' : ops);
    var em = a.gratis ? '<em>GRATIS</em>' : a.reto && reto.fuente ? '<em>' + esc(reto.fuente).toUpperCase() + '</em>' : '';
    var q = '<div class="an-q"><i>' + qr(a.reto ? url : WEB + a.url.replace(/^index\.html$|\.html$/, ''), 'L') + '</i><small>' + (a.reto ? 'Mira la respuesta' : 'modocachimbo.com') + '</small></div>';
    var cab = '<div>' + (S ? '<b>' + esc(titulo) + '</b>' + em : em + '<b>' + esc(titulo) + '</b>') + texto + '</div>', ul = a.p.length ? '<ul>' + a.p.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ops;
    var d = '<div class="an-d">' + (S ? '<img src="' + DATOS[a.cara] + '" alt="">' : '<svg viewBox="0 0 300 220">' + a.dib() + '</svg>') + '</div>';
    return { clase: 'an an-' + t + ' an-' + a.est + (a.reto ? ' an-reto' : ''), color: a.c, html: d + '<div class="an-t">' + cab + (t === 'L' ? ul + q : t === 'P' ? (a.reto ? '' : ul) + q : '') + '</div>' + (t === 'L' || t === 'P' ? '' : q) };
  }
  // Los que tocan en esta descarga: van en orden, así en cada descarga salen otros
  // Primero el del curso (rota entre los suyos) y luego los generales
  function turno(n, hayReto, conCuenta, curso) {   // quien descarga con su plan ya tiene cuenta: no sale «Vale por empezar hoy»
    var K = 'mc_anuncios_turno', i = 0, r = [], l = LISTA.filter(function (a) { return !a.pausa && (!a.reto || hayReto) && !(conCuenta && a.id === 'gratis'); });
    var suyos = CURSOS.filter(function (a) { return a.curso === curso; }).concat(l.filter(function (a) { return (a.cursos || []).indexOf(curso) >= 0; })), KC = K + '_' + curso, j = 0;
    if (suyos.length) {
      try { j = (+localStorage.getItem(KC) || 0) % suyos.length; localStorage.setItem(KC, j + 1); } catch (e) {}
      r.push(suyos[j]); n--;
      l = l.filter(function (a) { return a.url !== suyos[j].url || a.url === 'index.html'; });   // que no salgan dos de lo mismo
    }
    var tope = r.length + n;
    try { i = +localStorage.getItem(K) || 0; localStorage.setItem(K, (i + n) % (l.length * n)); } catch (e) {}
    for (; r.length < tope; i++) r.push(l[i % l.length]);
    return r;
  }
  function fotos(l, raiz, aDatos) {
    var k = {}; l.forEach(function (a) { k[a.cara] = 1; a.fotos.forEach(function (f) { k[f] = 1; }); });
    return Promise.all(Object.keys(k).map(function (f) { return DATOS[f] || aDatos(raiz + 'assets/' + FOTOS[f] + '.webp').then(function (u) { DATOS[f] = u; }); }));
  }
  window.MCAnuncios = { LISTA: LISTA, CURSOS: CURSOS, D: { F: F, R: R, C: C, T: T, P: P, rep: rep }, CSS: CSS, cual: cual, tam: tam, html: html, turno: turno, fotos: fotos };
})();
