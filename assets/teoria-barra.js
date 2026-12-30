/* =========================================================
   Modo Cachimbo · Barra «Teoría» en el tema de CPU (<curso>/libros/tema.html)
   Qué teoría usa cada tema: Supabase, ajustes clave teorias_<ciclo> (Panel → Estudio →
   Teoría → «Vincular a temas»); si el panel no guardó nada para el tema, vale el
   "teoria": "<código>" de data/<año>.json. Con teoría vinculada, muestra una tarjeta del color del área sobre
   Flashcards/Practicar con el avance (un tramo por parte) y el botón Empezar/Seguir/Repasar que abre teoria.html. Si no tiene, nada.
   En Razonamiento Verbal, los temas de sinónimos y antónimos (VOCAB, por el nombre
   del tema) llevan además la barra «Vocabulario»: las dos van en la misma fila.
   ========================================================= */
/* MCTeoriaEnlace: reglas para saber qué teoría le toca a cada tema (las usan esta barra y el panel).
   El vínculo se guarda por el NOMBRE del tema, no por su número: si cambia el orden, la teoría lo sigue.
   valor = { <curso>: { <nombre normalizado>: "<num>|<código>|<1 vinculada, 0 quitada>" } } */
(function () {
  var VACIAS = /^(de|del|la|el|los|las|lo|y|e|en|a|al|un|una|su|sus|con)$/;
  function norma(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  // Palabras que importan, recortadas a 5 letras (plural y singular cuentan igual)
  function palabras(s) { var r = []; norma(s).split(' ').forEach(function (w) { if (w && !VACIAS.test(w)) { w = w.slice(0, 5); if (r.indexOf(w) < 0) r.push(w); } }); return r; }
  function numeros(l) { return l.filter(function (w) { return /^([ivx]+|\d+)$/.test(w); }).sort().join(' '); }
  // Parecido entre dos nombres: 1 = es el mismo; «Cinemática I» y «Cinemática II» no se parecen
  function parecido(a, b) {
    var x = palabras(a), y = palabras(b); if (!x.length || !y.length) return 0;
    var c = x.filter(function (w) { return y.indexOf(w) >= 0; }).length;
    if (c === x.length && c === y.length) return 1;
    var r = Math.min(0.95, Math.max(2 * c / (x.length + y.length), 0.7 * c / Math.min(x.length, y.length)));
    return numeros(x) === numeros(y) ? r : r * 0.4;
  }
  // Clave de cada tema; si dos se llaman igual, el segundo lleva «#2»
  function claves(temas) { var v = {}; return temas.map(function (t) { var k = norma(t.name); v[k] = (v[k] || 0) + 1; return v[k] > 1 ? k + '#' + v[k] : k; }); }
  function leer(x) { var p = String(x).split('|'); return { num: +p[0], cod: p[1] || '', on: p[2] === '1' && !!p[1] }; }
  // Vínculo de cada tema: [{ cod, on }] en el orden de los temas
  function resolver(temas, guardado) {
    guardado = guardado || {};
    var ks = claves(temas), sueltas = Object.keys(guardado).filter(function (k) { return ks.indexOf(k) < 0; });
    return temas.map(function (t, i) {
      if (guardado[ks[i]] != null) return leer(guardado[ks[i]]);
      // Le cambiaron el nombre: mismo número y nombre parecido. Si no se parece, no se muestra nada
      var viejo = sueltas.filter(function (k) { return leer(guardado[k]).num === +t.num; })[0];
      if (viejo) return parecido(viejo, t.name) >= 0.5 ? leer(guardado[viejo]) : { cod: '', on: false };
      return { cod: t.teoria || '', on: !!t.teoria };
    });
  }
  // Las claves de ajustes solo aceptan letras: 2027-I → teorias_cach_i
  function clave(ciclo) { return 'teorias_' + String(ciclo).toLowerCase().replace(/\d/g, function (d) { return 'abcdefghij'[d]; }).replace(/[^a-z]+/g, '_'); }
  window.MCTeoriaEnlace = { norma: norma, parecido: parecido, claves: claves, leer: leer, resolver: resolver, clave: clave };
})();

(function () {
  var m = location.pathname.match(/\/([a-z0-9-]+)\/libros\/tema\.html$/);
  if (!m) return;
  var curso = m[1], q = new URLSearchParams(location.search);
  var year = q.get('year') || '', tema = q.get('tema') || '';
  if (!/^[A-Za-z0-9-]+$/.test(year) || !/^\d{1,3}$/.test(tema)) return;
  // Nombre del tema → pestaña de vocabulario.html que se abre
  var VOCAB = [[/sem[aá]ntic/i, 'todo', 'Sinónimos y antónimos'], [/sin[oó]nim/i, 'sin', 'Sinónimos'], [/ant[oó]nim/i, 'ant', 'Antónimos']];
  // Botón de la derecha: palabra (solo en PC y tablet con una sola barra) y flecha
  function boton(txt) { return '<span class="go"><b>' + txt + '</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg></span>'; }
  var fila = null;
  function pad(t) { return /^\d$/.test(t) ? '0' + t : t; }

  // Vínculos del ciclo guardados en el panel. Se vuelven a pedir cada 2 min; sin señal, los últimos vistos
  function vinculos() {
    var K = 'mc_teo_vinc_' + year, g = null, cfg = window.MC_CONFIG || {};
    try { g = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) {}
    var previo = (g && g.v) || {};
    if (g && Date.now() - g.t < 120000 && Date.now() >= g.t) return Promise.resolve(previo);
    if (!cfg.SUPABASE_URL) return Promise.resolve(previo);
    var red = fetch(cfg.SUPABASE_URL + '/rest/v1/ajustes?clave=eq.' + MCTeoriaEnlace.clave(year) + '&select=valor', { headers: { apikey: cfg.SUPABASE_KEY }, cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (l) {
        var v = (l[0] && l[0].valor) || {};
        try { localStorage.setItem(K, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {}
        return v;
      }).catch(function () { return previo; });
    return Promise.race([red, new Promise(function (ok) { setTimeout(function () { ok(previo); }, 3000); })]);
  }

  Promise.all([fetch('data/' + year + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }), vinculos()]).then(function (res) {
    var temas = res[0] || [], n = -1;
    temas.forEach(function (x, i) { if (n < 0 && pad(String(x.num)) === pad(tema)) n = i; });
    var t = temas[n];
    if (!t) return;
    var voc = curso === 'raz-verbal' && vocabVisible() && VOCAB.filter(function (v) { return v[0].test(t.name || ''); })[0];
    if (voc) pintarVocab(voc);
    var enl = MCTeoriaEnlace.resolver(temas, res[1][curso])[n], cod = enl.on ? enl.cod : '';
    if (!cod || !/^[a-z0-9-]+$/.test(cod)) return;
    return fetch('../teoria/index.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }).then(function (lista) {
      var info = (lista || []).filter(function (x) { return x.codigo === cod; })[0];
      if (!info) return;
      pintar(cod, info);
    });
  }).catch(function () {});

  function pintar(cod, info) {
    var a = {}; try { a = JSON.parse(localStorage.getItem('mc_teo_' + curso + '_' + cod) || '{}') || {}; } catch (e) {}
    var n = Math.max(1, info.partes || 1), vista = Math.min(n, a.fin ? n : (a.vista || 0));
    var el = document.createElement('a');
    el.className = 'mc-tbar';
    el.href = '../../teoria.html?curso=' + encodeURIComponent(curso) + '&c=' + encodeURIComponent(cod) + '&volver=' + encodeURIComponent(curso + '/libros/tema.html?year=' + year + '&tema=' + pad(tema));
    el.setAttribute('aria-label', 'Abrir la teoría: ' + (info.titulo || ''));
    // Un tramo por parte: llenos los ya vistos y marcado el que sigue
    var tramos = ''; for (var i = 0; i < n; i++) tramos += '<i' + (i < vista ? ' class="si"' : i === vista ? ' class="ya"' : '') + '></i>';
    el.innerHTML = '<span class="caja"><svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" d="M16 4h36a4 4 0 0 1 4 4v40a4 4 0 0 1-4 4H17a3 3 0 0 0 0 6h37a2 2 0 0 1 0 4H17a7 7 0 0 1-7-7V10a6 6 0 0 1 6-6zM19 4h3v48h-3zM28 14v12h20V14zm4 4h12v4H32z"/><path d="M17 54h37v2H17z" opacity=".55"/></svg></span>' +
      '<div class="mid"><div class="tt">Teoría <small>' + (a.fin ? 'Completa · ' + n + ' partes' : vista + ' de ' + n + (n === 1 ? ' parte' : ' partes')) + '</small></div><div class="mini">' + tramos + '</div></div>' +
      boton(a.fin || vista >= n ? 'Repasar' : vista ? 'Seguir' : 'Empezar');
    poner(el, true);
  }

  // La fila va sobre Flashcards/Practicar; Teoría siempre a la izquierda
  function poner(el, primero) {
    if (!fila) {
      var cta = document.querySelector('.quiz-cta');
      if (!cta || !cta.parentNode) return;
      var st = document.createElement('style');
      // Todo sale del color del área (--ac, --ac-rgb y --ac-d de assets/areas.css); el modo claro solo cambia --t*
      st.textContent = '.mc-tfila{--ta:var(--ac,#C6E000);--tr:var(--ac-rgb,198,224,0);--td:var(--ac-d,#8fa300);--tf:#151127;--tx:#F4F1FB;--ts:#B9B0D6;--tl:#151127;display:flex;gap:12px;margin:18px 0 16px}' +
        '.mc-tbar{position:relative;overflow:hidden;flex:1;min-width:0;box-sizing:border-box;display:flex;align-items:center;gap:16px;background:linear-gradient(100deg,rgba(var(--tr),.24),rgba(var(--tr),.07) 70%),var(--tf);border:2px solid rgba(var(--tr),.5);border-bottom:5px solid var(--td);border-radius:20px;padding:14px;color:var(--tx);text-decoration:none;-webkit-tap-highlight-color:transparent;transition:transform .1s,border-color .15s}' +
        '.mc-tbar:hover{border-color:var(--ta);border-bottom-color:var(--td)}.mc-tbar:active{transform:translateY(3px)}' +
        '.mc-tbar:focus-visible{outline:3px solid var(--ta);outline-offset:3px}' +
        '.mc-tbar .caja{width:58px;height:58px;flex:none;border-radius:16px;background:var(--ta);box-shadow:inset 0 -4px 0 var(--td);display:grid;place-items:center;padding-bottom:3px;box-sizing:border-box}' +
        '.mc-tbar .ic{width:32px;height:32px;fill:var(--tl)}' +
        '.mc-tbar .mid{flex:1;min-width:0}' +
        '.mc-tbar .tt{display:flex;align-items:baseline;gap:4px 10px;flex-wrap:wrap}' +
        '.mc-tbar .tt:not(#z){font:italic 900 30px/1 "Barlow Condensed","Arial Narrow",sans-serif!important;text-transform:uppercase;letter-spacing:.01em}' +
        '.mc-tbar .tt small:not(#z),.mc-tbar .sub:not(#z){font:800 13.5px/1.2 Nunito,sans-serif!important;text-transform:none;letter-spacing:0;color:var(--ts)}' +
        '.mc-tbar .sub{margin-top:4px}' +
        '.mc-tbar .mini{display:flex;gap:4px;margin-top:9px}' +
        '.mc-tbar .mini i{flex:1;min-width:0;height:8px;border-radius:99px;background:rgba(var(--tr),.2)}.mc-tbar .mini i.si{background:var(--ta)}.mc-tbar .mini i.ya{box-shadow:inset 0 0 0 2px rgba(var(--tr),.75)}' +
        '.mc-tbar .go{height:48px;min-width:48px;box-sizing:border-box;padding:0 16px;flex:none;border-radius:14px;background:var(--ta);box-shadow:inset 0 -4px 0 var(--td);color:var(--tl);display:flex;align-items:center;justify-content:center;gap:8px;padding-bottom:4px}' +
        '.mc-tbar .go b:not(#z){font:900 14px/1 Nunito,sans-serif!important;text-transform:uppercase;letter-spacing:.6px}' +
        '.mc-tbar .go svg{width:20px;height:20px;transition:transform .15s}.mc-tbar:hover .go svg{transform:translateX(3px)}' +
        // Dos barras juntas (Teoría + Vocabulario): sin palabra en el botón
        '.mc-tfila.dos .go b{display:none}.mc-tfila.dos .go{padding:0 0 4px}.mc-tfila.dos .mc-tbar{gap:12px;padding:12px}.mc-tfila.dos .caja{width:48px;height:48px;border-radius:14px}.mc-tfila.dos .ic{width:26px;height:26px}.mc-tfila.dos .tt:not(#z){font-size:25px!important}.mc-tfila.dos .tt small:not(#z){font-size:12.5px!important}' +
        '@media (max-width:640px){.mc-tbar{gap:12px;padding:12px;border-radius:18px}.mc-tbar .caja{width:50px;height:50px;border-radius:14px}.mc-tbar .ic{width:28px;height:28px}.mc-tbar .go b{display:none}.mc-tbar .go{padding:0 0 4px}.mc-tbar .tt:not(#z){font-size:26px!important}.mc-tbar .tt small:not(#z){font-size:12.5px!important}' +
        // Celular con las dos barras: mitad y mitad, sin el botón (toda la barra se toca)
        '.mc-tfila.dos{gap:8px}.mc-tfila.dos .mc-tbar{flex-direction:column;align-items:flex-start;gap:9px;padding:11px}.mc-tfila.dos .go{display:none}.mc-tfila.dos .caja{width:40px;height:40px;border-radius:12px}.mc-tfila.dos .ic{width:22px;height:22px}.mc-tfila.dos .mid{width:100%}.mc-tfila.dos .tt:not(#z){font-size:22px!important}.mc-tfila.dos .mini{gap:3px}}' +
        '@media (prefers-reduced-motion:reduce){.mc-tbar,.mc-tbar .go svg{transition:none}}';
      document.head.appendChild(st);
      fila = document.createElement('div'); fila.className = 'mc-tfila';
      cta.parentNode.insertBefore(fila, cta);
    }
    fila.insertBefore(el, primero ? fila.firstChild : null);
    fila.classList.toggle('dos', fila.children.length > 1);
  }

  // Si el panel quitó Vocabulario de este curso (assets/cursos.js guarda la lista), no sale
  function vocabVisible() {
    try { var l = JSON.parse(localStorage.getItem('mc_voc_cursos') || 'null'); return !Array.isArray(l) || l.indexOf(curso) >= 0; } catch (e) { return true; }
  }
  function pintarVocab(v) {
    var el = document.createElement('a');
    el.className = 'mc-tbar voc';
    el.href = '../../vocabulario.html?curso=' + encodeURIComponent(curso) + '&ver=' + v[1] + '&volver=' + encodeURIComponent(curso + '/libros/tema.html?year=' + year + '&tema=' + pad(tema));
    el.setAttribute('aria-label', 'Abrir el vocabulario: ' + v[2]);
    el.innerHTML = '<span class="caja"><svg class="ic" viewBox="0 0 100 100" aria-hidden="true"><path d="M24 4h56a8 8 0 0 1 8 8v66a8 8 0 0 1-8 8H76V12H24z" opacity=".55"/><path fill-rule="evenodd" d="M18 12h52a8 8 0 0 1 8 8v68a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8zm34 0v28l7-6 7 6V12zM26 81h9V63l14 18h9V51h-9v18L35 51h-9zm1-34c3-6 8-6 12-3.5s7 3 10-1l4 3.5c-3 6-8 6-12 3.5s-7-3-10 1z"/></svg></span>' +
      '<div class="mid"><div class="tt">Vocabulario</div><div class="sub">' + v[2] + '</div></div>' + boton('Abrir');
    poner(el, false);
  }
})();
