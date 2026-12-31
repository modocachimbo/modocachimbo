/* =========================================================
   Modo Cachimbo · Aviso de renovar el plan (en el Inicio)
   Si al plan (Leyenda, Amatista o Descargas PDF) le quedan 3 días o menos,
   sale una ventana una vez al día con X para cerrar y botón a la Tienda
   (Mis compras → «Mi plan» → Renovar). Usa MCAcceso (assets/acceso.js).
   ========================================================= */
(function () {
  var TIPOS = [[/^TODO-VIP$/, 'Leyenda'], [/^area-/, 'Amatista'], [/^descarga-VIP$/, 'Descargas PDF']];
  var K = 'mc_aviso_plan';
  function hoy() { return new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10); }
  function dias(v) { var a = v.split('-'), h = hoy().split('-'); return Math.round((Date.UTC(+a[0], a[1] - 1, +a[2]) - Date.UTC(+h[0], h[1] - 1, +h[2])) / 864e5); }
  function leer() { try { return localStorage.getItem(K); } catch (e) { return null; } }
  function poner(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  // El plan que vence antes (entre los que vencen en 0–3 días); si tiene otro igual sin vencer pronto, no avisa
  function porVencer() {
    var A = window.MCAcceso && MCAcceso.activos ? MCAcceso.activos() : [], h = hoy(), mejor = {};
    A.forEach(function (a) {
      String(a.producto || '').split(',').forEach(function (p) {
        var t = TIPOS.filter(function (x) { return x[0].test(p); })[0], v = a.vence || '';
        if (!t) return;
        if (MCAcceso.enPausa && MCAcceso.enPausa(a.producto)) v = '';   // días en pausa: no avisa
        if (v && v < h) return;
        var o = mejor[p]; if (!o || (o.v && (!v || v > o.v))) mejor[p] = { n: t[1], v: v, total: p === 'TODO-VIP' };
      });
    });
    var l = Object.keys(mejor).map(function (k) { return mejor[k]; });
    if (l.some(function (x) { return x.total && (!x.v || dias(x.v) > 3); })) l = l.filter(function (x) { return x.n !== 'Amatista'; });
    l = l.filter(function (x) { return x.v && dias(x.v) <= 3; }).sort(function (a, b) { return a.v < b.v ? -1 : 1; });
    return l[0] || null;
  }
  function mostrar(x) {
    var d = dias(x.v), cuando = d === 0 ? 'vence hoy' : d === 1 ? 'vence mañana' : 'vence en ' + d + ' días';
    var o = document.createElement('div');
    o.className = 'avp-ov';
    o.innerHTML = '<style>.avp-ov{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;padding:16px;background:rgba(8,6,18,.8);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}' +
      '.avp{position:relative;width:min(360px,100%);box-sizing:border-box;padding:24px 20px 20px;border-radius:22px;text-align:center;color:#fff;background:linear-gradient(180deg,#3a1d0a,#1a1030);border:2px solid #FF9600;border-bottom-width:6px;font-family:"Nunito",system-ui,sans-serif;animation:avpIn .3s cubic-bezier(.2,1.4,.4,1)}' +
      '@keyframes avpIn{from{transform:translateY(30px) scale(.9);opacity:0}}' +
      '.avp .x{position:absolute;right:10px;top:10px;width:34px;height:34px;border:0;border-radius:10px;background:rgba(255,255,255,.1);color:#fff;cursor:pointer;display:grid;place-items:center}' +
      '.avp .x svg{width:16px;height:16px;stroke:#fff;stroke-width:3;stroke-linecap:round}' +
      '.avp .ic{width:64px;height:64px;margin:0 auto 6px;border-radius:50%;display:grid;place-items:center;background:rgba(255,150,0,.18)}' +
      '.avp .ic svg{width:36px;height:36px;fill:none;stroke:#FFB443;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
      '.avp h3{margin:4px 0 8px;font:italic 900 30px/1 "Barlow Condensed","Arial Narrow",sans-serif;text-transform:uppercase}.avp h3 b{color:#FFB443}' +
      '.avp p{margin:0 0 16px;font:800 15px/1.4 "Nunito",system-ui,sans-serif;color:#e6dfff}' +
      '.avp .ir{display:block;width:100%;border:0;border-radius:14px;padding:12px;cursor:pointer;font:italic 900 23px "Barlow Condensed","Arial Narrow",sans-serif;text-transform:uppercase;color:#14101f;background:linear-gradient(180deg,#E3FF3A,#C6E000);box-shadow:0 4px 0 #7d8f00}' +
      '.avp .ir:active{transform:translateY(2px);box-shadow:none}' +
      // Animaciones: reloj que suena, aro que late, borde que brilla y brillo que cruza el botón
      '.avp{animation:avpIn .3s cubic-bezier(.2,1.4,.4,1),avpBrillo 2s ease-in-out .3s infinite}' +
      '@keyframes avpBrillo{50%{box-shadow:0 0 28px rgba(255,150,0,.55)}}' +
      '.avp .ic{position:relative}.avp .ic:after{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid #FF9600;animation:avpAro 1.6s ease-out infinite}' +
      '@keyframes avpAro{from{transform:scale(1);opacity:.9}to{transform:scale(1.6);opacity:0}}' +
      '.avp .ic svg{animation:avpSuena 1.6s ease-in-out infinite;transform-origin:50% 60%}' +
      '@keyframes avpSuena{0%,50%,100%{transform:rotate(0)}5%,15%,25%{transform:rotate(-14deg)}10%,20%,30%{transform:rotate(14deg)}35%{transform:rotate(0)}}' +
      '.avp h3 b{display:inline-block;animation:avpLate 1.6s ease-in-out infinite}@keyframes avpLate{50%{transform:scale(1.08)}}' +
      '.avp .ir{position:relative;overflow:hidden}.avp .ir:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-20deg);animation:avpLuz 2.4s ease-in-out infinite}' +
      '@keyframes avpLuz{0%,55%{left:-60%}100%{left:130%}}' +
      '@media (prefers-reduced-motion:reduce){.avp,.avp *,.avp :after{animation:none!important}}</style>' +
      '<div class="avp" role="dialog" aria-modal="true" aria-label="Tu plan está por vencer"><button type="button" class="x" aria-label="Cerrar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '<div class="ic"><svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg></div>' +
      '<h3>Tu plan <b>' + x.n + '</b> ' + cuando + '</h3><p>Renueva tu suscripción para seguir estudiando sin perder tu acceso.</p>' +
      '<button type="button" class="ir">Renovar en la Tienda</button></div>';
    function cerrar() { o.remove(); }
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('.x')) cerrar(); });
    o.querySelector('.ir').onclick = function () { poner('mc_tienda_cat', 'mis'); location.href = 'tienda.html'; };
    document.body.appendChild(o);
    poner(K, hoy());   // una vez al día
  }
  function revisar() {
    // Solo con la sesión iniciada (no en la pantalla de entrar)
    if (!window.MCAuth || !MCAuth.usuario || !MCAuth.usuario()) return;
    if (leer() === hoy() || document.querySelector('.avp-ov')) return;
    var x = porVencer(); if (x) mostrar(x);
  }
  function iniciar() {
    if (!window.MCAcceso) return;
    var p = MCAcceso.refrescarID ? MCAcceso.refrescarID(true) : Promise.resolve();
    Promise.resolve(p).then(null, function () {}).then(function () { setTimeout(revisar, 2500); });
    if (window.MCAuth && MCAuth.alCambiar) MCAuth.alCambiar(function () { setTimeout(revisar, 2500); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
