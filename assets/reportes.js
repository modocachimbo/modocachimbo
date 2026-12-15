/* =========================================================
   Modo Cachimbo · Reporte de errores en claves
   - Botón "¿Error en la clave?" en cada pregunta (modo estudio)
   - Ventana para reportar: se guarda en el panel y ofrece WhatsApp
   Requiere: assets/mc-config.js y window.MC_TEMA (lo define tema.html)
   ========================================================= */
(function () {
  var CFG = window.MC_CONFIG || {};
  var WA = CFG.WHATSAPP || '51917797543';
  var LETRAS = ['A', 'B', 'C', 'D', 'E'];

  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.62 15.03L2 22l5.1-1.34A10 10 0 1 0 12 2zm0 18.1a8.07 8.07 0 0 1-4.13-1.13l-.3-.18-3.03.8.81-2.95-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.44-6.07c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.78.95-.14.16-.29.18-.53.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.11-.49.11-.11.24-.29.36-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42-.14-.01-.3-.01-.46-.01a.9.9 0 0 0-.65.3c-.22.24-.85.83-.85 2.03s.87 2.36 1 2.52c.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z"/></svg>';
  var FLAG_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>';
  var CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

  /* ---------- Estilos ---------- */
  var css = `
  .rep-row { display: flex; justify-content: flex-end; margin-top: 10px; padding-top: 10px; border-top: 1px dashed #272041; }
  .rep-btn {
    display: inline-flex; align-items: center; gap: 6px;
    background: none; border: 1px solid transparent; border-radius: 9px;
    color: #6a6a6a; font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600;
    padding: 6px 10px; cursor: pointer; transition: color .15s, border-color .15s, background .15s;
  }
  .rep-btn svg { width: 13px; height: 13px; }
  .rep-btn:hover { color: #FBBF24; border-color: rgba(251,191,36,0.3); background: rgba(251,191,36,0.06); }
  .rep-btn.done { color: #25D366; pointer-events: none; }

  .qcard.rep-highlight { border-color: #FBBF24; box-shadow: 0 0 0 3px rgba(251,191,36,0.15); transition: box-shadow .3s, border-color .3s; }

  /* Ventana de reporte */
  body.rep-open { overflow: hidden; }
  .rep-overlay {
    position: fixed; inset: 0; z-index: 120;
    display: flex; align-items: center; justify-content: center; padding: 20px;
    background: rgba(0,0,0,0.72); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
    animation: repFade .2s ease;
  }
  .rep-card {
    position: relative; width: 100%; max-width: 480px; max-height: calc(100vh - 40px); overflow-y: auto;
    background: linear-gradient(160deg, #221C3B 0%, #151127 60%);
    border: 1px solid #302950; border-radius: 24px; padding: 30px 28px 24px;
    box-shadow: 0 30px 80px rgba(0,0,0,0.6);
    font-family: 'Inter', sans-serif; color: #f2f2f2;
    animation: repPop .3s cubic-bezier(.2,.9,.3,1.2);
  }
  .rep-card::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 4px; background: linear-gradient(90deg, #FBBF24, #C6E000); }
  .rep-x { position: absolute; top: 14px; right: 14px; width: 32px; height: 32px; border-radius: 9px; border: 1px solid #2C2549; background: none; color: #8a8a8a; cursor: pointer; font-size: 15px; }
  .rep-x:hover { color: #fff; border-color: #444; }
  .rep-tag { font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #FBBF24; font-weight: 700; }
  .rep-card h3 { font-family: 'Sora', sans-serif; font-weight: 800; font-size: 22px; margin: 8px 0 6px; }
  .rep-sub { font-size: 13.5px; color: #9a9a9a; line-height: 1.55; }
  .rep-info { margin: 18px 0; background: #110D20; border: 1px solid #292245; border-radius: 14px; padding: 14px 16px; font-size: 13px; line-height: 1.55; }
  .rep-info .meta { color: #C6E000; font-weight: 700; font-size: 11.5px; letter-spacing: .5px; text-transform: uppercase; margin-bottom: 6px; }
  .rep-info .q { color: #cfcfcf; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .rep-info .marcada { margin-top: 10px; color: #9a9a9a; }
  .rep-info .q.rica, .rep-izq .rep-info .q.rica { display: block; -webkit-line-clamp: unset; overflow: auto; max-height: 46vh; overflow-wrap: anywhere; }
  .rep-info .q.rica .mcq-tabla, .rep-info .q.rica table { font-size: 12.5px; margin: 8px auto; }
  .rep-info .q.rica img, .rep-info .q.rica svg { max-width: 100%; height: auto; }
  .rep-info .marcada b { color: #f5ffcc; }
  .rep-label { display: block; font-size: 13px; font-weight: 600; margin: 16px 0 10px; }
  .rep-label span { color: #6a6a6a; font-weight: 500; }
  .rep-letters { display: flex; gap: 8px; flex-wrap: wrap; }
  .rep-letter {
    min-width: 44px; height: 44px; padding: 0 12px; border-radius: 12px; border: 1px solid #2F284E; background: #1D1834;
    color: #d0d0d0; font-family: 'Sora', sans-serif; font-weight: 800; font-size: 15px; cursor: pointer; transition: all .12s;
  }
  .rep-letter.nose { font-family: 'Inter', sans-serif; font-size: 12.5px; font-weight: 600; }
  .rep-letter:hover { border-color: #FBBF24; }
  .rep-letter.sel { background: #FBBF24; border-color: #FBBF24; color: #111; }
  .rep-letter:disabled { opacity: .3; cursor: not-allowed; }
  .rep-text {
    width: 100%; min-height: 80px; resize: vertical; border-radius: 12px; border: 1px solid #2F284E; background: #110D20;
    color: #f2f2f2; font-family: 'Inter', sans-serif; font-size: 13.5px; padding: 12px 14px; line-height: 1.5;
  }
  .rep-text:focus { outline: none; border-color: #C6E000; }
  .rep-count { text-align: right; font-size: 11px; color: #555; margin-top: 4px; }
  .rep-send {
    margin-top: 18px; width: 100%; border: none; border-radius: 14px; padding: 15px; cursor: pointer;
    background: #C6E000; color: #0e0e0e; font-family: 'Inter', sans-serif; font-weight: 700; font-size: 15px;
    display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .rep-send:disabled { opacity: .6; cursor: wait; }
  .rep-wa {
    margin-top: 10px; width: 100%; border-radius: 14px; padding: 14px; text-decoration: none;
    background: rgba(37,211,102,0.1); color: #25D366; border: 1px solid rgba(37,211,102,0.25);
    font-weight: 700; font-size: 14px; display: flex; align-items: center; justify-content: center; gap: 8px;
  }
  .rep-wa svg { width: 18px; height: 18px; }
  .rep-wa:hover { background: rgba(37,211,102,0.16); }
  .rep-ok { text-align: center; padding: 8px 0 0; }
  .rep-ok .ico { width: 70px; height: 70px; border-radius: 20px; margin: 4px auto 16px; display: flex; align-items: center; justify-content: center; background: rgba(198,224,0,0.12); border: 1px solid rgba(198,224,0,0.3); color: #C6E000; }
  .rep-ok .ico.warn { background: rgba(251,191,36,0.12); border-color: rgba(251,191,36,0.3); color: #FBBF24; }
  .rep-ok .ico svg { width: 34px; height: 34px; }
  .rep-close2 { margin-top: 10px; width: 100%; background: none; border: 1px solid #2F284E; color: #9a9a9a; border-radius: 14px; padding: 13px; font-weight: 600; font-size: 14px; cursor: pointer; font-family: 'Inter', sans-serif; }
  .rep-close2:hover { color: #fff; border-color: #444; }
  .rep-spin { width: 16px; height: 16px; border: 2px solid rgba(0,0,0,.25); border-top-color: #151127; border-radius: 50%; animation: repSpin .7s linear infinite; }
  @keyframes repSpin { to { transform: rotate(360deg); } }
  @keyframes repFade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes repPop { from { opacity: 0; transform: translateY(14px) scale(.95); } to { opacity: 1; transform: none; } }
  @media (max-width: 480px) { .rep-card { padding: 26px 20px 20px; border-radius: 20px; } }
  /* Estilo grueso tipo Duolingo: botones con borde inferior que se hunden al tocarlos */
  .rep-btn, .rep-letter, .rep-send, .rep-wa, .rep-close2, .rep-x { transition: transform .08s ease, box-shadow .08s ease, border-color .15s; -webkit-tap-highlight-color: transparent; }
  .rep-btn { border: 2px solid rgba(251,191,36,.35) !important; border-bottom-width: 4px !important; border-radius: 12px !important; color: #FBBF24 !important;
    background: rgba(251,191,36,.06) !important; font-family: Nunito, Inter, sans-serif !important; font-weight: 800 !important; }
  .rep-btn:active, .rep-letter:not(:disabled):active, .rep-close2:active, .rep-x:active { transform: translateY(2px); border-bottom-width: 2px !important; margin-bottom: 2px; }
  .rep-btn.done { color: #25D366 !important; border-color: rgba(37,211,102,.35) !important; background: rgba(37,211,102,.08) !important; }
  .rep-card { border-width: 2px; border-bottom-width: 6px; }
  .rep-x { border: 2px solid #322B52; border-bottom-width: 4px; border-radius: 11px; background: #1F1936; }
  .rep-info { border: 2px solid #2C2549; border-radius: 16px; }
  .rep-label { font-family: Nunito, Inter, sans-serif; font-weight: 800; font-size: 14px; }
  .rep-letter { border: 2px solid #322B52 !important; border-bottom-width: 4px !important; border-radius: 13px !important; background: #1F1936 !important;
    font-family: Nunito, Inter, sans-serif !important; font-weight: 900 !important; }
  .rep-letter.nose { font-weight: 800 !important; }
  .rep-letter.sel { background: #FBBF24 !important; border-color: #FBBF24 !important; border-bottom-color: #b8860b !important; color: #2a1d00 !important; }
  .rep-letter:disabled { border-style: dashed !important; border-bottom-width: 2px !important; }
  .rep-text { border: 2px solid #322B52 !important; border-bottom-width: 4px !important; border-radius: 14px !important; background: #1A1630 !important; }
  .rep-text:focus { border-color: #C6E000 !important; }
  .rep-send { border: 2px solid #C6E000 !important; border-radius: 16px !important; box-shadow: 0 5px 0 #8fa300; margin-bottom: 5px; color: #2b3300 !important;
    font-family: Nunito, Inter, sans-serif !important; font-weight: 900 !important; text-transform: uppercase; letter-spacing: .7px; }
  .rep-send:not(:disabled):active { transform: translateY(5px); box-shadow: 0 0 0 transparent; }
  .rep-wa { border-width: 2px !important; border-bottom-width: 4px !important; border-radius: 16px !important; font-family: Nunito, Inter, sans-serif !important; font-weight: 900 !important; }
  .rep-close2 { border: 2px solid #322B52; border-bottom-width: 4px; background: #1F1936; font-family: Nunito, Inter, sans-serif; font-weight: 800; }
  /* Sin barra de desplazamiento visible (sigue bajando con el dedo o la rueda) */
  .rep-card { scrollbar-width: none; -ms-overflow-style: none; }
  .rep-card::-webkit-scrollbar { display: none; }
  /* PC y tablet echada: ventana ancha en dos columnas (pregunta | tu respuesta) para que entre en una sola pantalla */
  @media (min-width: 860px) {
    .rep-card { max-width: 860px; padding: 30px 32px 26px; }
    .rep-body:has(.rep-izq) { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); column-gap: 28px; align-items: start; }
    .rep-izq .rep-info { margin-bottom: 0; }
    .rep-izq .rep-info .q { -webkit-line-clamp: 7; }
    .rep-der { padding-top: 34px; }
    .rep-der .rep-label:first-child { margin-top: 0; }
    .rep-der .rep-text { min-height: 110px; }
    .rep-card .rep-ok { max-width: 440px; margin: 0 auto; }
  }
  /* Modo claro (paleta oficial): blanco, verde hoja, amarillo para la letra elegida */
  html[data-modo="claro"] .rep-overlay { background: rgba(19,50,44,.45); }
  html[data-modo="claro"] .rep-card { background: #FFFFFF; border-color: #E2E4E8; border-bottom-color: #CBD0D6; color: #13322C; box-shadow: 0 30px 80px rgba(19,50,44,.25); }
  html[data-modo="claro"] .rep-card::before { background: linear-gradient(90deg, #FFCD00, #16A82B); }
  html[data-modo="claro"] .rep-x { background: #FFFFFF; border-color: #E2E4E8; border-bottom-color: #CBD0D6; color: #5B6B67; }
  html[data-modo="claro"] .rep-x:hover { color: #13322C; border-color: #CBD0D6; }
  html[data-modo="claro"] .rep-tag { color: #A65400; }
  html[data-modo="claro"] .rep-card h3 { color: #13322C; }
  html[data-modo="claro"] .rep-sub, html[data-modo="claro"] .rep-info .marcada { color: #5B6B67; }
  html[data-modo="claro"] .rep-info { background: #F3F4F6; border-color: #E2E4E8; }
  html[data-modo="claro"] .rep-info .meta { color: #0F7A1F; }
  html[data-modo="claro"] .rep-info .q { color: #3D4F4A; }
  html[data-modo="claro"] .rep-info .marcada b { color: #13322C; }
  html[data-modo="claro"] .rep-label { color: #13322C; }
  html[data-modo="claro"] .rep-label span { color: #5B6B67; }
  html[data-modo="claro"] .rep-letter { background: #FFFFFF !important; border-color: #E2E4E8 !important; border-bottom-color: #CBD0D6 !important; color: #13322C !important; }
  html[data-modo="claro"] .rep-letter:not(:disabled):hover { border-color: #FFCD00 !important; border-bottom-color: #D9AE00 !important; }
  html[data-modo="claro"] .rep-letter.sel { background: #FFCD00 !important; border-color: #FFCD00 !important; border-bottom-color: #D9AE00 !important; color: #13322C !important; }
  html[data-modo="claro"] .rep-letter:disabled { background: #F3F4F6 !important; color: #A3ADAA !important; opacity: 1; }
  html[data-modo="claro"] .rep-text { background: #FFFFFF !important; border-color: #E2E4E8 !important; border-bottom-color: #CBD0D6 !important; color: #13322C; }
  html[data-modo="claro"] .rep-text::placeholder { color: #A3ADAA; }
  html[data-modo="claro"] .rep-text:focus { border-color: #16A82B !important; }
  html[data-modo="claro"] .rep-count { color: #5B6B67; }
  html[data-modo="claro"] .rep-send { background: #16A82B; border-color: #16A82B !important; color: #FFFFFF !important; box-shadow: 0 5px 0 #0F7A1F; }
  html[data-modo="claro"] .rep-spin { border-color: rgba(255,255,255,.35); border-top-color: #FFFFFF; }
  html[data-modo="claro"] .rep-wa { background: rgba(22,168,43,.08); color: #0F7A1F; border-color: rgba(22,168,43,.35) !important; }
  html[data-modo="claro"] .rep-close2 { background: #FFFFFF; border-color: #E2E4E8; border-bottom-color: #CBD0D6; color: #3D4F4A; }
  html[data-modo="claro"] .rep-ok .ico { background: rgba(22,168,43,.1); border-color: rgba(22,168,43,.35); color: #16A82B; }
  html[data-modo="claro"] .rep-ok .ico.warn { background: #FFF8D6; border-color: #FFCD00; color: #A65400; }
  `;
  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  /* ---------- Utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function limpio(s) { // quita marcas *cursiva*, **negrita**, <u>, $...$ para mensajes
    if (window.MCPregunta && MCPregunta.sinLectura) s = MCPregunta.sinLectura(s); // sin la lectura compartida
    return String(s || '').replace(/<\/?(u|i|b|em|strong|sub|sup)>/gi, '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\*(.+?)\*/g, '$1').replace(/\s+/g, ' ').trim();
  }
  function corto(s, n) { s = limpio(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function waLink(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }
  function temaUrl(n) {
    return location.origin + location.pathname + location.search + (n ? '#q' + n : '');
  }

  // Igual que el panel: primero POST normal (sin cookies de Google, que con
  // varias cuentas abiertas hacen fallar a Apps Script); si no se puede, JSONP.
  function enviar(url, datos) {
    if (!window.fetch) return jsonp(url, datos);
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 30000);
    return fetch(url, { method: 'POST', body: JSON.stringify(datos), credentials: 'omit', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) { clearTimeout(t); return j; }, function () { clearTimeout(t); return jsonp(url, datos); });
  }

  function jsonp(url, params) {
    return new Promise(function (resolve, reject) {
      var cb = 'mc_rep_' + Math.random().toString(36).slice(2);
      var s = document.createElement('script');
      var t;
      function cleanup() { clearTimeout(t); try { delete window[cb]; } catch (e) { window[cb] = undefined; } if (s.parentNode) s.parentNode.removeChild(s); }
      window[cb] = function (data) { resolve(data); cleanup(); };
      s.onerror = function () { reject(new Error('jsonp')); cleanup(); };
      t = setTimeout(function () { reject(new Error('timeout')); cleanup(); }, 25000);
      var q = Object.keys(params).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
      s.src = url + (url.indexOf('?') === -1 ? '?' : '&') + q + '&callback=' + cb;
      document.body.appendChild(s);
    });
  }

  function info() { return window.MC_TEMA || null; }

  /* ---------- Ventana de reporte ---------- */
  var overlay = null;
  // Sonidos (assets/sonido.js), solo si la página lo carga
  function son(n) { try { if (window.MCSonido && MCSonido[n]) MCSonido[n](); } catch (e) {} }

  function cerrar() {
    if (!overlay) return;
    overlay.remove(); overlay = null;
    document.body.classList.remove('rep-open');
  }

  // La pregunta del reporte se ve igual que en el modo estudio: tablas, fórmulas y gráfico (assets/pregunta.js)
  function pintarPregunta(info, q) {
    var caja = info && info.querySelector('.q');
    if (!caja || !window.MCPregunta || !MCPregunta.armar) return;
    try {
      var texto = MCPregunta.sinLectura ? MCPregunta.sinLectura(q.text) : q.text;
      caja.innerHTML = MCPregunta.armar(texto, { lecPos: q.lecPos }).html + (q.graphic ? '<div class="q-graphic">' + q.graphic + '</div>' : '');
      caja.classList.add('rica');
      // El color del área de la tarjeta de donde se abrió (tablas modelo B1)
      var card = document.activeElement && document.activeElement.closest && document.activeElement.closest('.qcard');
      var c = card && getComputedStyle(card).getPropertyValue('--mcq-c').trim();
      if (c) info.style.setProperty('--mcq-c', c);
    } catch (e) { caja.textContent = limpio(q.text); caja.classList.remove('rica'); return; }
    try { if (window.renderMathInElement) renderMathInElement(info, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); } catch (e) {}
  }

  function abrirReporte(idx) {
    var T = info();
    if (!T || !T.questions || !T.questions[idx]) return;
    var q = T.questions[idx];
    var n = idx + 1;
    // En los exámenes la pregunta lleva su número del examen (41, 42…); n sigue siendo su lugar en el archivo, para el panel
    var nVer = T.examen ? (q.num || n) : n;
    var donde = T.examen ? T.curso + ' · ' + T.year + ' · Pregunta ' + nVer : T.curso + ' · ' + T.year + ' · Tema ' + T.num + ' · Pregunta ' + n;
    var ok = q.options && q.options[q.correct];
    var abierta = !!(q.abierta && q.respuestas && q.respuestas.length);
    var marcada = abierta ? q.respuestas.map(limpio).join(' / ') : ok ? ok.letter + ') ' + limpio(ok.text) : '—';
    var letras = (q.options || []).map(function (o) { return o.letter; });
    if (!letras.length) letras = LETRAS;

    cerrar();
    overlay = document.createElement('div');
    overlay.className = 'rep-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML =
      '<div class="rep-card">' +
        '<button class="rep-x" type="button" aria-label="Cerrar">✕</button>' +
        '<div class="rep-body">' +
          '<div class="rep-izq">' +
          '<div class="rep-tag">Reportar error</div>' +
          '<h3>¿Encontraste un error?</h3>' +
          '<p class="rep-sub">Avísale al admin para que actualice la clave. ¡Gracias por ayudar a que Modo Cachimbo mejore!</p>' +
          '<div class="rep-info">' +
            '<div class="meta">' + esc(donde) + '</div>' +
            '<div class="q">' + esc(limpio(q.text)) + '</div>' +
            '<div class="marcada">' + (abierta ? 'Respuesta marcada' : 'Clave marcada') + ': <b>' + esc(marcada) + '</b></div>' +
          '</div>' +
          '</div><div class="rep-der">' +
          (abierta ? '' : '<label class="rep-label">¿Cuál crees que es la correcta?</label>' +
          '<div class="rep-letters">' +
            letras.map(function (L, i) {
              return '<button type="button" class="rep-letter" data-l="' + esc(L) + '"' + (i === q.correct ? ' disabled title="Es la clave actual"' : '') + '>' + esc(L) + '</button>';
            }).join('') +
            '<button type="button" class="rep-letter nose" data-l="No sé">No estoy seguro</button>' +
          '</div>') +
          '<label class="rep-label">Comentario <span>(opcional)</span></label>' +
          '<textarea class="rep-text" maxlength="400" placeholder="' + (abierta ? 'Ej.: según el libro, la respuesta es … porque…' : 'Ej.: según el libro, la respuesta es C porque…') + '"></textarea>' +
          '<div class="rep-count">0/400</div>' +
          '<button type="button" class="rep-send">Enviar reporte</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    document.body.classList.add('rep-open');
    pintarPregunta(overlay.querySelector('.rep-info'), q);

    var sugerida = '';
    var body = overlay.querySelector('.rep-body');
    var txt = overlay.querySelector('.rep-text');
    var count = overlay.querySelector('.rep-count');
    var send = overlay.querySelector('.rep-send');

    overlay.querySelector('.rep-x').addEventListener('click', cerrar);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) cerrar(); });
    txt.addEventListener('input', function () { count.textContent = txt.value.length + '/400'; });
    overlay.querySelectorAll('.rep-letter').forEach(function (b) {
      b.addEventListener('click', function () {
        overlay.querySelectorAll('.rep-letter').forEach(function (x) { x.classList.remove('sel'); });
        b.classList.add('sel');
        son('seccion');
        sugerida = b.getAttribute('data-l');
      });
    });

    send.addEventListener('click', function () {
      son('toque');
      var comentario = txt.value.trim();
      var sugTexto = '';
      if (sugerida && sugerida !== 'No sé') {
        var o = (q.options || []).filter(function (x) { return x.letter === sugerida; })[0];
        sugTexto = sugerida + (o ? ') ' + limpio(o.text) : '');
      } else if (sugerida) sugTexto = 'No está seguro';

      var waMsg =
        'Hola! 👀 Encontré un posible error en una clave de Modo Cachimbo\n\n' +
        '📚 ' + (T.examen ? T.curso + ' · ' + T.year : T.curso + ' · ' + T.year + ' · Tema ' + T.num + (T.name ? ' (' + T.name + ')' : '')) + '\n' +
        '❓ Pregunta ' + nVer + ': "' + corto(q.text, 140) + '"\n' +
        '✅ Clave marcada: ' + marcada + '\n' +
        '💡 Creo que es: ' + (sugTexto || '—') +
        (comentario ? '\n📝 ' + comentario : '') +
        '\n\n🔗 ' + temaUrl(n);

      var datos = {
        action: 'reportar',
        curso: T.curso || '',
        carpeta: T.carpeta || '',
        anio: T.year || '',
        tema: T.num || '',
        temaNombre: T.name || '',
        pregunta: n,
        extracto: corto(q.text, 220),
        marcada: corto(marcada, 160),
        sugerida: corto(sugTexto, 160),
        comentario: comentario.slice(0, 400),
        url: temaUrl(n)
      };

      function marcarBoton() {
        var b = document.querySelector('.rep-btn[data-idx="' + idx + '"]');
        if (b) { b.classList.add('done'); b.innerHTML = CHECK_ICON + ' Reporte enviado'; }
      }

      function pantallaFinal(guardado) {
        body.innerHTML =
          '<div class="rep-ok">' +
            '<div class="ico' + (guardado ? '' : ' warn') + '">' + (guardado ? CHECK_ICON : WA_ICON) + '</div>' +
            '<div class="rep-tag">' + (guardado ? 'Reporte enviado' : 'Último paso') + '</div>' +
            '<h3>' + (guardado ? '¡Gracias por avisar!' : 'Envíalo por WhatsApp') + '</h3>' +
            '<p class="rep-sub">' + (guardado
              ? 'Tu reporte ya le llegó al admin. Si quieres, también puedes escribirle directo por WhatsApp.'
              : 'No pudimos guardar el reporte automáticamente. Envíalo por WhatsApp: el mensaje ya está listo.') + '</p>' +
            '<a class="rep-wa" target="_blank" rel="noopener noreferrer" href="' + esc(waLink(waMsg)) + '">' + WA_ICON + (guardado ? 'También avisar por WhatsApp' : 'Enviar por WhatsApp') + '</a>' +
            '<button type="button" class="rep-close2">Cerrar</button>' +
          '</div>';
        body.querySelector('.rep-close2').addEventListener('click', cerrar);
        if (guardado) { marcarBoton(); son('bien'); }
        else body.querySelector('.rep-wa').addEventListener('click', marcarBoton);
      }

      if (!CFG.REPORTES_URL) { pantallaFinal(false); return; }
      send.disabled = true;
      send.innerHTML = '<span class="rep-spin"></span> Enviando…';
      enviar(CFG.REPORTES_URL, datos)
        .then(function (r) {
          var ok = !!(r && r.ok);
          // Copia en la cuenta del alumno, para que vea el estado en Mi perfil (supabase/07-reportes.sql)
          try {
            if (ok && window.MCAuth && MCAuth.usuario()) {
              Promise.resolve(MCAuth.listo).then(function (c) {
                return c.rpc('crear_reporte', { p: { carpeta: datos.carpeta, anio: datos.anio, tema: datos.tema, pregunta: datos.pregunta, extracto: datos.extracto, sugerida: datos.sugerida } });
              }).catch(function () {});
            }
          } catch (e) { /* la copia del perfil nunca debe tapar el envío */ }
          pantallaFinal(ok);
        })
        .catch(function () { pantallaFinal(false); });
    });
  }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.rep-btn');
    if (b) { son('tema'); abrirReporte(parseInt(b.getAttribute('data-idx'), 10)); }
  });

  /* ---------- Cuando el tema terminó de cargar ---------- */
  function listo() {
    var h = location.hash.match(/^#q(\d+)$/);
    if (h) {
      var card = document.getElementById('q' + h[1]);
      if (card) {
        setTimeout(function () {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.classList.add('rep-highlight');
          setTimeout(function () { card.classList.remove('rep-highlight'); }, 2500);
        }, 150);
      }
    }
  }
  document.addEventListener('mc:tema-listo', listo);
})();
