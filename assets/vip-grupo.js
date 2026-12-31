/* =========================================================
   Modo Cachimbo · «Únete al grupo VIP Leyenda» (WhatsApp)
   - En el inicio (data-auto): ventana flotante a quien tiene un plan
     activo (por ID o código). Sale hasta que toque «Unirme» o
     «Ya estoy en el grupo»; con la X vuelve a salir en 2 días. Si
     le toca el grupo de otro ciclo, vuelve a salir.
   - assets/yape-plan.js pone la tarjeta cuando el pago está aprobado.
   - El link se pega en Panel → Planes → «Grupo VIP del ciclo» y solo lo
     recibe quien tiene plan: rpc mi_grupo_vip (supabase/218).
   ========================================================= */
(function () {
  if (window.MCVipGrupo) return;
  var G = null;   // el grupo que le toca: { id, nombre, link }
  var s = document.currentScript, AUTO = !!(s && s.hasAttribute('data-auto'));
  var BASE = s && s.src ? s.src.replace(/assets\/vip-grupo\.js(\?.*)?$/, '') : '';
  var DIA = 864e5;

  function uid() { var u = window.MCAuth && MCAuth.usuario ? MCAuth.usuario() : null; return u ? u.id : ''; }
  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function escribir(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  // Por grupo: el 1 es el de antes de haber ciclos (su marca vieja no lleva número)
  function hecho() { return !!G && !!(leer('mc_vip_ok:' + uid() + ':' + G.id) || (G.id === 1 && leer('mc_vip_ok:' + uid()))); }
  function marcar(g) { g = g && g.id ? g : G; if (g) escribir('mc_vip_ok:' + uid() + ':' + g.id, String(Date.now())); }
  function bueno(g) { return g && /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]+$/.test(g.link || '') ? g : null; }
  function traer() {
    return MCAuth.listo.then(function (c) { return c.rpc('mi_grupo_vip'); }).then(function (r) { G = bueno(r && !r.error && r.data); return G; }, function () { return null; });
  }
  function luego() { escribir('mc_vip_luego:' + uid(), String(Date.now())); }
  function esperando() { return Date.now() - (+leer('mc_vip_luego:' + uid()) || 0) < 2 * DIA; }

  var WSP = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.6 3 15.6c0 2.5.8 4.9 2.1 6.9L3.6 29l6.7-1.7c1.7.9 3.7 1.4 5.7 1.4 7.2 0 13-5.6 13-12.6S23.2 3 16 3zm0 23.2c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-4 1 1-3.8-.2-.4c-1-1.6-1.6-3.5-1.6-5.4 0-5.8 4.6-10.4 10.3-10.4s10.3 4.6 10.3 10.4S21.7 26.2 16 26.2zm5.7-7.8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.4 8.4 0 0 1-4.2-3.6c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.5 6.5 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 4.9c2.1.9 2.9 1 4 .8.6-.1 1.8-.8 2.1-1.5s.3-1.4.2-1.5-.3-.2-.6-.3z"/></svg>';

  var CSS = '' +
    '.vip-ov{position:fixed;inset:0;z-index:99990;background:rgba(8,5,20,.8);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:20px 16px;font-family:Nunito,Inter,sans-serif;opacity:0;transition:opacity .2s}' +
    '.vip-ov.show{opacity:1}' +
    '.vip{position:relative;width:100%;max-width:400px;background:linear-gradient(180deg,#221a3f 0%,#18132B 55%);border:2px solid #3A3360;border-bottom-width:6px;border-radius:26px;padding:20px 22px 20px;color:#EEEAF7;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.55);transform:translateY(14px) scale(.96);transition:transform .3s cubic-bezier(.2,1.3,.4,1)}' +
    '.vip-ov.show .vip{transform:none}' +
    '.vip-x{position:absolute;top:12px;right:12px;width:34px;height:34px;border:0;border-radius:50%;background:#2a2346;color:#A99FC8;font:900 18px/1 Nunito,sans-serif;cursor:pointer}' +
    '.vip-pj{display:flex;justify-content:center;align-items:flex-end;gap:2px;height:112px;margin:4px 0 6px}' +
    '.vip-pj img{height:100%;width:auto;filter:drop-shadow(0 8px 18px rgba(37,211,102,.28))}' +
    '.vip-pj img+img{height:96%}' +
    '.vip-tag{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:99px;background:rgba(255,200,61,.12);border:1.5px solid rgba(255,200,61,.5);color:#FFC83D;font:900 12px Nunito,sans-serif;letter-spacing:1px;text-transform:uppercase}' +
    '.vip h3{margin:10px 0 6px;font:italic 900 31px/1 "Barlow Condensed",Nunito,sans-serif;text-transform:uppercase;color:#fff}' +
    '.vip h3 em{font-style:inherit;color:#25D366}' +
    '.vip p{margin:0 auto;max-width:320px;font-size:14.5px;font-weight:700;color:#BDB9D6;line-height:1.45}' +
    '.vip-bt{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:9px;width:100%;margin-top:18px;border:0;border-radius:16px;padding:14px;background:#25D366;color:#06260f;font:900 17px Nunito,sans-serif;box-shadow:0 5px 0 #149447;cursor:pointer;text-decoration:none}' +
    '.vip-bt svg{width:22px;height:22px}' +
    '.vip-bt:active{transform:translateY(4px);box-shadow:0 1px 0 #149447}' +
    '.vip-ya{display:block;width:100%;margin-top:10px;border:0;background:none;color:#8F86B3;font:800 14px Nunito,sans-serif;padding:8px;cursor:pointer;text-decoration:underline}' +
    /* Tarjeta dentro de la ventana de Yape (después de enviar la captura) */
    '.vip-card{margin-top:16px;padding:14px;border-radius:18px;background:rgba(37,211,102,.08);border:1.5px solid rgba(37,211,102,.45);text-align:center}' +
    '.vip-card b{display:block;font:italic 900 21px/1.1 "Barlow Condensed",Nunito,sans-serif;text-transform:uppercase;color:#fff}' +
    '.vip-card b em{font-style:inherit;color:#25D366}' +
    '.vip-card span{display:block;margin:4px 0 0;font-size:13px;font-weight:700;color:#BDB9D6;line-height:1.4}' +
    '.vip-card .vip-bt{margin-top:12px;padding:12px;font-size:16px}' +
    // Modo claro: letras oscuras sobre blanco y verde hoja
    'html[data-modo="claro"] .vip-ov{background:rgba(19,50,44,.45)}' +
    'html[data-modo="claro"] .vip{background:#FFFFFF;border-color:#E2E4E8;color:#13322C;box-shadow:0 24px 60px rgba(19,50,44,.25)}' +
    'html[data-modo="claro"] .vip-x{background:#F3F4F6;color:#5B6B67}' +
    'html[data-modo="claro"] .vip-tag{background:#FFF6D1;border-color:#FFCD00;color:#7A4A00}' +
    'html[data-modo="claro"] .vip h3,html[data-modo="claro"] .vip-card b{color:#13322C}' +
    'html[data-modo="claro"] .vip h3 em,html[data-modo="claro"] .vip-card b em{color:#0F7A1F}' +
    'html[data-modo="claro"] .vip p,html[data-modo="claro"] .vip-card span{color:#3D4F4A}' +
    'html[data-modo="claro"] .vip-ya{color:#5B6B67}' +
    'html[data-modo="claro"] .vip-card{background:#E9F6EB;border-color:rgba(22,168,43,.45)}';
  function css() {
    if (document.getElementById('vipCss')) return;
    var st = document.createElement('style'); st.id = 'vipCss'; st.textContent = CSS; document.head.appendChild(st);
  }

  // Ventana flotante
  function abrir() {
    if (!G || document.getElementById('vipOv')) return;
    css();
    var ov = document.createElement('div'); ov.className = 'vip-ov'; ov.id = 'vipOv';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'vipTit');
    ov.innerHTML = '<div class="vip"><button type="button" class="vip-x" aria-label="Cerrar">\u2715</button>' +
      '<div class="vip-pj"><img src="' + BASE + 'assets/buho/poses/nova-3.webp" alt=""><img src="' + BASE + 'assets/buho/poses/astra-3.webp" alt=""></div>' +
      '<span class="vip-tag">\u2605 Solo con plan</span>' +
      '<h3 id="vipTit">Únete al grupo <em>VIP Leyenda</em></h3>' +
      '<p>Por tener tu plan, tienes un lugar en nuestro grupo de WhatsApp: avisos, material y ayuda directa.</p>' +
      '<a class="vip-bt" href="' + G.link + '" target="_blank" rel="noopener">' + WSP + 'Unirme al grupo</a>' +
      '<button type="button" class="vip-ya">Ya estoy en el grupo</button></div>';
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('show'); });
    function cerrar() { ov.classList.remove('show'); setTimeout(function () { ov.remove(); }, 200); }
    ov.querySelector('.vip-bt').addEventListener('click', function () { marcar(); setTimeout(cerrar, 300); });
    ov.querySelector('.vip-ya').addEventListener('click', function () { marcar(); cerrar(); });
    ov.querySelector('.vip-x').addEventListener('click', function () { luego(); cerrar(); });
    ov.addEventListener('click', function (e) { if (e.target === ov) { luego(); cerrar(); } });
  }

  // Tarjeta para la ventana de Yape (solo con el pago aprobado; antes hay que llamar a traer)
  function tarjeta() {
    if (!G) return null;
    css();
    var d = document.createElement('div'); d.className = 'vip-card';
    d.innerHTML = '<b>Únete al grupo <em>VIP Leyenda</em></b><span>Avisos, material y ayuda directa para los que tienen plan.</span>' +
      '<a class="vip-bt" href="' + G.link + '" target="_blank" rel="noopener">' + WSP + 'Unirme al grupo</a>';
    d.querySelector('a').addEventListener('click', function () { marcar(); });
    return d;
  }

  // Inicio: solo si tiene un plan activo y no hay otra ventana abierta
  function otraVentana() { return document.querySelector('#dnFondo,.mcan-ov,#mcLleno,#mcIdAviso,#mckHoja,#vipOv'); }
  function revisar() {
    if (!uid() || esperando() || !window.MCAcceso) return;
    var r = MCAcceso.refrescarID ? MCAcceso.refrescarID(false) : Promise.resolve();
    r.then(function () {
      var tiene = (MCAcceso.activos ? MCAcceso.activos() : []).concat(MCAcceso.guardados ? MCAcceso.guardados() : []).length > 0;
      return tiene ? traer() : null;
    }).then(function (g) {
      if (!g || hecho()) return;
      var n = 0;
      (function intentar() {
        if (hecho()) return;
        if (otraVentana()) { if (++n < 60) setTimeout(intentar, 2000); return; }
        abrir();
      })();
    }).catch(function () {});
  }
  if (AUTO) {
    var listo = false;
    var arrancar = function () {
      if (listo || !window.MCAuth) return; listo = true;
      MCAuth.listo.then(function () { setTimeout(revisar, 2500); if (MCAuth.alCambiar) MCAuth.alCambiar(function () { setTimeout(revisar, 2500); }); }, function () {});
    };
    if (document.readyState === 'complete') arrancar(); else window.addEventListener('load', arrancar);
  }

  window.MCVipGrupo = { traer: traer, abrir: abrir, tarjeta: tarjeta, hecho: hecho, marcar: marcar };
})();
