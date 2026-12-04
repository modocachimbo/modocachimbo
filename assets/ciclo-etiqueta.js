/* =========================================================
   Modo Cachimbo · Etiqueta «Gratis» / «Con código» en los ciclos
   En cada libros/index.html: cada tarjeta de ciclo dice si se practica gratis
   (ciclos anteriores) o si pide código (ciclo actual).
   La regla es la de Panel → Web → Planes y precios → «Ciclos que se cobran»
   (assets/acceso.js · cicloAnterior).
   ========================================================= */
(function () {
  if (!window.MCAcceso || !MCAcceso.cicloAnterior) return;
  var st = document.createElement('style');
  st.textContent =
    '.mc-etq{display:inline-flex;align-items:center;gap:4px;align-self:flex-start;margin-top:8px;padding:3px 9px;border-radius:10px;font-size:12px;font-weight:900;letter-spacing:.3px;text-transform:uppercase}' +
    '.mc-etq.gratis{background:rgba(88,204,2,.16);color:#58CC02}' +
    '.mc-etq.pago{background:rgba(255,200,0,.16);color:#E5A800}' +
    '.mc-etq svg{width:12px;height:12px}';
  document.head.appendChild(st);
  var CANDADO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V7.8a4.5 4.5 0 0 1 9 0v2.7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><rect x="4" y="10" width="16" height="11.5" rx="3" fill="currentColor"/></svg>';
  function poner() {
    Array.prototype.forEach.call(document.querySelectorAll('.year-card.active[href]'), function (a) {
      if (a.__etq) return; a.__etq = 1;
      var year = ''; try { year = new URL(a.href).searchParams.get('year') || ''; } catch (e) {}
      if (!year) return;
      MCAcceso.cicloAnterior(year).then(function (gratis) {
        var s = document.createElement('span');
        s.className = 'mc-etq ' + (gratis ? 'gratis' : 'pago');
        s.innerHTML = gratis ? 'Gratis' : CANDADO + ' Con código';
        a.appendChild(s);
      });
    });
  }
  function iniciar() {
    poner();
    var g = document.getElementById('yearsGrid');
    if (g) new MutationObserver(poner).observe(g, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
