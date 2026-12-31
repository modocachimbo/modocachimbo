/* =========================================================
   Modo Cachimbo · Comprar un plan con Yape (solo web)
   MCYapePlan.abrir({ plan: 'area'|'total', periodo: 'semanal'|'quince'|'mes'|'ciclo', area, nombre, precio, color, cupon, pase })   pase = SVG de la tarjeta del plan
   MCYapePlan.abrir({ paquete: 0..5, nombre: '300 diamantes', precio, color, img })  → recarga de diamantes (yape_pedir)
   cupon: código de descuento ya revisado en precios.html (supabase/169-cupones.sql)
   1. Yapea  2. Sube tu captura  3. Código de seguridad  → yape_pedir_plan
   · Monto bajo: el plan se activa solo por su ID.
   · Monto alto: acceso de prueba hasta mañana + aviso a Javier por Telegram.
   El precio lo pone el servidor (supabase/146-yape-planes.sql).
   Dentro de la app de Play Store no se cobra por fuera: sale «Muy pronto».
   Requiere assets/auth.js
   ========================================================= */
(function () {
  if (window.MCYapePlan) return;
  var WSP = '51928030708', YAPE = '928 030 708', YAPE_NOMBRE = 'Javier R.';

  var CSS = '' +
    '.ypl-ov{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:16px;background:rgba(6,4,14,.82);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:yplIn .2s ease-out}' +
    '@keyframes yplIn{from{opacity:0}}' +
    '.ypl{position:relative;width:min(420px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#151127;border:1px solid #2A2346;border-radius:24px;padding:20px 18px 18px;color:#EEEAF7;font:500 14.5px/1.45 Inter,sans-serif;box-shadow:0 24px 60px rgba(0,0,0,.5);animation:yplSube .25s cubic-bezier(.2,1.3,.4,1)}' +
    '@keyframes yplSube{from{transform:translateY(18px);opacity:0}}' +
    '.ypl,.ypl *{box-sizing:border-box}' +
    '.ypl-x{position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:10px;border:0;background:#1D1834;display:grid;place-items:center;cursor:pointer;color:#A99FC8}' +
    '.ypl svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;flex:none}' +
    '.ypl-top{display:flex;align-items:center;gap:12px;padding-right:40px}' +
    '.ypl-top .ic{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:#1D1834;color:var(--yc,#C6E000)}' +
    '.ypl-top .ic svg{width:26px;height:26px}' +
    // Tarjeta del plan (pase Amatista/Leyenda, como en Premium y el Correo)
    '.ypl-top .ic.pase,html[data-modo="claro"] .ypl-top .ic.pase{width:66px;height:54px;background:none;border-radius:0;margin:-4px 0 -4px -6px}' +
    '.ypl-top .ic.pase svg{width:100%;height:100%;filter:drop-shadow(0 4px 8px rgba(0,0,0,.25))}' +
    '.ypl-top b{display:block;font:900 19px/1.15 Nunito,sans-serif}' +
    '.ypl-top small{color:#A99FC8;font-size:12.5px}' +
    '.ypl-precio{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:14px 0 4px;padding:12px 14px;border-radius:16px;background:rgba(198,224,0,.07);border:1px solid rgba(198,224,0,.35)}' +
    '.ypl-precio span{color:#A99FC8;font-size:13px;font-weight:600}' +
    '.ypl-precio b{font:900 28px/1 Nunito,sans-serif;color:#C6E000}' +
    '.ypl-precio s{color:#6F6690;font:800 14px Nunito,sans-serif;margin-right:6px}' +
    '.ypl-cu{display:flex;align-items:center;gap:6px;margin:0 0 4px;font:800 12.5px Nunito,sans-serif;color:#C6E000}' +
    '.ypl-cu svg{width:15px;height:15px}' +
    '.ypl-guarda{display:flex;gap:9px;align-items:flex-start;margin:8px 0 12px;padding:10px 12px;border-radius:13px;background:rgba(255,200,0,.12);border:1.5px solid rgba(255,200,0,.5);font:700 13px/1.4 Nunito,sans-serif;color:#F3EFFF}.ypl-guarda b{font-weight:900}.ypl-guarda svg{flex:none;width:18px;height:18px;color:#FFC800}' +
    'html[data-modo="claro"] .ypl-guarda{background:rgba(255,205,0,.14);border-color:#FFCD00;color:#13322C}html[data-modo="claro"] .ypl-guarda svg{color:#A65400}' +
    '.ypl-paso{display:flex;gap:12px;margin-top:10px;padding:12px;border-radius:16px;background:#1A1530;border:1.5px solid #2A2346}' +
    '.ypl-paso.ok{border-color:rgba(198,224,0,.6)}' +
    '.ypl-n{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#2A2346;color:#EEEAF7;font:900 14px Nunito,sans-serif}' +
    '.ypl-paso.ok .ypl-n{background:#C6E000;color:#151A03}' +
    '.ypl-c{flex:1;min-width:0}' +
    '.ypl-c h4{margin:3px 0 0;font:900 15px Nunito,sans-serif}' +
    '.ypl-num{display:flex;align-items:center;gap:10px;margin-top:8px;padding:10px 12px;border-radius:12px;background:linear-gradient(135deg,rgba(116,33,163,.45),rgba(116,33,163,.15));border:1.5px solid rgba(150,60,210,.9)}' +
    '.ypl-num b{font:900 21px/1 Nunito,sans-serif;letter-spacing:.5px;white-space:nowrap}' +
    '.ypl-num small{display:block;font-size:12px;color:#A99FC8}' +
    '.ypl-num button{margin-left:auto;border:0;border-radius:10px;padding:8px 12px;background:#EEEAF7;color:#2a1a40;font:900 13px Nunito,sans-serif;cursor:pointer}' +
    '.ypl-sube{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;margin-top:8px;min-height:58px;border-radius:12px;border:2px dashed #3a3360;background:#0F0C1E;color:#A99FC8;font:800 14px Nunito,sans-serif;cursor:pointer}' +
    '.ypl-sube svg{width:24px;height:24px}' +
    '.ypl-sube input{position:absolute;inset:0;opacity:0;cursor:pointer}' +
    '.ypl-sube.con{justify-content:flex-start;padding:6px;border-style:solid;border-color:rgba(198,224,0,.6);color:#EEEAF7}' +
    '.ypl-sube.con img{width:46px;height:72px;object-fit:cover;border-radius:8px}' +
    '.ypl-cod{display:flex;gap:8px;margin-top:8px}' +
    '.ypl-cod input{width:52px;height:58px;border-radius:12px;border:2px solid #2A2346;background:#0F0C1E;color:#fff;text-align:center;font:900 26px Nunito,sans-serif;outline:none}' +
    '.ypl-cod input:focus{border-color:#C6E000}' +
    '.ypl-ej{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12px;line-height:1.3;color:#A99FC8}' +
    '.ypl-ej i{display:inline-flex;gap:3px;font-style:normal}' +
    '.ypl-ej i span{display:inline-grid;place-items:center;width:20px;height:22px;border-radius:5px;background:#e9e6f2;color:#2a2152;font:900 12px Nunito,sans-serif}' +
    '.ypl-bt{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:16px;border:0;border-radius:16px;padding:14px;background:#C6E000;color:#151A03;font:900 17px Nunito,sans-serif;box-shadow:0 4px 0 #8fa300;cursor:pointer;text-decoration:none}' +
    '.ypl-bt:active{transform:translateY(3px);box-shadow:0 1px 0 #8fa300}' +
    '.ypl-bt:disabled{opacity:.45;cursor:default;transform:none;box-shadow:0 4px 0 #8fa300}' +
    '.ypl-bt.gris{background:#1D1834;color:#EEEAF7;box-shadow:0 4px 0 #0c0918}' +
    '.ypl-nota{display:flex;gap:8px;margin-top:12px;font-size:12px;line-height:1.4;color:#A99FC8}' +
    '.ypl-nota svg{width:16px;height:16px;margin-top:1px;color:#1CB0F6}' +
    '.ypl-ayuda{display:block;margin-top:10px;text-align:center;font:800 12.5px Nunito,sans-serif;color:#A99FC8}' +
    '.ypl-ayuda a{color:#C6E000;text-decoration:underline}' +
    '.ypl-est{text-align:center;padding:10px 4px 2px}' +
    '.ypl-est .ic{width:86px;height:86px;margin:4px auto 10px;display:grid;place-items:center;border-radius:50%;background:rgba(198,224,0,.12);color:#C6E000}' +
    '.ypl-est .ic.oro{background:rgba(255,200,0,.12);color:#FFC800}' +
    '.ypl-est .ic.rojo{background:rgba(255,75,75,.12);color:#FF6B6B}' +
    '.ypl-est .ic svg{width:46px;height:46px;stroke-width:2.2}' +
    '.ypl-est h3{font:900 24px/1.15 Nunito,sans-serif}' +
    '.ypl-est h3 em{color:#C6E000;font-style:normal}' +
    '.ypl-est p{color:#A99FC8;margin-top:8px;font-size:14px}' +
    '.ypl-est p b{color:#EEEAF7}' +
    '.ypl-chip{display:inline-flex;align-items:center;gap:6px;margin-top:12px;padding:6px 12px;border-radius:99px;background:rgba(28,176,246,.12);color:#1CB0F6;font:800 13px Nunito,sans-serif}' +
    '.ypl-chip svg{width:16px;height:16px}' +
    '.ypl-gira{width:64px;height:64px;margin:12px auto 10px;border-radius:50%;border:6px solid #2A2346;border-top-color:#C6E000;animation:yplGira 1s linear infinite}' +
    '@keyframes yplGira{to{transform:rotate(360deg)}}' +
    '.ypl-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:70;max-width:calc(100% - 32px);padding:10px 16px;border-radius:12px;background:#EEEAF7;color:#151127;font:800 14px Nunito,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.4)}' +
    // PC (pantalla ancha): ventana más ancha en 2 columnas, sin scroll. Izq: plan, total y Yapea · Der: captura, código y Enviar
    '@media (min-width:820px){' +
      '.ypl.ancha{width:min(820px,100%);padding:24px 24px 20px}' +
      '.ypl.ancha .ypl-dos{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}' +
      '.ypl.ancha .ypl-dos .ypl-paso:first-child{margin-top:0}' +
      '.ypl.ancha .ypl-precio{margin:16px 0 10px;padding:16px}' +
      '.ypl.ancha .ypl-precio b{font-size:34px}' +
      '.ypl.ancha .ypl-izq .ypl-paso{margin-top:0}' +
      '.ypl.ancha .ypl-der{padding-top:44px}' +
      '.ypl.ancha .ypl-num{padding:14px}' +
      '.ypl.ancha .ypl-num b{font-size:24px}' +
      '.ypl.ancha .ypl-sube{min-height:72px}' +
      '.ypl.ancha .ypl-bt{margin-top:12px}' +
      '.ypl.ancha .ypl-izq .ypl-nota{margin-top:14px}' +
    '}' +
    '@media (max-width:819px){.ypl-izq .ypl-nota{display:none}}' +
    '@media (min-width:820px){.ypl-der .ypl-nota{display:none}}' +
    // Modo claro: blanco, texto verde noche y verde hoja con letra blanca
    'html[data-modo="claro"] .ypl-ov{background:rgba(19,50,44,.45)}' +
    'html[data-modo="claro"] .ypl{background:#FFFFFF;border-color:#E2E4E8;color:#13322C;box-shadow:0 24px 60px rgba(19,50,44,.25)}' +
    'html[data-modo="claro"] .ypl-x{background:#F3F4F6;color:#5B6B67}' +
    'html[data-modo="claro"] .ypl-top .ic{background:#F3F4F6}' +
    'html[data-modo="claro"] .ypl-top small,html[data-modo="claro"] .ypl-precio span,html[data-modo="claro"] .ypl-num small,html[data-modo="claro"] .ypl-ej,html[data-modo="claro"] .ypl-nota,html[data-modo="claro"] .ypl-ayuda,html[data-modo="claro"] .ypl-est p{color:#5B6B67}' +
    'html[data-modo="claro"] .ypl-precio{background:#E9F6EB;border-color:rgba(22,168,43,.45)}' +
    'html[data-modo="claro"] .ypl-precio b,html[data-modo="claro"] .ypl-cu,html[data-modo="claro"] .ypl-ayuda a,html[data-modo="claro"] .ypl-est h3 em{color:#16A82B}' +
    'html[data-modo="claro"] .ypl-precio s{color:#8A9693}' +
    'html[data-modo="claro"] .ypl-paso{background:#F7F8FA;border-color:#E2E4E8}' +
    'html[data-modo="claro"] .ypl-paso.ok{border-color:#16A82B}' +
    'html[data-modo="claro"] .ypl-n{background:#E2E4E8;color:#13322C}' +
    'html[data-modo="claro"] .ypl-paso.ok .ypl-n{background:#16A82B;color:#FFFFFF}' +
    'html[data-modo="claro"] .ypl-num{background:linear-gradient(135deg,#F3E8FB,#FBF6FE);border-color:#9B4DCA}' +
    'html[data-modo="claro"] .ypl-num b{color:#5B1F87}' +
    'html[data-modo="claro"] .ypl-num button{background:#7421A3;color:#FFFFFF}' +
    'html[data-modo="claro"] .ypl-sube{background:#FFFFFF;border-color:#C9CED4;color:#5B6B67}' +
    'html[data-modo="claro"] .ypl-sube.con{border-color:#16A82B;color:#13322C}' +
    'html[data-modo="claro"] .ypl-cod input{background:#FFFFFF;border-color:#E2E4E8;color:#13322C}' +
    'html[data-modo="claro"] .ypl-cod input:focus{border-color:#16A82B}' +
    'html[data-modo="claro"] .ypl-ej i span{background:#F3F4F6;color:#13322C;box-shadow:inset 0 0 0 1px #E2E4E8}' +
    'html[data-modo="claro"] .ypl-bt{background:#16A82B;color:#FFFFFF;box-shadow:0 4px 0 #0B6B1C}' +
    'html[data-modo="claro"] .ypl-bt:active{box-shadow:0 1px 0 #0B6B1C}' +
    'html[data-modo="claro"] .ypl-bt:disabled{box-shadow:0 4px 0 #0B6B1C}' +
    'html[data-modo="claro"] .ypl-bt.gris{background:#F3F4F6;color:#13322C;box-shadow:0 4px 0 #D5D9DE}' +
    'html[data-modo="claro"] .ypl-est .ic{background:#E9F6EB;color:#16A82B}' +
    'html[data-modo="claro"] .ypl-est .ic.oro{background:#FFF6D6;color:#C98500}' +
    'html[data-modo="claro"] .ypl-est .ic.rojo{background:#FDECEC;color:#D42F2F}' +
    'html[data-modo="claro"] .ypl-est p b{color:#13322C}' +
    'html[data-modo="claro"] .ypl-chip{background:#E5F5FE;color:#0A6EB4}' +
    'html[data-modo="claro"] .ypl-gira{border-color:#E2E4E8;border-top-color:#16A82B}' +
    'html[data-modo="claro"] .ypl-toast{background:#13322C;color:#FFFFFF}' +
    '@media (prefers-reduced-motion:reduce){.ypl-ov,.ypl,.ypl-gira{animation:none}}';

  var IC = {
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    area: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    total: '<svg viewBox="0 0 24 24"><path d="M5 18h14l1.5-10-5 3.5L12 5l-3.5 6.5-5-3.5z"/><path d="M5 21h14"/></svg>',
    sube: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4.5-4.5L7 20"/></svg>',
    reloj: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>',
    escudo: '<svg viewBox="0 0 24 24"><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg>',
    llave: '<svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2M14 9l2 2"/></svg>',
    no: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
    cal: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    cupon: '<svg viewBox="0 0 24 24"><path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M10 9.5l4 5"/></svg>'
  };

  function css() {
    if (document.getElementById('yplCss')) return;
    var s = document.createElement('style'); s.id = 'yplCss'; s.textContent = CSS; document.head.appendChild(s);
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sol(n) { return 'S/ ' + (+n).toFixed(2); }
  function fecha(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); if (!m) return '';
    var MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'];
    return +m[3] + ' ' + MES[+m[2] - 1] + ' ' + m[1];
  }
  function toast(t) {
    var v = document.querySelector('.ypl-toast'); if (v) v.remove();
    v = document.createElement('div'); v.className = 'ypl-toast'; v.textContent = t; document.body.appendChild(v);
    setTimeout(function () { v.remove(); }, Math.max(3200, String(t).length * 60));
  }
  function rpc(fn, args) {
    if (!window.MCAuth) return Promise.reject(new Error('sin auth'));
    return MCAuth.listo.then(function (c) { return c.rpc(fn, args || {}); }).then(function (r) { if (r.error) throw r.error; return r.data; });
  }
  function ventana(html, color, clase) {
    css();
    var o = document.createElement('div'); o.className = 'ypl-ov';
    o.innerHTML = '<div class="ypl' + (clase ? ' ' + clase : '') + '" role="dialog" aria-modal="true" style="--yc:' + (color || '#C6E000') + '"><button type="button" class="ypl-x" aria-label="Cerrar" data-cerrar>' + IC.x + '</button><div class="ypl-in">' + html + '</div></div>';
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('[data-cerrar]')) o.remove(); });
    document.body.appendChild(o);
    return o;
  }
  // Achica la captura (máx. 1280 px, JPG) para que suba rápido
  // Achica la captura a 1280 px (JPEG). Si el celular no deja dibujarla (memoria, formato raro, página
  // abierta desde la dirección antigua…), se sube la original tal cual (hasta 8 MB): la IA la lee igual.
  // ¿La captura salió negra? (apps de bancos que bloquean la captura de pantalla). Revisa una versión chica.
  function esNegra(file) {
    return new Promise(function (ok) {
      var img = new Image(), url = URL.createObjectURL(file), fin = function (v) { URL.revokeObjectURL(url); ok(v); };
      img.onload = function () {
        try {
          var c = document.createElement('canvas'), w = c.width = 60, h = c.height = Math.max(1, Math.round(60 * img.height / img.width));
          var x = c.getContext('2d'); x.drawImage(img, 0, 0, w, h);
          var d = x.getImageData(0, 0, w, h).data, os = 0;
          for (var i = 0; i < d.length; i += 4) if (Math.max(d[i], d[i + 1], d[i + 2]) < 16) os++;
          fin(os / (d.length / 4) > 0.985);
        } catch (e) { fin(false); }
      };
      img.onerror = function () { fin(false); };
      img.src = url;
    });
  }
  var MSG_NEGRA = 'Esa captura salió negra: tu banco no deja tomar captura. En la app del pago toca «Compartir» o «Descargar constancia» y sube esa imagen.';
  function achicar(file) {
    var original = function () {
      if (file && /^image\//.test(file.type || 'image/') && file.size <= 8 * 1024 * 1024) return file;
      throw new Error('imagen');
    };
    return new Promise(function (ok, mal) {
      var img = new Image(), url = URL.createObjectURL(file), listo = false;
      var fin = function (b) { if (listo) return; listo = true; URL.revokeObjectURL(url); b ? ok(b) : mal(new Error('imagen')); };
      img.onload = function () {
        try {
          var k = Math.min(1, 1280 / Math.max(img.width, img.height)), c = document.createElement('canvas');
          c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          c.toBlob(function (b) { fin(b && b.size > 1000 ? b : null); }, 'image/jpeg', .82);
        } catch (e) { fin(null); }
      };
      img.onerror = function () { fin(null); };
      setTimeout(function () { fin(null); }, 15000);
      img.src = url;
    }).catch(original);
  }

  function wsp(texto) { window.open('https://wa.me/' + WSP + '?text=' + encodeURIComponent(texto), '_blank'); }

  // Panel → Recargas Yape → Pausar compras: se avisa antes de que yapee
  function pausa() {
    if (!window.MCAuth) return Promise.resolve(null);
    return MCAuth.listo.then(function (c) { return c.rpc('yape_pausa'); }).then(function (r) { return r && !r.error ? r.data : null; }, function () { return null; });
  }
  // Panel → Planes → «Pausar días de todos» (supabase/217): Amatista y Leyenda se venden, pero se abren al iniciar el conteo
  var GUARDA = false;
  function planesEnPausa() {
    if (!window.MCAuth) return Promise.resolve(false);
    return MCAuth.listo.then(function (c) { return c.from('ajustes').select('valor').eq('clave', 'planes_pausa').maybeSingle(); })
      .then(function (r) { return !!(r && r.data && r.data.valor && r.data.valor.activa); }, function () { return false; });
  }
  function abrir(P) {
    if (window.MCEnApp) return abrirYa(P);
    Promise.all([pausa(), planesEnPausa()]).then(function (z) {
      var t = z[0]; GUARDA = z[1] && !!P && (P.plan === 'area' || P.plan === 'total');
      if (!t) return abrirYa(P);
      ventana('<div class="ypl-est"><div class="ic oro">' + IC.reloj + '</div><h3>Compras <em>en pausa</em></h3><p>' + esc(t) + '</p>' +
        '<button type="button" class="ypl-bt" data-cerrar>Entendido</button><small class="ypl-ayuda">¿Es urgente? <a href="#" data-ayuda>Escríbenos por WhatsApp</a></small></div>', (P || {}).color)
        .addEventListener('click', function (e) { if (e.target.closest('[data-ayuda]')) { e.preventDefault(); wsp('Hola Modo Cachimbo, quiero comprar ' + ((P || {}).nombre || 'un plan') + '.'); } });
    });
  }
  function abrirYa(P) {
    P = P || {};
    // Recarga de diamantes (P.paquete = 0..5, como tienda.html · PAQ): misma ventana, se pide con yape_pedir
    var DIA = P.paquete != null;
    var nombre = DIA ? (P.nombre || 'Diamantes') : P.nombre || (P.plan === 'total' ? 'Plan Leyenda' : 'Plan'), per = DIA ? 'se recargan a tu cuenta' : P.periodo === 'semanal' ? '1 semana · 7 días' : P.periodo === 'quince' ? (P.semana ? '1 semana · 7 días (oferta)' : '2 semanas · 14 días') : P.periodo === 'mes' ? '30 días' : /^p\d+$/.test(P.periodo || '') ? P.periodo.slice(1) + ' PDF al día · 30 días' : '3 meses · 90 días';
    var precio = +P.precio || 0, miId = null, cupon = P.cupon || null;
    function msgWsp(extra) {
      if (DIA) return 'Hola Modo Cachimbo, quiero recargar ' + nombre + ' por ' + sol(precio) + '.' + (extra || '');
      return 'Hola Modo Cachimbo, quiero el ' + nombre + ' (' + (P.periodo === 'semanal' ? 'por 1 semana' : P.periodo === 'quince' ? (P.semana ? 'por 1 semana, oferta' : 'por 2 semanas') : P.periodo === 'mes' ? 'mensual' : /^p\d+$/.test(P.periodo || '') ? '30 días' : 'por 3 meses') + ') por ' + sol(precio) + (cupon ? ' con el cupón ' + cupon : '') + '.\nMi ID: ' + (miId || '(sin ID)') + (extra || '');
    }

    // App de Play Store: no se cobra por fuera de Google Play
    if (window.MCEnApp) {
      ventana('<div class="ypl-est"><div class="ic oro">' + IC.reloj + '</div><h3>Muy <em>pronto</em></h3><p>Muy pronto podrás activar tu plan aquí en la app. Mientras tanto, si ya tienes un código, actívalo desde el candado.</p>' +
        '<button type="button" class="ypl-bt" data-cerrar>Entendido</button><small class="ypl-ayuda">¿Necesitas ayuda? <a href="#" data-ayuda>Escríbenos por WhatsApp</a></small></div>')
        .addEventListener('click', function (e) { if (e.target.closest('[data-ayuda]')) { e.preventDefault(); wsp('Hola Modo Cachimbo, necesito ayuda con mi código.'); } });
      return;
    }

    var archivo = null;
    var o = ventana(
      '<div class="ypl-dos"><div class="ypl-izq">' +
      '<div class="ypl-top"><span class="ic' + (P.pase ? ' pase' : '') + '">' + (P.pase ? P.pase : DIA && P.img ? '<img src="' + esc(P.img) + '" alt="" style="width:100%;height:100%;object-fit:contain">' : P.plan === 'total' ? IC.total : IC.area) + '</span><span><b>' + esc(nombre) + '</b><small>' + per + (DIA ? '' : GUARDA ? '' : ' · se activa en tu cuenta') + '</small></span></div>' +
      '<div class="ypl-precio"><span>Total a pagar</span><span><s id="yplAntes"></s><b id="yplPrecio">' + sol(precio) + '</b></span></div>' +
      (cupon ? '<div class="ypl-cu" id="yplCu">' + IC.cupon + '<span>Cupón <b>' + esc(cupon) + '</b> aplicado</span></div>' : '') +
      (GUARDA ? '<div class="ypl-guarda">' + IC.reloj + '<span><b>Tu plan se abre cuando inicie el conteo.</b> Compras ahora y guardas todos tus días.</span></div>' : '') +
      '<div class="ypl-paso" id="yplP1"><span class="ypl-n">1</span><div class="ypl-c"><h4 id="yplH1">Yapea <span data-monto>' + sol(precio) + '</span></h4><div class="ypl-num"><div><b>' + YAPE + '</b><small>A nombre de ' + YAPE_NOMBRE + '</small></div><button type="button" data-copiar>Copiar</button></div><div class="pm-nota" id="yplNota"></div></div></div>' +
      '<div class="ypl-nota">' + IC.escudo + '<span>Revisamos cada pago. Si la captura no corresponde a un Yape real, ' + (DIA ? 'los diamantes se quitan' : 'el acceso se quita') + '.</span></div>' +
      '</div><div class="ypl-der">' +
      '<div class="ypl-paso" id="yplP2"><span class="ypl-n">2</span><div class="ypl-c"><h4>Sube tu captura</h4><label class="ypl-sube" id="yplSube">' + IC.sube + '<span>Elegir captura</span><input type="file" accept="image/*" id="yplFile"></label></div></div>' +
      '<div class="ypl-paso" id="yplP3"><span class="ypl-n">3</span><div class="ypl-c"><h4 id="yplH3">Código de seguridad</h4><div class="ypl-cod"><input inputmode="numeric" maxlength="1" aria-label="Primer número"><input inputmode="numeric" maxlength="1" aria-label="Segundo número"><input inputmode="numeric" maxlength="1" aria-label="Tercer número"></div>' +
        '<div class="ypl-ej"><i><span>?</span><span>?</span><span>?</span></i><span id="yplEj">Los 3 números que salen en <b>tu</b> captura, junto a «Código de seguridad».</span></div></div></div>' +
      '<button type="button" class="ypl-bt" id="yplEnviar" disabled>' + (DIA ? 'Enviar y recargar' : GUARDA ? 'Enviar y guardar mi plan' : 'Enviar y activar') + '</button>' +
      '<div class="ypl-nota">' + IC.escudo + '<span>Revisamos cada pago. Si la captura no corresponde a un Yape real, ' + (DIA ? 'los diamantes se quitan' : 'el acceso se quita') + '.</span></div>' +
      '<small class="ypl-ayuda">¿Problemas? <a href="#" data-wsp>Escríbenos por WhatsApp</a></small>' +
      '</div></div>', P.color, 'ancha');

    // ¿Con qué paga? Yape · Plin · Otros bancos (assets/pago-medio.js): cambia qué 3 números escribe
    var medio = function () { return 'yape'; };
    function textosMedio() {
      if (!window.MCPagoMedio) return;
      var t = MCPagoMedio.textos(medio(), '<span data-monto>' + sol(precio) + '</span>');
      o.querySelector('#yplH1').innerHTML = t.paso1; o.querySelector('#yplH3').textContent = t.paso3;
      o.querySelector('#yplEj').innerHTML = t.ej; o.querySelector('#yplNota').textContent = t.nota;
    }
    if (window.MCPagoMedio) medio = MCPagoMedio.poner(o.querySelector('#yplP1'), textosMedio);

    // El precio de verdad lo da el servidor
    var verArgs = { p_plan: P.plan, p_periodo: P.periodo, p_area: P.area || null };
    if (cupon) verArgs.p_cupon = cupon;   // solo si hay cupón: así sirve aunque falte supabase/169
    (DIA ? Promise.resolve(null) : rpc('yape_plan_ver', verArgs)).then(function (d) {
      if (!d) return;
      miId = d.id || null;
      if (cupon && d.cupon_error) {
        cupon = null; var c = o.querySelector('#yplCu'); if (c) c.remove();
        toast({ cupon_usado: 'Ya usaste ese cupón: va sin cupón.', cupon_agotado: 'El cupón se agotó: va sin cupón.', cupon_vencido: 'El cupón venció: va sin cupón.', cupon_plan: 'El cupón no vale para este plan.' }[d.cupon_error] || 'El cupón ya no vale: va sin cupón.');
      }
      if (cupon && +d.sin_cupon > +d.monto) o.querySelector('#yplAntes').textContent = sol(d.sin_cupon);
      if (+d.monto > 0 && +d.monto !== precio) {
        precio = +d.monto;
        o.querySelector('#yplPrecio').textContent = sol(precio);
        [].forEach.call(o.querySelectorAll('[data-monto]'), function (x) { x.textContent = sol(precio); });
      }
    }, function () {});

    var cods = [].slice.call(o.querySelectorAll('.ypl-cod input')), env = o.querySelector('#yplEnviar');
    function codigo() { return cods.map(function (x) { return x.value; }).join(''); }
    function listo() {
      o.querySelector('#yplP3').classList.toggle('ok', /^\d{3}$/.test(codigo()));
      env.disabled = !(archivo && /^\d{3}$/.test(codigo()));
    }
    cods.forEach(function (x, k) {
      x.addEventListener('input', function () {
        var v = x.value.replace(/\D/g, '');
        if (v.length > 1) { v.split('').slice(0, 3 - k).forEach(function (d, j) { cods[k + j].value = d; }); (cods[Math.min(2, k + v.length)] || x).focus(); }
        else { x.value = v; if (v && cods[k + 1]) cods[k + 1].focus(); }
        listo();
      });
      x.addEventListener('keydown', function (e) { if (e.key === 'Backspace' && !x.value && cods[k - 1]) cods[k - 1].focus(); });
    });
    o.querySelector('[data-copiar]').addEventListener('click', function () {
      var num = YAPE.replace(/\s/g, '');
      try { navigator.clipboard.writeText(num).then(function () { toast('Número copiado: ' + YAPE); }, function () { toast('Yape: ' + YAPE); }); } catch (e) { toast('Yape: ' + YAPE); }
    });
    o.querySelector('[data-wsp]').addEventListener('click', function (e) { e.preventDefault(); wsp(msgWsp('\nTe paso la captura del Yape.')); });
    o.querySelector('#yplFile').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0]; if (!f) return;
      var inp = e.target;
      esNegra(f).then(function (negra) { if (!negra) return; archivo = null; inp.value = ''; toast(MSG_NEGRA); var sb = inp.closest('label'); if (sb) { sb.classList.remove('con'); var im = sb.querySelector('img'); if (im) im.remove(); sb.querySelector('span').textContent = 'Elegir otra captura'; } var ps = inp.closest('[id$="P2"]'); if (ps) ps.classList.remove('ok'); if (typeof listo === 'function') listo(); });
      archivo = f;
      var sube = o.querySelector('#yplSube');
      sube.classList.add('con');
      var sv = sube.querySelector('svg'); if (sv) sv.remove();
      var im = sube.querySelector('img') || sube.insertBefore(document.createElement('img'), sube.firstChild);
      im.src = URL.createObjectURL(f);
      sube.querySelector('span').textContent = 'Captura lista · toca para cambiar';
      o.querySelector('#yplP2').classList.add('ok');
      listo();
      if (!codigo()) cods[0].focus();
    });
    env.addEventListener('click', function () {
      if (env.disabled) return;
      var u = window.MCAuth && MCAuth.usuario();
      if (!u) { toast('Entra con tu cuenta primero.'); return; }
      env.disabled = true; env.textContent = 'Enviando…';
      var ruta = u.id + '/' + Date.now() + '.jpg';
      achicar(archivo).then(function (blob) {
        return MCAuth.listo.then(function (c) { return c.storage.from('yape').upload(ruta, blob, { contentType: blob.type || 'image/jpeg', upsert: false }); });
      }).then(function (r) {
        if (r && r.error) throw r.error;
        if (DIA) return rpc('yape_pedir', { p_paquete: +P.paquete, p_codigo: codigo(), p_captura: ruta, p_medio: medio() });
        var a = { p_plan: P.plan, p_periodo: P.periodo, p_area: P.area || null, p_codigo: codigo(), p_captura: ruta, p_medio: medio() };
        if (cupon) a.p_cupon = cupon;
        return rpc('yape_pedir_plan', a);
      }).then(function (d) { (d && d.leer ? leerCaptura(o, d) : Promise.resolve(d)).then(function (x) { resultado(o, x); }); }, function (e) {
        var m = String(e && (e.message || e) || '');
        env.disabled = false; env.textContent = DIA ? 'Enviar y recargar' : 'Enviar y activar';
        if (/yape_codigo/.test(m)) return toast(medio() === 'yape' ? 'Escribe los 3 números del código de seguridad.' : 'Escribe los últimos 3 números de la operación.');
        if (/yape_ejemplo/.test(m)) return toast('Escribe el código que sale en TU captura de Yape.');
        if (/yape_muchas/.test(m)) return toast('Ya tienes pagos en revisión. Espera a que terminen.');
        if (/yape_dia/.test(m)) return toast('Llegaste al máximo de compras de hoy. Escríbenos por WhatsApp.');
        if (/yape_plan/.test(m)) return toast('Ese plan no está disponible ahora.');
        if (/yape_pausa/.test(m)) return toast('Las compras con Yape están en pausa. Escríbenos por WhatsApp.');
        if (/cupon_/.test(m)) { cupon = null; var cc = o.querySelector('#yplCu'); if (cc) cc.remove(); o.querySelector('#yplAntes').textContent = ''; return toast('El cupón ya no vale (' + (/usado/.test(m) ? 'ya lo usaste' : /agotado/.test(m) ? 'se agotó' : /vencido/.test(m) ? 'venció' : 'no vale para este plan') + '). Cierra y vuelve a intentar sin cupón.'); }
        if (m === 'imagen') return toast('No se pudo abrir esa imagen. Toma la captura otra vez (PNG o JPG) y vuelve a intentar.');
        if (/bucket|does not exist|Could not find the function/i.test(m)) { toast('La compra automática se activa pronto. Te abrimos WhatsApp.'); return wsp(msgWsp('\nYa yapeé a ' + YAPE + ' (' + YAPE_NOMBRE + '). Te paso la captura.')); }
        console.warn('[yape]', m); toast('No se pudo enviar. Revisa tu internet e intenta otra vez.' + (m ? ' (' + m.slice(0, 60) + ')' : ''));
      });
    });

    // Con «Revisar captura con IA» prendido: la Edge Function leer-yape lee la captura y decide
    function leerCaptura(o, d) {
      var caja = o.querySelector('.ypl-in');
      o.querySelector('.ypl').classList.remove('ancha');
      caja.innerHTML = '<div class="ypl-est"><div class="ypl-gira" aria-hidden="true"></div><h3>Revisando tu <em>captura</em></h3><p>Estamos leyendo tu Yape de <b>' + sol(d.monto || precio) + '</b>. Tarda unos segundos.</p></div>';
      return MCAuth.listo.then(function (c) { return c.functions.invoke('leer-yape', { body: { id: d.id } }); })
        .catch(function () { return null; })
        .then(function () { return rpc('yape_ver', { p_id: d.id }); })
        .then(function (x) { return x || d; }, function () { return d; });
    }
    function resultado(o, d) {
      // Que la próxima página vuelva a preguntar sus accesos
      try { localStorage.removeItem('mc_accesos_id'); } catch (e) {}
      var caja = o.querySelector('.ypl-in'), h;
      o.querySelector('.ypl').classList.remove('ancha');   // el resultado va en la ventana angosta
      d = d || {};
      if (DIA && d.estado === 'aprobada') {
        h = '<div class="ypl-est"><div class="ic">' + IC.check + '</div><h3>¡Diamantes <em>recargados</em>!</h3><p>Tus <b>' + esc(nombre) + '</b> ya están en tu cuenta.</p>' +
          '<a class="ypl-bt" href="tienda.html">Ir a la Tienda</a></div>';
      } else if (DIA && d.estado !== 'rechazada') {
        h = '<div class="ypl-est"><div class="ic oro">' + IC.reloj + '</div><h3>Pago en <em>revisión</em></h3><p>Estamos revisando tu Yape de <b>' + sol(d.monto || precio) + '</b>. Tus diamantes llegan apenas lo confirmemos.</p>' +
          '<button type="button" class="ypl-bt" data-cerrar>Entendido</button></div>';
      } else if (d.estado === 'aprobada' && d.en_correo) {
        // Desde 205: el plan llega como paquete al Correo y se activa al tocar «Obtener»
        h = '<div class="ypl-est"><div class="ic">' + IC.check + '</div><h3>¡Pago <em>aprobado</em>!</h3><p>Tu <b>' + esc(d.detalle || nombre) + '</b> te espera en tu <b>Correo</b>. Ábrelo y toca «Obtener»' + (GUARDA ? ' para guardarlo: se abre cuando inicie el conteo, con todos sus días.' : ': tus días empiezan a contar desde ese momento.') + '</p>' +
          '<button type="button" class="ypl-bt" data-correo>Abrir mi Correo</button></div>';
      } else if (d.estado === 'aprobada') {
        h = '<div class="ypl-est"><div class="ic">' + IC.check + '</div><h3>¡Plan <em>activado</em>!</h3><p>Tu <b>' + esc(d.detalle || nombre) + '</b> ya está en tu cuenta.</p>' +
          (d.vence ? '<span class="ypl-chip">' + IC.cal + 'Hasta el ' + fecha(d.vence) + '</span>' : '') +
          '<a class="ypl-bt" href="index.html">Empezar a estudiar</a></div>';
      } else if (d.estado === 'revision' && d.prueba && !GUARDA) {
        h = '<div class="ypl-est"><div class="ic">' + IC.llave + '</div><h3>Ya puedes <em>estudiar</em></h3><p>Te dimos <b>acceso de prueba hasta mañana</b> mientras confirmamos tu Yape de <b>' + sol(d.monto || precio) + '</b>. Cuando lo confirmemos, tu plan queda completo.</p>' +
          '<span class="ypl-chip">' + IC.reloj + 'Pago en revisión</span>' +
          '<a class="ypl-bt" href="index.html">Empezar a estudiar</a></div>';
      } else if (d.estado === 'rechazada') {
        h = '<div class="ypl-est"><div class="ic rojo">' + IC.no + '</div><h3>No se <em>activó</em></h3><p>' + esc(d.nota || 'No encontramos ese pago.') + '</p><button type="button" class="ypl-bt gris" data-wsp2>Escribir por WhatsApp</button></div>';
      } else {
        h = '<div class="ypl-est"><div class="ic oro">' + IC.reloj + '</div><h3>Pago en <em>revisión</em></h3><p>Estamos revisando tu Yape de <b>' + sol(d.monto || precio) + '</b>. ' + (GUARDA ? 'Apenas lo confirmemos, tu plan queda guardado y se abre cuando inicie el conteo.' : 'Tu plan se activa apenas lo confirmemos, normalmente el mismo día.') + ' Puedes cerrar esta ventana.</p>' +
          '<button type="button" class="ypl-bt" data-cerrar>Entendido</button></div>';
      }
      caja.innerHTML = h;
      // Grupo VIP del ciclo (assets/vip-grupo.js): solo con el pago ya aprobado
      if (!DIA && d.estado === 'aprobada' && window.MCVipGrupo) MCVipGrupo.traer().then(function () {
        var est = caja.querySelector('.ypl-est'), bt = est && est.querySelector('.ypl-bt'), t = MCVipGrupo.tarjeta();
        if (est && t && !est.querySelector('.vip-card')) est.insertBefore(t, bt);
      });
      var co = caja.querySelector('[data-correo]'); if (co) co.addEventListener('click', function () { var x = o.querySelector('[data-cerrar]'); if (x) x.click(); else if (o.remove) o.remove(); if (window.MCBuzon) MCBuzon.abrir('sistema'); });
      var w = caja.querySelector('[data-wsp2]'); if (w) w.addEventListener('click', function () { wsp(msgWsp('\nMi compra no se activó.')); });
    }
  }

  window.MCYapePlan = { abrir: abrir };
})();
