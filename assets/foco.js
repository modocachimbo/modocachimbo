/* =========================================================
   Modo Cachimbo · Foco antiguo para cambiar modo claro / oscuro (BETA)
   Solo admin + influencers (clase "arcade-si" de assets/arcade-beta.js).
   Cuelga del techo del escenario del búho (#escena), a la izquierda
   de los accesos. Jalar la cadenita: prendido = claro, apagado = oscuro.
   Se guarda en localStorage 'mc-modo-beta' (lo lee index.html y guardia.js).
   ========================================================= */
(function () {
  var K = 'mc-modo-beta', raiz = document.documentElement, foco = null;
  function modo() { return raiz.getAttribute('data-modo') === 'claro' ? 'claro' : 'oscuro'; }
  function ponerModo(m) {
    raiz.setAttribute('data-modo', m);
    try { if (m === 'claro') localStorage.setItem(K, 'claro'); else localStorage.removeItem(K); } catch (e) {}
    if (foco) foco.classList.toggle('on', m === 'claro');
  }

  var BOLAS = '';
  for (var y = 134; y < 266; y += 7) BOLAS += '<circle cx="150" cy="' + y + '" r="2.2"/>';
  var SVG = '<svg viewBox="96 60 68 228" aria-hidden="true"><defs>' +
    '<radialGradient id="fcOff" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#d9d2c4" stop-opacity=".55"/><stop offset="1" stop-color="#8a8070" stop-opacity=".8"/></radialGradient>' +
    '<radialGradient id="fcOn" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#fffbe0"/><stop offset=".55" stop-color="#ffd84d"/><stop offset="1" stop-color="#f0a020"/></radialGradient>' +
    '<radialGradient id="fcGlow"><stop offset="0" stop-color="#ffe58a" stop-opacity=".9"/><stop offset="1" stop-color="#ffc800" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="fcBr" x1="0" x2="1"><stop offset="0" stop-color="#6b4a1a"/><stop offset=".35" stop-color="#e0b25a"/><stop offset=".6" stop-color="#b8862e"/><stop offset="1" stop-color="#5a3c12"/></linearGradient></defs>' +
    '<path d="M130 0C126 20 134 40 130 60S134 100 130 112" stroke="#2b2420" stroke-width="3.5" fill="none"/>' +
    '<path d="M130 0C126 20 134 40 130 60S134 100 130 112" stroke="#5a4c40" stroke-width="1.4" fill="none" stroke-dasharray="3 3"/>' +
    '<circle class="fc-glow" cx="130" cy="190" r="70" fill="url(#fcGlow)"/>' +
    '<rect x="116" y="110" width="28" height="10" rx="3" fill="url(#fcBr)"/><rect x="112" y="118" width="36" height="26" rx="5" fill="url(#fcBr)"/>' +
    '<rect x="112" y="124" width="36" height="2.5" fill="#4a3210" opacity=".6"/><rect x="112" y="131" width="36" height="2.5" fill="#4a3210" opacity=".6"/><rect x="112" y="138" width="36" height="2.5" fill="#4a3210" opacity=".6"/>' +
    '<rect x="118" y="144" width="24" height="12" rx="2" fill="url(#fcBr)"/>' +
    '<path class="fc-vid" d="M118 156C118 168 100 176 100 200 100 222 114 236 130 236S160 222 160 200C160 176 142 168 142 156Z" stroke="#ffffff55" stroke-width="1.5"/>' +
    '<path d="M108 188C108 178 114 172 118 170" stroke="#ffffffaa" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<path class="fc-fil" d="M125 158V196M135 158V196M125 196C122 186 128 186 125 178M125 196Q130 210 135 196M135 196C138 186 132 186 135 178M125 200q2.5-6 5 0q2.5 6 5 0" stroke-width="1.8" fill="none"/>' +
    '<g class="fc-cad"><circle cx="148.5" cy="131" r="3" fill="none" stroke="#7a5a1a" stroke-width="1.6"/>' +
    '<line x1="150" y1="132" x2="150" y2="268" stroke="#c9a24a" stroke-width="1"/>' +
    '<g class="fc-bolas" fill="#d8b25a" stroke="#7a5a1a" stroke-width=".6">' + BOLAS + '</g>' +
    '<path class="fc-tir" d="M145 266h10l-2 16a3 3 0 0 1-6 0z" fill="url(#fcBr)" stroke="#5a3c12" stroke-width=".6"/></g></svg>';

  var CSS = '#mcFoco{position:absolute;top:0;z-index:6;width:40px;height:134px;padding:0;border:0;background:none;cursor:pointer;transform-origin:50% 0;animation:fcMece 2.6s ease-in-out infinite alternate;-webkit-tap-highlight-color:transparent}' +
    '#mcFoco svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}' +
    '#mcFoco.gira{animation:fcGira .9s ease-out}' +
    '@keyframes fcMece{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}' +
    '@keyframes fcGira{0%{transform:rotate(9deg)}25%{transform:rotate(-7deg)}50%{transform:rotate(4deg)}75%{transform:rotate(-2deg)}100%{transform:rotate(0)}}' +
    '#mcFoco .fc-vid{fill:url(#fcOff)}#mcFoco .fc-fil{stroke:#7a6a55}#mcFoco .fc-glow{opacity:0;transition:opacity .25s}' +
    '#mcFoco.on .fc-vid{fill:url(#fcOn)}#mcFoco.on .fc-fil{stroke:#fff3b0}#mcFoco.on .fc-glow{opacity:1}' +
    '#mcFoco .fc-beta{position:absolute;left:50%;top:62px;transform:translateX(calc(-100% - 4px));font:900 8px/1 Nunito,sans-serif;letter-spacing:.5px;padding:2px 4px;border-radius:99px;background:#F59E0B;color:#2a1600}' +
    '@media (prefers-reduced-motion:reduce){#mcFoco,#mcFoco.gira{animation:none}}';

  function ubicar() {
    var e = document.getElementById('escena'); if (!e || !foco) return;
    var a = e.querySelector('.accesos'), er = e.getBoundingClientRect();
    var der = a ? er.right - a.getBoundingClientRect().left + 16 : 70;
    foco.style.right = Math.max(10, der) + 'px';
  }

  // Jalar: la cadenita se estira desde el casquillo y vuelve
  function estirar(p) {
    var bolas = foco.querySelectorAll('.fc-bolas circle'), k = p / 134;
    for (var i = 0; i < bolas.length; i++) bolas[i].setAttribute('cy', 134 + i * 7 * (1 + k));
    foco.querySelector('.fc-cad line').setAttribute('y2', 268 + p);
    foco.querySelector('.fc-tir').setAttribute('transform', 'translate(0 ' + p + ')');
  }
  var ocupado = false;
  function jalar() {
    if (ocupado) return; ocupado = true;
    var t0 = performance.now();
    (function paso(t) {
      var x = Math.min(1, (t - t0) / 380), p = 18 * Math.sin(x * Math.PI);
      estirar(p);
      if (x >= 0.5 && !foco.dataset.hecho) { foco.dataset.hecho = 1; ponerModo(modo() === 'claro' ? 'oscuro' : 'claro'); foco.classList.remove('gira'); void foco.offsetWidth; foco.classList.add('gira'); }
      if (x < 1) requestAnimationFrame(paso); else { estirar(0); delete foco.dataset.hecho; ocupado = false; }
    })(t0);
  }

  function crear() {
    if (foco) return;
    var e = document.getElementById('escena'); if (!e) return;
    if (!document.getElementById('mcFocoCss')) { var s = document.createElement('style'); s.id = 'mcFocoCss'; s.textContent = CSS; document.head.appendChild(s); }
    foco = document.createElement('button');
    foco.type = 'button'; foco.id = 'mcFoco'; foco.title = 'Modo claro / oscuro (beta)';
    foco.setAttribute('aria-label', 'Cambiar a modo claro u oscuro (beta)');
    foco.innerHTML = SVG + '<span class="fc-beta">BETA</span>';
    foco.classList.toggle('on', modo() === 'claro');
    foco.addEventListener('click', jalar);
    foco.addEventListener('animationend', function () { foco.classList.remove('gira'); });
    e.appendChild(foco);
    ubicar();
  }
  function quitar() {
    if (foco) { foco.remove(); foco = null; }
    // sin acceso a la beta: siempre oscuro (sin sesión aún no se sabe: se respeta lo guardado)
    if (modo() === 'claro' && !raiz.classList.contains('mc-fuera')) ponerModo('oscuro');
  }
  function revisar(ok) { if (ok) crear(); else quitar(); }

  function iniciar() {
    if (raiz.classList.contains('arcade-si')) crear();
    document.addEventListener('mc-arcade', function (ev) { revisar(ev.detail); });
    window.addEventListener('resize', ubicar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
