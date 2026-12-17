/* =========================================================
   Panel · Guardián del modo claro
   Red de seguridad para estilos nuevos: en modo claro revisa los textos
   del panel y, si alguno queda con poco contraste contra su fondo
   (p. ej. amarillo o verde claro sobre blanco), oscurece ese color
   conservando su tono. También al cambiar de sección o cargar datos.
   No toca nada en modo oscuro. Los colores base están en panel/claro.css.
   ========================================================= */
(function () {
  var raiz = document.documentElement;
  if (raiz.getAttribute('data-modo') !== 'claro') return;

  function rgb(s) {
    var m = s && s.match(/rgba?\(([^)]+)\)/); if (!m) return null;
    var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lum(c) {
    function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }
  function contraste(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  // Fondo real detrás del elemento (sube hasta encontrar uno sólido); null si hay imagen o degradado
  function fondo(el) {
    for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
      var cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null;
      var c = rgb(cs.backgroundColor);
      if (c && c.a > 0.85) return c;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  }
  function tieneTexto(el) {
    for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return true;
    return false;
  }
  function arreglar(el) {
    if (!tieneTexto(el)) return;
    if (el.closest('[data-mcg-no]')) return;   // colores de marca a propósito (p. ej. estrellas)
    // Lo arreglado antes se vuelve a medir (el elemento pudo cambiar de estado, p. ej. a elegido)
    if (el.dataset.mcg) { el.style.removeProperty('color'); delete el.dataset.mcg; }
    var cs = getComputedStyle(el), c = rgb(cs.color);
    if (!c || c.a < 0.5 || cs.visibility === 'hidden') return;
    var bg = fondo(el); if (!bg || lum(bg) < 0.45) return;   // solo textos sobre fondos claros
    var grande = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.5 && +cs.fontWeight >= 700);
    var meta = grande ? 4 : 5;
    if (contraste(c, bg) >= meta) return;
    // Oscurece el mismo tono hasta que se lea
    var k = 1, n = c;
    while (k > 0.05 && contraste(n, bg) < meta) { k -= 0.06; n = { r: c.r * k, g: c.g * k, b: c.b * k }; }
    el.style.setProperty('color', 'rgb(' + Math.round(n.r) + ',' + Math.round(n.g) + ',' + Math.round(n.b) + ')', 'important');
    el.dataset.mcg = '1';
  }
  var pend = false;
  function revisar() {
    pend = false;
    var vista = document.getElementById('panelView') || document.body;
    var els = vista.querySelectorAll('body *:not(script):not(style):not(svg *)');
    for (var i = 0; i < els.length && i < 6000; i++) { var el = els[i]; if (el.offsetParent !== null || el === document.body) arreglar(el); }
  }
  function luego() { if (pend) return; pend = true; setTimeout(function () { if (window.requestIdleCallback) requestIdleCallback(revisar, { timeout: 800 }); else revisar(); }, 250); }
  function iniciar() {
    luego();
    try { new MutationObserver(luego).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
