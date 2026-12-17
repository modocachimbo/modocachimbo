/* =========================================================
   Modo Cachimbo · Intro animada al abrir la app
   Solo dentro de la app (Play Store o instalada) y 1 vez por apertura
   (sessionStorage). Fondo #0B0818 igual al de la pantalla de inicio de
   Android para que el paso sea suave. Dura ~2 s; tocar la salta.
   ?intro=1 la fuerza (para probar).
   ========================================================= */
(function () {
  try {
    var q = /[?&]intro=1/.test(location.search);
    var app = /^android-app:\/\//.test(document.referrer) || sessionStorage.getItem('mc_en_app') === '1' ||
      (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    if (!q && (!app || sessionStorage.getItem('mc_intro') === '1')) return;
    sessionStorage.setItem('mc_intro', '1');
  } catch (e) { return; }
  var src = (document.currentScript && document.currentScript.src || '').replace(/intro\.js.*$/, '') + 'img/logo-mc-vertical-oscuro.svg';
  var st = document.createElement('style');
  st.textContent =
    '#mcIntro{position:fixed;inset:0;z-index:2147483000;background:#0B0818;display:grid;place-items:center;overflow:hidden;transition:opacity .45s ease,transform .45s ease}' +
    '#mcIntro.fuera{opacity:0;transform:scale(1.06);pointer-events:none}' +
    '#mcIntro .halo{position:absolute;width:140vmax;height:140vmax;border-radius:50%;background:radial-gradient(circle,rgba(198,224,0,.22) 0,rgba(124,92,255,.16) 28%,transparent 55%);animation:mciHalo 2.2s ease-out both}' +
    '#mcIntro .rayos{position:absolute;width:160vmax;height:160vmax;background:repeating-conic-gradient(from 0deg,rgba(198,224,0,.07) 0 6deg,transparent 6deg 18deg);animation:mciGiro 9s linear infinite,mciAparece 1s .3s ease both;-webkit-mask:radial-gradient(circle,#000 0,transparent 45%);mask:radial-gradient(circle,#000 0,transparent 45%)}' +
    '#mcIntro .caja{position:relative;display:flex;flex-direction:column;align-items:center;gap:22px}' +
    '#mcIntro .logo{position:relative;width:min(56vw,260px);animation:mciLogo .9s cubic-bezier(.2,1.5,.4,1) .1s both}' +
    '#mcIntro .logo img{width:100%;display:block;filter:drop-shadow(0 8px 30px rgba(198,224,0,.25))}' +
    '#mcIntro .brillo{position:absolute;inset:0;-webkit-mask:url(' + src + ') center/contain no-repeat;mask:url(' + src + ') center/contain no-repeat;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.95) 50%,transparent 65%) -150% 0/250% 100% no-repeat;animation:mciBrillo 1s .95s ease-in-out both}' +
    '#mcIntro .carga{width:min(40vw,160px);height:6px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden;animation:mciAparece .4s .7s both}' +
    '#mcIntro .carga i{display:block;height:100%;width:0;border-radius:9px;background:linear-gradient(90deg,#C6E000,#7CFF6B);animation:mciCarga 1.2s .8s ease-in-out both}' +
    '#mcIntro .frase{color:#cfc8ef;font:600 14px/1.2 system-ui,sans-serif;letter-spacing:.06em;animation:mciAparece .5s .9s both}' +
    '@keyframes mciLogo{0%{opacity:0;transform:scale(.4) translateY(30px)}100%{opacity:1;transform:none}}' +
    '@keyframes mciHalo{0%{opacity:0;transform:scale(.3)}100%{opacity:1;transform:scale(1)}}' +
    '@keyframes mciGiro{to{transform:rotate(360deg)}}' +
    '@keyframes mciAparece{from{opacity:0}to{opacity:1}}' +
    '@keyframes mciBrillo{to{background-position:250% 0}}' +
    '@keyframes mciCarga{to{width:100%}}' +
    '@media (prefers-reduced-motion:reduce){#mcIntro *{animation-duration:.01s!important;animation-delay:0s!important}}';
  document.head.appendChild(st);
  var d = document.createElement('div');
  d.id = 'mcIntro';
  d.setAttribute('aria-hidden', 'true');
  d.innerHTML = '<div class="halo"></div><div class="rayos"></div><div class="caja"><div class="logo"><img src="' + src + '" alt=""><span class="brillo"></span></div><div class="carga"><i></i></div><div class="frase">¡Tu ingreso empieza aquí!</div></div>';
  document.documentElement.appendChild(d);
  var hecho = false;
  function quitar() { if (hecho) return; hecho = true; d.classList.add('fuera'); setTimeout(function () { d.remove(); st.remove(); }, 500); }
  setTimeout(quitar, 2200);
  d.addEventListener('click', quitar);
})();
