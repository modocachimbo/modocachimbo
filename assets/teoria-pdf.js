/* =========================================================
   Modo Cachimbo · PDF de la Teoría interactiva
   ---------------------------------------------------------
   Lo carga assets/descarga-pdf.js cuando se descarga una teoría (doc.formato = 'teoria').
   Toma los mismos bloques que dibuja teoria.html (window.MCTeoriaPag), los pone en hojas
   con fondo blanco y aclara los dibujos para imprimir. No lleva preguntas ni casos clínicos.
   Formatos (MODELOS):
     1 Cuadernillo · 2 páginas por A4 echado, compaginadas para imprimir por ambos lados y doblar
     2 Digital     · 2 páginas seguidas por A4 echado
     3 A4          · una página por hoja
   Cada página se pasa a imagen dentro de un SVG (foreignObject), así sale igual que en pantalla
   y la marca de agua no se puede borrar. Colores y medidas: css() y MEDIDA.
   ========================================================= */
(function () {
  if (window.MCTeoriaPDF) return;
  var MODELOS = {
    1: { nombre: 'Cuadernillo', desc: 'Imprime, dobla y engrapa' },
    2: { nombre: 'Digital', desc: '2 páginas por hoja' },
    3: { nombre: 'Hoja A4', desc: '1 página por hoja' }
  };
  // z = tamaño del contenido; lado = margen; esc = nitidez de la imagen (página de 794 × 1123 px)
  var MEDIDA = { media: { z: .96, lado: 36, esc: 1.7 }, a4: { z: .75, lado: 46, esc: 2.3 } };
  var AW = 794, AH = 1123, ANCHO_CSS = 1366;   // ANCHO_CSS: ancho con el que se aplican los estilos de PC
  var FUENTE = 'https://fonts.googleapis.com/css2?family=Nunito:wght@600..1000&display=swap';
  var LIB = { jspdf: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', qr: 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js' };
  var REC = null;   // letra, logo y búhos ya bajados

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function js(src) { return new Promise(function (ok, mal) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { mal(new Error('No se pudo cargar lo necesario. Revisa tu internet e intenta otra vez.')); }; document.head.appendChild(s); }); }
  function pedir(u, tipo) { return fetch(u).then(function (r) { if (!r.ok) throw new Error('No se pudo cargar lo necesario. Revisa tu internet e intenta otra vez.'); return r[tipo](); }); }
  function aDatos(u) { return pedir(u, 'blob').then(function (b) { return new Promise(function (ok, mal) { var f = new FileReader(); f.onload = function () { ok(f.result); }; f.onerror = mal; f.readAsDataURL(b); }); }); }
  // La letra va dentro de cada imagen (si no, el PDF saldría con otra): solo los trozos «latin» de Nunito
  function letra() {
    return pedir(FUENTE, 'text').then(function (css) {
      var l = css.match(/\/\* latin(?:-ext)? \*\/\s*@font-face\s*\{[^}]*\}/g) || css.match(/@font-face\s*\{[^}]*\}/g) || [];
      return Promise.all(l.map(function (f) { var u = (/url\(([^)]+)\)/.exec(f) || [])[1]; return u ? aDatos(u.replace(/["']/g, '')).then(function (d) { return f.replace(/url\([^)]+\)/, 'url(' + d + ')'); }) : ''; }));
    }).then(function (l) { return l.join('\n'); });
  }
  // Letras y estilos de KaTeX, metidos en la página, para que las fórmulas salgan igual que en la web
  var KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/', MATE = null;
  function letraMate() {
    return MATE = MATE || pedir(KATEX + 'katex.min.css', 'text').then(function (css) {
      var usa = /KaTeX_(Main-(Regular|Bold|Italic)|Math-Italic|AMS-Regular|Size[1-4]-Regular)\.woff2/;
      return Promise.all((css.match(/@font-face\{[^}]*\}/g) || []).map(function (f) {
        var u = (/url\((fonts\/[^)]+\.woff2)\)/.exec(f) || [])[1]; if (!u || !usa.test(u)) return '';
        return aDatos(KATEX + u).then(function (d) { return f.replace(/src:[^;}]*/, 'src:url(' + d + ') format("woff2")'); });
      })).then(function (l) { return l.join('\n') + '\n' + css.replace(/@font-face\{[^}]*\}/g, ''); });
    }).catch(function () { MATE = null; return ''; });   // sin internet para la letra: quedan las fórmulas en MathML
  }
  // Se baja todo antes de contar la descarga: si algo falla, no se descuenta
  function preparar(raiz) {
    if (REC) return REC;
    var m = window.MCAuth && MCAuth.mascota ? MCAuth.mascota() : 'nova', b = raiz + 'assets/buho/simulacro/' + m + '-';
    REC = Promise.all([letra(), pedir(raiz + 'assets/img/logo-mc-horizontal-claro.svg', 'text'), aDatos(b + '1.webp'), aDatos(b + '4.webp'), aDatos(b + '6.webp'),
      window.jspdf ? null : js(LIB.jspdf), window.qrcode ? null : js(LIB.qr).catch(function () {})])
      .then(function (r) { return { letra: r[0], logo: r[1].replace(/<\?xml[^>]*>/, ''), portada: r[2], contra: r[3], lee: r[4] }; });
    REC.catch(function () { REC = null; });
    return REC;
  }
  function qr(url, nivel) {
    if (!window.qrcode) return '';
    try { var q = qrcode(0, nivel || 'M'); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 4, margin: 4, scalable: true }).replace(/black/g, '#1B2A4A'); } catch (e) { return ''; }
  }

  function css(M) {
    var L = M.lado, chica = M.z < .9;
    return '*{animation:none!important;transition:none!important}html,body{background:#fff!important;margin:0!important;padding:0!important;min-height:0!important}body::before,body::after{display:none!important}' +
      '.blk,.tj,.raiz,.mne span,.fig .ap{opacity:1!important}.blk,.tj{transform:none!important}.fig .dib{stroke-dasharray:none!important;stroke-dashoffset:0!important}' +
      '.hoja{position:relative;width:' + AW + 'px;height:' + AH + 'px;overflow:hidden;background:#fff;color:#1B2A4A;font-family:Nunito,Arial,sans-serif;font-weight:700}' +
      '.hoja .cab{position:absolute;left:' + L + 'px;right:' + L + 'px;top:26px;height:42px;display:flex;align-items:center;border-bottom:2px solid #16A82B}.hoja .cab>svg{height:25px;width:auto}' +
      '.hoja .cab div{margin-left:auto;text-align:right;line-height:1.1}.hoja .cab small{display:block;font:900 ' + (chica ? 8.5 : 11) + 'px Nunito;letter-spacing:.2em;color:#0F7A1F;text-transform:uppercase}.hoja .cab b{font:1000 ' + (chica ? 15 : 18) + 'px Nunito;color:#1B2A4A}' +
      '.hoja .hpie{position:absolute;left:' + L + 'px;right:' + L + 'px;bottom:20px;border-top:1px solid #c9cfda;padding-top:5px;display:flex;justify-content:space-between;font:700 ' + (chica ? 9.6 : 12.5) + 'px Nunito;color:#555}' +
      '.wm{position:absolute;inset:-30% -45%;transform:rotate(-30deg);pointer-events:none;z-index:5}.wm div{position:absolute;white-space:pre;font:600 15px Nunito;color:rgba(27,42,74,.065)}' +
      '.zona{position:absolute;left:' + L / M.z + 'px;top:' + 80 / M.z + 'px;width:' + (AW - 2 * L) / M.z + 'px;height:' + (AH - 134) / M.z + 'px;zoom:' + M.z + '}' +
      '.it{position:absolute}.it .blk{margin:0!important;box-shadow:none!important;border-width:1.5px!important;border-radius:14px!important;padding:12px 15px!important}' +
      '.fo>div,.fo .katex-display{overflow:visible!important}.fo-d{grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr))!important}' +
      '.it .fcs>*{grid-column:auto!important}.it .fcs.fcd{grid-template-columns:1fr 1fr!important}.fcg{display:grid;grid-template-columns:118px minmax(0,1fr);column-gap:10px;align-content:center}.it .fcg .fig{grid-row:1/3;align-self:center;background:none!important;width:auto!important;border:0!important;padding:0!important}.it .fcg dl{grid-template-columns:auto minmax(0,1fr)!important;gap:1px 7px!important}.it .fcg dt{margin:0!important}' +
      '.it .fcs{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:7px!important}.fcp{border:1.5px solid #D9DEE6;border-left:4px solid #16A82B;border-radius:11px;padding:7px 10px;color:#1B2A4A}.fcp>b u{text-decoration:none;color:#0F7A1F;margin-left:.22em}.fcp>b{display:block;font-size:14px;margin-bottom:4px;white-space:nowrap}.it .fcp mark{background:none!important;padding:0!important;color:#0F7A1F!important}.it .fcp dt{color:#5B6B67}' +
      '.it .duo{margin:0!important;border:1.5px solid #D9DEE6!important;border-radius:14px;overflow:hidden;box-shadow:none!important}.it .duo>.blk{border:0!important}.it .duo.fus>.blk+.blk{padding:0 15px 12px!important}' +
      '.it .fig{background:#fff!important;border:0!important;padding:2px!important}.it .fig svg{max-height:350px}.it .fig svg.alta{max-height:470px}.it [data-l="bactcel"] .fig svg.alta,.it [data-l="cianocel"] .fig svg.alta{max-height:590px}' +
      '.it .zz-i{grid-template-columns:230px minmax(0,1fr)!important}.it .zz-i:nth-child(even){grid-template-columns:minmax(0,1fr) 230px!important}.it .zz-d{background:none!important}.it .blk td:has(mark){line-height:inherit!important}.it .zz.zz-3{grid-template-columns:1fr}.it .zz.zz-3>.zz-i:nth-child(n){grid-template-columns:230px minmax(0,1fr)!important;align-content:center}.it .zz:is(.zz-c,.zz-2){grid-template-columns:1fr 1fr}.it .zz:is(.zz-c,.zz-2)>.zz-i:nth-child(n){grid-template-columns:44% minmax(0,1fr)!important;gap:10px}.it .zz:is(.zz-c,.zz-2)>.zz-i:last-child:nth-child(odd){grid-template-columns:22% minmax(0,1fr)!important}.it .zz:has(>.zz-i:nth-child(5)){grid-template-columns:1fr 1fr}.it .zz:has(>.zz-i:nth-child(5))>.zz-i{grid-template-columns:44% minmax(0,1fr)!important;gap:10px}.it .zz:has(>.zz-i:nth-child(5))>.zz-i .zz-d{order:0}.it .zz:has(>.zz-i:nth-child(5)) .zz-t strong{font-size:16.5px;gap:7px}' +   // en papel, el dibujo va chico y con fondo blanco; con 5 cards o más, en dos columnas
      '.it .et{color:#0F7A1F!important;font-size:13.5px!important}.it li,.it p{line-height:1.42!important}.it .vi li{margin-bottom:5px!important}' +
      '.it .zg{gap:5px!important}.it .zg-r{grid-template-columns:225px 1fr!important;gap:14px!important}.it .zg-r:nth-child(even){grid-template-columns:1fr 225px!important}.it .zg-r:nth-child(even) .fig{order:2}.it .zg-r+.zg-r{padding-top:5px!important}.it .zg-t h4{font-size:14px!important}.it .zg-t h4 i{width:20px!important;height:20px!important;font-size:12px!important}.it .zg-t p{margin:1px 0 3px!important;font-size:11.5px!important}.it .zg-t ul{grid-template-columns:1fr 1fr;gap:2px 10px!important}.it .zg-t li{font-size:11.5px!important;border-left-width:3px!important;padding-left:7px!important}.it .zg-t li.zg-h{grid-column:1/-1;border:0!important;padding:2px 0 0!important;font-size:9.5px!important}.it .zg .fig{padding:0!important}' +
      '.it .lam-g{grid-template-columns:1.25fr 1fr!important}.it .lam.ancha .lps{grid-template-columns:1fr!important}.it .lam.ancha .lps>*{grid-column:auto!important}.it .lp{padding:5px 9px!important;border-width:1.5px!important;border-left-width:5px!important;background:#fff!important}.it .lps{gap:5px!important}.it .rj{gap:6px!important}.it .rj-i{border-width:1.5px!important;border-radius:11px!important;background:#fff!important;padding-bottom:6px!important}.it .rj .fig svg{max-height:74px}.it .rj-g .fig svg{max-height:112px}.it .rj-g.n2 .fig svg[viewBox^="0 0 3"]{max-height:176px}.it .rj-g.n3 .fig svg[style*="1E2A5A"]{max-height:178px}.it .rj .fig svg[style*="1E2A5A"]{background:none!important}.it .eje{grid-template-columns:1fr 1fr;gap:6px!important}.it .eje-i,.it .eje-i.d{grid-template-columns:minmax(0,1fr) 82px!important;border-width:1.5px!important;border-radius:11px!important;background:#fff!important}.it .eje-i>.fig,.it .eje-i.d>.fig{order:2}.it .eje-i.d{grid-template-columns:82px minmax(0,1fr)!important}.it .eje-i.d>.fig{order:0}.it .eje-t{padding:5px 9px!important}.it .eje-h{gap:6px!important;margin-bottom:2px!important}.it .eje-h img{width:26px!important;height:26px!important;border-width:1.5px!important}.it .eje-h b{font-size:11px!important;padding:3px 7px!important}.it .eje-h h4{font-size:12.5px!important}.it .eje-t p{font-size:11.5px!important;margin-bottom:3px!important;line-height:1.3!important}.it .eje-t ul{gap:1px!important}.it .eje-t li{font-size:10.5px!important;line-height:1.3!important;border-left-width:2.5px!important;padding-left:6px!important;margin:0!important}.it .aus{grid-template-columns:repeat(4,1fr)!important;gap:6px!important}.it .aus-i{border-width:1.5px!important;background:#fff!important}.it .aus .fig{padding-bottom:28px!important}.it .aus-i p{font-size:11.5px!important}.it .rj-i h4{font-size:13px!important;margin-top:2px!important}.it .rj-i p{font-size:11px!important}' +
      '.it .tjs{grid-template-columns:repeat(4,1fr)!important}.it .tjs.n3,.it .tjs.n5,.it .tjs.n6,.it .tjs.n9{grid-template-columns:repeat(3,1fr)!important}.it .tjs.n2{grid-template-columns:1fr 1fr!important}.it .tj{padding:8px 11px!important}' +
      '.it .pie{border:0!important;padding:0!important;margin:4px 0 0!important}.it .nemo{background:#FFF3F8!important}' +
      '.glo{display:grid;grid-template-columns:1fr 1fr;gap:6px}.glo div{border:1.5px solid #D9DEE6;border-left:5px solid var(--c);border-radius:10px;padding:6px 11px;font:700 14px/1.35 Nunito;color:#3d4b66}.glo b{color:#1B2A4A;font-size:15px}' +
      '.not{border:1.5px dashed #B9C2CF;border-radius:14px;padding:9px 15px;background:repeating-linear-gradient(#fff 0 33px,#DDE3EA 33px 34.5px) 0 14px/100% 100% no-repeat;background-clip:content-box}.not b{font:1000 13.5px Nunito;letter-spacing:.06em;text-transform:uppercase;color:#6b7388;background:#fff;padding-right:10px}' +
      '.prac{border:1.5px solid #16A82B;border-radius:14px;padding:11px 15px 8px;box-sizing:border-box;display:flex;flex-direction:column;background:#fff}.prac h4{margin:0 0 8px;font:1000 14px Nunito;letter-spacing:.06em;text-transform:uppercase;color:#0F7A1F}' +
      '.prac .cols{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:0 24px}.prac .cols>div{display:flex;flex-direction:column;justify-content:space-evenly}.prac .pq{padding:0 0 11px;font:700 14px/1.34 Nunito;color:#1B2A4A}.prac .pq>b{font-weight:900}.prac .pq>b i{font-style:normal;color:#16A82B;margin-right:5px}.prac .pq em{font:800 11px Nunito;color:#6b7388;margin-left:5px;white-space:nowrap}' +
      '.prac .pq>div>span{display:block;padding-left:20px;margin-top:3px;font-size:13.5px;color:#3d4b66}.prac .jun{display:flex;flex-wrap:wrap;gap:0 16px;padding-left:20px}.prac .pq>.jun>span{padding:0}.prac .pq>div>span>b{color:#0F7A1F}.prac .cl{border-top:1px dashed #B9C2CF;padding-top:5px;font:800 11.5px Nunito;color:#6b7388;transform:rotate(180deg);text-align:left}' +
      '.tit{display:flex;align-items:center;gap:16px;background:#EAF7EC;border-radius:16px;padding:12px 22px;border-left:13px solid #1B2A4A}.tit i{font:1000 34px Nunito;color:#16A82B}.tit b{font:1000 25px/1.15 Nunito;color:#1B2A4A;display:block}.tit small{font:900 11px Nunito;letter-spacing:.16em;color:#0F7A1F}' +
      '.cie{display:flex;gap:18px;align-items:center;border:2px solid #16A82B;border-radius:16px;padding:14px 20px}.cie svg{width:112px;height:112px;flex:none}.cie b{font:1000 21px Nunito;display:block}.cie span{font:700 15px/1.4 Nunito;color:#3d4b66}' +
      '.tema{display:flex;align-items:center;gap:16px;background:var(--tc);border-radius:16px;padding:13px 24px;color:#fff}.tema small{font:900 13px Nunito;letter-spacing:.16em;white-space:nowrap}.tema b{font:1000 33px/1.1 Nunito}' +
      '.port .bl{position:absolute;left:26px;top:26px;width:742px;height:566px;border-radius:30px;background:var(--ca);overflow:hidden}.port .bl>svg{position:absolute;inset:0}' +
      '.port .lg{position:absolute;left:58px;top:56px;background:#fff;border-radius:16px;padding:11px 18px}.port .lg svg{height:46px;width:auto;display:block}.port .cu2{position:absolute;right:58px;top:66px;font:1000 21px Nunito;color:#fff;border:2.5px solid #fff;border-radius:99px;padding:7px 22px}' +
      '.port h1{position:absolute;left:58px;top:166px;width:680px;margin:0;font:1000 112px/.94 Nunito;letter-spacing:-.02em;color:#fff;text-align:left}.port h1.m{font-size:98px}.port h1.l{font-size:66px;line-height:1}' +
      '.port .pas{position:absolute;left:58px;top:452px;display:grid;gap:10px;justify-items:start}.port .pas b{font:1000 23px Nunito;color:#1B2A4A;background:#FFCD00;border-radius:11px;padding:6px 16px}.port .pas span{font:900 19px Nunito;color:#fff}' +
      '.port .bu{position:absolute;right:44px;top:276px;height:372px;width:auto}' +
      '.port .temas{position:absolute;left:44px;right:44px;top:664px;display:grid;gap:26px;text-align:left}.port .temas b{display:block;font:1000 22px Nunito;color:var(--tc);border-bottom:3px solid var(--tc);padding-bottom:4px;margin-bottom:10px}' +
      '.port ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}.port ol.dos{grid-template-columns:1fr 1fr;gap:9px 26px}.port li{display:flex;gap:10px;align-items:center;font:900 15.5px/1.15 Nunito;color:#1B2A4A}.port li i{flex:none;width:27px;height:27px;border-radius:8px;background:var(--tc);color:#fff;display:grid;place-items:center;font:1000 14.5px Nunito}.port .temas.t3 li{font-size:13px}.port .och ol{gap:4px}.port .och li{font-size:14px}.port .och li i{width:23px;height:23px;font-size:12.5px;border-radius:7px}.port .temas section{display:grid;gap:12px;align-content:start}.port .sinb b{display:none}.port .temas.sinb section{gap:8px}.port .temas.uno li{font-size:18px}.port ol.dos.tres{grid-template-columns:repeat(3,1fr);gap:9px 14px}.port .temas.uno .tres li{font-size:14px;gap:8px}' +
      '.port .fr{position:absolute;left:26px;right:26px;bottom:26px;height:138px;border:2.5px solid var(--ca);border-radius:24px;display:flex;align-items:center;gap:18px;padding:0 14px 0 26px}.port .fr p{flex:1;margin:0;display:flex;gap:8px;font:900 18px Nunito;color:#1B2A4A}.port .fr u{flex:1;border-bottom:2px solid #1B2A4A}.port .fr div{text-align:right;font:1000 17px/1.2 Nunito;color:#1B2A4A}.port .fr small{display:block;font:800 14px Nunito;color:#3d4b66}.port .fr svg{width:112px;height:112px;flex:none}' +
      '.port .t svg,.port .cir svg{width:100%;height:100%;display:block}.port .lp-s{display:none}' +
      '.mur{position:absolute;left:26px;top:26px;width:742px;height:640px;display:grid;gap:10px;grid-template:"a a b" 210px "a a c" 200px "d d e" 210px/1fr 1fr 250px}.mur.m4{grid-template-areas:"a a b" "a a c" "d d d"}.mur .t{border-radius:24px;overflow:hidden;background:#12243A}' +
      '.tar{position:absolute;left:60px;top:470px;width:674px;height:290px;box-sizing:border-box;background:#fff;border-radius:30px;padding:26px 32px;border:3px solid var(--ca);text-align:left}.tar>svg{height:44px;width:auto;display:block}.tar small{display:block;font:1000 15px Nunito;letter-spacing:.14em;color:var(--ca);margin-top:14px;text-transform:uppercase}.port .tar h1{position:static;width:368px;color:#1B2A4A;font:1000 74px/.97 Nunito;margin-top:4px}.port .tar h1.m{font-size:54px;width:370px}.port .tar h1.l{font-size:41px;line-height:1.03}.tar img{position:absolute;right:-6px;bottom:0;height:326px;width:auto}' +
      '.port.mu .temas{top:780px;gap:24px}.port.mu .temas b{display:none}.port.mu .temas.t3 li{font-size:12.5px}.port.mu ol{gap:5px}.port.mu .temas.mas ol{gap:2px}.port.mu .temas.mas li{font-size:13.5px}.port.mu .temas.mas li i{height:21px}.port.mu li{font-size:14.5px;line-height:1.08}.port.mu .temas section{gap:5px}.port.mu .temas.uno li{font-size:16px}.port.mu ol.dos.tres{gap:4px 12px}.port.mu .temas.uno .tres li{font-size:12.5px}.port.mu .tres li i{height:20px;font-size:12px}.port.mu li i{height:23px}.port.mu .fr{height:122px}' +
      '.port.la h1{top:124px;width:640px}.port.la .cir{right:50px;top:222px;width:410px;height:410px;border-width:12px}.port.la .pas{top:236px}.port.la img.bu{left:44px;right:auto;top:392px;height:250px}' +
      '.ban{position:absolute;left:26px;top:26px;width:742px;height:920px;border-radius:30px;overflow:hidden}.ban>div{position:absolute;inset:0}.port.co .cu2{border:0;padding:0;top:70px}.port .cir{position:absolute;box-sizing:border-box;border-radius:50%;overflow:hidden;border:9px solid #fff;background:#12243A}.port.co h1{width:auto;white-space:nowrap}.port.co ol{position:absolute;gap:6px 14px;text-align:left}.port.co li{color:#fff;font-size:15.5px}.port.co li i{background:#fff;color:var(--tc)}' +
      '.contra h2{position:absolute;left:60px;top:62px;width:400px;margin:0;font:1000 54px/1 Nunito;letter-spacing:-.01em;color:#1B2A4A;text-align:left}.contra .sub{position:absolute;left:60px;top:246px;width:320px;margin:0;font:800 20px/1.35 Nunito;color:#3d4b66}.contra .bu{right:36px;top:64px;height:290px}.port h1.l~.bu,.port h1.m~.bu{top:346px;height:302px}' +
      '.contra .trae{position:absolute;left:44px;right:44px;top:398px;display:grid;grid-template-columns:1fr 1fr;gap:12px}.contra .trae div{border:2px solid #D9DEE6;border-left:9px solid var(--c);border-radius:15px;padding:18px 18px}.contra .trae b{display:block;font:1000 20px Nunito;color:#1B2A4A}.contra .trae span{font:750 15px/1.3 Nunito;color:#3d4b66}' +
      '.contra .gr{position:absolute;left:26px;right:26px;bottom:26px;height:330px;border-radius:30px;background:var(--ca);overflow:hidden}.contra .gr>svg{position:absolute;inset:0}.contra .gr .q{position:absolute;left:32px;top:35px;width:260px;height:260px;background:#fff;border-radius:22px;display:grid;place-items:center}.contra .gr .q svg{width:244px;height:244px}' +
      '.contra .gr .t{position:absolute;left:324px;right:30px;top:50%;transform:translateY(-50%);color:#fff}.contra .gr .t b{display:block;font:1000 40px/1.05 Nunito}.contra .gr .t span{display:block;font:850 18px/1.35 Nunito;margin-top:10px}.contra .gr .t em{display:inline-block;font:1000 23px Nunito;color:#1B2A4A;background:#FFCD00;border-radius:11px;padding:6px 16px;margin-top:14px}';
  }

  /* ---------- Dibujos: fondo oscuro → blanco y letras claras → tinta ---------- */
  function luz(c) {
    var m = /^#([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(c || ''); if (!m) return null;
    var h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
    return (parseInt(h.slice(0, 2), 16) * .3 + parseInt(h.slice(2, 4), 16) * .59 + parseInt(h.slice(4), 16) * .11) / 255;
  }
  var TINTA = { '#C6E000': '#5C6B00', '#FFD86B': '#8F6200', '#8FDBFF': '#0A5C96', '#FF9CA6': '#B3202F', '#D9BFFF': '#6B2FB3', '#FFC87A': '#A65400' };
  var PAPEL = {   // célula eucariota: fondos de citoplasma, agua y ampliaciones, en claro para no gastar tinta
    '#123A5C': '#E3F2FC', '#1E1838': '#F4F0FB', '#3A2608': '#FFF4DC', '#234F2E': '#E4F3DC', '#1B3B22': '#E4F3DC', '#33663A': '#E4F3DC', 'url(#euC)': '#E4F3DC', '#2A1208': '#FFF3EA', '#5A3A1C': '#FFE3CB', 'url(#euMi)': '#FBD9C4',
    '#123018': '#F1FAEA', '#0F4020': '#CFEBBE', 'url(#euKi)': '#D6EDC4', '#1C1740': '#F1EEFB', '#3E2478': '#E6DAF9', '#4A2A5A': '#F3E6FA', '#0E3C5E': '#CDE9FA', '#123A1C': '#DFF3D2', '#4A2402': '#FFE3CB', '#0A0D21': '#C9D3EE',
    '#4A3A08': '#FFF6D6', '#1C4A10': '#E6F5DC', '#0E3A2A': '#E0F2EA', '#5A1420': '#FDE3E5', '#0E2A44': '#fff', '#0B1630': '#F1F6FC', '#3A3F5C': '#D5D9E6'
  };
  function cada(el, q, f) { Array.prototype.forEach.call(el.querySelectorAll(q), f); }
  function aclarar(s) {
    cada(s, '.mv,animate,animateMotion,animateTransform', function (a) { a.parentNode.removeChild(a); });   // el papel no se mueve
    var vb = s.viewBox && s.viewBox.baseVal; if (vb && vb.height > vb.width * 1.2) s.classList.add('alta');
    cada(s, 'rect', function (r) {
      if (r.closest('clipPath,defs')) return;
      var f = luz(r.getAttribute('fill'));
      if ((+r.getAttribute('width') >= 150 && +r.getAttribute('height') >= 90) || /^url\(#pn[A-E]\)$/.test(r.getAttribute('fill'))) {   // pnA…pnE: paneles de Proteínas y ADN
        r.setAttribute('fill', '#fff'); r.setAttribute('fill-opacity', '1');
        if (r.getAttribute('stroke')) r.setAttribute('stroke-opacity', '1'); else { r.setAttribute('stroke', '#D9DEE6'); r.setAttribute('stroke-width', '1.5'); }
      } else if (f != null && f < .16) r.setAttribute('fill', '#fff');
    });
    cada(s, 'circle', function (c) { var f = luz(c.getAttribute('fill')); if (+c.getAttribute('r') >= 70 && f != null && f < .35) c.setAttribute('fill', '#fff'); });   // círculos que son fondo de un texto
    cada(s, '.lp-s path', function (d) { if (d.getAttribute('stroke') === '#100C22') d.setAttribute('stroke', '#fff'); });
    cada(s, 'text', function (t) {
      if (t.textContent === 'H₂O' || t.closest('[data-letra]')) return;
      var f = (t.getAttribute('fill') || '').toUpperCase(), l = luz(f), a = t.previousElementSibling;
      if (a && /circle|ellipse/.test(a.tagName) && t.textContent.length < 4) return;   // letra dentro de una esfera
      if (l == null || l > .38) t.setAttribute('fill', TINTA[f] || '#1B2A4A');
    });
    cada(s, 'path,ellipse,rect', function (d) { var f = PAPEL[d.getAttribute('fill')]; if (f) d.setAttribute('fill', f); });
    cada(s, '[data-papel]', function (d) { d.setAttribute('fill', d.getAttribute('data-papel')); });   // la lámina dice su color en papel
    cada(s, '[data-tinta]', function (d) { d.setAttribute('stroke', '#1B2A4A'); });   // trazo blanco que en papel va oscuro (raíces de Matemática)
    cada(s, 'path[fill="url(#vhB)"]', function (d) { d.setAttribute('fill', '#E3F2FC'); });   // citoplasma de la lámina vih
    cada(s, 'path', function (d) {
      var b = (d.getAttribute('stroke') || '').toLowerCase() === '#fff', r = (d.getAttribute('fill') || '').toLowerCase() === '#fff';
      if (b && (r || (+d.getAttribute('stroke-width') >= 3.5 && !d.getAttribute('stroke-opacity')))) { d.setAttribute('stroke', '#1B2A4A'); if (r) d.setAttribute('fill', '#1B2A4A'); }
    });
  }

  /* ---------- Portada y contraportada ---------- */
  var AREA = { 'ciencia-tecnologia': '#16A82B', matematica: '#0A6EB4', comunicacion: '#7B3FBF', 'ciencias-sociales': '#C2570C' };
  var WEB = 'https://modocachimbo.com/';
  var TRAE = [['#16A82B', 'Teoría ilustrada', 'Láminas, ejemplos y preguntas'], ['#0A6EB4', 'Simulacros', 'Con ranking, como el día del examen'], ['#C2570C', 'Exámenes pasados', 'Practica con los que ya se tomaron'],
    ['#7B3FBF', 'Laboratorio', 'Atlas humano en 3D y simuladores'], ['#C2256B', 'Duelos', 'Reta a tus amigos y gana'], ['#0F7A1F', 'Flashcards y repaso', 'Para que no se te olvide']];
  // Láminas que quedan bien en la portada y qué parte se muestra (viewBox). Van en orden de preferencia; «c» = sirve para el círculo.
  // Lámina nueva → agrégala aquí para que también salga en la portada.
  // Panel de un zigzag: 'nombre#panel' (desde 0). Dibujo de [FIGURA]: tercer valor 1, si no, no se toma.
  var FOCO = { faseluz: ['0 118 440 300'], cadenaresp: ['0 118 440 300'], calvin: ['10 30 420 410', 'c'], mitocondria: ['10 34 420 262'], celvegetal: ['28 44 384 362', 'c'], endomembranas: ['0 0 440 300'], cloroplasto: ['8 36 424 262'], nucleo: ['40 24 380 310', 'c'], virus: ['182 84 250 250', 'c'], bacteria: ['10 100 340 220', 'c'], vih: ['0 20 440 240'], cicloviral: ['0 60 440 250'], gram: ['0 90 440 250'], celula: ['20 20 400 390'], adipocito: ['212 14 218 218', 'c'], celulosa: ['14 14 200 175', 'c'], membrana: ['20 70 400 200'], glucogeno: ['215 30 210 270', 'c'], planta: ['0 0 440 300'], mielina: ['110 190 220 200', 'c'], digestion: ['62 150 220 220', 'c'], seres: ['0 0 440 338'], esteroides: ['20 10 400 420'], ceras: ['0 0 440 350'], vitaminas: ['0 0 440 342'], arteria: ['0 30 440 160'], osas: ['0 0 440 316'], dobleh: ['20 40 180 390', 'c'], proteformas: ['0 0 440 386'], protefunciones: ['0 0 440 250'], niveles: ['0 0 440 250'], traduccion: ['30 110 320 300', 'c'], enzima: ['0 0 440 212'], replicacion: ['0 30 440 310'],
    redmar: ['0 20 440 460'], florpartes: ['50 60 340 440', 'c'], ligadox: ['0 0 440 440'], ciclocel: ['40 100 370 360', 'c'], hojafoto: ['0 0 440 480'], miller: ['60 0 380 460', 'c'], piramide: ['30 0 340 400', 'c'], hongoseta: ['60 10 320 290', 'c'], recombinante: ['0 90 440 440', 'c'], meiosis: ['0 0 440 440'], krebs: ['0 200 440 400', 'c'], tiempovida: ['150 240 290 360'], zonasmar: ['0 70 440 410'], ciclomalaria: ['0 0 440 520'], moscamorgan: ['0 0 440 460'], gametogen: ['0 0 440 440'], quimicaevo: ['140 0 300 300'], carbono: ['0 20 440 460'], bactcel: ['50 30 340 500'], locusgen: ['20 60 400 420'], controlciclo: ['100 0 340 320'], homologos: ['0 0 440 470'], lagozon: ['0 0 440 320'], arbolani: ['180 0 220 340'], epistasis: ['0 0 440 460'], respira: ['0 0 440 440'],
    epiregion: ['0 110 440 330', 'c'], pielhi: ['0 40 440 440'], conechi: ['0 60 440 440'], estratoshi: ['0 80 440 400'], cartcelhi: ['0 30 440 310'], neuest: ['60 40 320 330', 'c'], neufun: ['0 20 440 440'], fibmus: ['10 40 425 370', 'c'], orgmus: ['0 0 430 440'], sinqui: ['0 0 440 470'], osteona: ['25 80 410 340', 'c'], craneo: ['30 95 430 430', 'c'], esqueleto: ['100 10 230 340'], huesolargo: ['110 0 240 330'], mano: ['50 60 320 420'], columna: ['100 0 270 420'], orglinf: ['130 20 240 340', 'c'], tubosangre: ['0 40 440 320'], fagocita: ['0 100 440 270'], linsangre: ['0 0 440 300'], eritro: ['20 30 205 135'], corazon: ['65 50 320 410', 'c'], corext: ['70 50 370 410', 'c'], circula: ['0 40 440 300'], cayado: ['0 20 440 420'], ubicor: ['0 0 440 400'], pulmones: ['0 0 400 420', 'c'], viasresp: ['20 20 400 530'], acino: ['15 60 410 400'], nasal: ['80 0 370 330'], cortetraq: ['40 0 360 330', 'c'], tubodig: ['30 180 380 460', 'c'], estomago: ['15 0 380 440'], higado: ['0 30 440 340'], grueso: ['30 70 370 430'], lengua: ['60 0 350 440'], rinonext: ['14 20 415 420', 'c'], corpusren: ['30 40 370 370', 'c'], viasuri: ['40 80 360 420'], nefrona: ['0 30 330 480'], cubrinon: ['0 40 440 380'], hipotal: ['20 40 400 430', 'c'], tiroides: ['20 90 400 380'], folitiro: ['0 20 440 440', 'c'], pineal: ['40 60 340 360'], portahip: ['0 0 400 520'], placenta: ['20 20 400 430', 'c'], fecunda: ['60 50 390 400', 'c'], ovarioc: ['0 70 430 340'], celtest: ['0 35 430 380', 'c'], mamacorte: ['0 30 420 420'],
    laminaoro: ['170 0 250 250'], cambiosest: ['0 0 440 430'], matener: ['60 20 120 100'], atomozonas: ['236 36 200 200', 'c'], separaliq: ['0 0 170 130'], gotaaceite: ['40 20 380 370'], formasmat: ['0 20 220 110'], quarksn: ['25 0 110 110'], valbromo: ['62 0 300 292', 'c'], gatosch: ['48 0 126 124'], capasq: ['0 20 440 250'], numcuant: ['30 0 110 92'], magnetismo: ['0 0 130 80'], orbitales: ['25 0 110 110'], girosp: ['30 0 130 110'], serrucho: ['0 0 440 326'], gruposa: ['25 0 110 110', 'c'], telurico: ['90 0 250 330'], zefec: ['40 20 220 200'], tablametal: ['0 0 440 250'], metalprop: ['5 0 150 90'], porclasif: ['25 5 110 100'], radiocat: ['0 0 220 100'], moseleyrx: ['20 60 400 190'], enhcl: ['90 20 330 180'], tpaq: ['0 0 440 300'], redcris: ['80 8 280 280', 'c'], comparte: ['20 20 370 210'], marelec: ['50 50 330 190'], geometrias: ['0 0 160 95'], puenteh: ['70 10 300 300'], sustcasa: ['0 0 160 100'], transfiere: ['0 30 440 200'], covalentes: ['15 5 130 85'], hibridos: ['0 10 160 90'], formaoxac: ['280 40 150 150', 'c'], mapafunc: ['0 0 440 400'], oxdoble: ['20 20 130 70'], lluviaac: ['0 0 440 290'], puenteo: ['10 0 140 90'], cationanion: ['0 0 110 100'], clasesal: ['0 10 160 80'], neutral: ['30 0 380 290'], hidacid: ['15 0 130 85'], cuantosel: ['15 5 130 85'], gachaus: ['35 0 90 90', 'c'], gaestado: ['20 0 190 230'], gacn: ['170 10 260 215'], gadalton: ['0 0 440 215'], gavar: ['100 0 330 270'], gamezcla: ['20 10 190 220'], gaprop: ['0 0 160 100'], gaboyus: ['0 0 160 110'], rxenerg: ['25 5 110 105', 'c'], rxzinc: ['230 0 205 250'], rxredox: ['0 0 440 250'], rxelec: ['0 0 440 150'], rxevid: ['30 0 110 110'], rxmedio: ['25 0 110 110'], rxadic: ['25 0 120 110'], esmasa: ['25 0 110 95', 'c'], esuma: ['210 40 220 200', 'c'], esunmol: ['25 20 110 85', 'c'], espuente: ['0 20 440 230'], escuenta: ['10 20 140 90'], esrend: ['25 15 110 90', 'c'], eslavoi: ['0 20 440 200'], eslimit: ['0 20 440 190'], espureza: ['100 20 330 200'], sotitula: ['30 0 230 260', 'c'], sosal: ['60 20 330 215'], somolal: ['20 0 100 105'], sovolm: ['10 0 100 110'], sodiluc: ['20 10 400 215'], sohidra: ['230 20 210 210'], somezcla: ['60 10 310 220'], soconduce: ['20 0 110 110'], qohibri: ['20 0 120 110', 'c'], qocristal: ['0 10 160 95'], qoradical: ['20 0 120 100', 'c'], qoclases: ['0 10 160 100'], qooxig: ['10 5 90 100', 'c'], qonitro: ['10 35 120 75'], qohistoria: ['0 0 160 90'], qocombus: ['0 5 160 100'], qoaleno: ['20 30 400 180'], vemagnitud: ['50 10 120 118', 'c'], paralelog: ['60 40 300 240', 'c'], veespacio: ['60 20 350 290', 'c'], elemvector: ['40 20 380 280'], vecerrado: ['10 5 140 115'], venula: ['20 10 120 115'], unitarios: ['40 30 380 260'], vetriang: ['60 30 340 210'], cinrelativo: ['0 0 210 130'], cincruce: ['25 25 110 80', 'c'], signoacel: ['30 30 150 90'], areavt: ['40 20 360 200'], elemmov: ['10 30 420 230'], encuentros: ['0 30 210 90'], cingrafmru: ['20 10 130 100'], cinencac: ['0 40 210 80'], galileo: ['0 40 440 180'], lanzavertical: ['0 0 440 370', 'c'], parabola: ['40 20 380 290', 'c'], transmision: ['15 5 190 105', 'c'], tirohorizontal: ['0 20 440 280'], mcuvel: ['40 0 130 130'], circular: ['60 20 290 290'], doscaida: ['100 0 110 150'], poleas: ['30 0 110 160', 'c'], friccion: ['90 30 240 120', 'c'], palancas: ['0 25 160 80', 'c'], semaforo: ['0 0 220 210'], fricplano: ['0 0 160 125'], momento: ['40 80 380 190'], inercia: ['0 20 210 110'], vuelco: ['30 0 110 120'], accionreac: ['50 0 130 130'], dclplano: ['40 40 380 260'], ascensor: ['25 50 110 125', 'c'], sistemas: ['20 40 110 90', 'c'], centripeta: ['20 0 120 120', 'c'], juntoatado: ['20 20 150 100'], girovert: ['25 0 110 130'], planodin: ['10 0 190 145'], planosube: ['10 0 190 145'], girohoriz: ['60 40 100 95'], trabajofuerzas: ['0 0 160 130'], potenciales: ['0 0 150 130'], montana: ['20 20 400 270'], eficiencia: ['110 40 200 180', 'c'], resortetrabajo: ['0 20 210 110'], casosenergia: ['0 30 130 110'], potvel: ['0 20 210 110'], signotrabajo: ['0 30 160 100'], flota: ['20 15 125 115', 'c'], densidades: ['110 30 210 290'], prensa: ['40 20 380 290'], torricelli: ['0 0 210 135'], tubou: ['80 20 280 280'], chorros: ['0 0 440 370'], atados: ['20 20 120 120'], mezclas: ['0 0 210 110'], propaga: ['0 0 160 130', 'c'], termometros: ['60 50 350 300'], dilata: ['0 30 160 100'], estados: ['25 0 110 125'], calentar: ['0 0 210 138'], curvafase: ['60 20 360 290'], agujero: ['30 5 150 125'], mezclahielo: ['20 0 180 130'], lineascampo: ['25 0 150 150', 'c'], electriza: ['5 0 140 130'], trabajocarga: ['25 30 90 75'], condensador: ['40 20 360 280'], conductaisla: ['40 0 130 130'], signocarga: ['20 0 160 130'], tresfuerzas: ['0 40 160 70'], asociacond: ['10 20 180 140'], circuitosimple: ['130 0 190 170', 'c'], serieparal: ['10 0 180 165'], kirchhoff: ['0 10 200 140'], focos: ['10 0 190 145'], factoresres: ['5 5 190 110'], trucoscirc: ['0 10 210 90'], fuentesmalla: ['15 10 190 120'],
    circuito: ['0 120 440 340', 'c'], 'funciones#2': ['4 214 212 142'], 'funciones#3': ['224 214 212 142'], 'funciones#0': ['4 32 212 142'], 'funciones#5': ['224 396 212 142'], 'caracteres#0': ['40 34 140 120', 'c'], 'variedades#0': ['10 32 200 135'], 'ciencias#2': ['4 186 212 114'], 'caracteres#1': ['224 32 212 124'], romances: ['0 0 440 400'], 'vocalicas#5': ['265 372 130 130', 'c'], 'acentos#2': ['4 216 212 144'], 'vocalicas#2': ['4 202 212 130'], 'homofonas#0': ['4 32 212 118'], letrasgj: ['10 10 420 170', '', 1], 'homofonas#2': ['4 190 212 118'], 'morfemas#0': ['60 32 100 90', 'c'], 'otrosproc#0': ['4 32 212 142'], 'formacion#3': ['224 214 212 142'], 'afijos#0': ['4 32 212 142'], 'otrosproc#3': ['224 214 212 142'], 'denota#0': ['10 42 130 125', 'c'], 'tiposigno#3': ['224 214 212 142'], 'propsigno#0': ['4 32 212 142'], 'tiposigno#2': ['4 214 212 142'], 'tiposigno#0': ['4 32 212 142'], 'formanom#3': ['276 214 112 90', 'c'], 'generonom#2': ['4 214 212 142'], 'generonom#3': ['224 214 212 142'], 'clasesnom#2': ['4 214 212 142'], 'clasesnom#1': ['224 32 212 142'], 'numerales#3': ['272 214 104 86', 'c'], 'clasesadj#3': ['224 214 212 142'], 'determinat#4': ['4 396 212 142'], 'gradosadj#2': ['4 214 212 142'], 'numerales#2': ['4 214 212 142'], 'relaint#0': ['36 32 96 84', 'c'], 'usosse#3': ['228 214 204 136'], 'usosse#0': ['4 32 212 142'], 'clasespron#1': ['224 32 212 142'], 'personasgram#2': ['4 214 212 142'], 'modosverbo#0': ['59 32 104 88', 'c'], 'clasesverbo#2': ['10 216 200 132'], 'verboides#1': ['224 32 212 142'], 'verboides#0': ['10 34 200 132'], 'accidverbo#1': ['224 32 212 142'], 'partessujeto#1': ['278 32 104 90', 'c'], 'actitudhab#2': ['4 214 212 142'], 'complverbo#2': ['4 214 212 142'], 'coordinadas#2': ['4 214 212 142'], 'actitudhab#0': ['4 32 212 142'], 'epicasmay#1': ['296 36 134 134', 'c'], 'dramasmay#0': ['4 32 212 142'], 'epicasmay#0': ['4 32 212 142'], 'simet#2': ['4 214 212 142'], 'liricasmay#2': ['4 214 212 142'], 'tresreinos#2': ['10 218 134 134', 'c'], 'partesodisea#1': ['224 32 212 142'], 'tragicos#1': ['224 32 212 142'], 'trescantares#0': ['4 32 212 142'], clasicocar: ['10 10 420 185', '', 1], 'tragshakes#2': ['40 218 140 134', 'c'], veronafig: ['10 10 420 200', '', 1], 'tragshakes#1': ['224 32 212 142'], fabulasfig: ['10 10 420 195', '', 1], 'tragshakes#3': ['224 214 212 142'], 'rimastemas#1': ['260 36 140 134', 'c'], faustofig: ['10 10 420 190', '', 1], 'rimastemas#3': ['224 214 212 142'], emmafig: ['10 10 420 195', '', 1], espejoreal: ['10 10 420 190', '', 1], 'ismosz#3': ['284 218 134 134', 'c'], 'ismosz#1': ['224 32 212 142'], 'ismosz#0': ['4 32 212 142'], icebergfig: ['14 12 410 220', '', 1], viejomar: ['10 10 420 215', '', 1], 'salidasq#1': ['244 36 140 134', 'c'], barrocofig: ['10 10 420 190', '', 1], 'salidasq#2': ['4 214 212 142'], 'ascmist#1': ['224 32 212 142'], comedianueva: ['10 10 420 195', '', 1], 'librosl#0': ['78 36 132 134', 'c'], 'librosl#2': ['4 214 212 142'], 'trilogiar#0': ['4 32 212 142'], 'nivolasz#1': ['224 32 212 142'], 'trilogiar#2': ['4 214 212 142'], 'huevosz#0': ['40 34 140 138', 'c'], ollantafig: ['10 10 420 195', '', 1], cronicafig: ['10 10 420 190', '', 1], 'huevosz#1': ['224 32 212 142'], 'renacol#1': ['224 32 212 142'], 'pradaz#1': ['260 36 140 134', 'c'], 'melgarz#0': ['4 32 212 142'], tradicionfig: ['10 10 420 195', '', 1], 'pradaz#0': ['4 32 212 142'], 'melgarz#2': ['4 214 212 142'], 'vallejoz#2': ['40 218 140 134', 'c'], modernope: ['10 10 420 190', '', 1], 'vallejoz#0': ['4 32 212 142'], ciudadfig: ['10 10 420 190', '', 1], 'vallejoz#1': ['224 32 212 142'], 'prefgriegos#0': ['59 32 104 90', 'c'], 'preflatinos#3': ['224 214 212 142'], 'preflatinos#0': ['4 32 212 142'], cuerpogriego: ['0 0 140 110'], 'elemlatinos#2': ['4 214 212 142'], 'homografas#0': ['12 32 98 98', 'c'], holobici: ['20 10 400 270', '', 1], 'clasesin#0': ['4 32 212 142'], 'paronimas#0': ['4 32 212 142'], 'clasesant#1': ['224 32 212 142'], 'nivelesleer#0': ['86 38 106 90', 'c'], 'intenciones#3': ['224 214 212 142'], arboltexto: ['0 0 440 320', '', 1], 'incompat#1': ['224 32 212 142'], 'intenciones#2': ['4 214 212 142'], 'contenidotx#0': ['24 37 104 90', 'c'], retratogato: ['70 20 300 240', '', 1], 'contenidotx#1': ['224 32 212 142'], lineacuento: ['10 20 420 245', '', 1], 'argumentos#2': ['4 214 212 142'], 'distractores#4': ['99 396 115 105', 'c'], balanzasin: ['10 10 420 185', '', 1], 'clasesinx#2': ['4 214 212 142'], calmafuego: ['10 10 420 175', '', 1], termogrado: ['20 10 400 190', '', 1], 'clasesantx#1': ['236 40 96 90', 'c'], 'clasesantx#0': ['4 32 212 142'], 'criteriosant#1': ['224 32 212 142'], 'clasesantx#2': ['4 214 212 142'], ligeroctx: ['10 10 420 205', '', 1], 'criteriosexc#5': ['240 396 125 105', 'c'], 'clasesserie#4': ['4 396 212 142'], trenserie: ['10 46 130 95', '', 1], 'criteriosexc#2': ['4 214 212 142'], ordenserie: ['10 10 420 170', '', 1], 'trampaselim#1': ['298 40 108 94', 'c'], temaenfoque: ['150 40 140 120', '', 1], 'trampaselim#0': ['4 32 212 142'], tapaoracion: ['20 0 420 200', '', 1], 'trampaselim#3': ['224 214 212 142'], 'relana1#5': ['334 398 102 92', 'c'], 'relana1#2': ['4 214 212 142'], 'relana2#4': ['4 396 212 142'], 'relana1#3': ['224 214 212 142'], gatollanta: ['10 10 420 190', '', 1], 'relconcept#0': ['19 32 160 120', 'c'], cajaconcepto: ['10 10 420 180', '', 1], 'relconcept#2': ['4 214 212 142'], pruebasin: ['10 10 420 180', '', 1], 'relconcept#1': ['224 32 212 142'],
    /*mat*/ algcubo: ['12 44 136 136', 'c', 1], algescalera: ['0 0 316 208', '', 1], algbalanza: ['0 0 300 184', '', 1], algcadena: ['0 0 280 184', '', 1], algbloques: ['0 0 300 174', '', 1], polmaquina: ['75 25 150 150', 'c', 1], polfichas: ['0 0 312 186', '', 1], polrect: ['0 0 372 196', '', 1], polescalon: ['0 0 346 178', '', 1], polparejas: ['0 0 306 188', '', 1], pncubo: ['20 12 176 176', 'c', 1], pncuadrado: ['0 0 344 190', '', 1], pntrinomio: ['0 0 344 196', '', 1], pninverso: ['0 0 344 188', '', 1], pndifcuad: ['0 0 412 186', '', 1], cnescalera: ['71 5 180 180', 'c', 1], rufcamino: ['0 0 304 188', '', 1], divbarra: ['0 0 324 184', '', 1], cnlugares: ['0 0 336 190', '', 1], horpartes: ['0 0 330 254', '', 1], facrect: ['21 13 180 180', 'c', 1], facvenn: ['0 0 312 188', '', 1], facaspa: ['0 0 312 178', '', 1], facdoble: ['0 0 304 194', '', 1], facguia: ['0 0 318 184', '', 1], raddoble: ['28 14 180 180', 'c', 1], radlado: ['0 0 312 186', '', 1], radsuma: ['0 0 312 182', '', 1], radsaca: ['0 0 312 186', '', 1], radcompleta: ['0 0 312 192', '', 1], comcirculo: ['22 14 155 155', 'c', 1], comciclo: ['0 0 326 188', '', 1], comhexa: ['0 0 336 184', '', 1], commodulo: ['0 0 336 184', '', 1], comsuma: ['0 0 324 186', '', 1], ecucompleta: ['18 17 172 172', 'c', 1], ecubalanza: ['0 0 320 198', '', 1], ecumulti: ['0 0 324 184', '', 1], ecueje: ['0 0 318 184', '', 1], ecudiscri: ['0 0 332 172', '', 1], ineparab: ['68 0 184 184', 'c', 1], inerecta: ['0 0 318 186', '', 1], inesignos: ['0 0 328 188', '', 1], ineraiz: ['0 0 322 184', '', 1], inegira: ['0 0 320 184', '', 1], funcuadra: ['74 2 176 176', 'c', 1], fundominio: ['0 0 320 198', '', 1], funbasicas: ['0 0 328 200', '', 1], funsagital: ['0 0 342 196', '', 1], funinversa: ['0 0 324 188', '', 1], logabsorbe: ['68 12 160 160', 'c', 1], logbaja: ['0 0 318 194', '', 1], logpromesa: ['0 0 330 204', '', 1], logarbol: ['0 0 330 204', '', 1], logparalelo: ['0 0 366 196', '', 1], conbolsa: ['16 2 166 166', 'c', 1], contres: ['0 0 372 188', '', 1], conunion: ['0 0 336 170', '', 1], conregiones: ['0 0 340 184', '', 1], connumeros: ['0 0 340 204', '', 1], numidea: ['11 28 120 120', 'c', 1], numpuente: ['0 0 348 184', '', 1], numbalanza: ['0 0 336 178', '', 1], numcapicua: ['0 0 336 186', '', 1], numpoli: ['0 0 342 180', '', 1], dvbciclo: ['12 14 205 205', 'c', 1], dvbgrupos: ['0 0 336 174', '', 1], dvbfraccion: ['0 0 336 176', '', 1], dvbcoincide: ['0 0 336 180', '', 1], dvbrecta: ['0 0 336 166', '', 1], prmeuler: ['28 8 172 172', 'c', 1], prmarbol: ['0 0 336 184', '', 1], prmcriba: ['0 0 336 178', '', 1], prmraiz: ['0 0 340 168', '', 1], prmpesi: ['0 0 340 176', '', 1], racrueda: ['22 8 175 175', 'c', 1], racarea: ['0 0 344 158', '', 1], ractanque: ['0 0 340 172', '', 1], racpropia: ['0 0 356 156', '', 1], racequiv: ['0 0 340 156', '', 1], mcdvenn: ['86 6 172 172', 'c', 1], mcdluces: ['0 0 350 162', '', 1], mcdlosetas: ['0 0 356 160', '', 1], mcdrect: ['0 0 300 150', '', 1], mcdfactores: ['0 0 372 170', '', 1], rznmedia: ['20 0 146 146', 'c', 1], rznmezcla: ['0 0 356 160', '', 1], rznedades: ['0 0 312 150', '', 1], rznentera: ['0 0 320 152', '', 1], rznfiesta: ['0 0 360 160', '', 1], magengra: ['32 16 124 124', 'c', 1], magip: ['0 0 352 162', '', 1], maggraf: ['0 0 352 156', '', 1], magdp: ['0 0 352 154', '', 1], magreparto: ['0 0 352 146', '', 1], pctgrid: ['14 4 146 146', 'c', 1], pctprecio: ['0 0 336 164', '', 1], pctmezcla: ['0 0 336 146', '', 1], pctcompuesto: ['0 0 336 172', '', 1], pctgrupo: ['0 0 336 130', '', 1], gmsecante: ['65 10 165 165', 'c', 1], gmbisec: ['0 0 326 152', '', 1], gmclases: ['0 0 344 214', '', 1], gmposicion: ['0 0 350 154', '', 1], gmcomple: ['0 0 344 154', '', 1], gmpitagoras: ['45 2 200 200', 'c', 1], gmtrielem: ['0 0 336 180', '', 1], gmmariposa: ['0 0 336 194', '', 1], gmnotables: ['0 0 344 216', '', 1], gmalturas: ['0 0 344 152', '', 1], gpregular: ['26 8 168 168', 'c', 1], gpelem: ['0 0 320 170', '', 1], gpsuma: ['0 0 336 166', '', 1], gpvarignon: ['0 0 340 178', '', 1], gpparalelo: ['0 0 306 166', '', 1], gqelem: ['28 8 160 160', 'c', 1], gqtangente: ['0 0 336 180', '', 1], gqinscr: ['0 0 330 172', '', 1], gqpitot: ['0 0 344 178', '', 1], gqposic: ['0 0 342 212', '', 1], pninc: ['26 10 168 168', 'c', 1], pnbari: ['0 0 332 186', '', 1], pnorto: ['0 0 340 184', '', 1], pncirc: ['0 0 344 168', '', 1], pnlineas: ['0 0 344 278', '', 1], pysombra: ['14 36 130 130', 'c', 1], pybisec: ['0 0 312 146', '', 1], pysemej: ['0 0 340 160', '', 1], pytales: ['0 0 344 172', '', 1], pyformas: ['0 0 344 138', '', 1], rmptolomeo: ['15 4 168 168', 'c', 1], rmrect: ['0 0 338 190', '', 1], rmpotencia: ['0 0 352 152', '', 1], rmmediana: ['0 0 344 178', '', 1], rmheron: ['0 0 326 174', '', 1], arcirc: ['6 6 125 125', 'c', 1], arsemej: ['0 0 342 186', '', 1], arceviana: ['0 0 344 164', '', 1], ardiag: ['0 0 336 160', '', 1], arsombra: ['0 0 344 138', '', 1], geesfera: ['8 6 160 160', 'c', 1], gepoli: ['0 0 304 256', '', 1], gepiramide: ['0 0 346 172', '', 1], getresp: ['0 0 330 174', '', 1], geprisma: ['0 0 344 174', '', 1], gacirc: ['34 19 124 124', 'c', 1], gaparab: ['0 0 338 172', '', 1], garecta: ['0 0 334 156', '', 1], gaplano: ['0 0 348 160', '', 1], gadistrec: ['0 0 340 144', '', 1], tasexa: ['10 18 148 148', 'c', 1], tarueda: ['0 0 338 182', '', 1], tanotab: ['0 0 332 164', '', 1], taradian: ['0 0 338 200', '', 1], tapoleas: ['0 0 344 158', '', 1], tbrumbo: ['2 5 186 186', 'c', 1], tbvert: ['0 0 342 186', '', 1], tblados: ['0 0 290 176', '', 1], tbnotab: ['0 0 344 268', '', 1], tbmitad: ['0 0 278 166', '', 1], tcradar: ['30 5 155 155', 'c', 1], tcnormal: ['0 0 330 176', '', 1], tcfigura: ['0 0 330 178', '', 1], tcpunto: ['0 0 336 172', '', 1], tccoter: ['0 0 336 172', '', 1], tdhorizontal: ['47 13 150 150', 'c', 1], tdrueda: ['0 0 340 178', '', 1], tdvertical: ['0 0 340 180', '', 1], tdparejas: ['0 0 342 172', '', 1], tdref: ['0 0 338 180', '', 1], tecomp: ['12 24 140 140', 'c', 1], teonda: ['0 0 340 170', '', 1], tebase: ['0 0 344 170', '', 1], tetan: ['0 0 336 166', '', 1], tepita: ['0 0 346 172', '', 1], tfdoble: ['8 4 168 168', 'c', 1], tfdegrada: ['0 0 338 152', '', 1], tfsesenta: ['0 0 334 154', '', 1], tfmitad: ['0 0 334 166', '', 1], tffiguras: ['0 0 330 160', '', 1], tgsenos: ['10 4 176 176', 'c', 1], tgtriangulo: ['0 0 344 158', '', 1], tgserie: ['0 0 326 162', '', 1], tgpromedio: ['0 0 330 164', '', 1], tgcoseno: ['0 0 334 164', '', 1], thnoria: ['10 6 168 168', 'c', 1], thtangente: ['0 0 344 186', '', 1], thmaximo: ['0 0 344 170', '', 1], thlineas: ['0 0 340 178', '', 1], tharea: ['0 0 344 184', '', 1], tirango: ['20 5 155 155', 'c', 1], tiola: ['0 0 344 156', '', 1], ticinco: ['0 0 350 162', '', 1], titangente: ['0 0 358 178', '', 1], tiperiodo: ['0 0 344 176', '', 1], tjrangos: ['15 12 148 148', 'c', 1], tjgraficas: ['0 0 354 184', '', 1], tjecuacion: ['0 0 340 174', '', 1], tjcomplemento: ['0 0 344 156', '', 1], tjtriangulo: ['0 0 336 166', '', 1], xasimetria: ['52 10 144 144', 'c', 1], xapobla: ['0 0 346 180', '', 1], xavaria: ['0 0 348 176', '', 1], xarelativa: ['0 0 344 162', '', 1], xaconteo: ['0 0 352 162', '', 1], xbcircular: ['4 4 158 158', 'c', 1], xbbarras: ['0 0 346 166', '', 1], xbhisto: ['0 0 344 160', '', 1], xbojiva: ['0 0 352 164', '', 1], xbdobles: ['0 0 346 172', '', 1], xcsimetrica: ['46 6 140 140', 'c', 1], xcmedia: ['0 0 344 170', '', 1], xcbalanza: ['0 0 330 170', '', 1], xcarmonica: ['0 0 344 168', '', 1], xcagrupada: ['0 0 350 172', '', 1], xdclase: ['60 4 150 150', 'c', 1], xdtipos: ['0 0 346 166', '', 1], xdsesgo: ['0 0 350 158', '', 1], xddiagonal: ['0 0 348 168', '', 1], xdformula: ['0 0 320 158', '', 1], xeojiva: ['188 18 144 144', 'c', 1], xecentro: ['0 0 350 178', '', 1], xecasillas: ['0 0 336 168', '', 1], xeformula: ['0 0 336 160', '', 1], xeplan: ['0 0 344 164', '', 1], xfinverso: ['61 4 160 160', 'c', 1], xfdeciles: ['0 0 344 174', '', 1], xfcortes: ['0 0 344 188', '', 1], xfagrupada: ['0 0 346 156', '', 1], xflugar: ['0 0 334 174', '', 1], xgestandar: ['104 6 136 136', 'c', 1], xgcuadrados: ['0 0 336 166', '', 1], xgdistancias: ['0 0 336 176', '', 1], xgidea: ['0 0 336 142', '', 1], xgescala: ['0 0 344 178', '', 1], xhpodio: ['13 16 124 124', 'c', 1], xhropa: ['0 0 344 186', '', 1], xhhelados: ['0 0 348 180', '', 1], xhmesa: ['0 0 338 170', '', 1], xhfactorial: ['0 0 344 158', '', 1], xiruleta: ['14 2 145 145', 'c', 1], xidado: ['0 0 346 156', '', 1], xiurna: ['0 0 340 146', '', 1], xireposicion: ['0 0 348 168', '', 1], xiensayos: ['0 0 344 160', '', 1], xjachica: ['25 22 116 116', 'c', 1], xjurnas: ['0 0 336 148', '', 1], xjprueba: ['0 0 340 180', '', 1], xjarbol: ['0 0 346 166', '', 1], xjbayes: ['0 0 340 146', '', 1] /*fmat*/,
    /*soc*/ 'cddeclara#1': ['268 38 132 132', 'c'], 'cdorigen#0': ['7 35 206 136'], 'cddeclara#0': ['7 35 206 136'], 'cdgenera#2': ['7 217 206 136'], 'cdinter#0': ['7 35 206 136'], 'cdtiposhc#1': ['298 38 132 132', 'c'], 'cdgarantia#0': ['7 35 206 136'], 'cdtiposhc#0': ['7 35 206 136'], 'cdpopular#0': ['7 35 206 136'], 'cdpopular#1': ['227 35 206 136'], 'cdtipofam#3': ['264 220 132 132', 'c'], 'cdtipofam#1': ['227 35 206 136'], 'cdparentes#1': ['227 35 206 136'], 'cdparentes#0': ['7 35 206 136'], 'cdfiguras#3': ['227 217 206 136'], 'cdconstit#0': ['38 38 132 132', 'c'], 'cddoscon#0': ['7 35 206 136'], 'cdreforma#1': ['227 35 206 136'], 'cdcontrol#0': ['7 35 206 136'], 'cddoscon#1': ['227 35 206 136'], 'cdtipodem#0': ['78 38 132 132', 'c'], 'cdautorit#0': ['7 35 206 136'], 'cdtipodem#2': ['7 217 206 136'], 'cdorgele#1': ['227 35 206 136'], 'cdpartici#1': ['227 35 206 136'], 'cdfuerzas#0': ['48 38 132 132', 'c'], 'cdformest#0': ['7 35 206 136'], 'cdmunici#0': ['7 35 206 136'], 'cdpoderes#2': ['7 217 206 136'], 'cdnaciona#0': ['7 35 206 136'], 'cdpromulga#0': ['48 38 132 132', 'c'], 'cddoscam#0': ['7 35 206 136'], 'cdexcepc#1': ['227 35 206 136'], 'cdexcepc#0': ['7 35 206 136'], 'cdcontrolp#3': ['227 217 206 136'], 'cdfisdef#0': ['28 38 132 132', 'c'], 'cdprinjus#2': ['7 217 206 136'], 'cdecono#1': ['227 35 206 136'], 'cdprinjus#1': ['227 35 206 136'], 'cdecono#0': ['7 35 206 136'], 'cdpueblos#0': ['28 38 132 132', 'c'], 'cdclasepat#1': ['227 35 206 136'], 'cdinmater#2': ['7 217 206 136'], 'cdclasepat#2': ['7 217 206 136'], 'cdanp#1': ['227 35 206 136'], 'cdtiposcon#2': ['18 220 132 132', 'c'], 'cdmedios#0': ['7 35 206 136'], 'cdtiposcon#0': ['7 35 206 136'], 'cdtiposcon#3': ['227 217 206 136'], 'cdtiposdis#1': ['227 35 206 136'], 'ekobjeto#2': ['58 220 132 132', 'c'], 'ekmima#0': ['7 35 206 136'], 'ekpreg#1': ['227 35 206 136'], 'ekramas#0': ['7 35 206 136'], 'ekmima#1': ['227 35 206 136'], 'ekventaja#0': ['38 38 132 132', 'c'], 'ekclases#2': ['7 217 206 136'], 'ekclases#1': ['227 35 206 136'], 'ekclases#0': ['7 35 206 136'], 'ekutil#0': ['7 35 206 136'], 'ekimporta#0': ['38 38 132 132', 'c'], 'ekimporta#2': ['7 217 206 136'], 'eklibre#0': ['7 35 206 136'], 'ekley#0': ['7 35 206 136'], 'ekquien#3': ['227 217 206 136'], 'ekcinco#0': ['63 38 132 132', 'c'], 'eksector#0': ['7 35 206 136'], 'ekcinco#1': ['227 35 206 136'], 'eksector#1': ['227 35 206 136'], 'ekescala#1': ['227 35 206 136'], 'ekpropie#0': ['44 38 132 132', 'c'], 'eksaca#1': ['227 35 206 136'], 'ekempresa#0': ['7 35 206 136'], 'ekalianza#2': ['7 217 206 136'], 'ekpropie#2': ['7 217 206 136'], 'ekoligo#2': ['44 220 132 132', 'c'], 'ekinterc#0': ['7 35 206 136'], 'eklegal#1': ['227 35 206 136'], 'ekmonop#0': ['7 35 206 136'], 'ekoligo#1': ['227 35 206 136'], 'eksustcomp#0': ['44 38 132 132', 'c'], 'ekelast#0': ['7 35 206 136'], 'ekelast#1': ['227 35 206 136'], 'ekingtot#0': ['7 35 206 136'], 'ekingtot#1': ['227 35 206 136'], 'ekclainf#2': ['28 220 132 132', 'c'], 'ekcuanti#1': ['227 35 206 136'], 'ekclainf#0': ['7 35 206 136'], 'ekganapier#0': ['7 35 206 136'], 'ekganapier#1': ['227 35 206 136'], 'ekbcrbn#0': ['48 38 132 132', 'c'], 'ekinterm#1': ['227 35 206 136'], 'ekinterm#0': ['7 35 206 136'], 'ekfmibm#1': ['227 35 206 136'], 'ekprimsec#0': ['7 35 206 136'], 'ekexportar#0': ['44 38 132 132', 'c'], 'ekventajas#2': ['7 217 206 136'], 'ekventajas#0': ['7 35 206 136'], 'ekdolar#0': ['7 35 206 136'], 'ekcrece#0': ['7 35 206 136'], 'gcpaisaje#2': ['48 220 132 132', 'c'], gcgeosis: ['0 0 440 330'], 'gcpaisaje#1': ['227 35 206 136'], gclocal: ['0 0 440 305'], gcnino: ['0 0 440 340'], gtgeoide: ['85 35 260 260', 'c'], gtsolar: ['0 0 440 290'], gtlactea: ['0 0 440 300'], gtsol: ['0 0 440 320'], gtrota: ['0 0 440 320'], gorosa: ['94 23 250 250', 'c', 1], gomide: ['0 0 440 310'], goparal: ['0 0 440 336'], 'goproy#0': ['7 35 206 136'], gomagne: ['0 0 440 330'], grvolcan: ['75 10 280 280', 'c'], grcapas: ['0 0 440 336'], grcorteza: ['0 0 440 300'], 'grondas#0': ['7 35 206 136'], 'grigneas#1': ['227 35 206 136'], 'gipangea#0': ['44 38 132 132', 'c'], 'gilimit#0': ['7 35 206 136'], gimar: ['0 0 440 320'], 'giquim#0': ['7 35 206 136'], girio: ['0 0 440 350'], gdvecino: ['10 30 380 380', 'c'], 'gdnivel#0': ['7 35 206 136'], gdterri: ['0 0 440 310'], 'gdmigra#0': ['7 35 206 136'], gdcaras: ['0 0 440 376'], 'gypicos#2': ['48 220 132 132', 'c'], 'gypicos#3': ['227 217 206 136'], 'gyselalta#1': ['227 35 206 136'], gycosta: ['0 0 440 330'], 'gyselalta#2': ['7 217 206 136'], 'gvtipos#1': ['264 38 132 132', 'c'], gvcuenca: ['0 0 440 340'], gvciclo: ['0 0 440 360'], 'gvtipos#0': ['7 35 206 136'], gvrepre: ['0 0 440 330'], gwpuna: ['65 20 290 290', 'c'], gwchala: ['0 0 440 330'], gwjanca: ['0 0 440 320'], gwrupa: ['0 0 440 330'], gwomagua: ['0 0 440 340'], 'ghpesca#1': ['258 38 132 132', 'c'], 'ghsector#1': ['227 35 206 136'], 'ghcria#1': ['227 35 206 136'], 'ghmina#0': ['7 35 206 136'], 'ghindus#1': ['227 35 206 136'], hpchaku: ['90 25 280 280', 'c'], hpbering: ['0 0 440 290'], hpcaral: ['0 0 440 320'], hpalgas: ['0 0 440 300'], hpband: ['0 0 440 310'], hcsipan: ['109 60 220 220', 'c'], hctemplo: ['0 0 440 316'], hcfardo: ['0 0 440 310'], hcchanchan: ['0 0 440 326'], hcwaru: ['0 0 440 310'], tiinca: ['75 35 290 290', 'c'], timachu: ['0 0 440 330'], tichasqui: ['0 0 440 306'], timuro: ['0 0 440 306'], tisuyos: ['0 0 440 330'], ivcajamarca: ['115 25 250 250', 'c'], ivgallo: ['0 0 440 300'], ivrescate: ['0 0 440 306'], ivsitio: ['0 0 440 320'], ivarmas: ['0 0 440 324'], vrpotosi: ['70 5 290 290', 'c'], vrferia: ['0 0 440 306'], vrcorte: ['0 0 440 314'], vrrepub: ['0 0 440 328'], vrinqui: ['0 0 440 306'], cltinta: ['18 83 224 224', 'c'], clandes: ['0 0 440 342'], clproclama: ['0 0 440 336'], clescuadra: ['0 0 440 324'], clayacucho: ['0 0 440 342'], irtren: ['140 90 210 210', 'c'], irguano: ['0 0 440 326'], irbolivar: ['0 0 440 306'], irdosmayo: ['0 0 440 340'], ircentral: ['0 0 440 346'], gpcaceres: ['45 25 240 240', 'c'], gpangamos: ['0 0 440 346'], gparica: ['0 0 440 404'], gpalianza: ['0 0 440 306'], gprespuesta: ['0 0 440 306'], smcocharcas: ['85 135 240 240', 'c'], smgrace: ['0 0 440 390'], smatusparia: ['0 0 440 330'], smquinones: ['0 0 440 350'], smcaucho: ['0 0 440 390'], ugagraria: ['90 65 250 250', 'c'], ugmarginal: ['0 0 440 360'], ugchancay: ['0 0 440 310'], ugbalcon: ['0 0 440 320'], ugconstituyente: ['0 0 440 316'], hherectus: ['70 45 290 290', 'c'], hhaltamira: ['0 0 440 350'], hhaldea: ['0 0 440 350'], hhmarcha: ['0 0 440 330'], hhbronce: ['0 0 440 360'], etpiramide: ['60 20 310 310', 'c'], 'etmomia#3': ['227 217 206 136'], etzigurat: ['0 0 440 352'], etbarco: ['0 0 440 344'], etjuicio: ['0 0 440 330'], gkhoplita: ['27 12 320 320', 'c'], gkpartenon: ['0 0 440 372'], gktrirreme: ['0 0 440 320'], gkciudad: ['0 0 440 420'], gkfalange: ['0 0 440 372'], emhuno: ['80 30 300 300', 'c'], emfeudo: ['0 0 440 410'], emsofia: ['0 0 440 380'], emcoronacion: ['0 0 440 400'], emciudad: ['0 0 440 420'], rncosmos: ['49 47 340 340', 'c'], rnflorencia: ['0 0 440 400'], rnimprenta: ['0 0 440 420'], rntrento: ['0 0 440 410'], rntesis: ['0 0 440 424'], iluversalles: ['105 120 260 260', 'c'], ilugloriosa: ['0 0 440 420'], ilupoderes: ['0 0 440 372'], iluarbol: ['0 0 440 440'], ilufabrica: ['0 0 440 412'], rfbastilla: ['50 60 340 340', 'c'], rfestados: ['0 0 440 420'], rfvarennes: ['0 0 440 420'], rfterror: ['0 0 440 420'], rfviena: ['0 0 440 420'], pgtrinchera: ['100 60 260 260', 'c'], pgsarajevo: ['0 0 440 316'], pgbarco: ['0 0 440 330'], pgoctubre: ['0 0 440 336'], pgafrica: ['0 0 440 459'], sgdiad: ['85 55 270 270', 'c'], sgpearl: ['0 0 440 316'], sgonu: ['0 0 440 320'], sgcrisis: ['0 0 440 326'], sgradio: ['0 0 440 320'], gfglobal: ['94 32 250 250', 'c'], gfmuro: ['0 0 440 330'], gfmisiles: ['0 0 440 330'], gfcaida: ['0 0 440 330'], gfsal: ['0 0 440 330'], 'fiarasgos#2': ['48 220 132 132', 'c'], 'fiaactit#5': ['227 399 206 136'], 'fiadisci#0': ['7 35 206 136'], 'fiaactit#1': ['227 35 206 136'], 'fiaantig#1': ['227 35 206 136'], 'fibherac#1': ['288 38 132 132', 'c'], 'fibmileto#0': ['7 35 206 136'], 'fibpita#1': ['227 35 206 136'], 'fibherac#0': ['7 35 206 136'], 'fibatom#2': ['7 217 206 136'], 'fignietz#3': ['264 220 132 132', 'c'], 'figdialec#2': ['7 217 206 136'], 'figdasein#2': ['7 217 206 136'], 'fignietz#2': ['7 217 206 136'], 'figciencia#1': ['227 35 206 136'], 'fijorigen#0': ['68 38 132 132', 'c'], 'fijniveles#1': ['227 35 206 136'], 'fijniveles#2': ['7 217 206 136'], 'fijverdad#2': ['7 217 206 136'], 'fijavanza#2': ['7 217 206 136'], 'ficmetodo#1': ['294 38 132 132', 'c'], 'ficestado#1': ['227 35 206 136'], 'ficser#2': ['7 217 206 136'], 'ficser#0': ['7 35 206 136'], 'ficsofis#3': ['227 217 206 136'], 'fidcinicos#2': ['20 220 132 132', 'c'], 'fiddeseos#0': ['7 35 206 136'], 'fidestoicos#0': ['7 35 206 136'], 'fidromanos#2': ['7 217 206 136'], 'fiddeseos#2': ['7 217 206 136'], 'fiearabes#1': ['253 38 132 132', 'c'], 'fieagus#0': ['7 35 206 136'], 'fievias#3': ['227 217 206 136'], 'fiearabes#2': ['7 217 206 136'], 'fiefin#3': ['227 217 206 136'], 'fifilustra#0': ['68 38 132 132', 'c'], 'fifracion#1': ['227 35 206 136'], 'fifempi#0': ['7 35 206 136'], 'fifrenace#1': ['227 35 206 136'], 'fifidolos#3': ['227 217 206 136'], 'fihandino#0': ['48 38 132 132', 'c'], 'fihandino#1': ['227 35 206 136'], 'fihandino#2': ['7 217 206 136'], 'fihilustra#2': ['7 217 206 136'], 'fihdebate#0': ['7 35 206 136'], 'fiitrabajo#1': ['243 38 132 132', 'c'], 'fiiorigen#1': ['227 35 206 136'], 'fiiorigen#0': ['7 35 206 136'], 'fiidual#2': ['7 217 206 136'], 'fiitrabajo#3': ['227 217 206 136'], 'pkbasicas#0': ['50 38 132 132', 'c'], 'pkmetodos#0': ['7 35 206 136'], 'pkaplicadas#1': ['227 35 206 136'], 'pkobjeto#0': ['7 35 206 136'], 'pkbasicas#1': ['227 35 206 136'], pmiceberg: ['66 20 300 300', 'c'], 'pmhumcog#0': ['7 35 206 136'], pmer: ['0 0 440 250'], 'pmdos#1': ['227 35 206 136'], 'pmhoy#0': ['7 35 206 136'], bblobulos: ['60 10 270 270', 'c'], bbneurona: ['0 0 440 300'], bblimbico: ['0 0 440 360'], 'bbauto#0': ['7 35 206 136'], 'bbhemis#0': ['7 35 206 136'], 'dhprenatal#2': ['44 220 132 132', 'c'], 'dhfactores#0': ['7 35 206 136'], 'dhpiaget#0': ['7 35 206 136'], 'dhreflejos#0': ['7 35 206 136'], 'dhadulto#0': ['7 35 206 136'], 'spcinco#0': ['16 38 132 132', 'c'], spcamino: ['0 0 440 400'], 'spcinco#1': ['227 35 206 136'], 'spcinco#3': ['227 217 206 136'], 'sprasgos#1': ['227 35 206 136'], mecereb: ['75 35 280 280', 'c'], 'mefases#1': ['227 35 206 136'], 'mefases#0': ['7 35 206 136'], 'melargo#2': ['7 217 206 136'], 'metrabajo#2': ['7 217 206 136'], 'apfenom#2': ['59 220 132 132', 'c'], 'apcogni#0': ['7 35 206 136'], 'apfactores#2': ['7 217 206 136'], 'apprograma#1': ['227 35 206 136'], 'apbandura#3': ['227 217 206 136'], 'inunovar#0': ['44 38 132 132', 'c'], 'ingardner#3': ['227 217 206 136'], 'ingardner#1': ['227 35 206 136'], 'ingoleman#2': ['7 217 206 136'], 'ingardner#7': ['227 581 206 136'], 'aftres#0': ['44 38 132 132', 'c'], 'afrasgos#0': ['7 35 206 136'], afcereb: ['0 0 440 360'], 'afrasgos#1': ['227 35 206 136'], afseis: ['0 0 440 330'], peiceb: ['60 40 320 320', 'c'], 'pejung#0': ['7 35 206 136'], 'pepruebas#2': ['7 217 206 136'], 'pekrets#2': ['7 217 206 136'], 'peallport#0': ['7 35 206 136'] /*fsoc*/ };
  var PORTADAS = { 1: { nombre: 'Búho', desc: 'Color del área' }, 2: { nombre: 'Mural', desc: 'Con las láminas' }, 3: { nombre: 'Por tema', desc: 'Un color cada uno' }, 4: { nombre: 'Lámina', desc: 'Un dibujo en grande' } };
  function laminasDe(doc) {   // por cada tema: sus láminas de FOCO, de mejor a peor
    if (doc._lams) return doc._lams;
    var or = Object.keys(FOCO), g = [], caja = document.implementation.createHTMLDocument('').body;
    doc.partes.forEach(function (p) {
      var t = p.ti || 0, u = g.filter(function (x) { return x.ti === t; })[0]; if (!u) g.push(u = { ti: t, l: [] });
      caja.innerHTML = p.bloques.join('');
      cada(caja, '.lam[data-l],.fig[data-f],.zz[data-z] .zz-d', function (e) {   // láminas, figuras y paneles de un zigzag («nombre#panel»)
        var z = e.closest('.zz[data-z]'), f = e.getAttribute('data-f'), k = z ? z.getAttribute('data-z') + '#' + [].indexOf.call(z.children, e.parentNode) : f || e.getAttribute('data-l'), s = e.querySelector('svg'), h;
        if (!s || !FOCO[k] || (f && !FOCO[k][2]) || u.l.some(function (x) { return x.k === k; })) return;
        h = s.outerHTML; if (z) h = h.replace(/>/, '><rect width="900" height="2400" fill="' + ((/#[0-9A-F]{6}/i.exec(e.getAttribute('style')) || ['#0F3A5A'])[0]) + '"/>');
        u.l.push({ k: k, svg: h });
      });
    });
    g.forEach(function (u) { u.l.sort(function (a, b) { return or.indexOf(a.k) - or.indexOf(b.k); }); });
    return doc._lams = g;
  }
  function murales(doc) {   // una de cada tema por turnos
    var g = laminasDe(doc), r = [], i, max = Math.max.apply(null, g.map(function (u) { return u.l.length; }));
    for (i = 0; i < max; i++) g.forEach(function (u) { if (u.l[i]) r.push(u.l[i]); });
    return r.slice(0, 5);
  }
  // Portadas que le quedan bien a esta teoría; la primera es la que sale marcada
  function portadas(doc) { var r = [1]; if (murales(doc).length > 3) r.push(2); if (laminasDe(doc).length > 1 && laminasDe(doc).length < 4) r.push(3); if ((laminasDe(doc).length === 1 || laminasDe(doc).length > 3) && grande(doc)) r.push(4); return r; }
  function grande(doc) { var l = [].concat.apply([], laminasDe(doc).map(function (t) { return t.l; })); return l.filter(function (x) { return FOCO[x.k][1]; })[0] || l[0]; }   // la lámina de la portada 4
  var nDib = 0;
  function recorte(l) {
    var n = '_p' + (++nDib);
    return l.svg.replace(/viewBox="[^"]*"/, 'viewBox="' + FOCO[l.k][0] + '" preserveAspectRatio="xMidYMid slice"').replace(/<path[^>]*stroke="#fff" stroke-width="1\.5"[^>]*stroke-opacity="\.6"[^>]*>(<\/path>)?/g, '')
      .replace(/ id="([^"]+)"/g, ' id="$1' + n + '"').replace(/url\(#([^)]+)\)/g, 'url(#$1' + n + ')').replace(/href="#([^"]+)"/g, 'href="#$1' + n + '"');
  }
  function trama(w, h) {   // hexágonos suaves de fondo
    var r = 46, x, y, f = 0, o = ''; for (y = 0; y < h + r; y += r * 1.5, f++) for (x = f % 2 ? r * .87 : 0; x < w + r; x += r * 1.74) { if ((x * 7 + y * 3) % 5 < 2.6) o += 'M' + [0, 1, 2, 3, 4, 5].map(function (i) { var a = Math.PI / 3 * i + Math.PI / 6; return (x + Math.cos(a) * (r - 5)).toFixed(1) + ' ' + (y + Math.sin(a) * (r - 5)).toFixed(1); }).join('L') + 'Z'; }
    return '<svg width="' + w + '" height="' + h + '"><path d="' + o + '" fill="none" stroke="#fff" stroke-opacity=".17" stroke-width="3"/></svg>';
  }

  /* ---------- Armar las páginas ---------- */
  var ANCHO = /class="duo|nemo|map-r|<table|class="fcs|class="blk fq reac f2|class="lam|cmp|flips|tj|arbol|linea|tlv|class="zz|class="leyes|cifras|class="cau/;
  // Hoja de trabajo aparte (iframe) con los estilos de la teoría en modo claro; se mide recién con la letra lista
  function lienzo(R, M) {
    var f = document.createElement('iframe'); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
    f.style.cssText = 'position:fixed;left:-20000px;top:0;width:' + ANCHO_CSS + 'px;height:1200px;border:0;pointer-events:none';
    document.body.appendChild(f);
    var d = f.contentDocument, estilos = Array.prototype.map.call(document.querySelectorAll('style'), function (s) { return s.textContent; }).filter(function (t) { return t.indexOf('.lam-g') >= 0 || t.indexOf('.mcq-graf') >= 0; }).join('\n');
    d.open(); d.write('<!doctype html><html lang="es" data-modo="claro"><head><meta charset="utf-8"><base href="' + esc(location.href) + '"></head><body></body></html>'); d.close();
    var st = d.createElement('style'); st.textContent = R.letra + (R.mate || '') + (window.MCAnuncios ? MCAnuncios.CSS : '') + '\n' + estilos + '\n' + css(M); d.head.appendChild(st);
    return Promise.all(['700', '800', '900', '1000'].map(function (w) { return d.fonts.load(w + ' 16px Nunito', 'Añ1').catch(function () {}); }).concat(R.mate ? ['KaTeX_Main', 'KaTeX_AMS', 'KaTeX_Size1', 'KaTeX_Size2', 'KaTeX_Size3', 'KaTeX_Size4', 'italic KaTeX_Math', 'bold KaTeX_Main', 'italic KaTeX_Main'].map(function (l) { return d.fonts.load(l.replace(/(italic |bold )?(.+)/, '$116px $2')).catch(function () {}); }) : [])).then(function () { return { f: f, d: d, st: st }; });
  }
  function armar(doc, op, info, R, M, A) {
    var Z = M.z, W = (AW - 2 * M.lado) / Z, HH = (AH - 134) / Z, G = 10, d = A.d;
    var temas = [];   // un tema de la web puede traer 2 o 3 (Glúcidos y Lípidos): van todos seguidos, cada uno con su franja
    doc.partes.forEach(function (p, i) { var u = temas[temas.length - 1]; if (!u || u.ti !== (p.ti || 0)) temas.push(u = { ti: p.ti || 0, co: p.tc != null ? p.tc : temas.length, nombre: p.tema || doc.titulo, partes: [] }); p.n = i + 1; u.partes.push(p); });
    var varios = temas.length > 1, COL = ['#16A82B', '#C2570C', '#0A6EB4', '#C2256B', '#7B3FBF'];
    function lista(ps) { return ps.map(function (p) { return '<li><i>' + p.n + '</i><span>' + esc(p.titulo) + '</span></li>'; }).join(''); }
    var hojas = [], regalo = !!op.regalo, ca = AREA[doc.area] || '#16A82B', marca = esc(regalo ? 'modocachimbo.com' : info.apodo + ' · ' + info.email) + '          ';
    var wm = '<div class="wm">' + Array.from({ length: 18 }, function (_, i) { return '<div style="top:' + (i * 6 - 4) + '%">' + marca + marca + marca + marca + marca + '</div>'; }).join('') + '</div>';
    function nueva(clase, html) { var h = d.createElement('div'); h.className = 'hoja ver' + clase; h.innerHTML = html; d.body.appendChild(h); hojas.push(h); return h; }
    var almacen = d.createElement('div'); almacen.className = 'zona'; almacen.style.position = 'relative'; d.body.appendChild(almacen);
    function pieza(html) {
      var e = d.createElement('div'); e.className = 'it'; e.innerHTML = html;
      cada(e, '.oculto', function (x) { x.classList.remove('oculto'); }); cada(e, '.ejr-b,.ejr-x', function (x) { x.remove(); }); cada(e, '.ejr', function (x) { x.classList.add('ab'); });
      cada(e, '.abi-l', function (x) { var r = d.createElement('div'); r.innerHTML = '<b>Tu respuesta</b>' + Array(5).join('<div style="height:24px;border-bottom:1.5px solid #B9C4C0"></div>'); x.replaceWith(r); }); cada(e, '.abi-n', function (x) { x.remove(); });
      cada(e, '.fig svg', aclarar);
      cada(e, '.fc-h', function (x) { x.remove(); });   // flashcards de compuestos: en papel van abiertas, con todos sus nombres
      cada(e, '.flip.fc', function (x) { var g = d.createElement('div'), z = x.querySelector('.r>b'); if (z) z.remove(); var fg = x.querySelector('.fig'); g.className = 'fc fcp' + (fg ? ' fcg' : ''); g.innerHTML = (fg ? fg.outerHTML : '') + '<b>' + x.querySelector('.a b').innerHTML + '</b><dl>' + (x.querySelector('dt') && x.querySelector('dt').innerHTML === x.querySelector('.a i').innerHTML ? '' : '<dt>' + x.querySelector('.a i').innerHTML + '</dt><dd>' + x.querySelector('.a span').innerHTML + '</dd>') + x.querySelector('dl').innerHTML + '</dl>'; x.replaceWith(g); });
      cada(e, '.flips', function (fl) {   // las tarjetas que se giran salen con su respuesta al lado
        var g = d.createElement('div'); g.className = 'glo';
        g.innerHTML = Array.prototype.map.call(fl.querySelectorAll('.flip'), function (x) { var a = x.querySelector('.a'), s = a.querySelector('small'); if (s) s.remove(); return '<div style="' + x.getAttribute('style') + '"><b>' + a.innerHTML + ':</b> ' + x.querySelector('.r').innerHTML + '</div>'; }).join('');
        fl.replaceWith(g); var t = e.querySelector('.et'); if (t) t.innerHTML = t.innerHTML.replace(' · toca para girar', '');
      });
      mate(e); almacen.appendChild(e); return e;
    }
    function mate(e) {
      if (window.renderMathInElement && /\$/.test(e.textContent)) { try { renderMathInElement(e, MCKatex(R.mate ? 'html' : 'mathml')); } catch (x) {} }
    }
    function alto(e) { return e.getBoundingClientRect().height / Z; }
    function aire(e) { if (window.MCAireMarcas) MCAireMarcas(e); }   // separa los subrayados que quedan uno sobre otro (teoria.html)
    function cabe(e) {
      if (!window.MCKatex || !MCKatex.cabe) return;
      MCKatex.cabe(e);
      cada(e, '.fo.va', function (x) {   // dos fórmulas lado a lado que ni achicadas entran: una debajo de la otra
        if (![].some.call(x.children, function (c) { var k = c.querySelector('.katex'), b = k && k.querySelectorAll('.base'); return b && b.length && b[b.length - 1].getBoundingClientRect().right > Math.min(c.getBoundingClientRect().right, x.getBoundingClientRect().right) - 4; })) return;
        x.style.gridTemplateColumns = '1fr'; MCKatex.cabe(x);
      });
    }   // achica las ecuaciones que no entran en su caja (teoria.html)
    // Alto de una pieza a escala s; se mide una sola vez (medir es lo lento)
    function medir(p, s, todo, w) {
      var c = s.toFixed(2) + todo; if (p.alto[c]) return p.alto[c];
      p.e.style.zoom = s; p.e.style.width = w / s + 'px'; cabe(p.e); aire(p.e); return p.alto[c] = alto(p.e);
    }
    // Acomoda las piezas de una página a escala s y devuelve hasta dónde llegan (con «pone» las deja en su sitio). Las chicas van de dos en dos.
    function acomodar(ps, s, g, pone) {
      var y = [0, 0];
      ps.forEach(function (p, i) {
        var sig = ps[i + 1], todo = p.todo || (y[0] === y[1] && !(sig && !sig.todo)), w = todo ? W : (W - G) / 2, k = todo || y[0] <= y[1] ? 0 : 1, yy = todo ? Math.max(y[0], y[1]) : y[k], e = p.e.style, b = yy + medir(p, s, todo, w) + (g || G);
        if (pone) { e.zoom = s; e.width = w / s + 'px'; e.top = yy / s + 'px'; e.left = (k ? (W + G) / 2 / s : 0) + 'px'; cabe(p.e); aire(p.e); }
        if (todo) y = [b, b]; else y[k] = b;
      });
      return Math.max(y[0], y[1]) - (g || G);
    }
    // Reparte todo en páginas llenas: achica un poco para que entre una pieza más (hasta «min») y agranda lo que quede suelto
    function repartir(min) {
      var pags = [], act = [], s0 = Math.max(1, min), s = s0;
      function cerrar() {
        var t = 1.24, h; for (; t > s && (h = acomodar(act, t)) > HH; t -= .03);
        if (t <= s) { t = s; h = acomodar(act, t); }
        pags.push({ ps: act, s: t, libre: HH - h }); act = []; s = s0;
      }
      piezas.forEach(function (p) {
        act.push(p);
        var t = s; while (acomodar(act, t) > HH && t > min) t = Math.max(min, t - .03);
        if (acomodar(act, t) <= HH) { s = t; return; }
        var pasa = [act.pop()]; while (act.length && act[act.length - 1].pega) pasa.unshift(act.pop());   // un título no se queda solo abajo
        if (act.length) cerrar();
        act = pasa;
        s = 1; while (acomodar(act, s) > HH && s > .4) s -= .03;   // más alto que la página
      });
      cerrar();
      var n = pags.length, m = !conPortada ? 1 : +op.modelo === 1 ? 4 : 2, blancas = conPortada ? (m - (n + 2) % m) % m : 0;
      return { pags: pags, blancas: blancas, nota: blancas * 1.6 + pags.reduce(function (a, p) { return a + Math.pow(Math.max(0, p.libre) / HH, 2) * 1.5; }, 0) + n * .12 + Math.abs(1 - min) * 3 };
    }
    var conReto = '', codigo = qr(doc.url), conPortada = +op.modelo !== 3, n = doc.partes.length, piezas = [];
    doc.partes.forEach(function (p) {
      var k = temas.findIndex(function (t) { return t.partes[0] === p; });
      if (varios && k >= 0) piezas.push({ alto: {}, todo: true, pega: true, tema: temas[k].nombre, e: pieza('<div class="tema" style="--tc:' + COL[temas[k].co % COL.length] + '"><small>TEMA ' + (k + 1) + ' DE ' + temas.length + '</small><b>' + esc(temas[k].nombre) + '</b></div>') });
      if (!p.bloques.length || op.soloPortada) return;
      piezas.push({ alto: {}, todo: true, pega: true, e: pieza('<div class="tit"><i>' + p.n + '</i><div><small>PARTE ' + p.n + ' DE ' + n + '</small><b>' + esc(p.titulo) + '</b></div></div>') });
      p.bloques.forEach(function (u, i) { piezas.push({ alto: {}, parte: i === p.bloques.length - 1 ? p.n - 1 : null, todo: ANCHO.test(u), e: pieza(u) }); });
    });
    piezas.push({ alto: {}, todo: true, e: pieza('<div class="cie">' + codigo + '<div><b>Ahora ponte a prueba</b><span>Escanea y practica las preguntas de ' + esc(doc.titulo) + ' en modocachimbo.com</span></div></div>') });
    // Se prueban varios ajustes y queda el que deja menos espacio vacío (y menos páginas en blanco por la compaginación)
    var mejor = [1, .95, .91, .88, 1.06, 1.12].map(function (m) { var r = repartir(m); r.min = m; return r; }).sort(function (a, b) { return a.nota - b.nota; })[0];
    for (var q = 0; q < mejor.blancas; q++) mejor.pags.push({ ps: [], s: 1, libre: HH, blanca: true });
    // Hasta 3 anuncios por documento, donde más espacio sobra; si el hueco es grande lo comparten con las preguntas
    if (A.anuncios) {
      var esc1 = W / 752, sitios = mejor.pags.filter(function (p) { return p.libre > 118 * esc1 && p.ps[p.ps.length - 1] !== piezas[piezas.length - 1]; }).sort(function (a, b) { return b.libre - a.libre; });
      sitios.slice(0, 3).forEach(function (p, i) {
        var alto = p.libre - (p.blanca ? 0 : G), parte = op.practica !== false && (doc.practica || []).length && alto > 340 * esc1;
        if (parte) alto = Math.max(150 * esc1, alto * .45);
        var t = MCAnuncios.tam(alto / esc1), max = { S: 132, M: 290, L: 430, P: 9999 }[t] * esc1;
        p.anuncio = { a: A.anuncios[i], t: t, alto: parte ? Math.min(alto, max) : alto - max > 100 ? max : alto };
        if (A.anuncios[i].reto && doc.reto) conReto = doc.reto.q;   // esa pregunta ya no se repite en la práctica
      });
    }

    if (conPortada) {
      var tl = doc.titulo.length, hay = portadas(doc), cual = hay.indexOf(+op.portada) >= 0 ? +op.portada : hay[0], ph, tit = esc(doc.titulo).replace(/ En El /g, ' en el ').replace(/ De Los /g, ' de los ').replace(/ (y|e|de) /g, ' $1&nbsp;').replace(/ (I{1,3}|IV|V)$/, '&nbsp;$1');   // la «y» no se queda sola al final del renglón
      var pie = '<div class="fr"><p>Nombre: <u></u></p><div>Practica este tema<small>modocachimbo.com</small></div>' + codigo + '</div>' + wm;
      // Con más de 3 temas el índice se reparte en 3 columnas parejas, en orden
      var grupos = temas.map(function (t) { return [t]; });
      if (varios && temas.length > 3) {
        var pes = temas.map(function (t) { return t.partes.length + (temas.length > 6 || cual === 2 ? .3 : 2); }), sum = function (i, j) { return pes.slice(i, j).reduce(function (x, y) { return x + y; }, 0); }, mj = 1e9;
        for (var c1 = 1; c1 < temas.length - 1; c1++) for (var c2 = c1 + 1; c2 < temas.length; c2++) { var mx = Math.max(sum(0, c1), sum(c1, c2), sum(c2)); if (mx < mj) { mj = mx; grupos = [temas.slice(0, c1), temas.slice(c1, c2), temas.slice(c2)]; } }
      }
      var indice = '<div class="temas' + (varios ? temas.length > 2 ? ' t3' + (temas.length > 6 ? ' sinb' : '') : '' : ' uno') + '" style="grid-template-columns:repeat(' + Math.min(3, temas.length) + ',1fr)">' + grupos.map(function (g) { return (grupos.length < temas.length ? '<section>' : '') + g.map(function (t) { return '<div style="--tc:' + (varios ? COL[t.co % COL.length] : ca) + '">' + (varios ? '<b>' + esc(t.nombre) + '</b>' : '') + '<ol' + (!varios && n > (cual === 2 ? 4 : 7) ? ' class="dos' + (n > 14 ? ' tres' : '') + '"' : '') + '>' + lista(t.partes) + '</ol></div>'; }).join('') + (grupos.length < temas.length ? '</section>' : ''); }).join('') + '</div>';
      if (cual === 2 && varios && temas.some(function (t) { return t.partes.length > 6; })) indice = indice.replace('class="temas', 'class="temas mas');
      if (cual !== 2 && varios && temas.some(function (t) { return t.partes.length > 7; })) indice = indice.replace('class="temas', 'class="temas och');
      if (cual === 2) {
        var ms = murales(doc);
        ph = nueva(' port mu', '<div class="mur' + (ms.length < 5 ? ' m4' : '') + '">' + ms.map(function (l, k) { return '<div class="t" style="grid-area:' + 'abcde'[k] + '">' + recorte(l) + '</div>'; }).join('') + '</div>' +
          '<div class="tar">' + R.logo + '<small>' + esc(doc.curso) + ' · Teoría</small><h1 class="' + (tl > 24 ? 'l' : tl > 19 ? 'm' : '') + '">' + tit + '</h1><img src="' + R.lee + '" alt=""></div>' + indice + pie);
      } else if (cual === 3) {
        // Franjas en diagonal, una por tema. Medidas en px de la página: título, lista, círculo y búho
        var tres = temas.length > 2, cor = tres ? [[0, 0], [360, 300], [660, 600], [920, 920]] : [[0, 0], [570, 304], [920, 920]];
        var L3 = laminasDe(doc), fr = '', tx = '';
        temas.forEach(function (t, k) {
          var a = cor[k], b = cor[k + 1], f = k ? 11 : 0, c = COL[t.co % COL.length], nl = t.nombre.length, der = !tres && k === 1, ls = (L3.filter(function (u) { return u.ti === t.ti; })[0] || { l: [] }).l;
          var l = ls.filter(function (x) { return FOCO[x.k][1]; })[0] || ls[0], tam = nl > 18 ? 40 : nl > 10 ? 60 : tres ? 66 : 100, y0 = tres ? [146, 402, 704][k] : [138, 592][k], y1 = y0 + (tres ? tam * 1.1 : 112);
          fr += '<div style="background:' + c + ';clip-path:polygon(0 ' + (a[0] + f) + 'px,742px ' + (a[1] + f) + 'px,742px ' + b[1] + 'px,0 ' + b[0] + 'px)"></div>';
          tx += '<h1 style="font-size:' + tam + 'px;line-height:1;top:' + y0 + 'px;' + (der ? 'left:auto;right:54px' : 'left:52px') + '">' + esc(t.nombre) + '</h1><ol style="--tc:' + c + ';top:' + y1 + 'px;' + (der ? 'right:44px;width:390px' : 'left:54px;width:' + (tres ? 480 : 390) + 'px') + '">' + lista(t.partes) + '</ol>';
          if (tres && t.partes.length > 5) tx = tx.replace(/<ol style(?!.*<ol style)/, '<ol class="dos" style');
          if (l) tx += '<div class="cir" style="' + (tres ? 'width:176px;height:176px;right:54px;top:' + [148, 412, 716][k] + 'px' : k ? 'width:236px;height:236px;left:56px;top:670px' : 'width:228px;height:228px;right:46px;top:112px') + '">' + recorte(l) + '</div>';
        });
        ph = nueva(' port co', '<div class="ban">' + fr + '</div><div class="lg">' + R.logo + '</div><div class="cu2">' + esc(doc.curso) + ' · Teoría ilustrada</div>' + tx + (tres ? '' : '<img class="bu" style="height:205px;right:120px;top:376px" src="' + R.portada + '" alt="">') + pie);
      } else if (cual === 4) {   // un tema (o más de tres): su mejor lámina en grande y el búho asomado
        var g4 = grande(doc);
        ph = nueva(' port la', '<div class="bl">' + trama(742, 640) + '</div><div class="lg">' + R.logo + '</div><div class="cu2">' + esc(doc.curso) + '</div><h1 class="' + (tl > 24 ? 'l' : tl > 11 ? 'm' : '') + '">' + tit + '</h1><div class="cir">' + recorte(g4) + '</div>' +
          '<div class="pas"><b>Teoría ilustrada</b><span>' + n + ' partes</span></div><img class="bu" src="' + R.lee + '" alt="">' + indice + pie);
      } else ph = nueva(' port', '<div class="bl">' + trama(742, 566) + '</div><div class="lg">' + R.logo + '</div><div class="cu2">' + esc(doc.curso) + '</div><h1 class="' + (tl > 24 ? 'l' : tl > 11 ? 'm' : '') + '">' + tit + '</h1>' +
        '<div class="pas"><b>Teoría ilustrada</b><span>' + (varios ? temas.length + ' temas · ' : '') + n + (n === 1 ? ' parte' : ' partes') + '</span></div><img class="bu" src="' + R.portada + '" alt="">' + indice + pie);
      ph.style.setProperty('--ca', ca);
      // Ningún título pisa el búho ni el círculo: se achica hasta que su renglón más largo entra
      cada(ph, 'h1', function (h, i) {
        var max = cual === 2 ? 338 : cual === 4 ? 640 : cual === 3 ? !i ? 430 : temas.length > 2 ? 500 : 0 : cual === 1 ? 690 : 0, s = parseFloat(getComputedStyle(h).fontSize); if (!max) return;
        if (cual > 2) h.style.whiteSpace = 'nowrap'; h.style.width = cual <= 2 ? max + 'px' : 'max-content';
        while (s > 30 && ((cual <= 2 ? h.scrollWidth : h.offsetWidth) > max || cual === 1 && tl > 11 && h.offsetTop + h.offsetHeight > 352)) h.style.fontSize = (s -= 2) + 'px';
        // Títulos muy largos: en «Lámina» pasan a dos renglones; en «Mural» se achican hasta entrar en su tarjeta
        if (cual === 4 && h.offsetWidth > max) { h.style.whiteSpace = 'normal'; h.style.width = max + 'px'; h.style.lineHeight = '1.06'; h.style.textWrap = 'balance'; h.style.fontSize = (s = 42) + 'px'; h.style.top = h.offsetTop + 14 + 'px'; while (s > 26 && h.offsetHeight > s * 2.4) h.style.fontSize = (s -= 2) + 'px'; }
        if (cual === 2) while (s > 22 && h.offsetTop + h.offsetHeight > h.parentNode.clientHeight - 6) h.style.fontSize = (s -= 1) + 'px';
      });
      // La lista de partes se achica pareja hasta caber: nunca pisa el recuadro del nombre ni la franja de abajo
      cada(ph, cual === 3 ? 'ol' : '.temas', function (e, i) {
        var an = e.offsetWidth, iz = e.offsetLeft, top = e.offsetTop, z = 1, tope = cual === 3 ? (temas.length > 2 ? [344, 644, 908] : [500, 908])[i] : ph.querySelector('.fr').offsetTop - 8;
        while (z > .6 && top + e.offsetHeight * z > tope) { z -= .03; e.style.width = an / z + 'px'; e.style.right = 'auto'; e.style.left = iz + 'px'; }
        if (z < 1) { e.style.transformOrigin = '0 0'; e.style.transform = 'scale(' + z + ')'; }
      });
    }
    // Preguntas de práctica en un hueco: de las partes ya leídas, primero las más recientes. Devuelve cuánto alto usó
    var banco = op.practica === false ? [] : (doc.practica || []).filter(function (x) { return !conReto || x.t !== conReto; }), nPreg = 0, leida = -1;
    function practicar(zona, y, hueco, completa) {
      if (hueco < 112 || !banco.length) return 0;
      var e = d.createElement('div'), cl = [], alt = [0, 0], cs, orden = banco.filter(function (x) { return x.p <= leida; }).sort(function (a, b) { return b.p - a.p || !!b.et - !!a.et; });
      e.className = 'it prac'; e.style.cssText = 'top:' + y + 'px;left:0;width:' + W + 'px';
      e.innerHTML = '<h4>Practica lo que leíste</h4><div class="cols"><div></div><div></div></div><div class="cl">Clave</div>'; zona.appendChild(e);
      cs = e.querySelectorAll('.cols>div'); var techo = hueco - alto(e), fallos = 0;
      orden.some(function (x) {
        var k = alt[0] <= alt[1] ? 0 : 1, q = d.createElement('div'); q.className = 'pq';
        q.innerHTML = '<b><i>' + (nPreg + 1) + '.</i>' + x.q + '</b>' + (x.et ? '<em>' + esc(x.et) + '</em>' : '') + '<div class="' + (x.op.every(function (o) { return o.length < 24; }) ? 'jun' : '') + '">' + x.op.map(function (o, i) { return '<span><b>' + 'ABCDE'[i] + ')</b> ' + o + '</span>'; }).join('') + '</div>';
        mate(q); cs[k].appendChild(q); var h = alto(q);
        if (alt[k] + h > techo) { q.remove(); return ++fallos > 30; }   // no entra: se prueba con otra más corta
        alt[k] += h; nPreg++; cl.push(nPreg + '-' + 'ABCDE'[x.ok]); banco.splice(banco.indexOf(x), 1);
      });
      if (!cl.length) { e.remove(); return 0; }
      if (!alt[1]) e.querySelector('.cols').style.gridTemplateColumns = '1fr';
      e.querySelector('.cl').textContent = 'Clave: ' + cl.join('   ');
      var usado = alto(e); if (hueco - usado < (completa ? 200 : 130) || op.apuntes === false && !completa) { e.style.height = hueco + 'px'; usado = hueco; }
      return usado;
    }
    var actual = '';
    mejor.pags.forEach(function (p, i) {
      p.ps.forEach(function (x, j) { if (x.tema && (!actual || j === 0)) actual = x.tema; });
      var zona = nueva('', '<div class="cab">' + R.logo + '<div><small>' + esc(doc.curso) + ' · Teoría</small><b>' + esc(p.blanca || !varios ? doc.titulo : actual) + '</b></div></div><div class="zona"></div>' + wm +
        '<div class="hpie"><span>' + (regalo ? '<b>modocachimbo.com</b>' + (doc.fotosCC ? ' · Fotos: modocachimbo.com/creditos' : '') : 'modocachimbo.com · Solo para uso personal' + (doc.fotosCC ? ' · Fotos: modocachimbo.com/creditos' : '') + '</span><span>N.º ' + esc(info.num) + ' · ' + esc(info.apodo)) + '</span><span>' + (i + 1) + '</span></div>').querySelector('.zona');
      p.ps.forEach(function (x) { zona.appendChild(x.e); if (x.tema) actual = x.tema; if (x.parte != null) leida = x.parte; });
      var fin = p.ps.length ? acomodar(p.ps, p.s, 0, true) : -G, usa = p.anuncio ? p.anuncio.alto + G : 0, libre = HH - fin - usa, pr = practicar(zona, fin + G, libre - G, p.blanca);
      if (pr) { fin += pr + G; libre -= pr + G; }
      var notas = (p.blanca && !pr && !p.anuncio) || (op.apuntes !== false && libre > 105);
      if (!notas && !pr && p.ps.length > 1) {   // lo poco que sobra se reparte entre los bloques
        var g = G; while (g < 34 && acomodar(p.ps, p.s, g + 2) <= HH - usa) g += 2; acomodar(p.ps, p.s, g, true);
      }
      if (p.anuncio) {
        var x = MCAnuncios.html(p.anuncio.a, p.anuncio.t, qr, doc.reto, doc.url), e = d.createElement('div'); e.className = x.clase + (p.anuncio.t === 'L' && p.anuncio.alto / esc1 > 385 ? ' an-alto' : ''); e.innerHTML = x.html;
        e.style.cssText = '--c:' + x.color + ';zoom:' + esc1 + ';top:' + (HH - p.anuncio.alto) / esc1 + 'px;height:' + p.anuncio.alto / esc1 + 'px'; zona.appendChild(e);
      }
      if (notas) { var m = d.createElement('div'); m.className = 'it not'; m.style.cssText = 'top:' + (fin + G) + 'px;left:0;width:' + W + 'px;height:' + (libre - G) + 'px'; m.innerHTML = '<b>Mis apuntes</b>'; zona.appendChild(m); }
    });
    almacen.remove();
    if (conPortada) {
      nueva(' port contra', '<h2>Ya lo leíste. Ahora ponte a prueba.</h2><p class="sub">Prepárate para la UNJFSC con los 19 cursos en un solo lugar.</p><img class="bu" src="' + R.contra + '" alt="">' +
        '<div class="trae">' + TRAE.map(function (t) { return '<div style="--c:' + t[0] + '"><b>' + t[1] + '</b><span>' + t[2] + '</span></div>'; }).join('') + '</div>' +
        '<div class="gr">' + trama(742, 330) + '<div class="q">' + (regalo ? qr(WEB) : codigo) + '</div><div class="t"><b>Escanea y entra</b><span>' + (regalo ? 'Crea tu cuenta gratis. Si quieres más, hay planes por área o con todos los cursos.' : 'Practica las preguntas de este tema.') + '</span><em>modocachimbo.com</em></div></div>' + wm).style.setProperty('--ca', ca);
    }
    A.hojas = hojas; A.esc = M.esc;
  }

  /* ---------- Página → imagen ---------- */
  function incrustar(h) {   // fotos de la teoría: se meten dentro de la página
    return Promise.all(Array.prototype.map.call(h.querySelectorAll('img'), function (im) {
      if (/^data:/.test(im.getAttribute('src') || '')) return null;
      return aDatos(im.src).then(function (u) { im.setAttribute('src', u); });
    }));
  }
  function aImagen(A, h, repetir) {
    return incrustar(h).then(function () {
      var raiz = A.d.documentElement.cloneNode(false), cab = A.d.createElement('head'), cu = A.d.createElement('body');
      cab.appendChild(A.st.cloneNode(true)); cu.appendChild(h.cloneNode(true)); raiz.appendChild(cab); raiz.appendChild(cu);
      var x = new XMLSerializer().serializeToString(raiz);
      var url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + ANCHO_CSS + '" height="' + AH + '"><foreignObject width="100%" height="100%">' + x + '</foreignObject></svg>');
      return new Promise(function (ok, mal) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = function () { mal(new Error('No se pudo armar una página del PDF.')); }; im.src = url; });
    }).then(function (im) {
      // iPhone: la primera vez la letra y las fotos de adentro pueden no estar listas; se espera y se dibuja otra vez
      return new Promise(function (ok) { setTimeout(function () { ok(im); }, repetir ? 350 : 0); });
    }).then(function (im) {
      var c = document.createElement('canvas'), k = A.esc; c.width = Math.round(AW * k); c.height = Math.round(AH * k);
      var x = c.getContext('2d'), pinta = function () { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, ANCHO_CSS * k, AH * k); };
      pinta(); if (repetir) pinta();
      var u = c.toDataURL('image/jpeg', .82); c.width = c.height = 0; return u;
    });
  }
  // Orden de las páginas en cada cara: [izquierda, derecha]
  function caras(n, modelo) {
    var r = [], i;
    if (modelo === 1) for (i = 0; i < n / 4; i++) r.push([n - 1 - 2 * i, 2 * i], [1 + 2 * i, n - 2 - 2 * i]);
    else for (i = 0; i < n; i += 2) r.push([i, i + 1]);
    return r;
  }
  /* ---------- PDF ya armado (libro a dos columnas) ----------
     El interior de cada tema es un A4 listo. Un solo archivo cifrado por tema (<curso>/teoria/pdf/<cod>.bin) trae las dos versiones,
     con y sin preguntas, y guarda una sola vez los dibujos que comparten (desarma()): la clave la da el servidor
     solo a quien descarga (clave_teoria, supabase/220). Aquí se le pone la portada elegida, la contraportada y la marca de agua,
     y se acomoda en el formato elegido. */
  // extra: hojas de «Mis apuntes» que cierran el interior para completar el cuadernillo; en los otros formatos no van
  var LISTOS = {
    'biologia/teoria/bio-glucidos-lipidos': { v: 2, preg: 71, casos: 1, extra: { con: 0, sin: 0 } },
    'biologia/teoria/bio-celula-eucariota': { v: 2, preg: 40, casos: 1, extra: { con: 0, sin: 2 } },
    'biologia/teoria/bio-ciclo-celular': { v: 2, preg: 25, casos: 1, extra: { con: 0, sin: 2 } },
    'biologia/teoria/bio-ecologia': { v: 2, preg: 55, casos: 0, extra: { con: 1, sin: 1 } },
    'biologia/teoria/bio-genetica': { v: 2, preg: 30, casos: 0, extra: { con: 0, sin: 2 } },
    'biologia/teoria/bio-metabolismo': { v: 2, preg: 35, casos: 1, extra: { con: 0, sin: 2 } },
    'biologia/teoria/bio-origen-evolucion': { v: 2, preg: 60, casos: 0, extra: { con: 0, sin: 0 } },
    'biologia/teoria/bio-proteinas-acidos-nucleicos': { v: 2, preg: 42, casos: 1, extra: { con: 0, sin: 0 } },
    'biologia/teoria/bio-taxonomia': { v: 2, preg: 105, casos: 1, extra: { con: 0, sin: 1 } },
    'biologia/teoria/bio-virus-procariotas': { v: 2, preg: 45, casos: 1, extra: { con: 1, sin: 2 } },
    'anatomia/teoria/ana-epitelial-conectivo': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'anatomia/teoria/ana-muscular-nervioso': { v: 1, preg: 40, casos: 1, extra: { con: 1, sin: 0 } },
    'anatomia/teoria/ana-oseo': { v: 1, preg: 50, casos: 1, extra: { con: 0, sin: 0 } },
    'anatomia/teoria/ana-sangre': { v: 1, preg: 45, casos: 1, extra: { con: 0, sin: 2 } },
    'anatomia/teoria/ana-cardiovascular': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'anatomia/teoria/ana-respiratorio': { v: 1, preg: 40, casos: 1, extra: { con: 1, sin: 0 } },
    'anatomia/teoria/ana-digestivo': { v: 1, preg: 50, casos: 1, extra: { con: 1, sin: 1 } },
    'anatomia/teoria/ana-excretor': { v: 1, preg: 50, casos: 1, extra: { con: 1, sin: 1 } },
    'anatomia/teoria/ana-reproductor': { v: 1, preg: 55, casos: 1, extra: { con: 1, sin: 1 } },
    'anatomia/teoria/ana-endocrino': { v: 1, preg: 50, casos: 1, extra: { con: 1, sin: 0 } },
    'quimica/teoria/qui-materia-atomo': { v: 1, preg: 100, casos: 3, extra: { con: 0, sin: 0 } },
    'quimica/teoria/qui-configuracion': { v: 1, preg: 65, casos: 1, extra: { con: 0, sin: 0 } },
    'quimica/teoria/qui-tabla-periodica': { v: 1, preg: 65, casos: 1, extra: { con: 0, sin: 0 } },
    'quimica/teoria/qui-enlace': { v: 1, preg: 80, casos: 4, extra: { con: 0, sin: 0 } },
    'quimica/teoria/qui-nomenclatura': { v: 1, preg: 90, casos: 6, extra: { con: 0, sin: 0 } },
    'quimica/teoria/qui-gases': { v: 1, preg: 65, casos: 4, extra: { con: 0, sin: 0 } },
    'quimica/teoria/qui-reacciones': { v: 1, preg: 75, casos: 2, extra: { con: 0, sin: 0 } },
    'quimica/teoria/qui-estequiometria': { v: 1, preg: 70, casos: 0, extra: { con: 0, sin: 0 } },
    'quimica/teoria/qui-soluciones': { v: 1, preg: 70, casos: 0, extra: { con: 0, sin: 0 } },
    'quimica/teoria/qui-organica': { v: 1, preg: 70, casos: 0, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-vectores': { v: 1, preg: 60, casos: 0, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-cinematica-1': { v: 1, preg: 60, casos: 1, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-cinematica-2': { v: 1, preg: 60, casos: 0, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-estatica': { v: 1, preg: 60, casos: 0, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-dinamica': { v: 1, preg: 45, casos: 0, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-trabajo-energia': { v: 1, preg: 60, casos: 1, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-hidrostatica': { v: 1, preg: 60, casos: 1, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-termicos': { v: 1, preg: 60, casos: 1, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-electrostatica': { v: 1, preg: 60, casos: 1, extra: { con: 0, sin: 0 } },
    'fisica/teoria/fis-electrodinamica': { v: 1, preg: 60, casos: 2, extra: { con: 0, sin: 0 } },
    'lenguaje/teoria/len-teoria-informacion': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'lenguaje/teoria/len-ciencia-linguistica': { v: 1, preg: 35, casos: 2, extra: { con: 0, sin: 0 } },
    'lenguaje/teoria/len-ortografia': { v: 1, preg: 60, casos: 0, extra: { con: 0, sin: 0 } },
    'lenguaje/teoria/len-morfologia': { v: 1, preg: 35, casos: 1, extra: { con: 0, sin: 0 } },
    'lenguaje/teoria/len-semiotica': { v: 1, preg: 30, casos: 1, extra: { con: 0, sin: 1 } },
    'lenguaje/teoria/len-sustantivo': { v: 1, preg: 30, casos: 1, extra: { con: 0, sin: 1 } },
    'lenguaje/teoria/len-adjetivo': { v: 1, preg: 35, casos: 1, extra: { con: 0, sin: 0 } },
    'lenguaje/teoria/len-pronombre': { v: 1, preg: 35, casos: 1, extra: { con: 0, sin: 0 } },
    'lenguaje/teoria/len-verbo': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'lenguaje/teoria/len-sintaxis': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-teoria-literaria': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-clasicismo-medievalismo': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-renacimiento-neoclasicismo': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-romanticismo-realismo': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-vanguardismo': { v: 1, preg: 30, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-siglo-oro': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-generacion-98-27': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-peruana-1': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-peruana-2': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'literatura/teoria/lit-peruana-3': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'raz-verbal/teoria/rv-etimologia': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'raz-verbal/teoria/rv-relaciones-semanticas': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'raz-verbal/teoria/rv-comprension-textos-1': { v: 1, preg: 45, casos: 0, extra: { con: 0, sin: 0 } },
    'raz-verbal/teoria/rv-comprension-textos-2': { v: 1, preg: 45, casos: 0, extra: { con: 0, sin: 0 } },
    'raz-verbal/teoria/rv-sinonimia': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'raz-verbal/teoria/rv-antonimos': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'raz-verbal/teoria/rv-series-termino-excluido': { v: 1, preg: 30, casos: 0, extra: { con: 0, sin: 0 } },
    'raz-verbal/teoria/rv-eliminacion-oraciones': { v: 1, preg: 25, casos: 0, extra: { con: 0, sin: 1 } },
    'raz-verbal/teoria/rv-analogias': { v: 1, preg: 25, casos: 0, extra: { con: 0, sin: 0 } },
    'raz-verbal/teoria/rv-inclusion-implicancia': { v: 1, preg: 25, casos: 0, extra: { con: 0, sin: 1 } },
    'algebra/teoria/alg-exponentes': { v: 1, preg: 35, casos: 0, extra: { con: 1, sin: 0 } },
    'algebra/teoria/alg-polinomios': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'algebra/teoria/alg-productos-notables': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'algebra/teoria/alg-division-cocientes': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'algebra/teoria/alg-factorizacion': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 0 } },
    'algebra/teoria/alg-radicacion': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'algebra/teoria/alg-complejos': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'algebra/teoria/alg-ecuaciones': { v: 1, preg: 55, casos: 0, extra: { con: 0, sin: 0 } },
    'algebra/teoria/alg-inecuaciones': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 0 } },
    'algebra/teoria/alg-funciones': { v: 1, preg: 55, casos: 0, extra: { con: 0, sin: 1 } },
    'aritmetica/teoria/ari-logica': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 0 } },
    'aritmetica/teoria/ari-conjuntos': { v: 1, preg: 55, casos: 0, extra: { con: 0, sin: 0 } },
    'aritmetica/teoria/ari-numeracion': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 1 } },
    'aritmetica/teoria/ari-divisibilidad': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 0 } },
    'aritmetica/teoria/ari-primos': { v: 1, preg: 55, casos: 0, extra: { con: 0, sin: 1 } },
    'aritmetica/teoria/ari-racionales': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 1 } },
    'aritmetica/teoria/ari-mcm-mcd': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 0 } },
    'aritmetica/teoria/ari-razones': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 1 } },
    'aritmetica/teoria/ari-magnitudes': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 1 } },
    'aritmetica/teoria/ari-porcentajes': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 1 } },
    'geometria/teoria/geom-segmentos-angulos': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 0 } },
    'geometria/teoria/geom-triangulos': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 0 } },
    'geometria/teoria/geom-poligonos': { v: 1, preg: 45, casos: 0, extra: { con: 0, sin: 0 } },
    'geometria/teoria/geom-circunferencia': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 0 } },
    'geometria/teoria/geom-puntos-notables': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'geometria/teoria/geom-semejanza': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'geometria/teoria/geom-relaciones': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'geometria/teoria/geom-areas': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'geometria/teoria/geom-espacio': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'geometria/teoria/geom-analitica': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 0 } },
    'trigonometria/teoria/trig-medidas-angulares': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 0 } },
    'trigonometria/teoria/trig-angulos-agudos': { v: 1, preg: 50, casos: 0, extra: { con: 0, sin: 1 } },
    'trigonometria/teoria/trig-posicion-normal': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'trigonometria/teoria/trig-reduccion': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'trigonometria/teoria/trig-identidades': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'trigonometria/teoria/trig-angulo-doble': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'trigonometria/teoria/trig-transformaciones': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'trigonometria/teoria/trig-circunferencia': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'trigonometria/teoria/trig-funciones': { v: 1, preg: 40, casos: 0, extra: { con: 2, sin: 0 } },
    'trigonometria/teoria/trig-inversas': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'estadistica/teoria/est-frecuencias': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'estadistica/teoria/est-graficos': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'estadistica/teoria/est-media': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'estadistica/teoria/est-moda': { v: 1, preg: 30, casos: 0, extra: { con: 0, sin: 1 } },
    'estadistica/teoria/est-mediana': { v: 1, preg: 30, casos: 0, extra: { con: 0, sin: 1 } },
    'estadistica/teoria/est-posicion': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 1 } },
    'estadistica/teoria/est-dispersion': { v: 1, preg: 40, casos: 0, extra: { con: 1, sin: 0 } },
    'estadistica/teoria/est-combinatorio': { v: 1, preg: 45, casos: 0, extra: { con: 1, sin: 0 } },
    'estadistica/teoria/est-probabilidades': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'estadistica/teoria/est-bayes': { v: 1, preg: 35, casos: 0, extra: { con: 0, sin: 1 } },
    'ciudadania/teoria/ciu-derechos-humanos': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'ciudadania/teoria/ciu-garantias': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'ciudadania/teoria/ciu-familia': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'ciudadania/teoria/ciu-constitucion': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'ciudadania/teoria/ciu-sistema-democratico': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'ciudadania/teoria/ciu-estado-peruano': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'ciudadania/teoria/ciu-ejecutivo-legislativo': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'ciudadania/teoria/ciu-judicial-autonomos': { v: 1, preg: 40, casos: 4, extra: { con: 0, sin: 0 } },
    'ciudadania/teoria/ciu-identidad-cultural': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'ciudadania/teoria/ciu-conflictos-sociales': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-ciencia-economica': { v: 1, preg: 40, casos: 4, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-doctrinas': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-necesidades-bienes': { v: 1, preg: 40, casos: 3, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-proceso-economico': { v: 1, preg: 40, casos: 3, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-empresa': { v: 1, preg: 40, casos: 4, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-mercados': { v: 1, preg: 40, casos: 3, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-precios': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-dinero': { v: 1, preg: 40, casos: 4, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-financiero': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'economia/teoria/eco-comercio-ciclos': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'filosofia/teoria/fil-introduccion': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'filosofia/teoria/fil-cosmologica': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 1 } },
    'filosofia/teoria/fil-contemporanea': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'filosofia/teoria/fil-gnoseologia': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'filosofia/teoria/fil-antropologica-ontologica': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'filosofia/teoria/fil-helenistica': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'filosofia/teoria/fil-medieval': { v: 1, preg: 40, casos: 3, extra: { con: 0, sin: 0 } },
    'filosofia/teoria/fil-moderna': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'filosofia/teoria/fil-peruana': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'filosofia/teoria/fil-antropologia': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-ciencia-geografica': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-la-tierra': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-geodesia': { v: 1, preg: 40, casos: 3, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-geosfera': { v: 1, preg: 40, casos: 4, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-geodinamica': { v: 1, preg: 40, casos: 4, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-peru-politico': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-geomorfologia-peru': { v: 1, preg: 40, casos: 4, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-hidrografia-peru': { v: 1, preg: 40, casos: 4, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-ocho-regiones': { v: 1, preg: 40, casos: 7, extra: { con: 0, sin: 0 } },
    'geografia/teoria/geo-economica': { v: 1, preg: 40, casos: 3, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-poblamiento': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-cultura-andina-1': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-tahuantinsuyo': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-invasion-europea': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-virreinato': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-corrientes-libertadoras': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-inicio-republica': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-guerra-pacifico': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-segundo-militarismo': { v: 1, preg: 40, casos: 0, extra: { con: 0, sin: 0 } },
    'historia-peru/teoria/hp-ultimos-gobiernos': { v: 1, preg: 60, casos: 0, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-hominizacion': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-estados-teocraticos': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-grecia': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-edad-media': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-edad-moderna': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-ilustracion': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-revolucion-francesa': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-primera-guerra': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-segunda-guerra': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'historia-universal/teoria/hu-guerra-fria': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-aspectos-basicos': { v: 1, preg: 40, casos: 2, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-enfoques': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-bases-biologicas': { v: 1, preg: 40, casos: 3, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-desarrollo-humano': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-sensacion-percepcion': { v: 1, preg: 40, casos: 3, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-memoria': { v: 1, preg: 40, casos: 4, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-aprendizaje': { v: 1, preg: 40, casos: 3, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-inteligencia': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-procesos-afectivos': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } },
    'psicologia/teoria/psi-personalidad': { v: 1, preg: 40, casos: 1, extra: { con: 0, sin: 0 } }
  };
  var VERSIONES = { con: { nombre: 'Teoría + preguntas', desc: 'Con respuestas explicadas' }, sin: { nombre: 'Solo teoría', desc: 'Ahorra papel' } };
  var BIN = {};
  function listo(doc) { return window.crypto && crypto.subtle && window.DecompressionStream && LISTOS[doc.ref] || null; }
  // Se baja antes de contar la descarga
  function prepararListo(doc, version, raiz) {
    var l = LISTOS[doc.ref], p = doc.ref.split('/'), u = raiz + p[0] + '/teoria/pdf/' + p[2] + '.bin?v=' + l.v;
    return Promise.all([preparar(raiz), window.PDFLib ? null : js(raiz + 'assets/pdf-lib.min.js'), BIN[u] || pedir(u, 'arrayBuffer').then(function (b) { return BIN[u] = b; })]).then(function (r) { return r[2]; });
  }
  function abrirListo(bin, clave) {   // 12 bytes de inicio + AES-GCM
    var k = new Uint8Array(clave.match(/../g).map(function (h) { return parseInt(h, 16); }));
    return crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['decrypt']).then(function (c) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(bin, 0, 12) }, c, new Uint8Array(bin, 12)); });
  }
  function porTubo(b, T) { return new Response(new Blob([b]).stream().pipeThrough(new T('deflate'))).arrayBuffer().then(function (x) { return new Uint8Array(x); }); }
  // 'MCP1' · n.º de PDF · largo de cada uno · bytes de pasos · bytes de textos · pasos · textos. Cada paso: [bytes nuevos, bytes que se copian, cuánto atrás]
  function desarma(buf, cual) {
    var d = new DataView(buf), n = d.getUint32(4, true), p = 8, ini = 0, fin = 0, i, a, b;
    if (d.getUint32(0, true) !== 0x3150434D) return Promise.reject(new Error('Archivo de teoría dañado'));
    for (i = 0; i < n; i++, p += 4) { if (i < cual) ini += d.getUint32(p, true); if (i <= cual) fin += d.getUint32(p, true); }
    a = d.getUint32(p, true); b = d.getUint32(p + 4, true); p += 8;
    return Promise.all([porTubo(new Uint8Array(buf, p, a), DecompressionStream), porTubo(new Uint8Array(buf, p + a, b), DecompressionStream)]).then(function (r) {
      var O = r[0], T = r[1], S = new Uint8Array(fin), o = 0, t = 0, k = 0;
      function num() { var x = 0, m = 1, c; do { c = O[k++]; x += (c & 127) * m; m *= 128; } while (c > 127); return x; }
      while (o < fin) {
        var nue = Math.min(num(), fin - o), cop = num(), atras = num();
        S.set(T.subarray(t, t + nue), o); t += nue; o += nue; cop = Math.min(cop, fin - o);
        if (atras >= cop) { S.copyWithin(o, o - atras, o - atras + cop); o += cop; } else while (cop--) { S[o] = S[o - atras]; o++; }
      }
      return S.subarray(ini, fin);
    });
  }
  // Los dibujos vienen sin comprimir: se comprimen antes de guardar para que el PDF del estudiante no pese de más
  function comprimir(L, pdf) {
    var F = L.PDFName.of('Filter');
    return pdf.flush().then(function () {
      return Promise.all(pdf.context.enumerateIndirectObjects().map(function (x) {
        var o = x[1]; if (!(o instanceof L.PDFRawStream) || o.dict.has(F) || o.contents.length < 200) return null;
        return porTubo(o.contents, CompressionStream).then(function (z) { o.dict.set(F, L.PDFName.of('FlateDecode')); pdf.context.assign(x[0], L.PDFRawStream.of(o.dict, z)); });
      }));
    });
  }
  function generarListo(doc, op, info, avance, raiz) {
    var L = window.PDFLib, modelo = +op.modelo || 1, A, AN = 595.28, AL = 841.89, R, M = { z: .96, lado: 36, esc: modelo === 3 ? 2.3 : 1.7 };
    var ios = /iP(hone|ad|od)|Macintosh.*Version\/.*Safari/.test(navigator.userAgent || ''), sal, ps, cab, marca;
    var limpio = function (t) { return String(t || '').replace(/[^\x20-\x7E\xA0-\xFF]/g, '').trim(); };   // la letra de la marca no trae emojis
    return Promise.all([prepararListo(doc, op.version, raiz), preparar(raiz)]).then(function (r) {
      R = r[1]; if (avance) avance(1, 4); return abrirListo(r[0], info.clave).then(function (b) { return desarma(b, op.version === 'sin' ? 1 : 0); });
    }).then(function (b) { return Promise.all([L.PDFDocument.create(), L.PDFDocument.load(b), L.PDFDocument.create()]); }).then(function (d) {
      sal = d[0]; var m = d[2];
      return Promise.all([sal.embedPdf(d[1], d[1].getPageIndices()), m.embedFont(L.StandardFonts.HelveticaBold)]).then(function (x) {
        var sobra = modelo === 1 ? 0 : (LISTOS[doc.ref].extra || {})[op.version] || 0;
        ps = sobra ? x[0].slice(0, -sobra) : x[0];
        // Marca de agua: una página transparente que va encima de cada una (la portada ya trae la suya)
        var g = m.addPage([AN, AL]), f = x[1], t = (op.regalo ? 'modocachimbo.com' : [limpio(info.apodo), limpio(info.email)].filter(Boolean).join(' · ')) + '          ', az = L.rgb(.106, .165, .29), k, s, w = f.widthOfTextAtSize(t, 11), largo = '';
        while (largo.length * w / t.length < 1300) largo += t;
        for (k = -5; k < 12; k++) g.drawText(largo, { x: -120, y: k * 88 - 40, size: 11, font: f, color: az, opacity: .07, rotate: L.degrees(30) });
        if (!op.regalo) { s = 'Solo para uso personal · N.º ' + limpio(info.num) + ' · ' + limpio(info.apodo); g.drawText(s, { x: (AN - f.widthOfTextAtSize(s, 6.5)) / 2, y: 12.5, size: 6.5, font: f, color: L.rgb(.36, .42, .4) }); }
        return m.save();
      });
    }).then(function (b) { return sal.embedPdf(b); }).then(function (e) {
      marca = e[0]; if (avance) avance(2, 4);
      return lienzo(R, M);
    }).then(function (l) {
      A = l; armar(doc, Object.assign({}, op, { modelo: 1, soloPortada: true, practica: false, apuntes: false }), info, R, M, A);
      return aImagen(A, A.hojas[0], ios);
    }).then(function (u) { cab = [u]; if (avance) avance(3, 4); return aImagen(A, A.hojas[A.hojas.length - 1], ios); }).then(function (u) {
      cab.push(u); return Promise.all(cab.map(function (x) { return sal.embedJpg(x); }));
    }).then(function (im) {
      var todas = [im[0]].concat(ps, [im[1]]), ech = modelo !== 3, n = todas.length;
      while (n % (modelo === 1 ? 4 : ech ? 2 : 1)) { todas.splice(-1, 0, null); n++; }
      (ech ? caras(n, modelo) : todas.map(function (_, i) { return [i]; })).forEach(function (c) {
        var h = sal.addPage(ech ? [AL, AN] : [AN, AL]);
        c.forEach(function (q, z) {
          var e = todas[q], b = { x: z * AL / 2, y: 0, width: ech ? AL / 2 : AN, height: ech ? AN : AL }; if (!e) return;
          if (e === im[0] || e === im[1]) h.drawImage(e, b); else { h.drawPage(e, b); h.drawPage(marca, b); }
        });
      });
      sal.setTitle(doc.titulo + ' · Modo Cachimbo'); sal.setAuthor('Modo Cachimbo'); sal.setCreator('Modo Cachimbo'); sal.setProducer('Modo Cachimbo');
      sal.setSubject(op.regalo ? 'Ejemplar de regalo' : 'N.º ' + info.num); if (!op.regalo) sal.setKeywords([info.email || '']);
      return comprimir(L, sal).then(function () { return sal.save(); });
    }).then(function (b) {
      A.f.remove(); if (avance) avance(4, 4);
      return { paginas: sal.getPageCount(), bytes: b, pdf: { save: function (nombre) {
        var a = document.createElement('a'), u = URL.createObjectURL(new Blob([b], { type: 'application/pdf' }));
        a.href = u; a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
      } } };
    }).catch(function (e) { if (A) A.f.remove(); throw e; });
  }
  function generar(doc, op, info, avance, raiz) {
    if (info.clave && listo(doc)) return generarListo(doc, op, info, avance, raiz);
    op = Object.assign({}, op); var modelo = +op.modelo || 1; op.modelo = modelo;
    var ios = /iP(hone|ad|od)|Macintosh.*Version\/.*Safari/.test(navigator.userAgent || ''), A;
    var M = modelo === 3 ? MEDIDA.a4 : MEDIDA.media;
    return Promise.all([preparar(raiz), /\$/.test(JSON.stringify([doc.partes, doc.practica])) ? letraMate() : '']).then(function (rr) {
      var R = rr[0]; R.mate = rr[1];
      return Promise.resolve(window.MCAnuncios ? null : js(raiz + 'assets/teoria-anuncios.js?v=4').then(function () { return js(raiz + 'assets/teoria-anuncios-curso.js?v=1'); })).then(function () {
        var l = op.anuncios || MCAnuncios.turno(3, !!doc.reto, !op.regalo, String(doc.ref || '').split('/')[0]); return MCAnuncios.fotos(l, raiz, aDatos).then(function () { return l; });
      }).then(function (an) { return lienzo(R, M).then(function (l) { l.anuncios = an; return l; }); }).then(function (l) { A = l; armar(doc, op, info, R, M, A); });
    }).then(function () {
      var PDF = window.jspdf.jsPDF, n = A.hojas.length, ech = modelo !== 3, imgs = [], i = 0;
      var pdf = new PDF({ unit: 'mm', format: 'a4', orientation: ech ? 'l' : 'p', compress: true });
      pdf.setProperties({ title: doc.titulo + ' · Modo Cachimbo', subject: op.regalo ? 'Ejemplar de regalo' : 'N.º ' + info.num, author: 'Modo Cachimbo', keywords: op.regalo ? '' : info.email, creator: 'Modo Cachimbo' });
      function paso() {
        if (i >= n) return null;
        if (avance) avance(i + 1, n);
        return aImagen(A, A.hojas[i], ios).then(function (u) { imgs.push(u); i++; return new Promise(function (r) { setTimeout(r, 0); }).then(paso); });
      }
      return Promise.resolve(paso()).then(function () {
        if (!ech) imgs.forEach(function (u, k) { if (k) pdf.addPage('a4', 'p'); pdf.addImage(u, 'JPEG', 0, 0, 210, 297, undefined, 'FAST'); });
        else caras(n, modelo).forEach(function (c, k) { if (k) pdf.addPage('a4', 'l'); c.forEach(function (q, z) { if (imgs[q]) pdf.addImage(imgs[q], 'JPEG', z * 148.5, 0, 148.5, 210, undefined, 'FAST'); }); });
        A.f.remove(); return { pdf: pdf, paginas: pdf.getNumberOfPages() };
      });
    }).catch(function (e) { if (A) A.f.remove(); throw e; });
  }
  window.MCTeoriaPDF = { MODELOS: MODELOS, PORTADAS: PORTADAS, portadas: portadas, preparar: preparar, generar: generar, listo: listo, prepararListo: prepararListo, VERSIONES: VERSIONES };
})();
