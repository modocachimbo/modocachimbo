/* =========================================================
   Modo Cachimbo · Cachimbo Music, música para estudiar (DEMO)
   Reproductor flotante: mini barra abajo a la izquierda y panel con
   Ahora · Letra · Listas · Ambiente.
   - Quién lo ve lo decide su propio interruptor (separado del Arcade):
     Panel → Influencers → «Música para estudiar» (supabase/179-musica-demo.sql).
     Por defecto solo admin + influencers.
   - Toda la música y los sonidos se generan en el navegador con Web
     Audio: no hay archivos, no gasta datos y funciona sin internet.
   - Lo que eliges (estación, sonidos, volumen, Pomodoro) se guarda en
     el teléfono. Al cambiar de página sigue sonando: ver «Música continua»
     (la página donde empezó queda de marco y las demás se abren adentro).
   - Lo carga assets/app.js en todas las páginas menos el panel y los juegos.
   ========================================================= */
(function () {
  if (window.MCMusica) return;
  window.MCMusica = true;
  // Dentro del marco de música continua (ver «Música continua» abajo): el reproductor vive arriba
  try { if (window.top !== window && window.top.MCMusicaMarco) { window.MCMusicaDemo = window.top.MCMusicaDemo; return; } } catch (e) {}
  var script = document.currentScript;
  var BASE = script && script.src ? script.src.replace(/assets\/musica\.js(\?.*)?$/, '') : '../';
  var IMG = BASE + 'assets/buho/';
  var K = 'mc_musica';

  var montado = false, docAbajo = null, alturaAbajo = null;

  // ---------- Estado guardado ----------
  function leer() { try { return JSON.parse(localStorage.getItem(K) || 'null') || {}; } catch (e) { return {}; } }
  function guardar() { try { localStorage.setItem(K, JSON.stringify(E)); } catch (e) {} }
  var E = leer();
  if (!E.est) E.est = 'lofi';
  if (!E.amb) E.amb = {};
  if (typeof E.vol !== 'number') E.vol = 0.7;
  if (!E.rep) E.rep = 'todo';   // todo = repite la lista · una = la misma canción · azar = mezcla · no = para al final

  // ---------- Íconos propios ----------
  var I = {
    buho: '<path d="M7.5 6.2 6 2.8l3.6 1.9M16.5 6.2 18 2.8l-3.6 1.9"/><path d="M4 15v-2.5a8 8 0 0 1 16 0V15"/><rect x="2.8" y="13.2" width="4.4" height="7" rx="2.2"/><rect x="16.8" y="13.2" width="4.4" height="7" rx="2.2"/><circle cx="10" cy="11" r=".6" fill="currentColor"/><circle cx="14" cy="11" r=".6" fill="currentColor"/><path d="M11.3 13.2 12 14l.7-.8"/>',
    play: '<path d="M8 5.2v13.6c0 .8.9 1.3 1.6.8l10-6.8a1 1 0 0 0 0-1.6l-10-6.8C8.9 3.9 8 4.4 8 5.2z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor" stroke="none"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor" stroke="none"/>',
    next: '<path d="M3 6.5v11a.8.8 0 0 0 1.3.6L11 12.6V17.5a.8.8 0 0 0 1.3.6l7.4-5.5a.8.8 0 0 0 0-1.2l-7.4-5.5a.8.8 0 0 0-1.3.6v4.9L4.3 5.9A.8.8 0 0 0 3 6.5z" fill="currentColor" stroke="none"/>',
    prev: '<path d="M21 6.5v11a.8.8 0 0 1-1.3.6L13 12.6V17.5a.8.8 0 0 1-1.3.6l-7.4-5.5a.8.8 0 0 1 0-1.2l7.4-5.5a.8.8 0 0 1 1.3.6v4.9l6.7-4.5a.8.8 0 0 1 1.3.6z" fill="currentColor" stroke="none"/>',
    down: '<path d="M6 9.5l6 5 6-5"/>',
    repetir: '<path d="M4 11V9.5A3.5 3.5 0 0 1 7.5 6H19m0 0-3-3m3 3-3 3M20 13v1.5a3.5 3.5 0 0 1-3.5 3.5H5m0 0 3 3m-3-3 3-3"/>',
    azar: '<path d="M3 7h3.5c2 0 3.2 1 4.3 2.6l2.4 4.8c1.1 1.6 2.3 2.6 4.3 2.6H21m0 0-3-3m3 3-3 3M3 17h3.5c1.2 0 2.1-.4 2.9-1M21 7h-3.5c-1.2 0-2.1.4-2.9 1M21 7l-3-3m3 3-3 3"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    cerrar: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    nota: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    letra: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.5z"/><path d="M8.5 8h7M8.5 11.5h4.5"/>',
    lista: '<path d="M9 6h11M9 12h11M9 18h7"/><circle cx="4.5" cy="6" r="1.3" fill="currentColor"/><circle cx="4.5" cy="12" r="1.3" fill="currentColor"/><path d="M19 15.5v5M16.5 18h5"/>',
    amb: '<path d="M7 14.5a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 7a3.8 3.8 0 0 1 .5 7.5z"/><path d="M8.5 17.5l-.8 2.5M12.5 17.5l-.8 2.5M16.5 17.5l-.8 2.5"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.6M9.5 2.8h5M18.5 6.2l1.3-1.3"/>',
    vmin: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/>',
    vmax: '<path d="M3 9.5v5h3.5L11 18.5v-13L6.5 9.5z" fill="currentColor"/><path d="M15 9a4.3 4.3 0 0 1 0 6M17.8 6.5a8 8 0 0 1 0 11"/>',
    ola: '<path d="M2 9c2.5-2.6 5-2.6 7.5 0s5 2.6 7.5 0 3.5-1.8 5 0M2 15c2.5-2.6 5-2.6 7.5 0s5 2.6 7.5 0 3.5-1.8 5 0"/>',
    fuego: '<path d="M12 21.5c3.9 0 6.5-2.6 6.5-6.3 0-4-3.6-6-4.6-11.7C11.6 5.4 10 7.7 10 10c-1-.4-1.8-1.6-2-3C6.4 8.4 5.5 11 5.5 15.2c0 3.7 2.6 6.3 6.5 6.3z"/>',
    cafe: '<path d="M4.5 9.5h12v4.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 10.5H18a2.5 2.5 0 0 1 0 5h-1.5M8.5 3.5c-.8 1 .8 2-.1 3M12.5 3.5c-.8 1 .8 2-.1 3"/>',
    hoja: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-4 6-6.5 10-8.5"/>',
    ruido: '<path d="M3 12h1.5M7 8v8M10.5 5v14M14 8.5v7M17.5 10v4"/>',
    piano: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M8 4v9M12 4v9M16 4v9M8 13v7M12 13v7M16 13v7"/>'
  };
  function ic(n) { return '<svg class="mx-i" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + '</svg>'; }

  // ---------- Estaciones (todas generadas en vivo) ----------
  var EST = [
    { id: 'lofi', t: 'Lofi Cachimbo', s: 'Beats tranquilos', ic: 'buho', img: 'avatar/clasico.webp', c: '#C6E000', g: 'linear-gradient(150deg,#C6E000,#5b6b00)', tinte: '#3a4410' },
    { id: 'piano', t: 'Piano tranquilo', s: 'Notas suaves, sin letra', ic: 'piano', img: 'astra.webp', c: '#CE82FF', g: 'linear-gradient(150deg,#CE82FF,#3b1d63)', tinte: '#35215a' },
    { id: 'amb', t: 'Ambiental', s: 'Sonidos largos y calmos', ic: 'ola', img: 'tutor/nova-ciencia-tecnologia.webp', c: '#1CB0F6', g: 'linear-gradient(150deg,#1CB0F6,#0d3a63)', tinte: '#0f3550' },
    { id: 'foco', t: 'Foco profundo', s: 'Ruido marrón y un tono grave', ic: 'ruido', img: 'poses/nova-2.webp', c: '#FF9600', g: 'linear-gradient(150deg,#FF9600,#6b2a00)', tinte: '#4a2608' }
  ];
  var AMB = [['lluvia', 'Lluvia', 'amb'], ['olas', 'Olas', 'ola'], ['fogata', 'Fogata', 'fuego'], ['cafe', 'Café', 'cafe'], ['bosque', 'Bosque', 'hoja'], ['ruido', 'Ruido', 'ruido']];
  function est(id) { for (var i = 0; i < EST.length; i++) if (EST[i].id === id) return EST[i]; return EST[0]; }

  // ---------- Canciones propias (Panel → Subir música; supabase/180-musica-canciones.sql) ----------
  // Portadas 'buho:N' = estos búhos con su color (las mismas que en panel/musica-panel.js)
  var BUHOS = [
    ['avatar/clasico.webp', 'linear-gradient(150deg,#C6E000,#5b6b00)', '#3a4410'],
    ['astra.webp', 'linear-gradient(150deg,#CE82FF,#3b1d63)', '#35215a'],
    ['tutor/nova-ciencia-tecnologia.webp', 'linear-gradient(150deg,#1CB0F6,#0d3a63)', '#0f3550'],
    ['poses/nova-2.webp', 'linear-gradient(150deg,#FF9600,#6b2a00)', '#4a2608'],
    ['tutor/astra-comunicacion.webp', 'linear-gradient(150deg,#FF4B4B,#5c1020)', '#4a1020'],
    ['tutor/nova-matematica.webp', 'linear-gradient(150deg,#FFC800,#6b4b00)', '#4a3a08']
  ];
  function portada(p) {
    var m = /^buho:(\d+)$/.exec(p || '');
    if (m || !/^https:\/\//.test(p || '')) { var b = BUHOS[(m ? +m[1] : 0) % BUHOS.length]; return { img: b[0], g: b[1], tinte: b[2] }; }
    return { url: p, g: '#1D1834', tinte: '#2a2150' };
  }
  var CAT = [];

  // ---------- Mis MP3 (solo en este equipo) ----------
  // El alumno elige MP3 de su celular o PC. Se guardan en IndexedDB del
  // navegador: no se suben a internet, no gastan Supabase y nadie más los ve.
  var LOC = { id: 'local', nombre: 'Mis MP3', canciones: [] };
  var LDB = null, locListo = false;
  function locDb() {
    if (LDB) return LDB;
    LDB = new Promise(function (ok, mal) {
      if (!window.indexedDB) return mal();
      var r = indexedDB.open('mc_musica_local', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('mp3', { keyPath: 'id' }); };
      r.onsuccess = function () { ok(r.result); }; r.onerror = function () { mal(r.error); };
    });
    return LDB;
  }
  function locTx(modo, fn) { return locDb().then(function (db) { return new Promise(function (ok, mal) { var t = db.transaction('mp3', modo), st = t.objectStore('mp3'), r = fn(st); t.oncomplete = function () { ok(r && r.result); }; t.onerror = function () { mal(t.error); }; }); }); }
  function locCargar() {
    return locTx('readonly', function (st) { return st.getAll(); }).then(function (filas) {
      LOC.canciones.forEach(function (c) { try { URL.revokeObjectURL(c.archivo); } catch (e) {} });
      LOC.canciones = (filas || []).sort(function (a, b) { return a.t - b.t; }).map(function (f, i) {
        return { id: f.id, titulo: f.titulo, artista: 'En tu equipo · ' + Math.max(1, Math.round(f.blob.size / 1048576)) + ' MB', archivo: URL.createObjectURL(f.blob), portada: 'buho:' + (i % 6), local: true };
      });
      locListo = true; pintar();
    }).catch(function () { locListo = true; });
  }
  function locAgregar(files) {
    var lista = [].slice.call(files || []).filter(function (f) { return /^audio\//.test(f.type) || /\.(mp3|m4a|ogg|wav|aac)$/i.test(f.name); });
    if (!lista.length) return;
    if (navigator.storage && navigator.storage.persist) try { navigator.storage.persist(); } catch (e) {}
    var t = Date.now();
    locTx('readwrite', function (st) {
      lista.forEach(function (f, i) { st.put({ id: 'loc:' + t + '-' + i, titulo: f.name.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').slice(0, 80), blob: f, t: t + i }); });
    }).then(function () { aviso(lista.length === 1 ? 'Canción agregada a Mis MP3' : lista.length + ' canciones agregadas a Mis MP3'); return locCargar(); })
      .catch(function () { aviso('No hay espacio en este equipo para guardar ese MP3'); });
  }
  function locBorrar(id) {
    if (E.can === id) { if (sonando) pausar(); E.can = null; guardar(); if (au) { au.removeAttribute('src'); au.dataset.id = ''; } }
    locTx('readwrite', function (st) { st.delete(id); }).then(locCargar).catch(function () {});
  }
  function todas() { return LOC.canciones.length ? [LOC].concat(CAT) : CAT; }

  function pista() {
    if (!E.can) return null;
    var CAT = todas();
    for (var i = 0; i < CAT.length; i++) for (var j = 0; j < CAT[i].canciones.length; j++) if (CAT[i].canciones[j].id === E.can) return { c: CAT[i].canciones[j], l: CAT[i] };
    return null;
  }
  // Lo que suena ahora, listo para pintar
  function info() {
    var p = pista();
    if (p) { var po = portada(p.c.portada); return { t: p.c.titulo, s: p.c.artista, sub: p.l.nombre, g: po.g, img: po.img, url: po.url, tinte: po.tinte, cancion: p }; }
    var e = est(E.est); return { t: e.t, s: e.s, sub: 'Generado en vivo', g: e.g, img: e.img, tinte: e.tinte };
  }
  // Guardado 10 min solo si hay canciones; al abrir el reproductor se vuelve a pedir (máx. 1 vez por minuto)
  var catPedido = 0;
  function cargarCatalogo(forzar) {
    if (!forzar) try { var g = JSON.parse(sessionStorage.getItem('mc_musica_cat') || 'null'); if (g && g.d && g.d.length && Date.now() - g.t < 10 * 60000) { CAT = g.d; pintar(); return; } } catch (e) {}
    if (!window.MCAuth || Date.now() - catPedido < 60000) return;
    catPedido = Date.now();
    MCAuth.listo.then(function (c) { return c.rpc('musica_catalogo'); }).then(function (r) {
      if (!r || r.error || !Array.isArray(r.data)) return;
      CAT = r.data.filter(function (l) { return l.canciones && l.canciones.length; });
      try { sessionStorage.setItem('mc_musica_cat', JSON.stringify({ t: Date.now(), d: CAT })); } catch (e) {}
      if (E.can && !/^loc:/.test(E.can) && !pista() && !sonando) { E.can = null; guardar(); }
      pintar();
    }).catch(function () {});
  }
  var contadas = {};
  function contar(id) {
    if (contadas[id] || !window.MCAuth || /^loc:/.test(id)) return; contadas[id] = 1;
    MCAuth.listo.then(function (c) { return c.rpc('musica_escucha', { p_id: id }); }).catch(function () {});
  }
  var au = null, ultGuardado = 0;
  function audio() {
    if (au) return au;
    au = new Audio(); au.preload = 'auto';
    au.addEventListener('ended', function () {
      if (E.rep === 'una') { au.currentTime = 0; au.play().catch(function () {}); return; }
      var p = pista();
      if (E.rep === 'no' && p && p.l.canciones.indexOf(p.c) === p.l.canciones.length - 1) { pausar(); return; }
      sigCancion(1);
    });
    au.addEventListener('timeupdate', function () {
      pintarBarra(); seguirLetra();
      if (Date.now() - ultGuardado > 4000) { ultGuardado = Date.now(); E.pos = au.currentTime; E.posId = au.dataset.id; guardar(); }
    });
    au.addEventListener('loadedmetadata', pintarBarra);
    addEventListener('pagehide', function () { if (au.dataset.id && !au.paused) { E.pos = au.currentTime; E.posId = au.dataset.id; E.t = Date.now(); guardar(); } });
    return au;
  }
  function sigCancion(paso) {
    var p = pista(); if (!p) return;
    var cs = p.l.canciones, i = cs.indexOf(p.c), j = (i + paso + cs.length) % cs.length;
    if (E.rep === 'azar') {
      // Al azar mezcla TODO: Mis MP3 y todos los álbumes
      var todo = []; todas().forEach(function (l) { todo = todo.concat(l.canciones); });
      if (todo.length > 1) { var k; do { k = todo[Math.floor(Math.random() * todo.length)]; } while (k.id === p.c.id); E.can = k.id; E.pos = 0; guardar(); tocar(); return; }
    }
    E.can = cs[j].id; E.pos = 0; guardar(); tocar();
  }
  function medios(x) {
    if (!('mediaSession' in navigator) || !window.MediaMetadata) return;
    try {
      var art = x.url || new URL(IMG + x.img, location.href).href;
      navigator.mediaSession.metadata = new MediaMetadata({ title: x.t, artist: x.s, album: x.sub, artwork: [{ src: art, sizes: '512x512' }] });
      if (!medios.listo) {
        medios.listo = 1;
        navigator.mediaSession.setActionHandler('play', function () { tocar(); });
        navigator.mediaSession.setActionHandler('pause', function () { pausar(); });
        navigator.mediaSession.setActionHandler('nexttrack', function () { cambiarEst(1); });
        navigator.mediaSession.setActionHandler('previoustrack', function () { cambiarEst(-1); });
      }
    } catch (e) {}
  }

  // =========================================================
  //  Motor de audio (Web Audio)
  // =========================================================
  var ctx = null, master, busM, busA, rev, ruidos = {}, motor = null, ambNodos = {};
  function iniciarAudio() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = E.vol; master.connect(ctx.destination);
    busM = ctx.createGain(); busM.gain.value = 0.9; busM.connect(master);
    busA = ctx.createGain(); busA.gain.value = 0.8; busA.connect(master);
    // Reverb hecha con ruido que se apaga
    rev = ctx.createConvolver();
    var largo = ctx.sampleRate * 2.6, imp = ctx.createBuffer(2, largo, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = imp.getChannelData(ch); for (var i = 0; i < largo; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / largo, 2.6); }
    rev.buffer = imp;
    var rg = ctx.createGain(); rg.gain.value = 0.35; rev.connect(rg); rg.connect(busM);
    ruidos.blanco = buffer(function () { return Math.random() * 2 - 1; });
    var b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    ruidos.rosa = buffer(function () {
      var w = Math.random() * 2 - 1;
      b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852;
      b3 = .8665 * b3 + w * .3104856; b4 = .55 * b4 + w * .5329522; b5 = -.7616 * b5 - w * .016898;
      var o = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * .5362) * .11; b6 = w * .115926; return o;
    });
    var ult = 0;
    ruidos.marron = buffer(function () { var w = Math.random() * 2 - 1; ult = (ult + .02 * w) / 1.02; return ult * 3.5; });
    return ctx;
  }
  function buffer(fn) {
    var n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = fn();
    return b;
  }
  function fuenteRuido(tipo) {
    var s = ctx.createBufferSource(); s.buffer = ruidos[tipo]; s.loop = true;
    s.start(0, Math.random() * 3.5); return s;
  }
  function filtro(tipo, f, q) { var x = ctx.createBiquadFilter(); x.type = tipo; x.frequency.value = f; if (q) x.Q.value = q; return x; }
  function ganancia(v) { var g = ctx.createGain(); g.gain.value = v; return g; }
  function lfo(destino, frec, prof, base) {
    var o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = frec; g.gain.value = prof;
    o.connect(g); g.connect(destino); destino.value = base; o.start(); return o;
  }
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  // Nota de piano eléctrico / piano
  function nota(t, m, dur, vol, salida, brillo) {
    var f = mtof(m), g = ctx.createGain(), lp = filtro('lowpass', brillo || 2200);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.setTargetAtTime(vol * 0.25, t + 0.03, dur * 0.3); g.gain.setTargetAtTime(0.0001, t + dur * 0.8, dur * 0.06);
    [[1, 1], [2, 0.28], [3, 0.1]].forEach(function (p) {
      var o = ctx.createOscillator(), og = ctx.createGain(); o.type = p[0] === 1 ? 'triangle' : 'sine';
      o.frequency.value = f * p[0]; o.detune.value = (Math.random() - 0.5) * 8; og.gain.value = p[1];
      o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur * 1.2 + 0.05);
    });
    lp.connect(g); g.connect(salida); g.connect(rev);
  }
  function bombo(t, salida) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.16);
    g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g); g.connect(salida); o.start(t); o.stop(t + 0.35);
  }
  function golpeRuido(t, salida, tipo, f, dur, vol, q) {
    var s = ctx.createBufferSource(); s.buffer = ruidos.blanco;
    var x = filtro(tipo, f, q), g = ctx.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(x); x.connect(g); g.connect(salida); s.start(t, Math.random() * 3); s.stop(t + dur + 0.02);
  }

  // Secuenciador con lookahead (no se atrasa aunque la página esté ocupada)
  function secuenciador(paso, segPaso, alParar) {
    var sig = ctx.currentTime + 0.08, n = 0, vivo = true;
    var id = setInterval(function () {
      while (vivo && sig < ctx.currentTime + 0.25) { paso(sig, n); n++; sig += segPaso(n); }
    }, 30);
    return { parar: function () { vivo = false; clearInterval(id); if (alParar) alParar(); } };
  }

  var MOTORES = {
    // Lofi: Fmaj9 · Em7 · Dm9 · Cmaj7, 76 bpm, swing, crujido de vinilo
    lofi: function () {
      var sal = ganancia(1.2); sal.connect(busM);
      var tibio = filtro('lowpass', 3200); tibio.connect(sal);
      var drum = ganancia(0.7); drum.connect(tibio);
      var acordes = [[53, 57, 60, 64, 67], [52, 55, 59, 62], [50, 53, 57, 60, 64], [48, 52, 55, 59, 62]];
      var bajos = [41, 40, 38, 36], escala = [72, 74, 76, 79, 81, 84];
      var corcheas = 60 / 76 / 2;
      var vinilo = fuenteRuido('rosa'), vf = filtro('bandpass', 2500, 0.6), vg = ganancia(0.025);
      vinilo.connect(vf); vf.connect(vg); vg.connect(sal);
      var s = secuenciador(function (t, n) {
        var c = Math.floor(n / 16) % 4, p = n % 16;
        if (p === 0) { acordes[c].forEach(function (m, i) { nota(t + i * 0.018, m, 6.4, 0.07, tibio, 1700); }); nota(t, bajos[c], 3, 0.18, tibio, 600); }
        if (p === 8) nota(t, bajos[c] + 7, 2.5, 0.12, tibio, 600);
        if (p === 10 && Math.random() < 0.6) acordes[c].slice(1, 4).forEach(function (m) { nota(t, m, 1.4, 0.04, tibio, 1500); });
        if (p === 0 || p === 7 || (p === 10 && Math.random() < 0.4)) bombo(t, drum);
        if (p === 4 || p === 12) golpeRuido(t, drum, 'bandpass', 1900, 0.18, 0.22, 0.8);
        if (p % 2 === 0) golpeRuido(t, sal, 'highpass', 7000, 0.045, p % 4 === 0 ? 0.05 : 0.03);
        if (n % 64 >= 32 && (p === 2 || p === 6 || p === 9 || p === 13) && Math.random() < 0.55) nota(t, escala[Math.floor(Math.random() * escala.length)], 1.1, 0.05, tibio, 2600);
        if (Math.random() < 0.06) golpeRuido(t, sal, 'highpass', 3000, 0.01, 0.12);
      }, function (n) { return n % 2 ? corcheas * 0.86 : corcheas * 1.14; }, function () { try { vinilo.stop(); } catch (e) {} });
      return { parar: function () { s.parar(); suave(sal); } };
    },
    // Piano lento en 3/4 (estilo gymnopedia, original)
    piano: function () {
      var sal = ganancia(1); sal.connect(busM);
      var prog = [[43, [59, 62, 66]], [38, [57, 61, 66]], [43, [59, 62, 66]], [38, [57, 61, 64]]];
      var mel = [78, 76, 74, 73, 71, 69, 74, 76, 78, 81, 79, 78];
      var tiempo = 60 / 66;
      var s = secuenciador(function (t, n) {
        var comp = Math.floor(n / 3), b = n % 3, ch = prog[comp % 4];
        if (b === 0) nota(t, ch[0], 3.5, 0.16, sal, 1400);
        if (b === 1) ch[1].forEach(function (m) { nota(t, m, 2.6, 0.06, sal, 1800); });
        if (b === 0 && comp % 8 >= 2 && Math.random() < 0.85) nota(t + 0.02, mel[(comp + Math.floor(Math.random() * 3)) % mel.length], 4, 0.08, sal, 2600);
      }, function () { return tiempo; });
      return { parar: function () { s.parar(); suave(sal); } };
    },
    // Colchones de sonido que cambian lento
    amb: function () {
      var sal = ganancia(1.3); sal.connect(busM);
      var lp = filtro('lowpass', 900); lp.connect(sal); lp.connect(rev);
      var o1 = lfo(lp.frequency, 0.05, 350, 900);
      var acordes = [[48, 55, 62, 67], [45, 52, 60, 64], [41, 48, 57, 64], [43, 50, 59, 62]];
      var s = secuenciador(function (t, n) {
        acordes[n % 4].forEach(function (m) {
          [-6, 6].forEach(function (det) {
            var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = det;
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.045, t + 2); g.gain.setValueAtTime(0.045, t + 7); g.gain.linearRampToValueAtTime(0.0001, t + 10.5);
            o.connect(g); g.connect(lp); o.start(t); o.stop(t + 11);
          });
        });
      }, function () { return 8; });
      return { parar: function () { s.parar(); o1.stop(); suave(sal); } };
    },
    foco: function () {
      var sal = ganancia(0.6); sal.connect(busM);
      var r = fuenteRuido('marron'), lp = filtro('lowpass', 520); r.connect(lp); lp.connect(sal);
      var o = ctx.createOscillator(), og = ganancia(0.05); o.frequency.value = 110; o.connect(og); og.connect(sal); o.start();
      var o2 = ctx.createOscillator(), og2 = ganancia(0.03); o2.frequency.value = 164.8; o2.connect(og2); og2.connect(sal); o2.start();
      var l = lfo(lp.frequency, 0.03, 120, 520);
      return { parar: function () { suave(sal, function () { r.stop(); o.stop(); o2.stop(); l.stop(); }); } };
    }
  };
  function suave(g, luego) {
    var t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0.0001, t + 0.6);
    setTimeout(function () { try { g.disconnect(); } catch (e) {} if (luego) try { luego(); } catch (e) {} }, 700);
  }

  // Sonidos de fondo
  var AMB_MOTOR = {
    lluvia: function (sal) {
      var r = fuenteRuido('rosa'), hp = filtro('highpass', 500), lp = filtro('lowpass', 7000), g = ganancia(0.55);
      r.connect(hp); hp.connect(lp); lp.connect(g); g.connect(sal);
      var gotas = setInterval(function () { if (Math.random() < 0.7) golpeRuido(ctx.currentTime + Math.random() * 0.1, sal, 'bandpass', 2500 + Math.random() * 3000, 0.02, 0.08, 4); }, 90);
      return function () { clearInterval(gotas); r.stop(); };
    },
    olas: function (sal) {
      var r = fuenteRuido('marron'), lp = filtro('lowpass', 700), g = ctx.createGain(); r.connect(lp); lp.connect(g); g.connect(sal);
      var l = lfo(g.gain, 0.09, 0.45, 0.5), l2 = lfo(lp.frequency, 0.09, 400, 800);
      return function () { r.stop(); l.stop(); l2.stop(); };
    },
    fogata: function (sal) {
      var r = fuenteRuido('marron'), lp = filtro('lowpass', 260), g = ganancia(0.45); r.connect(lp); lp.connect(g); g.connect(sal);
      var cr = setInterval(function () {
        var n = Math.random() < 0.3 ? 3 : 1;
        for (var i = 0; i < n; i++) golpeRuido(ctx.currentTime + Math.random() * 0.15, sal, 'highpass', 1500 + Math.random() * 2500, 0.008 + Math.random() * 0.02, 0.15 + Math.random() * 0.25);
      }, 160);
      return function () { clearInterval(cr); r.stop(); };
    },
    cafe: function (sal) {
      var r = fuenteRuido('rosa'), bp = filtro('bandpass', 500, 0.8), g = ganancia(0.32); r.connect(bp); bp.connect(g); g.connect(sal);
      var l = lfo(bp.frequency, 0.3, 150, 500);
      var tz = setInterval(function () {
        if (Math.random() < 0.25) {
          var t = ctx.currentTime, o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = 2400 + Math.random() * 1800;
          og.gain.setValueAtTime(0.03, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.connect(og); og.connect(sal); og.connect(rev); o.start(t); o.stop(t + 0.4);
        }
      }, 900);
      return function () { clearInterval(tz); r.stop(); l.stop(); };
    },
    bosque: function (sal) {
      var r = fuenteRuido('rosa'), lp = filtro('lowpass', 900), g = ctx.createGain(); r.connect(lp); lp.connect(g); g.connect(sal);
      var l = lfo(g.gain, 0.07, 0.12, 0.18);
      var aves = setInterval(function () {
        if (Math.random() < 0.35) {
          var t = ctx.currentTime, k = 1 + Math.floor(Math.random() * 3), base = 2600 + Math.random() * 1500;
          for (var i = 0; i < k; i++) {
            var o = ctx.createOscillator(), og = ctx.createGain(), ti = t + i * 0.13;
            o.frequency.setValueAtTime(base, ti); o.frequency.exponentialRampToValueAtTime(base * 1.45, ti + 0.08);
            og.gain.setValueAtTime(0.0001, ti); og.gain.exponentialRampToValueAtTime(0.035, ti + 0.02); og.gain.exponentialRampToValueAtTime(0.0001, ti + 0.1);
            o.connect(og); og.connect(sal); og.connect(rev); o.start(ti); o.stop(ti + 0.12);
          }
        }
      }, 700);
      return function () { clearInterval(aves); r.stop(); l.stop(); };
    },
    ruido: function (sal) {
      var r = fuenteRuido('marron'), lp = filtro('lowpass', 480), g = ganancia(0.6); r.connect(lp); lp.connect(g); g.connect(sal);
      return function () { r.stop(); };
    }
  };

  var sonando = false;
  function tocar() {
    if (!iniciarAudio()) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (motor) { motor.parar(); motor = null; }
    var p = pista();
    if (p) {
      var a = audio();
      if (a.dataset.id !== p.c.id) {
        a.src = p.c.archivo; a.dataset.id = p.c.id;
        var pos = E.posId === p.c.id ? E.pos : 0;
        if (pos) a.addEventListener('loadedmetadata', function () { try { a.currentTime = pos; } catch (e) {} }, { once: true });
        contar(p.c.id);
      }
      a.volume = E.vol;
      var pr = a.play(); if (pr && pr.then) pr.then(entrarMarco, function () {});
    } else {
      if (au) au.pause();
      motor = MOTORES[E.est]();
      if (ctx.state === 'running') entrarMarco(); else ctx.resume().then(entrarMarco, function () {});
    }
    medios(info());
    sonando = true; E.son = true; E.t = Date.now(); guardar();
    aplicarAmb(); pintar();
  }
  function pausar() {
    if (motor) { motor.parar(); motor = null; }
    if (au && !au.paused) { au.pause(); E.pos = au.currentTime; E.posId = au.dataset.id; }
    Object.keys(ambNodos).forEach(apagarAmb);
    sonando = false; E.son = false; guardar(); pintar();
  }
  function alternar() { if (sonando) pausar(); else tocar(); }
  function cambiarEst(paso) {
    if (pista()) return sigCancion(paso);
    var i = EST.indexOf(est(E.est)); E.est = EST[(i + paso + EST.length) % EST.length].id; guardar();
    if (sonando) tocar(); else pintar();
  }
  function prenderAmb(id) {
    if (ambNodos[id] || !ctx) return;
    var g = ctx.createGain(); g.gain.value = 0.0001; g.connect(busA);
    var fin = AMB_MOTOR[id](g);
    g.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 0.8);
    ambNodos[id] = { g: g, fin: fin };
  }
  function apagarAmb(id) {
    var n = ambNodos[id]; if (!n) return; delete ambNodos[id];
    suave(n.g, n.fin);
  }
  function aplicarAmb() { AMB.forEach(function (a) { if (E.amb[a[0]] && sonando) prenderAmb(a[0]); else apagarAmb(a[0]); }); }
  function alternarAmb(id) {
    E.amb[id] = !E.amb[id]; guardar();
    if (E.amb[id] && !sonando) { tocar(); return; }
    aplicarAmb(); pintar();
  }
  function volumen(v) { E.vol = Math.max(0, Math.min(1, v)); guardar(); if (master) master.gain.setTargetAtTime(E.vol, ctx.currentTime, 0.05); if (au) au.volume = E.vol; pintar(); }

  // ---------- Pomodoro (sigue contando aunque cambies de página) ----------
  // Cada alumno elige: minutos de estudio y descanso, cuántos ciclos y qué
  // hace la música en el descanso (pausa / baja el volumen / sigue igual).
  // Cada 4 ciclos el descanso es largo (x3).
  if (!E.pc) E.pc = {};
  var PC = { est: [5, 90, 5, 25], des: [1, 30, 1, 5], cic: [1, 12, 1, 4] };
  Object.keys(PC).forEach(function (k) { if (typeof E.pc[k] !== 'number') E.pc[k] = PC[k][3]; });
  if (!E.pc.mus) E.pc.mus = 'pausa';
  function pcPaso(k, d) { var r = PC[k]; E.pc[k] = Math.max(r[0], Math.min(r[1], E.pc[k] + d * r[2])); guardar(); pintar(); }
  function desMin(n) { return n % 4 === 0 && n < E.pc.cic ? E.pc.des * 3 : E.pc.des; }
  function pomoRestante() { return E.pomo ? Math.max(0, E.pomo.fin - Date.now()) : 0; }
  function pomoIniciar() { E.pomo = { fase: 'estudio', n: 1, fin: Date.now() + E.pc.est * 60000 }; guardar(); campana(); if (!sonando) tocar(); pintar(); }
  function pomoParar() { if (E.pomo && E.pomo.fase === 'descanso') musicaDescanso(false); E.pomo = null; guardar(); pintar(); }
  function mmss(ms) { var s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  // Qué hace la música en el descanso
  function musicaDescanso(entra) {
    var m = E.pc.mus;
    if (m === 'baja') { var v = entra ? E.vol * 0.25 : E.vol; if (master) master.gain.setTargetAtTime(v, ctx.currentTime, 0.4); if (au) au.volume = v; return; }
    if (m !== 'pausa') return;
    if (entra) { if (sonando) { pausar(); E.reanudar = true; } }
    else if (E.reanudar) { E.reanudar = false; tocar(); }
  }
  // Campanita suave al cambiar de fase (Web Audio, sin archivos)
  function campana() {
    if (!iniciarAudio()) return;
    if (ctx.state === 'suspended') ctx.resume();
    var t = ctx.currentTime;
    [[84, 0], [91, 0.16]].forEach(function (x) {
      var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = mtof(x[0]);
      g.gain.setValueAtTime(0.0001, t + x[1]); g.gain.exponentialRampToValueAtTime(0.25, t + x[1] + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + x[1] + 1.6);
      o.connect(g); g.connect(ctx.destination); o.start(t + x[1]); o.stop(t + x[1] + 1.7);
    });
  }
  setInterval(function () {
    if (!E.pomo || !montado) return;
    if (pomoRestante() <= 0) {
      var n = E.pomo.n || 1;
      if (E.pomo.fase === 'estudio') {
        if (n >= E.pc.cic) { E.pomo = null; guardar(); campana(); aviso('¡Terminaste tus ' + E.pc.cic + (E.pc.cic === 1 ? ' ciclo' : ' ciclos') + '! Buen trabajo, cachimbo.'); pintar(); return; }
        var d = desMin(n);
        E.pomo = { fase: 'descanso', n: n, fin: Date.now() + d * 60000 }; musicaDescanso(true); campana();
        aviso(d > E.pc.des ? '¡Descanso largo! ' + d + ' minutos, te lo ganaste.' : '¡Descanso! ' + d + (d === 1 ? ' minuto' : ' minutos') + ' para estirarte.');
      } else {
        E.pomo = { fase: 'estudio', n: n + 1, fin: Date.now() + E.pc.est * 60000 }; musicaDescanso(false); campana(); aviso('¡De vuelta al estudio, cachimbo! Ciclo ' + (n + 1) + ' de ' + E.pc.cic + '.');
      }
      guardar(); pintar();
    }
    pintarTiempo();
  }, 1000);

  // =========================================================
  //  Interfaz
  // =========================================================
  var css = '' +
  '.mx{--lima:#C6E000;--fondo:#120e22;--vidrio:rgba(24,19,44,.88);--linea:rgba(255,255,255,.07);--t:#F3F0FA;--t2:#A99FC8;--t3:#6F6690;--abajo:0px;font-family:Nunito,system-ui,sans-serif;color:var(--t);-webkit-tap-highlight-color:transparent}' +
  '.mx-i{width:1em;height:1em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;display:block}' +
  '.mx button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0;margin:0}' +
  '.mx-cov{display:block;border-radius:10px;overflow:hidden;flex-shrink:0;position:relative}' +
  '.mx-cov img{position:absolute;left:8%;top:10%;width:84%;height:auto;filter:drop-shadow(0 4px 8px rgba(0,0,0,.35))}' +
  '.mx-fab{position:fixed;z-index:60;left:max(16px,env(safe-area-inset-left));bottom:calc(var(--mx-y,16px) + var(--abajo) + env(safe-area-inset-bottom,0px));width:54px;touch-action:none;height:54px;border-radius:18px;background:var(--lima)!important;color:#0B0818!important;display:grid;place-items:center;font-size:28px!important;box-shadow:0 4px 0 #8fa300,0 12px 24px rgba(198,224,0,.25);transition:transform .1s}' +
  '.mx-fab:active{transform:translateY(3px);box-shadow:0 1px 0 #8fa300}' +
  '.mx-fab .mx-i{stroke-width:1.9}' +
  '.mx-fab .mx-demo{position:absolute;top:-7px;right:-10px;background:#CE82FF;color:#0B0818;font:900 9px/1 Nunito,sans-serif;padding:3px 5px;border-radius:6px;letter-spacing:.5px}' +
  '.mx-mini{position:fixed;z-index:60;left:max(12px,env(safe-area-inset-left));bottom:calc(var(--mx-y,16px) - 4px + var(--abajo) + env(safe-area-inset-bottom,0px));touch-action:none;width:min(340px,calc(100vw - 24px));display:none;align-items:center;gap:12px;padding:8px 8px 8px 8px;border-radius:18px;background:var(--vidrio);backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);border:1px solid var(--linea);box-shadow:0 14px 34px rgba(0,0,0,.5);overflow:hidden}' +
  '.mx-mini .mx-tx{flex:1;min-width:0;cursor:pointer;text-align:left}' +
  '.mx-mini b{display:block;font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
  '.mx-mini small{display:block;font-size:12px;color:var(--t2);font-weight:600;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
  '.mx-mini .mx-b{width:38px;height:38px;display:grid;place-items:center;font-size:21px;border-radius:50%}' +
  '.mx-mini .mx-x{width:28px;height:28px;font-size:15px;color:var(--t3)}' +
  '.mx-vivo{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--lima);margin-right:5px;vertical-align:1px;animation:mx-lat 1.6s ease-in-out infinite}' +
  '@keyframes mx-lat{50%{opacity:.25}}' +
  '.mx.der .mx-fab{left:auto;right:max(16px,env(safe-area-inset-right))}.mx.der .mx-mini{left:auto;right:max(12px,env(safe-area-inset-right))}' +
  '.mx-fab.mx-mueve,.mx-mini.mx-mueve{transition:none;box-shadow:0 18px 40px rgba(0,0,0,.55);cursor:grabbing}' +
  '@media(min-width:700px){.mx.der .mx-panel{left:auto;right:max(16px,env(safe-area-inset-right))}}' +
  '.mx-mini .mx-min{width:24px;height:34px;margin-left:-4px;display:grid;place-items:center;color:var(--t3);flex-shrink:0}.mx-mini .mx-min svg{width:18px;height:18px;transform:rotate(90deg)}.mx.der .mx-mini .mx-min svg{transform:rotate(-90deg)}' +
  '.mx.chico .mx-mini{width:62px;height:62px;padding:6px;border-radius:50%;justify-content:center;cursor:pointer}.mx.chico .mx-mini>:not([data-r="miniCov"]){display:none}' +
  '.mx.chico [data-r="miniCov"]>*{width:48px!important;height:48px!important;border-radius:50%!important}' +
  '.mx.chico.sonando .mx-mini{box-shadow:0 0 0 3px var(--lima),0 12px 28px rgba(0,0,0,.5);animation:mxLate 2.4s ease-in-out infinite}' +
  '@keyframes mxLate{50%{box-shadow:0 0 0 6px rgba(198,224,0,.35),0 12px 28px rgba(0,0,0,.5)}}' +
  '.mx.activo .mx-fab{display:none}.mx.activo .mx-mini{display:flex}' +
  '.mx-velo{position:fixed;inset:0;z-index:61;background:rgba(5,3,14,.55);opacity:0;pointer-events:none;transition:opacity .25s}' +
  '.mx-panel{position:fixed;z-index:62;left:max(16px,env(safe-area-inset-left));bottom:calc(16px + var(--abajo) + env(safe-area-inset-bottom,0px));width:340px;max-height:calc(100vh - 32px);overflow:auto;background:linear-gradient(180deg,var(--tinte,#2a2150) 0%,var(--fondo) 46%);border:1px solid var(--linea);border-radius:26px;padding:10px 18px 12px;box-shadow:0 30px 70px rgba(0,0,0,.6);opacity:0;transform:translateY(16px) scale(.97);transform-origin:bottom left;pointer-events:none;transition:opacity .25s,transform .25s cubic-bezier(.2,.8,.2,1);scrollbar-width:none;visibility:hidden}' +
  '.mx.abierto .mx-panel{opacity:1;transform:none;pointer-events:auto;visibility:visible}.mx.abierto .mx-velo{opacity:1;pointer-events:auto}.mx.abierto .mx-mini,.mx.abierto .mx-fab{visibility:hidden}' +
  '@media(min-width:700px){.mx-velo{background:transparent}}' +
  '@media(max-width:699px){.mx-panel{left:0;right:0;bottom:0;width:auto;max-height:92vh;border-radius:28px 28px 0 0;padding:8px 22px calc(14px + env(safe-area-inset-bottom,0px));transform:translateY(100%)}}' +
  '.mx-asa{width:38px;height:5px;border-radius:3px;background:rgba(255,255,255,.18);margin:0 auto 6px}' +
  '.mx-cab{display:flex;align-items:center;justify-content:space-between;height:34px;color:var(--t2)}' +
  '.mx-cab button{width:34px;height:34px;display:grid;place-items:center;font-size:20px;border-radius:50%;background:rgba(255,255,255,.06)}' +
  '.mx-cab span{font:800 10px/1.2 Nunito,sans-serif;letter-spacing:2px;text-transform:uppercase;text-align:center}' +
  '.mx-cab span b{display:block;color:var(--t);letter-spacing:.3px;font-size:12px;text-transform:none;margin-top:2px}' +
  '.mx-cab .mx-demo2{width:auto;height:auto;border-radius:7px;padding:4px 7px;background:rgba(206,130,255,.16);color:#CE82FF;font:900 10px/1 Nunito,sans-serif;letter-spacing:.6px}' +
  '.mx-vista{display:none}.mx-vista.on{display:block}' +
  '.mx-arte{margin:12px auto 16px;width:min(220px,58vw);height:auto!important;aspect-ratio:1;border-radius:20px;box-shadow:0 22px 44px rgba(0,0,0,.5);transition:transform .4s}' +
  '.mx:not(.sonando) .mx-arte{transform:scale(.86)}' +
  '.mx-tit{display:flex;align-items:center;gap:10px}.mx-tit div{flex:1;min-width:0}' +
  '.mx-tit b{display:block;font:800 20px/1.15 Nunito,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
  '.mx-tit small{display:block;font-size:14px;color:var(--t2);font-weight:600;margin-top:2px}' +
  '.mx-envivo{font:900 10px/1 Nunito,sans-serif;letter-spacing:1px;color:var(--lima);background:rgba(198,224,0,.12);padding:5px 8px;border-radius:7px}' +
  '.mx-ctl{display:flex;align-items:center;justify-content:space-between;margin:30px 4px 10px}' +
  '.mx-ctl .s{font-size:19px;color:var(--t3);width:38px;height:38px;display:grid;place-items:center;border-radius:50%}.mx-ctl .s.on{color:var(--lima)}.mx-ctl .s{position:relative}.mx-ctl .s sup{position:absolute;top:5px;right:4px;font:900 9px/1 Nunito,sans-serif}' +
  '.mx-ctl .m{font-size:30px;width:52px;height:52px;display:grid;place-items:center}' +
  '.mx-ctl .g{font-size:30px;width:66px;height:66px;border-radius:50%;background:var(--lima)!important;color:#0B0818!important;display:grid;place-items:center;box-shadow:0 8px 24px rgba(198,224,0,.3)}' +
  '.mx-vol{display:flex;align-items:center;gap:10px;color:var(--t3);font-size:15px;margin:10px 0 2px}' +
  '.mx-vol input{flex:1;-webkit-appearance:none;appearance:none;height:5px;border-radius:3px;background:linear-gradient(90deg,var(--t2) var(--p,70%),rgba(255,255,255,.12) var(--p,70%));outline:none;margin:0}' +
  '.mx-vol input::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.4)}' +
  '.mx-vol input::-moz-range-thumb{width:16px;height:16px;border:0;border-radius:50%;background:#fff}' +
  '.mx-pie{display:flex;justify-content:space-around;margin-top:12px;padding-top:10px;border-top:1px solid var(--linea)}' +
  '.mx-pie button{display:flex;flex-direction:column;align-items:center;gap:4px;font:700 10px/1 Nunito,sans-serif;color:var(--t3);width:64px;padding:4px 0}' +
  '.mx-pie button .mx-i{font-size:21px}.mx-pie button.on{color:var(--lima)}' +
  '.mx-mi{display:flex;align-items:center;gap:12px;margin:8px 0 12px}.mx-mi div{flex:1;min-width:0}' +
  '.mx-mi b{display:block;font-size:15px;font-weight:800}.mx-mi small{font-size:12px;color:var(--t2);font-weight:600}' +
  '.mx-mi button{width:38px;height:38px;border-radius:50%;background:var(--lima)!important;color:#0B0818!important;display:grid;place-items:center;font-size:17px}' +
  '.mx-seg{display:flex;background:rgba(255,255,255,.06);border-radius:11px;padding:3px;margin-bottom:12px}' +
  '.mx-seg button{flex:1;padding:8px 0;border-radius:9px;font:800 12px/1 Nunito,sans-serif;color:var(--t2)}.mx-seg button.on{background:rgba(255,255,255,.12);color:var(--t)}' +
  '.mx .mx-fila{display:flex;align-items:center;gap:12px;padding:8px 6px;border-radius:12px;width:100%;text-align:left}' +
  '.mx-fila.on{background:rgba(198,224,0,.07)}' +
  '.mx-fila div{flex:1;min-width:0}.mx-fila b{display:block;font-size:14px;font-weight:700}.mx-fila.on b{color:var(--lima)}' +
  '.mx-fila small{font-size:11.5px;color:var(--t2);font-weight:600}.mx-fila .d{font-size:16px;color:var(--t3)}' +
  '.mx-eq{display:flex;gap:2px;align-items:flex-end;height:12px;width:16px;justify-content:center}' +
  '.mx-eq i{width:3px;border-radius:1px;background:var(--lima);height:4px}.mx.sonando .mx-eq i{animation:mx-eq .9s ease-in-out infinite}.mx-eq i:nth-child(2){animation-delay:-.3s}.mx-eq i:nth-child(3){animation-delay:-.6s}' +
  '@keyframes mx-eq{0%,100%{height:3px}50%{height:12px}}' +
  '.mx-vacio{text-align:center;padding:10px 6px 6px}' +
  '.mx-vacio .mx-cov{width:96px;height:96px;margin:0 auto 12px;border-radius:18px;box-shadow:0 14px 30px rgba(0,0,0,.4)}' +
  '.mx-vacio b{display:block;font:italic 900 22px/1 "Barlow Condensed",sans-serif;text-transform:uppercase}.mx-vacio b em{color:var(--lima);font-style:inherit}' +
  '.mx-vacio p{margin:8px auto 0;max-width:260px;font-size:13px;line-height:1.45;color:var(--t2);font-weight:600}' +
  '.mx-pronto{display:inline-block;margin-top:12px;font:900 10px/1 Nunito,sans-serif;letter-spacing:1px;padding:6px 10px;border-radius:8px;background:rgba(206,130,255,.14);color:#CE82FF}' +
  '.mx-amb{display:grid;grid-template-columns:repeat(6,1fr);gap:6px 4px;margin:8px 0 10px}' +
  '.mx-amb button{display:flex;flex-direction:column;align-items:center;gap:5px;font:700 10px/1 Nunito,sans-serif;color:var(--t2)}' +
  '.mx-amb button span{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-size:19px;background:rgba(255,255,255,.06);color:var(--t2);transition:.15s}' +
  '.mx-amb button.on{color:var(--t)}.mx-amb button.on span{background:rgba(28,176,246,.16);color:#1CB0F6;box-shadow:inset 0 0 0 2px #1CB0F6}' +
  '.mx-pomo{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;background:rgba(255,150,0,.08)}' +
  '.mx-pomo .mx-i{font-size:24px;color:#FF9600}' +
  '.mx-pomo b{font:900 22px/1 "Barlow Condensed",sans-serif;letter-spacing:.5px}' +
  '.mx-pomo small{display:block;font-size:11px;color:var(--t2);font-weight:600;margin-top:2px}' +
  '.mx-pomo button{margin-left:auto;background:#FF9600!important;color:#0B0818!important;border-radius:999px!important;padding:9px 16px!important;font:900 12px/1 Nunito,sans-serif!important;flex-shrink:0}' +
  '.mx-pcfg{margin-top:8px}.mx-pasos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}' +
  '.mx-paso{background:rgba(255,255,255,.05);border-radius:13px;padding:8px 6px 7px;text-align:center}' +
  '.mx-paso small,.mx-pt{display:block;font:800 10px/1 Nunito,sans-serif;letter-spacing:.6px;text-transform:uppercase;color:var(--t3)}' +
  '.mx-paso div{display:flex;align-items:center;justify-content:space-between;margin-top:6px}' +
  '.mx-paso button{width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.09)!important;color:var(--t)!important;font:800 16px/1 Nunito,sans-serif;display:grid;place-items:center}' +
  '.mx-paso b{font:900 20px/1 "Barlow Condensed",sans-serif}.mx-paso b i{font:700 10px/1 Nunito,sans-serif;font-style:normal;color:var(--t2);margin-left:2px}' +
  '.mx-pt{margin:10px 0 5px 2px}.mx-pmus{margin-bottom:2px}.mx-pmus button.on{background:rgba(255,150,0,.18);color:#FF9600}' +
  '.mx-mi3{margin:4px 0 2px}.mx-mi3 .mx-cov{width:38px!important;height:38px!important}.mx-mi3 b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mx-mi3 button{width:34px;height:34px}' +
  '.mx-pnota{text-transform:none;letter-spacing:0;font-weight:600;font-size:11px;line-height:1.35;margin-top:4px}' +
  '.mx-loc-add{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px;border-radius:14px;border:1.5px dashed rgba(198,224,0,.45);color:var(--lima);font:800 13px/1 Nunito,sans-serif;cursor:pointer;margin:4px 0 8px}' +
  '.mx-loc-add input{display:none}.mx-loc-nota{font-size:11px;line-height:1.4;color:var(--t2);font-weight:600;margin:2px 2px 8px;display:flex;gap:6px;align-items:flex-start}.mx-loc-nota .mx-i{flex-shrink:0;font-size:14px;color:var(--lima);margin-top:1px}' +
  '.mx-fila .x{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:var(--t3);font-size:15px;flex-shrink:0}.mx-fila .x:hover{background:rgba(255,75,75,.15);color:#FF4B4B}' +
  '.mx-pomo button.parar{background:rgba(255,255,255,.1)!important;color:var(--t)!important}' +
  '.mx-bar{margin-top:14px;height:5px;border-radius:3px;background:rgba(255,255,255,.12);position:relative;cursor:pointer}.mx-bar:before{content:"";position:absolute;inset:-10px 0}' +
  '.mx-bar i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:3px;background:var(--t)}' +
  '.mx-tiempos{display:flex;justify-content:space-between;font:700 11px/1 Nunito,sans-serif;color:var(--t3);margin-top:7px}' +
  '.mx .mx-alb{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:8px 12px 8px 8px;margin:0 0 8px;border-radius:14px;background:rgba(255,255,255,.04);transition:background .15s}.mx-alb:hover,.mx-alb.ab{background:rgba(255,255,255,.08)}.mx-alb div{min-width:0;flex:1}' +
  '.mx-alb .fl{font-size:18px;color:var(--t3);transition:transform .2s;flex-shrink:0}.mx-alb.ab .fl{transform:rotate(180deg);color:var(--lima)}' +
  '[data-r="loc"],[data-r="lista"]{display:flex;flex-direction:column;gap:2px}' +
  '.mx-alb-c{margin:0 0 12px;display:flex;flex-direction:column;gap:2px}' +
  '.mx-alb b{display:block;font:italic 900 20px/1 "Barlow Condensed",sans-serif;text-transform:uppercase}' +
  '.mx-alb small{display:block;font-size:11.5px;color:var(--t2);font-weight:600;margin-top:4px;line-height:1.3}' +
  '.mx-solo{display:inline-block;margin-top:5px;font:900 9px/1 Nunito,sans-serif;letter-spacing:.8px;padding:4px 6px;border-radius:6px;background:rgba(206,130,255,.14);color:#CE82FF}' +
  '.mx-fila .n{width:16px;text-align:center;font:800 12px/1 Nunito,sans-serif;color:var(--t3);flex-shrink:0}.mx-fila .n:last-child{width:auto}' +
  '[data-r="canc"]{max-height:46vh;overflow:auto;margin:0;padding:0;scrollbar-width:none}' +
  '.mx-letra[data-r="letra"]{text-align:left;max-height:46vh;overflow:auto;scrollbar-width:none;padding:14px 2px 6px}' +
  '.mx-letra[data-r="letra"] p{color:var(--t);font-size:20px;margin:0 0 10px}.mx-letra[data-r="letra"] i{display:block;font:900 10px/1 Nunito,sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:var(--lima);margin:16px 0 8px;font-style:normal}' +
  '.mx [hidden]{display:none!important}' +
  '.mx-letra.sinc[data-r="letra"]{position:relative;padding:18vh 2px 26vh;-webkit-mask-image:linear-gradient(transparent,#000 16%,#000 78%,transparent);mask-image:linear-gradient(transparent,#000 16%,#000 78%,transparent)}' +
  '.mx-letra.sinc[data-r="letra"] p{color:rgba(255,255,255,.26);font-size:21px;margin:0 0 14px;padding-right:6%;cursor:pointer;transform-origin:left center;transition:color .35s,transform .35s,opacity .35s}' +
  '.mx-letra.sinc[data-r="letra"] p.ya{color:rgba(255,255,255,.42)}' +
  '.mx-letra.sinc[data-r="letra"] p.on{color:#fff;transform:scale(1.045);text-shadow:0 0 18px rgba(198,224,0,.25)}' +
  '.mx-letra.sinc[data-r="letra"] i{opacity:.7}' +
  '.mx-letra{padding:22px 4px 10px;text-align:center}.mx-letra p{margin:0 0 14px;font:900 22px/1.25 Nunito,sans-serif;color:rgba(255,255,255,.22)}.mx-letra p.on{color:var(--t)}' +
  '.mx-letra small{display:block;font-size:12.5px;color:var(--t2);font-weight:600;line-height:1.45;max-width:270px;margin:4px auto 0}' +
  '.mx-aviso{position:fixed;z-index:63;left:50%;top:calc(16px + env(safe-area-inset-top,0px));transform:translate(-50%,-20px);opacity:0;background:#1D1834;border:1px solid var(--linea);color:var(--t);padding:11px 16px;border-radius:14px;font:800 13.5px Nunito,sans-serif;box-shadow:0 14px 30px rgba(0,0,0,.45);transition:.3s;pointer-events:none;white-space:nowrap}' +
  '.mx-aviso.on{opacity:1;transform:translate(-50%,0)}' +
  '@media (prefers-reduced-motion:reduce){.mx *{animation:none!important;transition:none!important}}';
  // Modo claro (todas las páginas): blanco, texto verde noche #13322C y verde hoja #16A82B con íconos blancos
  var C = 'html[data-modo="claro"] .mx';
  css += [
    C + '{--lima:#16A82B;--fondo:#FFFFFF;--vidrio:rgba(255,255,255,.96);--linea:#E2E4E8;--t:#13322C;--t2:#3D4F4A;--t3:#5B6B67}',
    C + ' .mx-fab{background:linear-gradient(160deg,#2BC447,#12922A)!important;color:#FFFFFF!important;border:2px solid #FFFFFF;box-shadow:0 4px 0 #0B6B1C,0 10px 22px rgba(22,168,43,.3)}',
    C + ' .mx-fab:active{box-shadow:0 1px 0 #0B6B1C}',
    C + ' .mx-fab .mx-demo,' + C + ' .mx-demo2{background:#FFCD00!important;color:#13322C!important}',
    C + ' .mx-fab .mx-demo{border:2px solid #FFFFFF}',
    C + ' .mx-mini{background:#FFFFFF;color:#13322C;border:1px solid #E2E4E8;box-shadow:0 10px 26px rgba(19,50,44,.18)}',
    C + ' .mx-fab.mx-mueve,' + C + ' .mx-mini.mx-mueve{box-shadow:0 18px 40px rgba(19,50,44,.28)}',
    C + '.chico.sonando .mx-mini{animation-name:mxLateC;box-shadow:0 0 0 3px #16A82B,0 10px 22px rgba(19,50,44,.18)}',
    '@keyframes mxLateC{50%{box-shadow:0 0 0 6px rgba(22,168,43,.35),0 10px 22px rgba(19,50,44,.18)}}',
    C + ' .mx-velo{background:rgba(19,50,44,.28)}',
    C + ' .mx-panel{background:linear-gradient(180deg,color-mix(in srgb,var(--tinte,#16A82B) 10%,#FFFFFF) 0%,#FFFFFF 38%);border:1px solid #E2E4E8;box-shadow:0 20px 50px rgba(19,50,44,.22)}',
    C + ' .mx-asa{background:#D5D9DE}',
    C + ' .mx-cab button,' + C + ' .mx-seg,' + C + ' .mx-amb button span,' + C + ' .mx-paso,' + C + ' .mx-alb{background:#F3F4F6}',
    C + ' .mx-alb:hover,' + C + ' .mx-alb.ab{background:#E9F6EB}',
    C + ' .mx-seg button.on{background:#FFFFFF;color:#16A82B;box-shadow:0 1px 4px rgba(19,50,44,.14)}',
    C + ' .mx-ctl .g,' + C + ' .mx-mi button{background:#16A82B!important;color:#FFFFFF!important;box-shadow:0 4px 0 #0B6B1C,0 8px 20px rgba(22,168,43,.28)}',
    C + ' .mx-arte{box-shadow:0 16px 34px rgba(19,50,44,.22)}',
    C + ' .mx-envivo{background:rgba(22,168,43,.12)}',
    C + ' .mx-fila.on{background:rgba(22,168,43,.10)}',
    C + ' .mx-bar,' + C + ' .mx-vol input{background:#E2E4E8}',
    C + ' .mx-vol input{background:linear-gradient(90deg,#16A82B var(--p,70%),#E2E4E8 var(--p,70%))}',
    C + ' .mx-bar i{background:#16A82B}',
    C + ' .mx-vol input::-webkit-slider-thumb{background:#FFFFFF;box-shadow:0 0 0 2px #16A82B,0 2px 6px rgba(19,50,44,.25)}',
    C + ' .mx-vol input::-moz-range-thumb{background:#FFFFFF;box-shadow:0 0 0 2px #16A82B}',
    C + ' .mx-amb button.on span{background:#1CB0F6;color:#FFFFFF;box-shadow:none}',
    C + ' .mx-pomo{background:#FFF4E5}',
    C + ' .mx-pomo .mx-i{color:#E07B00}',
    C + ' .mx-pomo button{background:#FF9600!important;color:#FFFFFF!important}',
    C + ' .mx-pomo button.parar{background:#FFFFFF!important;color:#13322C!important;box-shadow:inset 0 0 0 1px #E2E4E8}',
    C + ' .mx-paso button{background:#FFFFFF!important;color:#13322C!important;box-shadow:inset 0 0 0 1px #E2E4E8}',
    C + ' .mx-pmus button.on{background:#16A82B;color:#FFFFFF}',
    C + ' .mx-pronto,' + C + ' .mx-solo{background:#F1E4FF;color:#7B3FBF}',
    C + ' .mx-loc-add{border-color:rgba(22,168,43,.5);color:#16A82B}',
    C + ' .mx-cov img{filter:drop-shadow(0 4px 8px rgba(19,50,44,.25))}',
    C + ' .mx-vacio .mx-cov{box-shadow:0 12px 26px rgba(19,50,44,.2)}',
    C + ' .mx-letra p,' + C + ' .mx-letra.sinc[data-r="letra"] p{color:#B4BCBA}',
    C + ' .mx-letra.sinc[data-r="letra"] p.ya{color:#8A9693}',
    C + ' .mx-letra p.on,' + C + ' .mx-letra.sinc[data-r="letra"] p.on{color:#13322C;text-shadow:none}',
    C + ' .mx-letra[data-r="letra"]:not(.sinc) p{color:#13322C}',
    C + ' .mx-aviso{background:#13322C;color:#FFFFFF;border-color:#13322C}'
  ].join('');

  var raiz, refs = {}, albAbierto;
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cov(e, size, cls) {
    var tam = size ? 'width:' + size + 'px;height:' + size + 'px;' : '';
    if (e.url) return '<span class="mx-cov ' + (cls || '') + '" style="' + tam + 'background:#1D1834 url(\'' + esc(e.url) + '\') center/cover"></span>';
    return '<span class="mx-cov ' + (cls || '') + '" style="' + tam + 'background:' + e.g + '"><img src="' + IMG + e.img + '" alt="" loading="lazy"></span>';
  }
  function barraTiempo(sg) { sg = Math.max(0, Math.floor(sg || 0)); return Math.floor(sg / 60) + ':' + ('0' + (sg % 60)).slice(-2); }
  function pintarBarra() {
    if (!montado || !au || !refs.barI) return;
    var d = au.duration || 0, t = au.currentTime || 0;
    refs.barI.style.width = d ? (t / d * 100) + '%' : '0%';
    refs.t1.textContent = barraTiempo(t); refs.t2.textContent = d ? '-' + barraTiempo(d - t) : '';
  }
  // Letra: «[Coro]» es una etiqueta; «[01:23.45] línea» trae el segundo en que empieza (formato LRC)
  var TL = /^\[(\d{1,2}):(\d{1,2}(?:[.,]\d{1,3})?)\]\s*(.*)$/;
  function letraSinc(txt) { return txt.split(/\n/).some(function (l) { return TL.test(l.trim()); }); }
  function letraHtml(txt) {
    var sinc = letraSinc(txt);
    return txt.split(/\n/).map(function (l) {
      l = l.trim(); if (!l) return '';
      var m = TL.exec(l);
      if (m) return '<p data-t="' + (+m[1] * 60 + parseFloat(m[2].replace(',', '.'))) + '">' + (esc(m[3]) || '♪') + '</p>';
      if (/^\[.*\]$/.test(l)) return '<i>' + esc(l.slice(1, -1)) + '</i>';
      return sinc ? '' : '<p>' + esc(l) + '</p>';
    }).join('');
  }
  // Ilumina la línea que suena y la sube al centro (como en Spotify); si el alumno mueve la letra, espera 3 s
  var letraI = -1, letraMano = 0;
  function seguirLetra(forzar) {
    var L = refs.letra; if (!L || L.hidden || !L.classList.contains('sinc') || !au) return;
    var ps = L.querySelectorAll('p[data-t]'), t = au.currentTime + 0.2, i = -1;
    for (var k = 0; k < ps.length; k++) { if (+ps[k].dataset.t <= t) i = k; else break; }
    if (i === letraI && !forzar) return;
    letraI = i;
    for (k = 0; k < ps.length; k++) { ps[k].classList.toggle('on', k === i); ps[k].classList.toggle('ya', k < i); }
    var q = ps[Math.max(i, 0)];
    if (q && Date.now() - letraMano > 3000) L.scrollTo({ top: Math.max(0, q.offsetTop - L.clientHeight * 0.38), behavior: forzar ? 'auto' : 'smooth' });
  }

  function montar() {
    if (montado || !document.body) return;
    montado = true;
    var st = document.createElement('style'); st.id = 'mxCss'; st.textContent = css; document.head.appendChild(st);
    raiz = document.createElement('div'); raiz.className = 'mx'; raiz.id = 'mcMusica';
    raiz.innerHTML =
      '<button class="mx-fab" type="button" aria-label="Cachimbo Music">' + ic('buho') + '<span class="mx-demo">DEMO</span></button>' +
      '<div class="mx-mini" role="region" aria-label="Música">' +
        '<span data-r="miniCov"></span>' +
        '<button class="mx-tx" type="button" data-a="abrir"><b data-r="miniT"></b><small data-r="miniS"></small></button>' +
        '<button class="mx-b" type="button" data-a="play" data-r="miniPlay" aria-label="Reproducir o pausar"></button>' +
        '<button class="mx-b" type="button" data-a="sig" aria-label="Siguiente">' + ic('next') + '</button>' +
        '<button class="mx-min" type="button" data-a="encoger" aria-label="Encoger a burbuja">' + ic('down') + '</button>' +
      '</div>' +
      '<div class="mx-velo" data-a="cerrar"></div>' +
      '<section class="mx-panel" role="dialog" aria-label="Cachimbo Music">' +
        '<div class="mx-asa"></div>' +
        '<div class="mx-cab"><button type="button" data-a="cerrar" aria-label="Cerrar">' + ic('down') + '</button><span>Cachimbo Music<b data-r="cabT"></b></span><button type="button" class="mx-demo2" data-a="nada">DEMO</button></div>' +
        '<div class="mx-vista on" data-v="ahora">' +
          '<span data-r="arte"></span>' +
          '<div class="mx-tit"><div><b data-r="titT"></b><small data-r="titS"></small></div><span class="mx-envivo" data-r="vivo">EN VIVO</span></div>' +
          '<div data-r="barra" hidden><div class="mx-bar" data-a="buscar"><i data-r="barI"></i></div><div class="mx-tiempos"><span data-r="t1">0:00</span><span data-r="t2"></span></div></div>' +
          '<div class="mx-ctl"><button class="s" type="button" data-a="v-amb" aria-label="Sonidos de fondo" data-r="ctlAmb">' + ic('amb') + '</button>' +
            '<button class="m" type="button" data-a="ant" aria-label="Anterior">' + ic('prev') + '</button>' +
            '<button class="g" type="button" data-a="play" data-r="bigPlay" aria-label="Reproducir o pausar"></button>' +
            '<button class="m" type="button" data-a="sig" aria-label="Siguiente">' + ic('next') + '</button>' +
            '<button class="s" type="button" data-a="rep" data-r="ctlRep"></button></div>' +
        '</div>' +
        '<div class="mx-vista" data-v="listas"><div class="mx-mi" data-r="mi1"></div>' +
          '<div class="mx-seg"><button type="button" data-s="es" class="on">Para estudiar</button><button type="button" data-s="mc">Álbumes</button><button type="button" data-s="mp3">Mis MP3</button></div>' +
          '<div class="mx-sub" data-s="es" data-r="lista"></div>' +
          '<div class="mx-sub" data-s="mc" style="display:none"><div data-r="canc"></div><div class="mx-vacio" data-r="vacio">' + cov({ g: 'linear-gradient(150deg,#C6E000,#CE82FF)', img: 'avatar/clasico.webp' }, 96) +
            '<b>Modo <em>Cachimbo</em> Vol. 1</b><p>Canciones originales sobre tu camino a la U, con letra para cantar en tus descansos.</p><span class="mx-pronto">PRÓXIMAMENTE</span></div></div>' +
          '<div class="mx-sub" data-s="mp3" style="display:none"><label class="mx-loc-add">' + ic('mas') + 'Agregar MP3 de tu equipo<input type="file" accept="audio/*,.mp3,.m4a" multiple data-r="locIn"></label>' +
            '<div class="mx-loc-nota">' + ic('buho') + '<span>Se quedan solo en este celular o PC: no se suben a internet ni las ve nadie más.</span></div><div data-r="loc"></div></div>' +
        '</div>' +
        '<div class="mx-vista" data-v="letra"><div class="mx-mi" data-r="mi2"></div>' +
          '<div class="mx-letra" data-r="letra"></div><div class="mx-letra" data-r="sinLetra"><p>♪</p><p class="on">Esta estación no tiene letra</p><small>Para estudiar es mejor música sin voz. Las letras salen con las canciones de Modo Cachimbo.</small></div>' +
        '</div>' +
        '<div class="mx-vista" data-v="amb"><div class="mx-mi mx-mi3" data-r="mi3"></div>' +
          '<div class="mx-amb" data-r="amb"></div>' +
          '<div class="mx-pomo">' + ic('timer') + '<div><b data-r="pomoT">25:00</b><small data-r="pomoS"></small></div><button type="button" data-a="pomo" data-r="pomoB">Iniciar</button></div>' +
          '<div class="mx-pcfg" data-r="pcfg"></div>' +
        '</div>' +
        '<nav class="mx-pie"><button type="button" class="on" data-v="ahora">' + ic('buho') + 'Ahora</button><button type="button" data-v="letra">' + ic('letra') + 'Letra</button><button type="button" data-v="listas">' + ic('lista') + 'Listas</button><button type="button" data-v="amb">' + ic('amb') + 'Ambiente</button></nav>' +
      '</section>' +
      '<div class="mx-aviso" data-r="aviso"></div>';
    document.body.appendChild(raiz);
    raiz.querySelectorAll('[data-r]').forEach(function (el) { refs[el.dataset.r] = el; });

    raiz.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-a],[data-v],[data-s],[data-e],[data-c],[data-amb],[data-p],[data-pm],[data-borrar],[data-alb]');
      if (!b || !raiz.contains(b)) return;
      if (b.dataset.v && b.closest('.mx-pie')) return vista(b.dataset.v);
      if (b.dataset.s) return seg(b.dataset.s);
      if (b.dataset.e) { E.est = b.dataset.e; E.can = null; guardar(); tocar(); return; }
      if (b.dataset.c && b.dataset.borrar == null) { if (E.can !== b.dataset.c) { E.can = b.dataset.c; E.pos = 0; guardar(); } tocar(); return; }
      if (b.dataset.amb) return alternarAmb(b.dataset.amb);
      if (b.dataset.p) { var q = b.dataset.p.split(':'); return pcPaso(q[0], +q[1]); }
      if (b.dataset.pm) { E.pc.mus = b.dataset.pm; guardar(); return pintar(); }
      if (b.dataset.borrar) return locBorrar(b.dataset.borrar);
      if (b.dataset.alb) { albAbierto = albAbierto === b.dataset.alb ? null : b.dataset.alb; return pintar(); }
      var a = b.dataset.a;
      if (a === 'encoger') { chico(true); return; }
      if (a === 'abrir') abrir();
      else if (a === 'cerrar') cerrar();
      else if (a === 'play') alternar();
      else if (a === 'sig') cambiarEst(1);
      else if (a === 'ant') cambiarEst(-1);
      else if (a === 'v-amb') vista('amb');
      else if (a === 'buscar' && au && au.duration) { var r = b.getBoundingClientRect(); au.currentTime = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * au.duration; }
      else if (a === 'rep') { var orden = ['todo', 'una', 'azar', 'no']; E.rep = orden[(orden.indexOf(E.rep) + 1) % orden.length]; guardar(); pintar(); aviso({ todo: 'Repetir la lista', una: 'Repetir esta canción', azar: 'Al azar', no: 'Repetir apagado' }[E.rep]); }
      else if (a === 'pomo') { if (E.pomo) pomoParar(); else pomoIniciar(); }
    });
    raiz.querySelector('.mx-fab').addEventListener('click', function () { abrir(); });
    arrastrable(raiz.querySelector('.mx-fab')); arrastrable(raiz.querySelector('.mx-mini'));
    // Encogida: solo la portada; un toque la vuelve a abrir como barra
    raiz.querySelector('.mx-mini').addEventListener('click', function () { if (raiz.classList.contains('chico')) chico(false); });
    try { if (localStorage.getItem('mc_musica_chico') === '1') raiz.classList.add('chico'); } catch (e) {}
    ponerPos();
    ['wheel', 'touchmove'].forEach(function (n) { refs.letra.addEventListener(n, function () { letraMano = Date.now(); }, { passive: true }); });
    refs.letra.addEventListener('click', function (e) {
      var q = e.target.closest('p[data-t]'); if (!q || !au || !pista()) return;
      au.currentTime = +q.dataset.t; letraMano = 0; if (!sonando) tocar(); seguirLetra(true);
    });
    refs.locIn.addEventListener('change', function () { locAgregar(refs.locIn.files); refs.locIn.value = ''; });
    locCargar();
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && raiz.classList.contains('abierto')) cerrar(); });

    // Encima de la barra de abajo del inicio (celular / app instalada)
    function ajustarAbajo() {
      var tb = (docAbajo || document).querySelector('.tabbar'), h = 0, cs = tb && tb.ownerDocument.defaultView.getComputedStyle(tb);
      if (tb && cs.display !== 'none' && cs.position === 'fixed') h = tb.offsetHeight;
      raiz.style.setProperty('--abajo', h ? (h + 'px') : '0px');
    }
    ajustarAbajo(); addEventListener('resize', function () { ajustarAbajo(); ponerPos(); });
    alturaAbajo = function (d) { docAbajo = d; ajustarAbajo(); ponerPos(); };

    // Venía sonando en la página anterior: intenta seguir solo, en el mismo segundo.
    // Si el navegador no deja (celulares sin toque previo), sigue con el primer toque.
    if (E.son && Date.now() - (E.t || 0) < 3 * 3600000) {
      raiz.classList.add('activo');
      var trabado = function () { return (ctx && ctx.state !== 'running') || (pista() && au && au.paused); };
      setTimeout(function () { if (E.son && !sonando) tocar(); }, locListo ? 0 : 400);
      var seguir = function (ev) {
        if (raiz.contains(ev.target)) return;
        document.removeEventListener('pointerdown', seguir, true); document.removeEventListener('keydown', seguir, true);
        if (E.son && (!sonando || trabado())) tocar();
      };
      document.addEventListener('pointerdown', seguir, true); document.addEventListener('keydown', seguir, true);
    }
    pintar();
    cargarCatalogo();
  }
  function desmontar() {
    if (!montado) return;
    pausar(); montado = false;
    if (raiz) raiz.remove(); var st = document.getElementById('mxCss'); if (st) st.remove();
  }

  function abrir() { raiz.classList.add('abierto', 'activo'); cargarCatalogo(true); }
  function cerrar() { raiz.classList.remove('abierto'); if (!sonando && !E.son && !E.pomo) raiz.classList.remove('activo'); }
  // La burbuja se arrastra a cualquier lado: se pega al borde más cercano y se recuerda
  var KPOS = 'mc_musica_pos', POS = { der: true, y: 16 }, movido = false;
  try { var gpos = JSON.parse(localStorage.getItem(KPOS) || 'null'); if (gpos && typeof gpos.y === 'number') POS = gpos; } catch (e) {}
  function ponerPos() {
    var maxY = Math.max(16, innerHeight - 160);
    raiz.classList.toggle('der', !!POS.der);
    raiz.style.setProperty('--mx-y', Math.round(Math.min(Math.max(POS.y, 8), maxY)) + 'px');
  }
  function arrastrable(el) {
    var x0, y0, r0, id = null;
    // Se escucha en la ventana (sin capturar el puntero) para que un toque normal siga abriendo como siempre
    function mover(e) {
      if (e.pointerId !== id) return;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      if (!movido && Math.abs(dx) + Math.abs(dy) < 8) return;
      if (!movido) { movido = true; el.classList.add('mx-mueve'); }
      if (e.cancelable) e.preventDefault();
      dx = Math.min(Math.max(dx, -r0.left + 4), innerWidth - r0.right - 4);
      dy = Math.min(Math.max(dy, -r0.top + 4), innerHeight - r0.bottom - 4);
      el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    }
    function soltar(e) {
      if (e.pointerId !== id) return; id = null;
      removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar);
      if (!movido) return;
      var r = el.getBoundingClientRect(), abajo = parseFloat(getComputedStyle(raiz).getPropertyValue('--abajo')) || 0;
      POS = { der: r.left + r.width / 2 > innerWidth / 2, y: Math.round(innerHeight - r.bottom - abajo + (el.classList.contains('mx-mini') ? 4 : 0)) };
      try { localStorage.setItem(KPOS, JSON.stringify(POS)); } catch (er) {}
      el.classList.remove('mx-mueve'); el.style.transform = ''; ponerPos();
      setTimeout(function () { movido = false; }, 0);
    }
    el.addEventListener('pointerdown', function (e) {
      if (e.button || e.target.closest('.mx-mini .mx-b')) return;
      id = e.pointerId; x0 = e.clientX; y0 = e.clientY; r0 = el.getBoundingClientRect(); movido = false;
      addEventListener('pointermove', mover, { passive: false }); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
    });
    // Si se arrastró, el clic de soltar no abre nada
    el.addEventListener('click', function (e) { if (movido) { e.stopPropagation(); e.preventDefault(); movido = false; } }, true);
  }
  function chico(si) {
    raiz.classList.toggle('chico', si);
    try { localStorage.setItem('mc_musica_chico', si ? '1' : '0'); } catch (e) {}
  }
  function vista(v) {
    raiz.querySelectorAll('.mx-vista').forEach(function (e) { e.classList.toggle('on', e.dataset.v === v); });
    raiz.querySelectorAll('.mx-pie button').forEach(function (e) { e.classList.toggle('on', e.dataset.v === v); });
    if (v === 'letra') { letraMano = 0; setTimeout(function () { seguirLetra(true); }, 30); }
  }
  function seg(s) {
    raiz.querySelectorAll('.mx-seg button[data-s]').forEach(function (e) { e.classList.toggle('on', e.dataset.s === s); });
    raiz.querySelectorAll('.mx-sub').forEach(function (e) { e.style.display = e.dataset.s === s ? '' : 'none'; });
  }
  var avisoT;
  function aviso(txt) {
    if (!refs.aviso) return;
    refs.aviso.textContent = txt; refs.aviso.classList.add('on');
    clearTimeout(avisoT); avisoT = setTimeout(function () { refs.aviso.classList.remove('on'); }, 3500);
  }
  function nAmb() { return AMB.filter(function (a) { return E.amb[a[0]]; }).map(function (a) { return a[1]; }); }
  function pintarTiempo() {
    if (!montado) return;
    var r = pomoRestante();
    refs.pomoT.textContent = E.pomo ? mmss(r) : mmss(E.pc.est * 60000);
    var ciclo = E.pomo ? 'Ciclo ' + (E.pomo.n || 1) + ' de ' + E.pc.cic + ' · ' : '';
    refs.pomoS.textContent = E.pomo ? ciclo + (E.pomo.fase === 'estudio' ? 'luego ' + desMin(E.pomo.n || 1) + ' min de descanso' : (E.pc.mus === 'pausa' ? 'descanso · la música vuelve sola' : 'descanso')) : 'Pomodoro · ' + E.pc.cic + (E.pc.cic === 1 ? ' ciclo' : ' ciclos') + ' · ' + E.pc.est + '+' + E.pc.des + ' min';
    refs.pomoB.textContent = E.pomo ? 'Parar' : 'Iniciar'; refs.pomoB.classList.toggle('parar', !!E.pomo);
    var a = nAmb();
    var sub = (E.pomo ? (E.pomo.fase === 'estudio' ? 'Pomodoro ' : 'Descanso ') + mmss(r) : (a.length ? '+ ' + a.join(', ') : (pista() ? esc(info().s) : 'Generado en vivo')));
    refs.miniS.innerHTML = (sonando ? '<span class="mx-vivo"></span>' : '') + sub;
  }
  function pintar() {
    if (!montado) return;
    var e = info(), p = e.cancion;
    raiz.classList.toggle('sonando', sonando);
    if (sonando || E.son || E.pomo) raiz.classList.add('activo');
    raiz.querySelector('.mx-panel').style.setProperty('--tinte', e.tinte);
    refs.miniCov.innerHTML = cov(e, 44);
    refs.miniT.textContent = e.t;
    refs.miniPlay.innerHTML = ic(sonando ? 'pause' : 'play');
    refs.bigPlay.innerHTML = ic(sonando ? 'pause' : 'play');
    refs.cabT.textContent = p ? p.l.nombre : e.t;
    refs.arte.innerHTML = cov(e, 0, 'mx-arte');
    refs.titT.textContent = e.t; refs.titS.textContent = e.s;
    refs.vivo.hidden = !!p; refs.barra.hidden = !p; if (p) pintarBarra();
    var RP = { no: ['repetir', 'Repetir: apagado', ''], todo: ['repetir', 'Repetir la lista', ''], una: ['repetir', 'Repetir esta canción', '<sup>1</sup>'], azar: ['azar', 'Al azar', ''] }[E.rep];
    refs.ctlRep.innerHTML = ic(RP[0]) + RP[2]; refs.ctlRep.setAttribute('aria-label', RP[1]); refs.ctlRep.title = RP[1]; refs.ctlRep.classList.toggle('on', E.rep !== 'no');
    refs.ctlAmb.classList.toggle('on', nAmb().length > 0);
    var mi = cov(e, 48) + '<div><b>' + esc(e.t) + '</b><small>' + esc(e.s) + '</small></div><button type="button" data-a="play" aria-label="Reproducir o pausar">' + ic(sonando ? 'pause' : 'play') + '</button>';
    refs.mi1.innerHTML = refs.mi2.innerHTML = refs.mi3.innerHTML = mi;
    refs.lista.innerHTML = EST.map(function (x) {
      var on = !p && x.id === E.est;
      return '<button type="button" class="mx-fila' + (on ? ' on' : '') + '" data-e="' + x.id + '">' + cov(x, 44) + '<div><b>' + x.t + '</b><small>' + x.s + '</small></div>' +
        (on ? '<span class="mx-eq"><i></i><i></i><i></i></span>' : '<span class="d">' + ic('play') + '</span>') + '</button>';
    }).join('');
    // Álbumes plegados: un toque abre sus canciones (empieza abierto el del tema que suena)
    if (albAbierto === undefined) albAbierto = p && p.l.id !== 'local' ? p.l.id : null;
    refs.canc.innerHTML = CAT.map(function (l) {
      var ab = albAbierto === l.id;
      return '<button type="button" class="mx-alb' + (ab ? ' ab' : '') + '" data-alb="' + esc(l.id) + '" aria-expanded="' + ab + '">' + cov(portada(l.portada), 46) + '<div><b>' + esc(l.nombre) + '</b><small>' + l.canciones.length + (l.canciones.length === 1 ? ' canción' : ' canciones') +
        (l.descripcion ? ' · ' + esc(l.descripcion) : '') + '</small>' + (l.visible === 'influencers' ? '<span class="mx-solo">SOLO INFLUENCERS</span>' : '') + '</div><span class="fl">' + ic('down') + '</span></button>' +
        (!ab ? '' : '<div class="mx-alb-c">' + l.canciones.map(function (c, i) {
          var on = p && p.c.id === c.id;
          return '<button type="button" class="mx-fila' + (on ? ' on' : '') + '" data-c="' + esc(c.id) + '">' + (on ? '<span class="mx-eq"><i></i><i></i><i></i></span>' : '<span class="n">' + (i + 1) + '</span>') +
            cov(portada(c.portada), 40) + '<div><b>' + esc(c.titulo) + '</b><small>' + esc(c.artista) + '</small></div><span class="n">' + (c.duracion ? barraTiempo(c.duracion) : '') + '</span></button>';
        }).join('') + '</div>');
    }).join('');
    refs.vacio.hidden = CAT.length > 0;
    refs.loc.innerHTML = LOC.canciones.length ? LOC.canciones.map(function (c, i) {
      var on = p && p.c.id === c.id;
      return '<button type="button" class="mx-fila' + (on ? ' on' : '') + '" data-c="' + esc(c.id) + '">' + (on ? '<span class="mx-eq"><i></i><i></i><i></i></span>' : '<span class="n">' + (i + 1) + '</span>') +
        cov(portada(c.portada), 40) + '<div><b>' + esc(c.titulo) + '</b><small>' + esc(c.artista) + '</small></div><span class="x" role="button" aria-label="Quitar" data-borrar="' + esc(c.id) + '">' + ic('cerrar') + '</span></button>';
    }).join('') : '<p class="mx-loc-nota" style="justify-content:center;opacity:.8">Aún no agregas canciones.</p>';
    var tieneLetra = p && p.c.letra && p.c.letra.trim();
    refs.letra.hidden = !tieneLetra; refs.sinLetra.hidden = !!tieneLetra;
    if (tieneLetra && refs.letra.dataset.id !== p.c.id) {
      refs.letra.innerHTML = letraHtml(p.c.letra); refs.letra.dataset.id = p.c.id;
      refs.letra.classList.toggle('sinc', letraSinc(p.c.letra)); refs.letra.scrollTop = 0; letraI = -1; seguirLetra(true);
    }
    refs.amb.innerHTML = AMB.map(function (a) { return '<button type="button" data-amb="' + a[0] + '" class="' + (E.amb[a[0]] ? 'on' : '') + '" aria-pressed="' + !!E.amb[a[0]] + '"><span>' + ic(a[2]) + '</span>' + a[1] + '</button>'; }).join('');
    var paso = function (k, t, u) { return '<div class="mx-paso"><small>' + t + '</small><div><button type="button" data-p="' + k + ':-1" aria-label="Menos">−</button><b>' + E.pc[k] + '<i>' + u + '</i></b><button type="button" data-p="' + k + ':1" aria-label="Más">+</button></div></div>'; };
    refs.pcfg.hidden = !!E.pomo;
    if (!E.pomo) refs.pcfg.innerHTML = '<div class="mx-pasos">' + paso('est', 'Estudio', 'min') + paso('des', 'Descanso', 'min') + paso('cic', 'Ciclos', '') + '</div>' +
      '<small class="mx-pt">Música en el descanso</small><div class="mx-seg mx-pmus">' + [['pausa', 'Pausa'], ['baja', 'Más bajito'], ['sigue', 'Sigue igual']].map(function (o) {
        return '<button type="button" data-pm="' + o[0] + '" class="' + (E.pc.mus === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>' +
      '';
    pintarTiempo();
  }

  // Si el navegador suspende el audio (pantalla apagada, otra pestaña), se refleja al volver
  document.addEventListener('visibilitychange', function () { if (!document.hidden && ctx && sonando && ctx.state === 'suspended') ctx.resume(); });

  // ---------- Permiso: interruptor propio (supabase/179-musica-demo.sql) ----------
  // Panel → Influencers → «Música para estudiar»: solo influencers / todos / apagado.
  // La respuesta se guarda en el teléfono (sí: 30 min, no: 10 min) para no gastar consultas.
  var KP = 'mc_musica_ok', P_SI = 30 * 60000, P_NO = 10 * 60000;
  function leerP() { try { return JSON.parse(localStorage.getItem(KP) || 'null'); } catch (e) { return null; } }
  function poner(ok) { if (ok) montar(); else desmontar(); }
  var gp = leerP();
  function revisarPermiso() {
    if (!window.MCAuth) { if (gp) poner(gp.ok); return; }
    MCAuth.listo.then(function (c) {
      var u = MCAuth.usuario();
      if (!u) { poner(false); return; }
      if (gp && gp.u === u.id && Date.now() - gp.t < (gp.ok ? P_SI : P_NO)) { poner(gp.ok); return; }
      if (gp && gp.u === u.id) poner(gp.ok);   // mientras confirma, lo último que se supo
      return c.rpc('musica_acceso').then(function (r) {
        // Si aún no se pegó el SQL 179, usa el permiso del Arcade beta (admin + influencers)
        if (r.error && (r.error.code === 'PGRST202' || /musica_acceso/.test(r.error.message || ''))) return c.rpc('arcade_acceso');
        return r;
      }).then(function (r) {
        if (r.error) { if (!gp) poner(false); return; }
        var ok = r.data === true;
        gp = { u: u.id, ok: ok, t: Date.now() };
        try { localStorage.setItem(KP, JSON.stringify(gp)); } catch (e) {}
        poner(ok);
      });
    }).catch(function () { if (gp) poner(gp.ok); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', revisarPermiso); else revisarPermiso();
  if (window.MCAuth && MCAuth.alCambiar) try { MCAuth.alCambiar(function (u) { if (!u || !gp || gp.u !== u.id) { gp = null; try { localStorage.removeItem(KP); } catch (e) {} } revisarPermiso(); }); } catch (e) {}


  // ---------- Música continua al cambiar de página ----------
  // La web tiene muchas páginas y al cambiar de una a otra el navegador corta el audio.
  // Para que no se corte: cuando empieza a sonar, esta página se vuelve el «marco» y las
  // páginas siguientes se abren adentro, a pantalla completa (iframe). Arriba se copian la
  // dirección, el título y el modo claro/oscuro. Si se recarga la página, sale del marco y
  // la música sigue como antes (desde el segundo guardado).
  var FUERA = /\/panel\/|\/(arcade|arcade-retos|duelo|guerra)(\.html)?$/;
  var marco = null, obsModo = null;
  function entrarMarco() {
    if (marco || window.top !== window || !montado || !history.replaceState) return;
    window.MCMusicaMarco = true;
    var st = document.createElement('style'); st.id = 'mxMarcoCss';
    st.textContent = 'html.mx-marco,html.mx-marco body{overflow:hidden!important;height:100%!important}' +
      'html.mx-marco body>*:not(.mx):not(#mxMarco){display:none!important}' +
      '#mxMarco{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:59;background:transparent;opacity:0;pointer-events:none}' +
      'html.mx-marco #mxMarco{opacity:1;pointer-events:auto}';
    document.head.appendChild(st);
    marco = document.createElement('iframe'); marco.id = 'mxMarco'; marco.title = document.title;
    marco.setAttribute('allow', 'fullscreen; autoplay; clipboard-write; web-share; camera; microphone');
    marco.setAttribute('allowfullscreen', '');
    marco.addEventListener('load', cargoMarco);
    marco.src = location.href;
    document.body.appendChild(marco);
  }
  function cargoMarco() {
    var w, d, href;
    try { w = marco.contentWindow; d = marco.contentDocument; href = w.location.href; } catch (e) { location.href = marco.src; return; }
    if (!href || href === 'about:blank') return;
    // Panel y juegos con sonido propio: se abren normal (sin música)
    if (FUERA.test(w.location.pathname)) { pausar(); location.replace(href); return; }
    document.documentElement.classList.add('mx-marco');
    try { history.replaceState(history.state, '', href); } catch (e) {}
    document.title = d.title || document.title;
    var copiar = function () {
      var m = d.documentElement.getAttribute('data-modo');
      if (m) document.documentElement.setAttribute('data-modo', m); else document.documentElement.removeAttribute('data-modo');
    };
    copiar();
    if (obsModo) obsModo.disconnect();
    try { obsModo = new MutationObserver(copiar); obsModo.observe(d.documentElement, { attributes: true, attributeFilter: ['data-modo'] }); } catch (e) {}
    // Enlaces a otros sitios (WhatsApp, Yape…) y al panel o juegos: se abren arriba, no dentro del marco
    d.addEventListener('click', function (ev) {
      if (ev.defaultPrevented || ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
      var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
      if (!a || a.hasAttribute('download')) return;
      var t = (a.getAttribute('target') || '').toLowerCase();
      if (t && t !== '_self') return;
      var u; try { u = new URL(a.getAttribute('href'), href); } catch (e) { return; }
      if (u.origin !== location.origin || FUERA.test(u.pathname)) { ev.preventDefault(); location.href = u.href; }
    });
    // La barra de abajo (celular) de la página de adentro también empuja al reproductor
    try { if (alturaAbajo) alturaAbajo(d); } catch (e) {}
  }

  window.MCMusicaDemo = { abrir: function (v, s) { abrir(); if (v) vista(v); if (s) seg(s); }, tocar: tocar, pausar: pausar, montar: montar };
})();
