/* =========================================================
   Modo Cachimbo · Barra «Teoría» en el tema de CPU (<curso>/libros/tema.html)
   Qué teoría usa cada tema: Supabase, ajustes clave teorias_<ciclo> (Panel → Estudio →
   Teoría → «Vincular a temas»); si el panel no guardó nada para el tema, vale el
   "teoria": "<código>" de data/<año>.json. Con teoría vinculada, muestra una barra delgada sobre Flashcards/Practicar
   con el avance y un botón cuadrado que abre teoria.html. Si no tiene, nada.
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
  var FLECHA = '<span class="go"><svg viewBox="0 0 24 24" fill="none" stroke="#151A03" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg></span>';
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
    el.innerHTML = '<svg class="ic" viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" d="M16 4h36a4 4 0 0 1 4 4v40a4 4 0 0 1-4 4H17a3 3 0 0 0 0 6h37a2 2 0 0 1 0 4H17a7 7 0 0 1-7-7V10a6 6 0 0 1 6-6zM19 4h3v48h-3zM28 14v12h20V14zm4 4h12v4H32z"/><path d="M17 54h37v2H17z" opacity=".55"/></svg>' +
      '<div class="mid"><div class="tt">Teoría <small>' + (a.fin ? 'Completa · ' + n + ' partes' : vista + ' de ' + n + (n === 1 ? ' parte' : ' partes')) + '</small></div><div class="mini"><i style="width:' + Math.round(vista / n * 100) + '%"></i></div></div>' +
      FLECHA;
    poner(el, true);
  }

  // La fila va sobre Flashcards/Practicar; Teoría siempre a la izquierda
  function poner(el, primero) {
    if (!fila) {
      var cta = document.querySelector('.quiz-cta');
      if (!cta || !cta.parentNode) return;
      var st = document.createElement('style');
      st.textContent = '.mc-tfila{display:flex;gap:12px;margin:0 0 16px}' +
        '.mc-tbar{--tb:#C6E000;--tbs:#7a8a00;flex:1;min-width:0;box-sizing:border-box;display:flex;align-items:center;gap:12px;background:#151127;border:2px solid #2C2549;border-bottom:4px solid var(--tb);border-radius:16px;padding:10px 10px 10px 12px;color:#EEEAF7;text-decoration:none;font-family:Nunito,system-ui,sans-serif;transition:transform .1s}' +
        '.mc-tbar:active{transform:translateY(2px)}' +
        '.mc-tbar .ic{width:34px;height:34px;flex:none;fill:var(--tb)}' +
        '.mc-tbar .mid{flex:1;min-width:0}' +
        '.mc-tbar .tt{font:900 italic 22px "Barlow Condensed",Nunito,sans-serif;text-transform:uppercase;line-height:1;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}' +
        '.mc-tbar .tt small{font:800 12px Nunito,sans-serif;font-style:normal;text-transform:none;color:#A99FC8}' +
        '.mc-tbar .mini{height:7px;border-radius:99px;background:#292245;overflow:hidden;margin-top:6px}.mc-tbar .mini i{display:block;height:100%;background:var(--tb);border-radius:99px;min-width:7px}' +
        '.mc-tbar .go{width:48px;height:48px;flex:none;border-radius:13px;background:var(--tb);border-bottom:4px solid var(--tbs);display:grid;place-items:center}' +
        '.mc-tbar .go svg{width:22px;height:22px}' +
        '.mc-tbar .sub{font:800 12px/1.2 Nunito,sans-serif;color:#A99FC8;margin-top:4px}' +
        '.mc-tbar.voc{--tb:#CE82FF;--tbs:#8A45BD}' +
        // Celular con las dos barras: mitad y mitad, sin el botón (toda la barra se toca)
        '@media (max-width:640px){.mc-tfila.dos{gap:8px}.mc-tfila.dos .mc-tbar{gap:6px;padding:10px 8px}.mc-tfila.dos .go{display:none}.mc-tfila.dos .ic{width:22px;height:22px}' +
        '.mc-tfila.dos .tt{font-size:15px;flex-direction:column;gap:3px}.mc-tfila.dos .tt small{font-size:11.5px;line-height:1.2}}' +
        '@media (max-width:380px){.mc-tfila.dos .ic{display:none}.mc-tfila.dos .tt{font-size:14px}}';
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
    el.innerHTML = '<svg class="ic" viewBox="0 0 100 100" aria-hidden="true"><path d="M24 4h56a8 8 0 0 1 8 8v66a8 8 0 0 1-8 8H76V12H24z" opacity=".55"/><path fill-rule="evenodd" d="M18 12h52a8 8 0 0 1 8 8v68a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8zm34 0v28l7-6 7 6V12zM26 81h9V63l14 18h9V51h-9v18L35 51h-9zm1-34c3-6 8-6 12-3.5s7 3 10-1l4 3.5c-3 6-8 6-12 3.5s-7-3-10 1z"/></svg>' +
      '<div class="mid"><div class="tt">Vocabulario</div><div class="sub">' + v[2] + '</div></div>' + FLECHA;
    poner(el, false);
  }
})();
