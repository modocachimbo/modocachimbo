/* =========================================================
   Modo Cachimbo · Buzón de mensajes (estilo correo de juego)
   - Lo carga assets/auth.js cuando hay un alumno con sesión (no en el panel).
   - Pone un sobre con globito rojo junto a corazones, racha y XP (.mcu-user).
   - Ventana con dos pestañas: Avisos (lo que escribe el equipo en Panel → Buzón)
     y Sistema (regalos, compras y premios: llegan solos).
     PC y tablet: lista a la izquierda y mensaje a la derecha.
     Celular parado: lista y luego el mensaje en pantalla completa con «Volver».
   - Los alumnos solo leen. «Recoger» da el premio del mensaje; «Abrir» muestra
     el sobre de un regalo que ya está en su cuenta (assets/sobre.js).
   - Datos: supabase/202-buzon.sql (buzon_contar, buzon_mios, buzon_leer,
     buzon_recoger, buzon_borrar, buzon_anotar).
   - Otras partes de la web dejan premios aquí sin abrir nada en pantalla:
       (window.MC_BUZON_COLA = window.MC_BUZON_COLA || []).push(m); window.MCBuzon && MCBuzon.cola();
     m = null (solo volver a contar) o { titulo, cuerpo, de, adjuntos, origen }.
   ========================================================= */
(function () {
  if (window.MCBuzon || !window.MCAuth) return;
  var script = document.currentScript;
  var BASE = script && script.src ? script.src.replace(/assets\/buzon\.js(\?.*)?$/, '') : (MCAuth.base || './');
  var uid = (MCAuth.usuario() || {}).id || '';
  var K_N = 'mc_buzon_n_' + uid, K_L = 'mc_buzon_l_' + uid;
  var MAX = 50;
  var cuenta = leer(K_N) || { avisos: 0, sistema: 0, t: 0 };
  var lista = null, cargando = null, caja = null, tab = 'aviso', sel = null, enMovil = false;

  function leer(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rpc(n, a) {
    return MCAuth.listo.then(function (c) { return c.rpc(n, a || {}); }).then(function (r) { if (r.error) throw r.error; return r.data; });
  }

  /* ---------- Íconos ---------- */
  var I = {
    sobre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
    aviso: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10H4z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg>',
    sistema: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',
    regalo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M2.5 9h19v-.5a1 1 0 0 0-1-1h-17a1 1 0 0 0-1 1zM12 7.5v13"/><path d="M12 7.5S10.5 3 8 3.5 7 7.5 12 7.5zM12 7.5s1.5-4.5 4-4 1 4-4 4z"/></svg>',
    compra: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
    sobreA: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10 12 4l9 6v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19z"/><path d="M6.5 12.3V7.5h11v4.8"/><path d="M9 10h6"/><path d="m3.5 10.5 8.5 5.5 8.5-5.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
  };
  // Íconos de la lista: sobre cerrado (sin abrir) o abierto (leído); con regalo lleva un paquetito.
  // El color sale de currentColor: lima sin abrir, plomo leído, oscuro en la fila elegida.
  var SOBRE_C = '<path d="M4 11.5 24 4l20 7.5V38a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M4.5 12.5 24 26l19.5-13.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M4.5 39 19 26.5M43.5 39 29 26.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>';
  var SOBRE_A = '<path d="M4 20 24 7l20 13v18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="currentColor" fill-opacity=".14" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M10 25V14h28v11" fill="#13102a" fill-opacity=".55" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M15 18.5h18M15 23h12" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 21 24 33l19.5-12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>';
  var MONO = '<g transform="translate(25 22)"><rect x="2" y="9" width="20" height="14" rx="2" fill="#FFC800" stroke="#7a4f00" stroke-width="1.6"/><rect x="0" y="5" width="24" height="6" rx="1.5" fill="#FFD84D" stroke="#7a4f00" stroke-width="1.6"/><rect x="10" y="5" width="4" height="18" fill="#FF4B5E"/><path d="M12 5S9.5.5 7 1.2 6 5 12 5zM12 5s2.5-4.5 5-3.8S18 5 12 5z" fill="#FF4B5E" stroke="#8a1020" stroke-width="1.3" stroke-linejoin="round"/></g>';
  function icoLista(m) {
    return '<svg viewBox="0 0 50 48" aria-hidden="true">' + (m.leido ? SOBRE_A : SOBRE_C) + (trae(m).length && (m.clase !== 'compra' || esPlan(m)) ? MONO : '') + '</svg>';
  }
  var I_RELOJ = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="3" fill="currentColor"/><path d="M8 4.2V8h3" fill="none" stroke="#13102a" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var I_CLIP = '<svg viewBox="0 0 40 90" aria-hidden="true"><path d="M27 20V68a9 9 0 0 1-18 0V14a6 6 0 0 1 12 0v50a3 3 0 0 1-6 0V22" fill="none" stroke="#9A95AE" stroke-width="3.4" stroke-linecap="round"/></svg>';
  var PREMIO = {
    xp: { nom: 'XP', c: '#FFC800', ic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2 4 13.5h7L9.5 22 20 9.5h-7z" fill="#FFC800" stroke="#B07800" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
    rayos: { nom: 'rayos', c: '#2FA8FF', ic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2 4 13.5h7L9.5 22 20 9.5h-7z" fill="#2FA8FF" stroke="#0E4BB0" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
    corazones: { nom: 'corazones', c: '#FF4B5E', ic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z" fill="#FF4B5E" stroke="#A3122A" stroke-width="1.2"/></svg>' },
    infinito: { nom: 'corazones ∞', c: '#FF4B5E', ic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z" fill="#FF4B5E" stroke="#A3122A" stroke-width="1.2"/></svg>' },
    diamantes: { nom: 'diamantes', c: '#D07BFF', ic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9z" fill="#C64DF0" stroke="#6A1A8A" stroke-width="1.2" stroke-linejoin="round"/><path d="M2 9h20M9 3 7.5 9 12 21M15 3l1.5 6L12 21" fill="none" stroke="#F1C6FF" stroke-width="1" opacity=".7"/></svg>' },
    ticket: { nom: 'tickets', c: '#C6E000', ic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" fill="#C6E000" stroke="#5E7000" stroke-width="1.2"/></svg>' },
    racha: { nom: 'días de racha', c: '#FF9600', ic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2s6 5 6 11a6 6 0 0 1-12 0c0-3 2-5 2-5s0 3 2 3c0-4 2-9 2-9z" fill="#FF9600" stroke="#A04A00" stroke-width="1.2"/></svg>' },
    plan: { nom: 'plan', c: '#C6E000', ic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18 2 7l5.5 4L12 4l4.5 7L22 7l-1 11z" fill="#C6E000" stroke="#5E7000" stroke-width="1.2" stroke-linejoin="round"/><path d="M3 21h18" stroke="#C6E000" stroke-width="2.2" stroke-linecap="round"/></svg>' },
    item: { nom: 'ítem', c: '#1CB0F6', ic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="#1CB0F6" stroke="#0A5A80" stroke-width="1.2"/><path d="m8 12 3 3 5-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' }
  };
  var I_WSP = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.6 3 15.6c0 2.5.8 4.9 2.1 6.9L3.6 29l6.7-1.7c1.7.9 3.7 1.4 5.7 1.4 7.2 0 13-5.6 13-12.6S23.2 3 16 3zm0 23.2c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4 1 1-3.8-.2-.4c-1-1.6-1.6-3.5-1.6-5.4 0-5.8 4.6-10.4 10.3-10.4s10.3 4.6 10.3 10.4S21.7 26.2 16 26.2zm5.7-7.8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.4 8.4 0 0 1-4.2-3.6c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.5 6.5 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 4.9c2.1.9 2.9 1 4 .8.6-.1 1.8-.8 2.1-1.5s.3-1.4.2-1.5-.3-.2-.6-.3z"/></svg>';
  // Pase de plan (Amatista = Un área, Leyenda = Total): tarjeta premium con chip (diseño elegido por Liseth, C2)
  function pase(plan) {
    var am = plan === 'area', k = am ? 'mcpA' : 'mcpL';
    var fondo = am ? '<stop offset="0" stop-color="#7B3BE0"/><stop offset=".55" stop-color="#4A1A8F"/><stop offset="1" stop-color="#22093F"/>' : '<stop offset="0" stop-color="#2a2a22"/><stop offset=".55" stop-color="#121210"/><stop offset="1" stop-color="#050505"/>';
    var borde = am ? '#D7A6FF' : 'url(#' + k + 'o)', dibujo = am
      ? '<path d="M90 40 99 49 90 63 81 49Z" fill="none" stroke="#F0D2FF" stroke-width="2" stroke-linejoin="round"/><path d="M81 49h18M90 40v23" stroke="#F0D2FF" stroke-width="1" stroke-opacity=".7"/>'
      : '<path d="M80 58 78 42l6 5 6-8 6 8 6-5-2 16z" fill="none" stroke="url(#' + k + 'o)" stroke-width="2" stroke-linejoin="round"/><path d="M80 62h20" stroke="url(#' + k + 'o)" stroke-width="2" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="' + k + 'f" x1="0" y1="0" x2="1" y2="1">' + fondo + '</linearGradient>' +
      '<linearGradient id="' + k + 'o" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C6E000"/><stop offset="1" stop-color="#FFC800"/></linearGradient>' +
      '<linearGradient id="' + k + 'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A0"/><stop offset="1" stop-color="#C08400"/></linearGradient>' +
      '<clipPath id="' + k + 'k"><rect x="10" y="30" width="100" height="64" rx="9"/></clipPath></defs><g transform="rotate(-10 60 62)">' +
      '<rect x="10" y="34" width="100" height="64" rx="9" fill="#000" opacity=".35"/><rect x="10" y="30" width="100" height="64" rx="9" fill="url(#' + k + 'f)"/>' +
      '<g clip-path="url(#' + k + 'k)" fill="none" stroke="' + (am ? '#fff' : '#C6E000') + '" stroke-opacity="' + (am ? '.08' : '.1') + '" stroke-width="1"><circle cx="96" cy="40" r="20"/><circle cx="96" cy="40" r="30"/><circle cx="96" cy="40" r="40"/></g>' +
      '<rect x="10.75" y="30.75" width="98.5" height="62.5" rx="8.5" fill="none" stroke="' + borde + '" stroke-opacity="' + (am ? '.55' : '1') + '" stroke-width="1.5"/>' +
      '<rect x="20" y="44" width="16" height="12" rx="2.5" fill="url(#' + k + 'c)"/><path d="M20 50h16M28 44v12" stroke="#8a5a00" stroke-width=".8"/>' + dibujo +
      '<text x="20" y="80" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="12" letter-spacing="2.4" fill="' + (am ? '#fff' : '#E4FF3A') + '">' + (am ? 'AMATISTA' : 'LEYENDA') + '</text>' +
      '<text x="20" y="88" font-family="Nunito,sans-serif" font-weight="800" font-size="5.5" letter-spacing="1.2" fill="' + (am ? '#D7A6FF' : '#FFC800') + '">' + (am ? 'PLAN UN ÁREA' : 'PLAN TOTAL') + '</text></g></svg>';
  }
  function fichaPremio(p) {
    var P = PREMIO[p.tipo] || PREMIO.item;
    if (p.tipo === 'item') return '<span class="mcb-fi">' + P.ic + '<b>' + esc(nombreItem(p.id)) + '</b></span>';
    if (p.tipo === 'infinito') { var h = +p.cantidad || 0; return '<span class="mcb-fi">' + P.ic + '<b>∞ ' + (h % 24 ? h + ' h' : h / 24 + (h === 24 ? ' día' : ' días')) + '</b></span>'; }
    return '<span class="mcb-fi" style="--pc:' + P.c + '">' + P.ic + '<b>+' + (+p.cantidad || 0).toLocaleString('es-PE') + '</b><small>' + P.nom + '</small></span>';
  }
  function ficha(p, ya, grande) {
    var P = PREMIO[p.tipo] || PREMIO.item, cant;
    if (p.tipo === 'item') cant = '';
    else if (p.tipo === 'plan') cant = (+p.cantidad || 0) + ' días';
    else if (p.tipo === 'infinito') { var h = +p.cantidad || 0; cant = '∞ ' + (h % 24 ? h + ' h' : h / 24 + ' d'); }
    else cant = 'x' + (+p.cantidad || 0).toLocaleString('es-PE');
    var nom = p.tipo === 'item' ? nombreItem(p.id) : p.tipo === 'plan' ? (p.nombre || 'Tu plan') : P.nom;
    // Ítem de Mi colección (foto, banner, marco, skin…): su dibujo de verdad si la colección está cargada
    var C = window.MCColeccion, x = p.tipo === 'item' && C && C.item ? C.item(p.id) : null, esPase = p.tipo === 'plan' && (p.plan === 'area' || p.plan === 'total'), art = esPase ? pase(p.plan) : P.ic;
    if (x && C.dibujo) { try { if (C.css) C.css(); art = '<span class="mcb-fc-art"><span class="mcc-dib">' + C.dibujo(x) + '</span></span>'; } catch (e) {} }
    if (esPase) P = { c: p.plan === 'area' ? '#CE82FF' : '#C6E000' };
    return '<span class="mcb-fc' + (ya ? ' ya' : '') + (grande ? ' gr' : '') + (x ? ' it' : '') + (esPase ? ' pase' : '') + '" style="--pc:' + P.c + '" title="' + esc(cant ? cant.replace(/^x/, '') + ' ' + nom : nom) + '">' + art +
      (cant ? '<b>' + cant + '</b>' : '') + (grande || p.tipo === 'item' || p.tipo === 'plan' ? '<small>' + esc(nom) + '</small>' : '') + (ya ? '<em>Obtenido</em>' : '') + '</span>';
  }
  function nombreItem(id) {
    var C = window.MCColeccion, x = C && C.item ? C.item(id) : null;
    return x && x.nom ? x.nom : 'Ítem de colección';
  }
  // Lo que trae un mensaje: su premio por recoger o lo que ya se entregó
  function trae(m) { return m.premio ? [m.premio] : (m.adjuntos || []); }
  function pendiente(m) { return !m.recogido && (m.premio || (m.adjuntos && m.adjuntos.length)); }

  // Todo mensaje dura 30 días (supabase/203-correo-vence.sql); el premio sin reclamar se pierde al vencer
  function quedan(m) {
    var v = m.vence ? new Date(m.vence).getTime() : new Date(m.creado).getTime() + 30 * 864e5;
    return Math.max(0, Math.ceil((v - Date.now()) / 864e5));
  }
  function venceTxt(m) { var d = quedan(m); return d <= 1 ? 'Vence hoy' : 'Vence en ' + d + ' días'; }
  // Un plan comprado no vence: espera hasta que el alumno lo active (supabase/205-yape-plan-por-correo.sql)
  function esPlan(m) { return !!(m.premio && m.premio.tipo === 'plan'); }
  function hace(f) {
    var s = Math.max(0, (Date.now() - new Date(f).getTime()) / 1000);
    if (s < 60) return 'Ahora';
    if (s < 3600) return 'Hace ' + Math.floor(s / 60) + ' min';
    if (s < 86400) return 'Hace ' + Math.floor(s / 3600) + ' h';
    var d = Math.floor(s / 86400);
    return d === 1 ? 'Ayer' : 'Hace ' + d + ' días';
  }
  function apodo() {
    var p = (MCAuth.perfilVisto && MCAuth.perfilVisto()) || {};
    return String(p.apodo || p.nombre || 'cachimbo').trim().split(/\s+/)[0];
  }
  // Texto: párrafos, saltos de línea, enlaces y {nombre}
  function texto(t) {
    t = esc(String(t || '').replace(/\{nombre\}/gi, apodo()));
    t = t.replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)»"'])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
    return t.split(/\n{2,}/).map(function (p) { return p.trim() ? '<p>' + p.replace(/\n/g, '<br>') + '</p>' : ''; }).join('');
  }

  /* ---------- Estilos ---------- */
  function css() {
    if (document.getElementById('mcb-css')) return;
    var st = document.createElement('style'); st.id = 'mcb-css';
    var D = '"Barlow Condensed","Arial Narrow",sans-serif', N = 'Nunito,system-ui,sans-serif';
    st.textContent =
      // El sobre de arriba: usa el formato de las píldoras de cada página (.mcz-pill)
      '.mcu-user .mcb-btn{--c:#C6E000;position:relative;order:3;display:inline-flex;align-items:center;justify-content:center;flex:none;cursor:pointer;color:#C6E000}' +
      '.mcu-user .mcb-btn>svg{position:static!important;width:28px!important;height:28px!important;margin:0!important;filter:none!important}' +
      'html .cab .mcu-user .mcz-pill.mcb-btn{padding:0 14px!important;width:auto!important;margin-left:8px}' +
      'html .cab .mcu-user .mcz-pill.mcb-btn::before{content:none;display:none}' +
      '.mcb-btn.sube>svg{animation:mcbSube .6s cubic-bezier(.3,1.6,.5,1) 2}' +
      '@keyframes mcbSube{0%,100%{transform:none}40%{transform:translateY(-5px) rotate(-8deg) scale(1.12)}70%{transform:rotate(5deg)}}' +
      '.mcb-n{position:absolute;top:-8px;right:-8px;z-index:2;min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:11px;background:#FF4B5E;border:2px solid #0c0a1c;color:#fff;font:900 12px/18px ' + N + ';text-align:center;letter-spacing:0;text-shadow:none;pointer-events:none}' +
      '.mcb-n[hidden]{display:none}' +
      // Ventana
      '.mcb[role="dialog"]{position:fixed;inset:0;z-index:9990;display:grid;place-items:center;padding:20px;font-family:' + N + ';color:#EEEAF7;-webkit-tap-highlight-color:transparent}' +
      '.mcb *{box-sizing:border-box}' +
      '.mcb-fondo{position:absolute;inset:0;background:rgba(6,4,16,.78);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);animation:mcbFade .2s ease-out}' +
      '@keyframes mcbFade{from{opacity:0}}@keyframes mcbIn{from{opacity:0;transform:translateY(14px) scale(.98)}}' +
      '.mcb-caja{position:relative;display:grid;grid-template-rows:auto 1fr auto;grid-template-columns:minmax(0,1fr);width:min(1180px,100%);height:min(720px,100%);background:#13102a;border:2px solid #2A2346;border-radius:18px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6);animation:mcbIn .25s cubic-bezier(.2,1,.4,1)}' +
      '.mcb-cab{display:flex;align-items:stretch;border-bottom:2px solid #2A2346;background:#100d24;min-height:68px}' +
      '.mcb-tabs{display:flex;align-items:stretch}' +
      '.mcb-tab{position:relative;display:flex;align-items:center;gap:12px;padding:0 44px 0 36px;margin-right:-14px;border:0;background:transparent;color:#A99FC8;font:italic 900 28px/1 ' + D + ';text-transform:uppercase;letter-spacing:.01em;cursor:pointer;clip-path:polygon(0 0,100% 0,calc(100% - 22px) 100%,0 100%)}' +
      '.mcb-tab+.mcb-tab{padding-left:48px;clip-path:polygon(22px 0,100% 0,calc(100% - 22px) 100%,0 100%)}' +
      '.mcb-tab svg{width:26px;height:26px;flex:none}' +
      '.mcb-tab:hover{color:#fff}' +
      '.mcb-tab.on{background:#C6E000;color:#141400}' +
      '.mcb-tab .mcb-n{position:static;border:0;min-width:24px;height:24px;line-height:24px;border-radius:12px;font-size:13px}' +
      '.mcb-tit{margin-left:auto;display:flex;align-items:center;gap:10px;padding:0 10px 0 20px;color:#fff;font:italic 900 32px/1 ' + D + ';text-transform:uppercase}' +
      '.mcb-tit svg{width:34px;height:34px;color:#C6E000}' +
      '.mcb-x{width:68px;flex:none;display:grid;place-items:center;border:0;background:transparent;color:#A99FC8;cursor:pointer}' +
      '.mcb-x svg{width:30px;height:30px}.mcb-x:hover{color:#fff}' +
      '.mcb-cuerpo{display:grid;grid-template-columns:minmax(280px,38%) 1fr;min-height:0}' +
      '.mcb-lado{display:flex;flex-direction:column;min-height:0;border-right:2px solid #2A2346;background:#120f27}' +
      '.mcb-lista{flex:1;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#2A2346 transparent}' +
      '.mcb-it{position:relative;display:flex;align-items:center;gap:16px;width:100%;padding:18px 22px 18px 26px;border:0;border-bottom:1px solid #221c3d;background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer}' +
      '.mcb-it:hover{background:#1a1533}' +
      '.mcb-it.on{background:linear-gradient(90deg,#2b2d12,#1c1a2a);box-shadow:inset 5px 0 0 #C6E000}' +
      '.mcb-it-tx{flex:1;min-width:0;display:grid;gap:5px}' +
      '.mcb-it-tx b{font:800 20px/1.2 ' + N + ';color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.mcb-it:not(.nuevo) .mcb-it-tx b{color:#D8D2EA;font-weight:700}' +
      '.mcb-it-tx small{font:600 15px/1.2 ' + N + ';color:#A99FC8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.mcb-it-tx small i{font-style:normal;font-weight:900;color:#FFC800}' +
      '.mcb-it-tx small i.ya{color:#7E7799;font-weight:700}' +
            '.mcb-cont{padding:14px;text-align:center;font:800 17px/1 ' + N + ';color:#7E7799;border-top:1px solid #221c3d}' +
      '.mcb-vacio{display:grid;place-items:center;align-content:center;gap:12px;height:100%;padding:30px;text-align:center;color:#A99FC8;font:700 17px/1.4 ' + N + '}' +
      '.mcb .mcb-vacio img{position:static;width:130px;height:130px;object-fit:contain}' +  // .mcb img también lo usa assets/buho/buho.css
      '.mcb-vacio b{margin-top:4px}.mcb-vacio span{max-width:340px}' +
      // Pestaña sin mensajes: una sola columna con el búho al centro
      '.mcb.sin-nada .mcb-cuerpo{grid-template-columns:minmax(0,1fr)}.mcb.sin-nada .mcb-ver{display:none}.mcb.sin-nada .mcb-lado{border-right:0}.mcb.sin-nada .mcb-pie .der{display:none}' +
      // PC: nada elegido a la derecha
      '.mcb-elige{display:grid;place-items:center;align-content:center;gap:12px;height:100%;color:#7E7799;font:800 18px/1.3 ' + N + ';text-align:center}.mcb-elige svg{width:64px;height:64px;color:#2E2752}' +
      '.mcb-vacio b{color:#fff;font:italic 900 26px/1 ' + D + ';text-transform:uppercase}' +
      // Mensaje
      '.mcb-ver{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:40px 52px;scrollbar-width:thin;scrollbar-color:#2A2346 transparent}' +
      '.mcb-volver{display:none;margin:0 0 18px;padding:0;border:0;background:none;color:#C6E000;font:900 19px/1 ' + N + ';cursor:pointer}' +
      '.mcb-ver h2{margin:0;padding-bottom:18px;border-bottom:2px solid #2A2346;font:italic 900 44px/1.02 ' + D + ';text-transform:uppercase;color:#fff;letter-spacing:.005em;overflow-wrap:anywhere}' +
      '.mcb-de{margin:18px 0 26px;font:600 17px/1.4 ' + N + ';color:#A99FC8}.mcb-de b{color:#C6E000;font-weight:800}' +
      '.mcb-tx{font:500 19px/1.6 ' + N + ';color:#E6E1F2;overflow-wrap:anywhere}' +
      '.mcb-tx p{margin:0 0 14px}.mcb-tx a{color:#7FD7FF;font-weight:800}' +
      '.mcb-ir{display:inline-flex;margin:6px 0 10px;padding:12px 20px;border-radius:10px;background:#2A2346;color:#fff;text-decoration:none;font:900 16px/1 ' + N + '}' +
      // position y pointer-events: el búho (buho.css) también usa la clase .mcb y deja sus <img> flotando encima del texto
      '.mcb .mcb-img{display:block;margin:0 0 18px}.mcb .mcb-img img{position:static;pointer-events:auto;display:block;width:100%;max-width:100%;height:auto;min-height:40px;border-radius:12px;background:rgba(120,110,150,.15)}' +
      '@media (max-width:699px){.mcb .mcb-img{margin-right:-24px}}' +
      '.mcb-vip{position:relative;display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:14px 0 10px;padding:14px;border-radius:14px;background:rgba(37,211,102,.12);border:1.5px solid rgba(37,211,102,.5)}' +
      '.mcb-vip>div{flex:1 1 170px;min-width:0}.mcb-vip b{display:block;font:900 17px/1.2 ' + N + '}.mcb-vip span{display:block;margin-top:3px;font:700 13px/1.4 ' + N + ';opacity:.85}' +
      '.mcb-vip a{flex:1 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 18px;border-radius:12px;background:#25D366;color:#06260f;text-decoration:none;font:900 16px/1 ' + N + ';box-shadow:0 4px 0 #149447}' +
      '.mcb-vip a svg{width:20px;height:20px;flex:none}' +
      // Celular: solo el botón, para que el mensaje se siga leyendo
      '@media (max-width:699px){.mcb-vip{margin:8px 0 6px;padding:0;border:0;background:none}.mcb-vip>div{display:none}.mcb-vip a{flex:1;min-width:0;padding:13px 10px}}' +
      '.mcb-sop{position:relative;margin:0 0 10px}.mcb-sop a{display:flex;align-items:center;justify-content:center;gap:8px;padding:10px 14px;border-radius:12px;border:1.5px solid rgba(19,120,60,.55);color:#0c5a2b;text-decoration:none;font:800 15px/1 ' + N + '}.mcb-sop svg{width:18px;height:18px;flex:none}' +
      '.mcb-premio{display:flex;flex-wrap:wrap;align-items:center;gap:14px 18px;margin-top:22px;padding:18px 22px;border:2px solid #8a6a12;border-radius:14px;background:linear-gradient(180deg,#2a2218,#221b24);max-width:640px}' +
      '.mcb-premio.ya{border-color:#2A2346;background:#17132c}' +
      '.mcb-premio>span{font:700 18px/1.2 ' + N + ';color:#fff}' +
      '.mcb-fis{display:flex;flex-wrap:wrap;gap:10px}' +
      '.mcb-fi{display:inline-flex;align-items:center;gap:6px;color:var(--pc,#FFC800)}' +
      '.mcb-fi svg{width:26px;height:26px;flex:none}.mcb-fi b{font:900 26px/1 ' + N + '}.mcb-fi small{font:800 15px/1 ' + N + ';color:#CFC8E6}' +
      '.mcb-premio .mcb-hecho{display:inline-flex;align-items:center;gap:6px;color:#9BE15D;font:900 16px/1 ' + N + '}.mcb-hecho svg{width:20px;height:20px}' +
      '.mcb-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:0 30px;border:2px solid #2E2752;border-radius:12px;background:#1b1736;color:#fff;font:italic 900 22px/1 ' + D + ';text-transform:uppercase;letter-spacing:.02em;cursor:pointer;white-space:nowrap}' +
      '.mcb-b:hover{background:#231d45}.mcb-b:active{transform:translateY(1px)}' +
      '.mcb-b.lima{background:#C6E000;border-color:#C6E000;color:#141400}.mcb-b.lima:hover{background:#d4ef14}' +
      '.mcb-b[disabled]{opacity:.4;cursor:default;transform:none}' +
      '.mcb-premio .mcb-b{min-height:50px;padding:0 28px}' +
      '.mcb-pie{display:flex;align-items:center;gap:16px;padding:16px 26px;border-top:2px solid #2A2346;background:#100d24}' +
      '.mcb-pie .der{margin-left:auto}.mcb-pie .izq{display:contents}' +
      '.mcb-aviso{position:absolute;left:50%;bottom:96px;transform:translateX(-50%);padding:12px 18px;border-radius:12px;background:#2A2346;color:#fff;font:800 15px/1.2 ' + N + ';box-shadow:0 10px 30px rgba(0,0,0,.5);animation:mcbIn .2s;z-index:3;white-space:nowrap}' +
      '.mcb-carga{display:grid;place-items:center;height:100%;color:#A99FC8;font:800 16px ' + N + '}' +
      // ===== Estilo correo de juego (v3) =====
      // Cuadradito rojo: sin abrir (barra de arriba, pestañas y cada mensaje)
      '.mcb-n{min-width:0!important;width:8px!important;height:8px!important;padding:0!important;border-radius:1px!important;border:0!important;top:-2px!important;right:-2px!important;rotate:45deg;background:#FF4B4B!important;box-shadow:0 0 0 2px #13102a,0 0 8px rgba(255,75,75,.8);animation:mcbAviso 2s ease-in-out infinite}' +
      '@keyframes mcbAviso{50%{scale:1.3}}' +
      '.mcb-tab .mcb-n{position:relative!important;top:auto!important;right:auto!important;align-self:center;margin:0 0 0 -4px;transform:translateY(-13px);border:0!important;width:8px!important;height:8px!important}' +
      '.mcb-cuadro{position:absolute;top:18px;right:20px;width:8px;height:8px;border-radius:1px;rotate:45deg;background:#FF4B4B;box-shadow:0 0 0 2px #13102a,0 0 8px rgba(255,75,75,.8);animation:mcbAviso 2s ease-in-out infinite}' +
      '.mcb-it.on .mcb-cuadro{box-shadow:0 0 0 2px #C6E000,0 0 6px rgba(255,75,75,.6)}' +
      // Fila
      '.mcb-it{gap:18px;padding:20px 36px 20px 26px;border-bottom:0;min-height:96px}' +
      '.mcb-it.on{background:#C6E000;box-shadow:none;color:#141400}' +
      '.mcb-it.on::after{content:"";position:absolute;left:0;bottom:0;width:70px;height:34px;background:repeating-linear-gradient(-45deg,rgba(0,0,0,.09) 0 3px,transparent 3px 7px);pointer-events:none}' +
      '.mcb-ic{width:58px;height:56px;flex:none;display:grid;place-items:center;color:#6E6889}' +
      '.mcb-ic svg{width:58px;height:56px}' +
      '.mcb-it.nuevo .mcb-ic{color:#C6E000}.mcb-it.on .mcb-ic{color:#2b3000}' +
      '.mcb-it-tx{gap:8px}.mcb-it-tx b{font:700 25px/1.1 ' + D + ';letter-spacing:.005em}.mcb-it:not(.nuevo) .mcb-it-tx b{font-weight:600}' +
      '.mcb-it.on .mcb-it-tx b{color:#141400!important}' +
      '.mcb-it-tx small{display:flex;align-items:center;gap:7px;font:800 16px/1 ' + N + ';color:#A99FC8}.mcb-it-tx small svg{width:16px;height:16px;flex:none;color:#A99FC8}' +
      '.mcb-it.on .mcb-it-tx small,.mcb-it.on .mcb-it-tx small svg{color:#2b3000}' +
      // Carta clara
      '.mcb-ver{display:flex;flex-direction:column;padding:22px 26px;background:#13102a}' +
      '.mcb-carta{position:relative;flex:1;display:flex;flex-direction:column;min-height:0;overflow:hidden;background:#E4E1EE;color:#2A2540;padding:9px 34px;border-radius:4px}' +
      '.mcb-carta::before,.mcb-carta::after{content:"";position:absolute;left:0;right:0;height:9px;background:repeating-linear-gradient(-60deg,#3b3555 0 14px,transparent 14px 30px);opacity:.75}' +
      '.mcb-carta::before{top:0}.mcb-carta::after{bottom:0}' +
      '.mcb-clip{position:absolute;top:-6px;right:44px;width:30px;height:70px;z-index:2}.mcb-clip svg{width:100%;height:100%}' +
      '.mcb-marca{position:absolute;left:-2%;top:26%;transform:rotate(-20deg);font:italic 900 92px/1 ' + D + ';color:rgba(42,37,64,.04);white-space:nowrap;pointer-events:none;user-select:none}' +
      '.mcb-marca.dos{left:auto;right:-6%;top:auto;bottom:6%}' +
      '.mcb-papel{position:relative;z-index:1;padding:34px 60px 18px 0;overflow-y:auto;min-height:0;flex:1;scrollbar-width:none}.mcb-papel::-webkit-scrollbar{display:none}' +
      '.mcb-carta h2{margin:0;padding:0 0 10px;border-bottom:2px solid #B9B4CA;font:700 34px/1.05 ' + D + ';text-transform:none;color:#3A3452;letter-spacing:0}' +
      '.mcb-carta .mcb-de{margin:10px 0 16px;font:700 15px/1.3 ' + N + ';color:#6E6889}.mcb-carta .mcb-de b{color:#5E7000}' +
      '.mcb-carta .mcb-tx{font:600 18px/1.55 ' + N + ';color:#2A2540}.mcb-carta .mcb-tx a{color:#1C6ED6}' +
      '.mcb-carta .mcb-ir{background:#2A2346;color:#fff}' +
      // Fichas de premio
      '.mcb-adj{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:14px;margin:0;padding:16px 0 26px;border-top:2px solid #B9B4CA}' +
      '.mcb-fc{position:relative;width:88px;height:88px;flex:none;display:grid;place-items:center;border-radius:4px;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--pc) 28%,#2A2346),#16122e 75%);border:2px solid #2E2752;box-shadow:inset 0 -5px 0 var(--pc),0 4px 10px rgba(0,0,0,.25);overflow:hidden}' +
      '.mcb-fc>svg{width:50px;height:50px;margin-bottom:10px;filter:drop-shadow(0 3px 0 rgba(0,0,0,.35))}' +
      '.mcb-fc b{position:absolute;right:6px;bottom:8px;font:900 17px/1 ' + N + ';color:#fff;text-shadow:0 1px 0 #000,0 0 4px #000}' +
      '.mcb-fc small{position:absolute;left:4px;right:4px;bottom:9px;font:800 11px/1.1 ' + N + ';color:#fff;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.mcb-fc b+small{display:none}' +
      '.mcb-fc.ya{filter:grayscale(.85) brightness(.55)}' +
      '.mcb-it-tx small.ya-vence,.mcb-it-tx small.ya-vence svg{color:#FF6B6B}.mcb-it.on .mcb-it-tx small.ya-vence,.mcb-it.on .mcb-it-tx small.ya-vence svg{color:#B3001B}' +
      '.mcb-vence{color:#8a6a12;font-weight:800}.mcb-vence.ya{color:#D7263D}' +
      // El dibujo de la colección se arma a 130 px (como en Mi colección) y se achica con zoom
      '.mcb-fc-art{position:absolute;left:50%;top:4px;width:130px;zoom:.5;translate:-50% 0;pointer-events:none}.mcb-fc-art .mcc-dib{width:130px}' +
      '.mcb-fc.it small{display:block}' +
      '.mcb-fc em{position:absolute;inset:0;display:grid;place-items:start center;padding-top:6px;font:italic 900 15px/1 ' + D + ';text-transform:uppercase;color:#fff;font-style:normal;background:rgba(10,8,22,.35)}' +
      // Botones del pie: esquina cortada
      '.mcb-pie .mcb-b{border-radius:4px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%);min-width:210px;border:0}' +
      '.mcb-b.claro{background:#E4E1EE;color:#2A2540}.mcb-b.claro:hover{background:#fff}' +
      '.mcb-pie .mcb-b[disabled]{opacity:1;background:#2A2346;color:#6E6889}' +
      // ¡Felicidades!
      '.mcb-feliz{position:fixed;inset:0;z-index:5;display:grid;place-items:center;background:rgba(6,4,16,.5);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:mcbFade .2s}' +
      '.mcb-feliz-banda{width:100%;display:grid;justify-items:center;gap:26px;padding:40px 20px 44px;background:radial-gradient(ellipse 60% 70% at 50% 0,rgba(198,224,0,.07),transparent 70%),linear-gradient(180deg,rgba(16,13,32,.98),rgba(9,8,20,.98));box-shadow:0 0 0 1px rgba(255,255,255,.05),0 20px 60px rgba(0,0,0,.5);position:relative;overflow:hidden;animation:mcbBarre .45s cubic-bezier(.3,.9,.3,1) both}' +
      // Bordes como el papel de la carta: línea fina y textura de papel; las rayas van en .mcb-feliz-borde
      '.mcb-feliz-banda::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.16) 15%,rgba(255,255,255,.16) 85%,transparent) 0 13px/100% 1px no-repeat,linear-gradient(90deg,transparent,rgba(255,255,255,.16) 15%,rgba(255,255,255,.16) 85%,transparent) 0 calc(100% - 13px)/100% 1px no-repeat,repeating-linear-gradient(0deg,rgba(255,255,255,.022) 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,rgba(255,255,255,.015) 0 1px,transparent 1px 5px)}' +
      // Rayas de sobre que corren: la de arriba a la derecha, la de abajo a la izquierda
      '.mcb-feliz-borde{position:absolute;left:-20px;right:-20px;height:7px;background:repeating-linear-gradient(90deg,rgba(198,224,0,.8) 0 16px,transparent 16px 25px,rgba(139,108,255,.75) 25px 41px,transparent 41px 50px);transform:skewX(-30deg);animation:mcbCinta 1.8s linear infinite;pointer-events:none}' +
      '.mcb-feliz-borde.ar{top:0}.mcb-feliz-borde.ab{bottom:0;animation-direction:reverse}' +
      '@keyframes mcbCinta{to{background-position:50px 0}}' +
      // Brillo que cruza la franja
      '.mcb-feliz-banda::after{content:"";position:absolute;top:0;bottom:0;left:0;width:40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.04),transparent);transform:translateX(-100%);animation:mcbBrillo 2.4s ease-in-out .5s infinite;pointer-events:none}' +
      '@keyframes mcbBarre{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}' +
      '@keyframes mcbBrillo{to{transform:translateX(260%)}}' +
      '@keyframes mcbEntra{from{opacity:0;transform:translateX(-70px)}60%{opacity:1;transform:translateX(8px)}to{opacity:1;transform:none}}' +
      '@keyframes mcbRaya{from{background-size:0 4px}}' +
      '.mcb-feliz h3{animation:mcbEntra .45s cubic-bezier(.3,.9,.3,1) .15s both,mcbRaya .4s ease-out .5s both}' +
      '.mcb-feliz-fc .mcb-fc{animation:mcbEntra .5s cubic-bezier(.3,.9,.3,1) calc(.4s + var(--i,0) * .14s) both}' +
      '.mcb-feliz .mcb-b{animation:mcbEntra .4s cubic-bezier(.3,.9,.3,1) calc(.55s + var(--n,1) * .14s) both}' +
      '@media (prefers-reduced-motion:reduce){.mcb-feliz *,.mcb-feliz-banda,.mcb-feliz-banda::before,.mcb-feliz-banda::after{animation:none!important}}' +
      '.mcb-feliz h3{position:relative;margin:0;padding:0 34px 12px;font:800 42px/1 ' + D + ';text-transform:uppercase;color:#fff;letter-spacing:.03em;text-shadow:0 2px 12px rgba(0,0,0,.5);background:linear-gradient(#C6E000,#C6E000) 34px bottom/52px 4px no-repeat}' +
      '.mcb-feliz h3::before,.mcb-feliz h3::after{content:"";position:absolute;top:12px;width:14px;height:14px;background:radial-gradient(circle,#fff 0 1.5px,transparent 2px) 0 0/7px 7px;opacity:.7}' +
      '.mcb-feliz h3::before{left:6px}.mcb-feliz h3::after{right:6px}' +
      '.mcb-feliz-tx{margin:0;max-width:420px;text-align:center;font:800 15.5px/1.45 Nunito,sans-serif;color:#E6DFFF}html[data-modo="claro"] .mcb-feliz-tx{color:#3D4F4A}' +
      '.mcb-feliz-fc{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:16px}' +
      '.mcb-fc.gr{width:136px;height:136px;border-radius:3px;border:1px solid #2E2752;background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--pc) 22%,#1b1733),#0c0a18 72%);box-shadow:inset 0 -5px 0 var(--pc),0 6px 18px rgba(0,0,0,.45)}' +
      '.mcb-fc.gr>svg{width:84px;height:84px;margin-bottom:8px}.mcb-fc.gr b{font-size:20px;right:8px;bottom:11px}' +
      '.mcb-fc.gr small{display:none!important}.mcb-fc.gr .mcb-fc-art{zoom:.78;top:10px}' +
      '.mcb-fc.pase>svg{width:80%!important;height:auto!important;margin:-24px 0 0!important}.mcb-fc.gr.pase>svg{width:90%!important;height:auto!important;margin:-26px 0 0!important}' +
      '.mcb-feliz .mcb-b{position:relative;min-width:190px;min-height:56px;font-size:26px;border-radius:4px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%);border:0}' +
      // Tablet y PC chicas
      '@media (max-width:1100px){.mcb{padding:12px}.mcb-tab{font-size:24px;padding:0 34px 0 24px}.mcb-tab+.mcb-tab{padding-left:38px}.mcb-tit{font-size:26px}.mcb-ver{padding:30px 34px}.mcb-ver h2{font-size:36px}.mcb-it{padding:14px 16px 14px 20px;gap:12px}.mcb-ic{width:52px;height:52px}.mcb-ic svg{width:32px;height:32px}.mcb-it-tx b{font-size:18px}.mcb-it-tx small{font-size:14px}.mcb-tx{font-size:17px}}' +
      // Pantalla echada baja (celular en horizontal, tablet chica)
      '@media (max-height:560px) and (min-width:700px){.mcb{padding:8px}.mcb-caja{height:100%;border-radius:12px}.mcb-cab{min-height:52px}.mcb-tab{font-size:21px;gap:8px}.mcb-tab svg{width:20px;height:20px}.mcb-tit{font-size:22px}.mcb-tit svg{width:26px;height:26px}.mcb-x{width:52px}' +
        '.mcb-it{padding:10px 14px 10px 18px}.mcb-ic{width:44px;height:44px;border-radius:12px}.mcb-ic svg{width:28px;height:28px}.mcb-hora{font-size:13px}.mcb-it-tx b{font-size:16px}.mcb-ver{padding:20px 26px}.mcb-ver h2{font-size:28px;padding-bottom:12px}.mcb-de{margin:12px 0 14px;font-size:15px}.mcb-tx{font-size:16px}' +
        '.mcb-pie{padding:8px 16px}.mcb-b{min-height:42px;font-size:18px;padding:0 20px}.mcb-cont{padding:8px;font-size:14px}.mcb-premio{padding:12px 16px;margin-top:14px}.mcb-premio .mcb-b{min-height:42px}}' +
      // Celular parado: pantalla completa, lista o mensaje
      '@media (max-width:699px){.mcb{padding:0}.mcb-caja{width:100%;height:100%;border:0;border-radius:0;grid-template-rows:auto auto 1fr auto}' +
        '.mcb-cab{display:contents}' +
        '.mcb-tit{order:-1;grid-row:1;margin:0;padding:16px 18px;font-size:30px;border-bottom:2px solid #2A2346;background:#100d24}.mcb-tit svg{width:30px;height:30px}' +
        '.mcb-x{position:absolute;top:6px;right:4px;height:52px;width:56px}' +
        '.mcb-tabs{grid-row:2;border-bottom:2px solid #2A2346;background:#100d24}' +
        '.mcb-tabs{min-width:0}.mcb-tab{flex:1 1 0;min-width:0;justify-content:center;gap:8px;font-size:22px;padding:16px 20px 16px 10px;margin-right:-12px}.mcb-tab+.mcb-tab{padding-left:24px}.mcb-tab svg{width:22px;height:22px}' +
        '.mcb-cuerpo{grid-row:3;grid-template-columns:minmax(0,1fr)}.mcb-lado{border-right:0}' +
        '.mcb.ver-msg .mcb-lado{display:none}.mcb:not(.ver-msg) .mcb-ver{display:none}' +
        '.mcb-volver{display:block}.mcb-ver{padding:22px 20px 30px}.mcb-ver h2{font-size:32px}.mcb-tx{font-size:17px}' +
        '.mcb-it{padding:14px 16px 14px 20px;gap:14px}.mcb-ic{width:52px;height:52px}.mcb-ic svg{width:32px;height:32px}.mcb-hora{font-size:13px}.mcb-it-tx b{font-size:17px}' +
        '.mcb-pie{grid-row:4;padding:12px 14px calc(12px + env(safe-area-inset-bottom,0px));gap:10px}.mcb-pie .mcb-b{flex:1;padding:0 10px;font-size:19px;min-height:52px;white-space:normal;line-height:1}.mcb-pie .der{margin:0}' +
        '.mcb:not(.ver-msg) .mcb-pie .der{display:none}.mcb.ver-msg .mcb-pie .izq{display:none}' +
        '.mcb-premio{flex-direction:column;align-items:flex-start}.mcb-premio .mcb-b{align-self:stretch}' +
        '.mcb-aviso{bottom:90px;white-space:normal;width:calc(100% - 40px);text-align:center}}' +
      '@media (max-width:1100px){.mcb-it{padding:16px 30px 16px 18px;min-height:84px}.mcb-ic,.mcb-ic svg{width:50px;height:48px}.mcb-it-tx b{font-size:23px}.mcb-carta{padding:9px 24px}.mcb-papel{padding:28px 44px 14px 0}.mcb-carta h2{font-size:30px}.mcb-fc{width:76px;height:76px}.mcb-fc>svg{width:42px;height:42px}.mcb-pie .mcb-b{min-width:170px}}' +
      '@media (max-height:560px) and (min-width:700px){.mcb-it{min-height:64px;padding:10px 28px 10px 16px}.mcb-ic,.mcb-ic svg{width:40px;height:38px}.mcb-ver{padding:10px 14px}.mcb-papel{padding:16px 40px 8px 0}.mcb-carta h2{font-size:25px}.mcb-carta .mcb-tx{font-size:15px}.mcb-fc{width:58px;height:58px}.mcb-fc>svg{width:32px;height:32px;margin-bottom:6px}.mcb-fc b{font-size:13px}.mcb-adj{padding:8px 0 14px;gap:8px}.mcb-clip{height:50px;width:22px}.mcb-feliz-banda{gap:14px;padding:18px}.mcb-feliz h3{font-size:32px}.mcb-fc.gr{width:96px;height:96px}.mcb-fc.gr>svg{width:58px;height:58px}.mcb-fc.gr .mcb-fc-art{zoom:.55;top:8px}.mcb-pie .mcb-b{min-width:140px}}' +
      '@media (max-width:699px){.mcb-it{padding:16px 30px 16px 18px;min-height:82px}.mcb-ic,.mcb-ic svg{width:48px;height:46px}.mcb-it-tx b{font-size:22px}.mcb-ver{padding:14px 14px 16px}.mcb-volver{margin:4px 4px 14px;text-align:left}.mcb-carta{padding:9px 18px}.mcb-papel{padding:26px 34px 12px 0}.mcb-clip{right:18px;height:56px;width:24px}.mcb-carta h2{font-size:28px}.mcb-carta .mcb-tx{font-size:16.5px}.mcb-marca{font-size:64px}.mcb-fc{width:70px;height:70px}.mcb-fc>svg{width:38px;height:38px}.mcb-adj{gap:10px}.mcb-pie .mcb-b{min-width:0}.mcb-feliz h3{font-size:36px}.mcb-fc.gr{width:104px;height:104px}.mcb-fc.gr>svg{width:64px;height:64px}.mcb-fc.gr .mcb-fc-art{zoom:.6;top:8px}.mcb-fc.gr b{font-size:17px}.mcb-feliz h3{font-size:34px}}' +
      '@media (max-width:699px){.mcb-sop{margin-top:3px}}' +
      // Celular chico: lo de abajo más junto. Echado: toda la carta se desliza, para que el texto no quede tapado
      '@media (max-width:699px) and (max-height:760px){.mcb-papel{padding-top:16px}.mcb-carta .mcb-de{margin:6px 0 8px}.mcb-adj{padding:8px 0 10px}.mcb-fc{width:54px;height:54px}.mcb-fc>svg{width:30px;height:30px;margin-bottom:6px}.mcb-fc b{font-size:12px}.mcb-vip{margin:2px 0 4px}.mcb-vip a{padding:10px}.mcb-sop{margin-bottom:6px}.mcb-sop a{padding:7px 10px;font-size:14px}}' +
      '@media (max-height:560px) and (min-width:700px){.mcb-carta{overflow-y:auto;scrollbar-width:none}.mcb-carta::-webkit-scrollbar,.mcb-carta::after{display:none}.mcb-carta>div{flex:none}.mcb-papel{overflow:visible}}' +
      '@media (max-width:360px){.mcb-tab{font-size:20px;gap:6px;padding-left:8px}.mcb-tab svg{width:20px;height:20px}.mcb-pie .mcb-b{font-size:17px}}' +
      // ===== Modo claro (html[data-modo="claro"]): paleta oficial; el oscuro no cambia =====
      (function () {
        var C = 'html[data-modo="claro"] ';
        return [
          '.mcu-user .mcb-btn{--c:#16A82B;color:#16A82B}',
          '.mcb-n,.mcb-cuadro{box-shadow:0 0 0 2px #FFFFFF,0 0 6px rgba(224,40,61,.5)}',
          '.mcb{color:#13322C}',
          '.mcb-fondo{background:rgba(19,50,44,.45)}',
          '.mcb-caja{background:#FFFFFF;border-color:#E2E4E8;box-shadow:0 30px 80px rgba(19,50,44,.25)}',
          '.mcb-cab,.mcb-pie{background:#FFFFFF;border-color:#E2E4E8}',
          '.mcb-tab{color:#5B6B67}.mcb-tab:hover{color:#13322C}',
          '.mcb-tab.on,.mcb-tab.on:hover{background:#16A82B;color:#FFFFFF}',
          '.mcb-tit{color:#13322C}.mcb-x{color:#5B6B67}.mcb-x:hover{color:#13322C}',
          '.mcb-lado{background:#FFFFFF;border-color:#E2E4E8}',
          '.mcb-lista,.mcb-ver,.mcb-papel{scrollbar-color:#CBD0D6 transparent}',
          '.mcb-it:hover{background:#F3F4F6}',
          '.mcb-it-tx b{color:#13322C}.mcb-it:not(.nuevo) .mcb-it-tx b{color:#3D4F4A}',
          '.mcb-it-tx small,.mcb-it-tx small svg{color:#5B6B67}',
          '.mcb-it-tx small svg path{stroke:#FFFFFF}',
          '.mcb-ic{color:#A3ADAA}.mcb-it.nuevo .mcb-ic{color:#16A82B}',
          '.mcb-ic svg path[fill="#13102a"]{fill:#FFFFFF;fill-opacity:1}',
          '.mcb-it.on,.mcb-it.on:hover{background:#16A82B;color:#FFFFFF}',
          '.mcb-it.on::after{background:repeating-linear-gradient(-45deg,rgba(255,255,255,.16) 0 3px,transparent 3px 7px)}',
          '.mcb-it.on .mcb-ic{color:#FFFFFF}.mcb-it.on .mcb-ic svg path[fill="#13102a"]{fill:#16A82B}',
          '.mcb-it.on .mcb-it-tx b{color:#FFFFFF!important}',
          '.mcb-it.on .mcb-it-tx small,.mcb-it.on .mcb-it-tx small svg{color:#FFFFFF}.mcb-it.on .mcb-it-tx small svg path{stroke:#16A82B}',
          '.mcb-it-tx small.ya-vence,.mcb-it-tx small.ya-vence svg{color:#E0283D}.mcb-it.on .mcb-it-tx small.ya-vence,.mcb-it.on .mcb-it-tx small.ya-vence svg{color:#FFE3E6}',
          '.mcb-it-tx small i{color:#A65400}.mcb-it-tx small i.ya{color:#5B6B67}',
          '.mcb-it.on .mcb-cuadro,.mcb-tab.on .mcb-n{box-shadow:0 0 0 2px #16A82B,0 0 6px rgba(224,40,61,.5)}',
          '.mcb-cont{color:#5B6B67;border-color:#E2E4E8}',
          '.mcb-vacio{color:#5B6B67}.mcb-vacio b{color:#13322C}',
          '.mcb-elige{color:#5B6B67}.mcb-elige svg{color:#E2E4E8}',
          '.mcb-carga{color:#5B6B67}',
          // Lado derecho: fondo gris y la carta blanca con rayas verde/amarillo de sobre
          '.mcb-ver{background:#F3F4F6}',
          '.mcb-volver{color:#0F7A1F}',
          '.mcb-carta{background:#FFFFFF;color:#13322C;box-shadow:0 0 0 1px #E2E4E8,0 4px 14px rgba(19,50,44,.06)}',
          '.mcb-carta::before,.mcb-carta::after{background:repeating-linear-gradient(-60deg,#16A82B 0 14px,transparent 14px 22px,#FFCD00 22px 36px,transparent 36px 44px);opacity:.9}',
          '.mcb-clip path{stroke:#A3ADAA}',
          '.mcb-marca{color:rgba(22,168,43,.05)}',
          '.mcb-carta h2{color:#13322C;border-color:#E2E4E8}',
          '.mcb-carta .mcb-de{color:#5B6B67}.mcb-carta .mcb-de b{color:#0F7A1F}',
          '.mcb-carta .mcb-tx{color:#3D4F4A}.mcb-carta .mcb-tx a{color:#0E8FD6}',
          '.mcb-carta .mcb-ir,.mcb-ir{background:#16A82B;color:#FFFFFF;box-shadow:inset 0 -4px 0 #0F7A1F}',
          '.mcb-adj{border-color:#E2E4E8}',
          '.mcb-vence{color:#A65400}.mcb-vence.ya{color:#E0283D}',
          // Fichas de premio: claras con tinte de su color y su barrita abajo
          '.mcb-fc,.mcb-fc.gr{background:radial-gradient(circle at 50% 38%,color-mix(in srgb,var(--pc) 22%,#FFFFFF),color-mix(in srgb,var(--pc) 7%,#F3F4F6) 75%);border:1px solid color-mix(in srgb,var(--pc) 25%,#E2E4E8);box-shadow:inset 0 -5px 0 var(--pc),0 4px 10px rgba(19,50,44,.08)}',
          '.mcb-fc>svg{filter:drop-shadow(0 2px 0 rgba(19,50,44,.18))}',
          '.mcb-fc b{color:#13322C;text-shadow:0 0 3px #FFFFFF,0 0 3px #FFFFFF}',
          '.mcb-fc small{color:#13322C}',
          '.mcb-fc.ya{filter:grayscale(1);opacity:.6}',
          '.mcb-fc em{color:#3D4F4A;background:rgba(255,255,255,.45)}',
          // Botones del pie
          '.mcb-b{background:#FFFFFF;border-color:#E2E4E8;color:#13322C}.mcb-b:hover{background:#F3F4F6}',
          '.mcb-b.claro{background:#F3F4F6;color:#13322C;box-shadow:inset 0 -4px 0 #E2E4E8}.mcb-b.claro:hover{background:#E9EBEE}',
          '.mcb-b.lima{background:#16A82B;border-color:#16A82B;color:#FFFFFF;box-shadow:inset 0 -4px 0 #0F7A1F}.mcb-b.lima:hover{background:#13982A}',
          '.mcb-pie .mcb-b[disabled]{background:#F3F4F6;color:#A3ADAA;box-shadow:none}',
          '.mcb-aviso{background:#13322C;color:#FFFFFF;box-shadow:0 10px 30px rgba(19,50,44,.3)}',
          '.mcb-premio{background:#FFFFFF;border-color:#FFCD00}.mcb-premio.ya{background:#F3F4F6;border-color:#E2E4E8}.mcb-premio>span{color:#13322C}.mcb-fi small{color:#5B6B67}.mcb-premio .mcb-hecho{color:#0F7A1F}',
          // ¡Felicidades!
          '.mcb-feliz{background:rgba(19,50,44,.35)}',
          '.mcb-feliz-banda{background:radial-gradient(ellipse 60% 70% at 50% 0,rgba(22,168,43,.08),transparent 70%),linear-gradient(180deg,rgba(255,255,255,.98),rgba(243,244,246,.98));box-shadow:0 0 0 1px #E2E4E8,0 20px 60px rgba(19,50,44,.25)}',
          '.mcb-feliz-banda::before{background:linear-gradient(90deg,transparent,rgba(19,50,44,.12) 15%,rgba(19,50,44,.12) 85%,transparent) 0 13px/100% 1px no-repeat,linear-gradient(90deg,transparent,rgba(19,50,44,.12) 15%,rgba(19,50,44,.12) 85%,transparent) 0 calc(100% - 13px)/100% 1px no-repeat}',
          '.mcb-feliz-banda::after{background:linear-gradient(90deg,transparent,rgba(22,168,43,.05),transparent)}',
          '.mcb-feliz-borde{background:repeating-linear-gradient(90deg,#16A82B 0 16px,transparent 16px 25px,#FFCD00 25px 41px,transparent 41px 50px)}',
          '.mcb-feliz h3{color:#13322C;text-shadow:none;background-image:linear-gradient(#16A82B,#16A82B)}',
          '.mcb-feliz h3::before,.mcb-feliz h3::after{background:radial-gradient(circle,#16A82B 0 1.5px,transparent 2px) 0 0/7px 7px}',
          // Celular parado
          '@media (max-width:699px){' + C + '.mcb-tit,' + C + '.mcb-tabs{background:#FFFFFF;border-color:#E2E4E8}}'
        ].map(function (r) { return r.charAt(0) === '@' ? r : r.split('}').filter(Boolean).map(function (x) {
          var i = x.indexOf('{'); return x.slice(0, i).split(',').map(function (s) { return C + s.trim(); }).join(',') + x.slice(i) + '}';
        }).join(''); }).join('');
      })() +
      '@media (prefers-reduced-motion:reduce){.mcb-caja,.mcb-fondo,.mcb-btn.sube>svg,.mcb-n,.mcb-cuadro{animation:none}}';
    document.head.appendChild(st);
  }

  /* ---------- El sobre de arriba ---------- */
  function total() { return (+cuenta.avisos || 0) + (+cuenta.sistema || 0); }
  function pintarBoton() {
    css();
    Array.prototype.forEach.call(document.querySelectorAll('.mcu-user'), function (u) {
      var b = u.querySelector('.mcb-btn');
      if (!b) {
        b = document.createElement('button'); b.type = 'button'; b.className = 'mcz-pill mcb-btn';
        b.innerHTML = I.sobre + '<span class="mcb-n" hidden></span>';
        b.addEventListener('click', function (e) { e.stopPropagation(); abrir(); });
        var xp = u.querySelector('.mcz-xp');
        if (xp && xp.nextSibling) u.insertBefore(b, xp.nextSibling); else if (xp) u.appendChild(b);
        else { var chip = u.querySelector('.mcu-chip'); u.insertBefore(b, chip || null); }
      }
      var n = total(), nb = b.querySelector('.mcb-n');
      nb.hidden = !n; nb.textContent = '';
      b.setAttribute('aria-label', 'Buzón' + (n ? ': ' + n + (n === 1 ? ' mensaje nuevo' : ' mensajes nuevos') : ''));
    });
  }
  function avisarLlegada() {
    Array.prototype.forEach.call(document.querySelectorAll('.mcb-btn'), function (b) { b.classList.remove('sube'); void b.offsetWidth; b.classList.add('sube'); });
    try { if (window.MCSonido && MCSonido.toque) MCSonido.toque(); } catch (e) {}
  }
  function contar(forzar) {
    if (!forzar && Date.now() - (+cuenta.t || 0) < 60000) { pintarBoton(); return Promise.resolve(); }
    var antes = total();
    return rpc('buzon_contar').then(function (c) {
      if (!c) return;
      cuenta = { avisos: +c.avisos || 0, sistema: +c.sistema || 0, t: Date.now() };
      guardar(K_N, cuenta); pintarBoton(); pintarTabs();
      if (forzar && total() > antes) avisarLlegada();
    }, function () { pintarBoton(); });
  }
  function recontarDeLista() {
    if (!lista) return;
    cuenta = { avisos: 0, sistema: 0, t: Date.now() };
    lista.forEach(function (m) { if (!m.leido) cuenta[m.tipo === 'aviso' ? 'avisos' : 'sistema']++; });
    guardar(K_N, cuenta); pintarBoton(); pintarTabs();
  }

  /* ---------- Ventana ---------- */
  function deTab() { return (lista || []).filter(function (m) { return m.tipo === tab; }).slice(0, MAX); }
  function abrir(t) {
    if (caja) return;
    css();
    if (t) tab = t;
    else if (!(+cuenta.avisos) && +cuenta.sistema) tab = 'sistema';
    enMovil = matchMedia('(max-width:699px)').matches;
    caja = document.createElement('div'); caja.className = 'mcb'; caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-modal', 'true'); caja.setAttribute('aria-label', 'Correo');
    caja.innerHTML = '<div class="mcb-fondo"></div><div class="mcb-caja">' +
      '<div class="mcb-cab"><div class="mcb-tabs">' +
        '<button type="button" class="mcb-tab" data-t="aviso">' + I.aviso + '<span>Avisos</span><span class="mcb-n" hidden></span></button>' +
        '<button type="button" class="mcb-tab" data-t="sistema">' + I.sobre + '<span>Sistema</span><span class="mcb-n" hidden></span></button>' +
      '</div><div class="mcb-tit">Correo</div><button type="button" class="mcb-x" aria-label="Cerrar">' + I.x + '</button></div>' +
      '<div class="mcb-cuerpo"><div class="mcb-lado"><div class="mcb-lista"><div class="mcb-carga">Cargando…</div></div><div class="mcb-cont"></div></div><div class="mcb-ver"></div></div>' +
      '<div class="mcb-pie"><span class="izq"><button type="button" class="mcb-b claro" data-a="borrar-leidos" title="Borra los mensajes leídos y ya recogidos">Borrar todo</button><button type="button" class="mcb-b lima" data-a="recoger-todo">Obtener todo</button></span>' +
      '<button type="button" class="mcb-b der claro" data-a="borrar">Borrar</button></div></div>';
    document.body.appendChild(caja);
    document.documentElement.style.overflow = 'hidden';
    caja.querySelector('.mcb-fondo').addEventListener('click', cerrar);
    caja.querySelector('.mcb-x').addEventListener('click', cerrar);
    caja.addEventListener('click', clic);
    document.addEventListener('keydown', tecla);
    pintarTabs(); pintar();
    cargar().then(pintar, function () {
      var l = caja && caja.querySelector('.mcb-lista');
      if (l && !lista) l.innerHTML = '<div class="mcb-vacio">No se pudo abrir el buzón. Revisa tu internet.</div>';
    });
  }
  function cerrar() {
    if (!caja) return;
    caja.remove(); caja = null; sel = null;
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', tecla);
  }
  function tecla(e) { if (e.key === 'Escape') { var fz = caja && caja.querySelector('.mcb-feliz'); if (fz) { fz.remove(); return; } if (enMovil && sel && caja.classList.contains('ver-msg')) volver(); else cerrar(); } }
  function cargar() {
    if (cargando) return cargando;
    var g = leer(K_L);
    if (!lista && g && g.u === uid) lista = g.l;
    cargando = rpc('buzon_mios').then(function (l) {
      lista = Array.isArray(l) ? l : [];
      guardar(K_L, { u: uid, l: lista.slice(0, 60) });
      recontarDeLista();
    }).then(function () { cargando = null; }, function (e) { cargando = null; throw e; });
    return cargando;
  }
  function pintarTabs() {
    if (!caja) return;
    Array.prototype.forEach.call(caja.querySelectorAll('.mcb-tab'), function (b) {
      var t = b.dataset.t, n = t === 'aviso' ? +cuenta.avisos : +cuenta.sistema, nb = b.querySelector('.mcb-n');
      b.classList.toggle('on', t === tab); b.setAttribute('aria-pressed', t === tab);
      nb.hidden = !n; nb.textContent = ''; nb.setAttribute('aria-label', n + ' sin abrir');
    });
  }
  function pintar() {
    if (!caja) return;
    var L = deTab(), cont = caja.querySelector('.mcb-lista');
    if (!lista) return;
    if (sel && !L.some(function (m) { return m.id === sel; })) sel = null;
    if (!sel && L.length && !enMovil) elegir(L[0].id, true);
    cont.innerHTML = L.length ? L.map(function (m) {
      return '<button type="button" class="mcb-it' + (m.id === sel ? ' on' : '') + (m.leido ? '' : ' nuevo') + '" data-id="' + m.id + '">' +
        '<span class="mcb-ic">' + icoLista(m) + '</span>' +
        '<span class="mcb-it-tx"><b>' + esc(m.titulo) + '</b><small' + (pendiente(m) && !esPlan(m) && quedan(m) <= 3 ? ' class="ya-vence"' : '') + '>' + I_RELOJ + (pendiente(m) ? (esPlan(m) ? 'Por activar' : venceTxt(m)) : hace(m.creado).replace(/^Hace /, '')) + '</small></span>' +
        (m.leido && !pendiente(m) ? '' : '<i class="mcb-cuadro" aria-label="' + (m.leido ? 'Premio sin recoger' : 'Sin abrir') + '"></i>') + '</button>';
    }).join('') : '<div class="mcb-vacio"><img src="' + BASE + 'assets/buho/avatar/clasico.webp" alt=""><b>Sin mensajes</b>' +
      '<span>' + (tab === 'aviso' ? 'Aquí llegarán los avisos del equipo de Modo Cachimbo.' : 'Aquí llegarán tus regalos, compras y premios.') + '</span></div>';
    caja.classList.toggle('sin-nada', !L.length);
    caja.querySelector('.mcb-cont').textContent = 'Mensajes: ' + L.length + '/' + MAX;
    pintarMensaje();
    pintarPie();
  }
  function msg(id) { return (lista || []).filter(function (m) { return m.id === id; })[0]; }
  function pintarMensaje() {
    var v = caja.querySelector('.mcb-ver'), m = msg(sel);
    caja.classList.toggle('ver-msg', !!(m && enMovil));
    if (!m) { v.innerHTML = enMovil ? '' : '<div class="mcb-elige">' + I.sobre + 'Elige un mensaje para leerlo</div>'; return; }
    var t = trae(m), pend = pendiente(m), esCompra = m.clase === 'compra';
    var fichas = t.length && (!esCompra || esPlan(m)) ? '<div class="mcb-adj">' + t.map(function (p) { return ficha(p, !pend); }).join('') + '</div>' : '';
    v.innerHTML = '<button type="button" class="mcb-volver" data-a="volver">‹ Volver a la lista</button>' +
      '<div class="mcb-carta"><span class="mcb-clip">' + I_CLIP + '</span><span class="mcb-marca" aria-hidden="true">MODO CACHIMBO</span><span class="mcb-marca dos" aria-hidden="true">MODO CACHIMBO</span>' +
      '<div class="mcb-papel"><h2>' + esc(m.titulo) + '</h2>' +
      '<div class="mcb-de">De: <b>' + esc(m.de || 'Modo Cachimbo') + '</b> · ' + hace(m.creado) + (pend ? (esPlan(m) ? ' · <span class="mcb-vence">Tus días empiezan a contar cuando lo actives</span>' : ' · <span class="mcb-vence' + (quedan(m) <= 3 ? ' ya' : '') + '">' + venceTxt(m) + ': reclámalo antes o lo pierdes</span>') : '') + '</div>' +
      imagen(m) + '<div class="mcb-tx">' + (texto(m.cuerpo) || (m.imagen && !t.length ? ' ' : '') || (m.clase === 'regalo' ? '<p>¡El equipo de Modo Cachimbo te mandó un regalo!</p>' : (t.length ? '<p>Tienes una recompensa por obtener.</p>' : ''))) + '</div>' +
      (m.enlace ? '<a class="mcb-ir" href="' + esc(m.enlace) + '"' + fuera(m.enlace) + '>Ir ahora ›</a>' : '') +
      reclamo(m) + '</div>' + fichas + grupoVip(m) + soporte(m) + '</div>';
    v.scrollTop = 0;
  }
  // Imagen del mensaje (Panel → Correo; supabase/219); si trae enlace, tocarla lo abre
  function imagen(m) {
    if (!/^https:\/\/[^\s"<>]+$/.test(m.imagen || '')) return '';
    var i = '<img src="' + esc(m.imagen) + '" alt="' + esc(m.titulo) + '" decoding="async" onerror="this.parentNode.remove()">';
    return m.enlace ? '<a class="mcb-img" href="' + esc(m.enlace) + '"' + fuera(m.enlace) + '>' + i + '</a>' : '<div class="mcb-img">' + i + '</div>';
  }
  function fuera(u) { return /^https?:/.test(u) && u.indexOf(location.origin) !== 0 ? ' target="_blank" rel="noopener"' : ''; }
  // WhatsApp de reportes y soporte: el número se cambia en Panel → Planes (ajustes.soporte); mientras llega, el de siempre
  var sopNum = '', sopPide = null;
  function sopLink(t) { return 'https://wa.me/' + (sopNum || (window.MC_CONFIG && MC_CONFIG.WHATSAPP) || '51917797543') + '?text=' + encodeURIComponent(t); }
  function sopA(t, txt) {
    if (!sopPide && window.MCAuth) sopPide = MCAuth.listo.then(function (c) { return c.from('ajustes').select('valor').eq('clave', 'soporte').maybeSingle(); }).then(function (r) {
      var n = r.data && r.data.valor && String(r.data.valor.numero || '');
      if (!/^\d{9,15}$/.test(n)) return;
      sopNum = n;
      if (caja) caja.querySelectorAll('[data-sop]').forEach(function (a) { a.href = sopLink(a.dataset.sop); });
    }).catch(function () { sopPide = null; });
    return '<a href="' + esc(sopLink(t)) + '" data-sop="' + esc(t) + '" target="_blank" rel="noopener">' + I_WSP + txt + '</a>';
  }
  // Compra rechazada: escribir al WhatsApp con el mensaje ya puesto
  function reclamo(m) {
    if (m.clase !== 'compra' || m.premio || !/no se aprob/i.test(m.titulo || '')) return '';
    return '<div class="mcb-vip"><div><b>¿Crees que es un error?</b><span>Escríbenos y adjunta tu captura</span></div>' + sopA('Hola Nova, tengo problemas con mi pago, te adjunto la captura u otra prueba.', 'Escribir por WhatsApp') + '</div>';
  }
  // Debajo del grupo VIP, en el mensaje del plan: solo para reportes y soporte
  function soporte(m) {
    return m.clase === 'compra' && esPlan(m) ? '<div class="mcb-sop">' + sopA('Hola Nova, tengo un reporte o necesito soporte con mi plan.', 'Reportes y soporte') + '</div>' : '';
  }
  // Grupo VIP de WhatsApp del ciclo en que compró su plan (Panel → Planes; supabase/218)
  function grupoVip(m) {
    var g = m.grupo;
    if (!g || !/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]+$/.test(g.link || '')) return '';
    return '<div class="mcb-vip"><div><b>Únete a tu grupo VIP</b><span>' + esc(g.nombre) + ' · avisos, material y ayuda directa por WhatsApp</span></div>' +
      '<a href="' + esc(g.link) + '" target="_blank" rel="noopener">' + I_WSP + 'Unirme al grupo VIP</a></div>';
  }
  function pintarPie() {
    var L = deTab(), m = msg(sel);
    caja.querySelector('[data-a="recoger-todo"]').disabled = !L.some(pendiente);
    caja.querySelector('[data-a="borrar-leidos"]').disabled = !L.some(function (x) { return x.leido && !pendiente(x); });
    var bb = caja.querySelector('.mcb-pie .der'), pm = m && pendiente(m);
    bb.dataset.a = pm ? 'recoger' : 'borrar'; bb.textContent = pm ? 'Obtener' : 'Borrar';
    bb.classList.toggle('lima', !!pm); bb.classList.toggle('claro', !pm);
    bb.disabled = !m;
  }
  function elegir(id, sinPintar) {
    sel = id;
    var m = msg(id);
    if (m && !m.leido) {
      m.leido = true; recontarDeLista();
      rpc('buzon_leer', { p_ids: [id] }).catch(function () {});
    }
    if (!sinPintar) pintar();
  }
  function volver() { sel = null; pintar(); }
  function aviso(t) {
    if (!caja) return;
    var a = caja.querySelector('.mcb-aviso'); if (a) a.remove();
    a = document.createElement('div'); a.className = 'mcb-aviso'; a.textContent = t;
    caja.querySelector('.mcb-caja').appendChild(a);
    setTimeout(function () { a.remove(); }, 2600);
  }

  function clic(e) {
    var it = e.target.closest('.mcb-it');
    if (it) { elegir(+it.dataset.id); return; }
    var tb = e.target.closest('.mcb-tab');
    if (tb) { if (tab !== tb.dataset.t) { tab = tb.dataset.t; sel = null; pintarTabs(); pintar(); } return; }
    var b = e.target.closest('[data-a]');
    if (!b || b.disabled) return;
    var a = b.dataset.a;
    if (a === 'feliz-ok') { var fz = caja.querySelector('.mcb-feliz'); if (fz) fz.remove(); return; }
    if (a === 'volver') volver();
    else if (a === 'recoger') recoger([sel], b);
    else if (a === 'recoger-todo') recoger(deTab().filter(pendiente).map(function (m) { return m.id; }), b);
    else if (a === 'borrar') borrar([sel], b);
    else if (a === 'borrar-leidos') borrar(deTab().filter(function (m) { return m.leido && !pendiente(m); }).map(function (m) { return m.id; }), b);
  }

  function recoger(ids, b) {
    if (!ids.length) return;
    b.disabled = true;
    rpc('buzon_recoger', { p_ids: ids }).then(function (r) {
      r = Array.isArray(r) ? r : [];
      var regalos = [];
      ids.forEach(function (id) { var m = msg(id); if (m) { m.recogido = true; m.leido = true; } });
      r.forEach(function (x) {
        if (x.premio) regalos.push(x.premio.tipo === 'plan' ? { tipo: 'plan', cantidad: +x.premio.cantidad || 0, nombre: x.premio.nombre, plan: x.premio.plan } : { tipo: x.premio.tipo, cantidad: +x.premio.cantidad || 0 });
        (x.adjuntos || []).forEach(function (g) { regalos.push(g.tipo === 'item' ? { tipo: 'item', id: g.id } : { tipo: g.tipo, cantidad: +g.cantidad || 0 }); });
      });
      recontarDeLista(); pintar();
      guardar(K_L, { u: uid, l: lista.slice(0, 60) });
      if (!regalos.length) { aviso('Ya lo habías recogido.'); return; }
      // Lo recogido se pone al día en la barra de arriba
      if (window.MCCorazones && MCCorazones.recargar) MCCorazones.recargar();
      if (window.MCRayos && MCRayos.estado) try { MCRayos.estado(); } catch (e) {}
      if (regalos.some(function (g) { return g.tipo === 'item'; }) && window.MCColeccion && MCColeccion.refrescar) MCColeccion.refrescar();
      // Plan activado: que la web vuelva a preguntar sus accesos
      if (regalos.some(function (g) { return g.tipo === 'plan'; })) try { localStorage.removeItem('mc_accesos_id'); } catch (e) {}
      sobre(regalos);
    }, function (e) {
      b.disabled = false;
      aviso(/function|does not exist/i.test(e && e.message || '') ? 'El buzón aún se está preparando. Intenta más tarde.' : 'No se pudo recoger. Revisa tu internet.');
    });
  }
  // «¡Felicidades!»: franja oscura con lo que se recogió y «OK»
  function sobre(regalos) {
    if (!caja) return;
    var f = document.createElement('div'), js = juntar(regalos); f.className = 'mcb-feliz';
    f.innerHTML = '<div class="mcb-feliz-banda"><i class="mcb-feliz-borde ar"></i><i class="mcb-feliz-borde ab"></i><h3>¡Felicidades!</h3><div class="mcb-feliz-fc">' + js.map(function (p, i) { return ficha(p, false, true).replace('style="', 'style="--i:' + i + ';'); }).join('') + '</div>' +
      '<button type="button" class="mcb-b lima" data-a="feliz-ok" style="--n:' + js.length + '">OK</button></div>';
    // Plan recogido con los días en pausa (supabase/217): se dice que aún no se abre
    if (js.some(function (p) { return p.tipo === 'plan'; }) && window.MCAuth) MCAuth.listo.then(function (c) { return c.from('ajustes').select('valor').eq('clave', 'planes_pausa').maybeSingle(); }).then(function (r) {
      if (!(r && r.data && r.data.valor && r.data.valor.activa)) return;
      var t = document.createElement('p'); t.className = 'mcb-feliz-tx'; t.textContent = 'Tu plan está guardado con todos sus días. Se abre cuando inicie el conteo.';
      f.querySelector('.mcb-feliz-fc').after(t);
    }).catch(function () {});
    caja.appendChild(f);   // ocupa toda la pantalla, no solo la ventana del Correo
    try { if (window.MCSonido && MCSonido.toque) MCSonido.toque(); } catch (e) {}
    setTimeout(function () { var ok = f.querySelector('[data-a="feliz-ok"]'); if (ok) ok.focus(); }, 50);
  }
  // Lo del mismo tipo se suma (dos mensajes con XP = una sola ficha)
  function juntar(rs) {
    var out = [], por = {};
    rs.forEach(function (g) {
      if (g.tipo === 'item' || g.tipo === 'plan') { out.push(g); return; }
      if (por[g.tipo]) por[g.tipo].cantidad += +g.cantidad || 0;
      else { por[g.tipo] = { tipo: g.tipo, cantidad: +g.cantidad || 0 }; out.push(por[g.tipo]); }
    });
    return out;
  }

  function borrar(ids, b) {
    if (!ids.length) return;
    b.disabled = true;
    rpc('buzon_borrar', { p_ids: ids }).then(function () {
      lista = lista.filter(function (m) { return ids.indexOf(m.id) < 0; });
      if (ids.indexOf(sel) >= 0) sel = null;
      guardar(K_L, { u: uid, l: lista.slice(0, 60) });
      recontarDeLista(); pintar();
      aviso(ids.length === 1 ? 'Mensaje borrado.' : 'Se borraron ' + ids.length + ' mensajes.');
    }, function () { b.disabled = false; aviso('No se pudo borrar. Revisa tu internet.'); });
  }

  /* ---------- Lo que dejan otras partes de la web ---------- */
  var anotando = Promise.resolve();
  function cola() {
    var q = window.MC_BUZON_COLA || [];
    window.MC_BUZON_COLA = [];
    if (!q.length) return;
    var hay = false;
    q.forEach(function (m) {
      if (!m) { hay = true; return; }
      anotando = anotando.then(function () {
        return rpc('buzon_anotar', { p_titulo: m.titulo || '¡Tienes un premio!', p_cuerpo: m.cuerpo || '', p_de: m.de || null,
          p_adjuntos: m.adjuntos || null, p_origen: m.origen || null }).catch(function () {});
      });
      hay = true;
    });
    if (hay) anotando.then(function () { lista = null; return contar(true); });
  }

  window.MCBuzon = { abrir: abrir, cerrar: cerrar, contar: function () { return contar(true); }, cola: cola };

  // El sobre se vuelve a poner si el menú de la cuenta se redibuja
  new MutationObserver(function () {
    if (Array.prototype.some.call(document.querySelectorAll('.mcu-user'), function (u) { return !u.querySelector('.mcb-btn'); })) pintarBoton();
  }).observe(document.body, { childList: true, subtree: true });
  pintarBoton();
  contar(false);
  cola();
  // Al toque: un mensaje solo para él (regalo, compra, aviso) llega por Realtime; si no, se revisa cada 3 min
  var enVivo = false;
  if (uid) MCAuth.listo.then(function (c) {
    if (!c.channel) return;
    c.channel('buzon-' + uid)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'buzon_mensajes', filter: 'usuario=eq.' + uid }, function () {
        setTimeout(function () { lista = null; contar(true).then(function () { if (caja) cargar().then(pintar); }); }, 1200);
      })
      .subscribe(function (s) { enVivo = s === 'SUBSCRIBED'; });
  }, function () {});
  setInterval(function () { if (!enVivo && document.visibilityState === 'visible') contar(true); }, 180000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') contar(false); });
  // ?buzon=1 en la dirección abre el buzón (para enlaces desde avisos o notificaciones)
  if (/[?&]buzon=1\b/.test(location.search)) setTimeout(function () { abrir(); }, 600);
})();
