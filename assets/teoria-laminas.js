/* =========================================================
   Modo Cachimbo · Láminas ilustradas de la Teoría interactiva
   [LÁMINA] nombre · Título   y debajo una parte por línea: Nombre | explicación
   Cada dibujo recibe los nombres de las partes (L) y los señala con su número;
   teoria.html pone al lado la lista con la explicación. Los colores son fijos:
   glucosa azul, fructosa naranja, galactosa rosa.
   ========================================================= */
(function () {
  var AZ = '#1CB0F6', NA = '#FF9600', RO = '#FF5FA2', LI = '#C6E000', MO = '#A560FF', VE = '#58CC02', BL = '#EEEAF7', GR = '#A99FC8';
  var CO = [LI, AZ, RO, NA, '#B98CFF', '#7BE03A'];

  function ap(d) { return ' class="ap" style="animation-delay:' + d + 's"'; }
  function esc(s) { return String(s == null ? '' : s).replace(/\*\*|==/g, '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function T(x, y, t, z, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="Nunito" font-weight="1000" font-size="' + (z || 14) + '" fill="' + (c || BL) + '">' + t + '</text>'; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (x2 || '') + '/>'; }
  function E(x, y, a, b, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (x2 || '') + '/>'; }
  function R(x, y, w, h, r, f, x2) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (x2 || '') + '/>'; }
  function D(d, f, s, w, x2) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x2 || '') + '/>'; }
  function G(tr, h, x2) { return '<g transform="' + tr + '"' + (x2 || '') + '>' + h + '</g>'; }
  function svg(h, alto, titulo) { return '<svg viewBox="0 0 440 ' + alto + '" role="img" aria-label="' + esc(titulo) + '">' + h + '</svg>'; }
  function grad(id, a, b) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; }
  // Anillos en pequeño: hexágono (glucosa, galactosa) y pentágono (fructosa)
  function HX(x, y, r, c, t) {
    var h = r * .72, d = 'M' + (-r) + ' 0L' + (-r / 2) + ' ' + (-h) + 'H' + (r / 2) + 'L' + r + ' 0L' + (r / 2) + ' ' + h + 'H' + (-r / 2) + 'Z';
    return G('translate(' + x + ' ' + y + ')', D(d, c, '#100C22', Math.max(1.5, r / 11)) + D('M' + (-r / 2) + ' ' + (-h * .62) + 'H' + (r * .38), 0, 'rgba(255,255,255,.55)', Math.max(1.5, r / 9)) + (t ? T(0, 5, t, 14, '#0E1024') : ''));
  }
  function PE(x, y, r, c, t) {
    var p = []; for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; p.push((r * Math.cos(a)).toFixed(1) + ' ' + (r * .92 * Math.sin(a)).toFixed(1)); }
    return G('translate(' + x + ' ' + y + ')', D('M' + p.join('L') + 'Z', c, '#100C22', Math.max(1.5, r / 11)) + (t ? T(0, 6, t, 14, '#0E1024') : ''));
  }
  function flecha(d, c, x2) { return '<path class="fluye" d="' + d + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="7 8"' + (x2 || '') + '/>'; }
  function punta(x, y, ang, c) { return G('translate(' + x + ' ' + y + ') rotate(' + ang + ')', D('M-9 -7L3 0L-9 7Z', c, c, 2)); }
  function num(k, x, y) { return C(x, y, 12, CO[k % 6], ' stroke="#100C22" stroke-width="2"') + T(x, y + 5, k + 1, 14, '#0E1024'); }
  // Rótulo de la parte k: cápsula centrada en (x,y) con su línea hasta el punto (px,py)
  function L(nombres, k, x, y, px, py) {
    if (nombres[k] == null) return '';
    var t = esc(nombres[k]), w = t.length * 8 + 40, c = CO[k % 6];
    x = Math.max(w / 2 + 3, Math.min(437 - w / 2, x));
    return '<g class="lp-s" data-pt="' + k + '"><g' + ap((.7 + .18 * k).toFixed(2)) + '>' +
      (px == null ? '' : D('M' + x + ' ' + y + 'L' + px + ' ' + py, 0, '#100C22', 5) + D('M' + x + ' ' + y + 'L' + px + ' ' + py, 0, c, 2.5) + C(px, py, 5, c, ' stroke="#100C22" stroke-width="1.5"')) +
      R(x - w / 2, y - 14, w, 28, 14, '#1D1834', ' stroke="' + c + '" stroke-width="2.5"') + num(k, x - w / 2 + 14, y) + T(x + 12, y + 5, t, 14.5) + '</g></g>';
  }
  // Fischer: lado = letras D/I (–OH a la derecha o izquierda) de C2 a C5; marca = carbono resaltado
  function FIS(x, y, dy, lado, col, marca, num2) {
    var s = D('M' + x + ' ' + y + 'V' + (y + dy * 5), 0, '#6A6196', 4), i;
    s += T(x, y - 8, 'CHO', 15, NA);
    for (i = 0; i < 4; i++) {
      var yy = y + dy * (i + 1), der = lado[i] === 'D', m = marca === i + 2;
      s += D('M' + (x - 24) + ' ' + yy + 'H' + (x + 24), 0, '#6A6196', 3);
      if (m) s += R(x + (der ? 21 : -59), yy - 13, 38, 26, 13, LI, ' class="pulso"');
      s += T(x - 40, yy + 5, der ? 'H' : 'HO', 14, !der && m ? '#0E1024' : der ? GR : BL) + T(x + 40, yy + 5, der ? 'OH' : 'H', 14, der && m ? '#0E1024' : der ? BL : GR);
      s += C(x, yy, 7, m ? LI : col);
      if (num2) s += T(x + 10, yy - 7, i + 2, 11, GR); else if (m) s += T(x + (der ? -14 : 15), yy - 9, 'C' + (i + 2), 14, LI);
    }
    return s + C(x, y, 7, NA) + C(x, y + dy * 5, 7, col) + T(x, y + dy * 5 + 23, 'CH₂OH', 15);
  }
  function higado(x, y, k) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-58 -8C-56 -36 -20 -40 8 -34C36 -30 58 -32 62 -20C64 -6 40 2 22 8C6 14 -8 34 -30 34C-52 34 -60 14 -58 -8Z', '#B4452F', '#7E2A1C', 3) + D('M12 -32C8 -16 8 -4 14 10', 0, '#7E2A1C', 2.5) + D('M-46 -14C-42 -26 -26 -29 -12 -28', 0, '#E08A72', 4) + E(-4, 20, 8, 12, '#6BA82E', ' transform="rotate(-25 -4 20)"'));
  }
  function pancreas(x, y, k) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-46 10C-54 -6 -40 -20 -24 -14C-6 -8 10 -16 28 -18C44 -20 54 -12 48 -4C36 4 14 4 -4 10C-14 16 -20 30 -32 28C-42 26 -42 18 -46 10Z', '#F2B35B', '#B87619', 3) + [[-34, 0], [-22, 8], [-30, 16], [-12, -2], [2, 0], [14, -6], [28, -9], [38, -10]].map(function (p) { return C(p[0], p[1], 4, '#FFD896'); }).join(''));
  }
  function vaso(x, y, k) {
    return G('translate(' + x + ' ' + y + ') scale(' + k + ')', D('M-20 -28H20L15 28H-15Z', '#2B2448', '#CFC8EA', 3) + D('M-17.500 -12C-8 -17 6 -7 17.500 -12L14 25H-14Z', '#fff') + D('M-12 -4L-10 18', 0, '#D5DCEB', 3));
  }
  function helice(x, y, ancho, alto, vueltas, c1, c2) {
    var a = '', b = '', bar = '', n = vueltas * 12, i;
    for (i = 0; i <= n; i++) {
      var yy = (alto * i / n).toFixed(1), sx = Math.sin(i / 12 * 2 * Math.PI) * ancho;
      a += (i ? 'L' : 'M') + sx.toFixed(1) + ' ' + yy; b += (i ? 'L' : 'M') + (-sx).toFixed(1) + ' ' + yy;
      if (i % 2 && Math.abs(sx) > 4) bar += D('M' + sx.toFixed(1) + ' ' + yy + 'H' + (-sx).toFixed(1), 0, i % 4 === 1 ? '#FFD34D' : '#8FE3FF', 2.5);
    }
    return G('translate(' + x + ' ' + y + ')', bar + D(a, 0, c1, 4.5) + D(b, 0, c2, 4.5));
  }

  var LAM = {
    // 1 luz · 2 CO₂ · 3 agua · 4 cloroplasto · 5 oxígeno · 6 glucosa
    planta: function (N) {
      var s = '<defs>' + grad('lpC', '#17375C', '#16203F') + grad('lpH', '#7BE03A', '#2F8F16') + '</defs>', i;
      s += R(0, 0, 440, 350, 14, 'url(#lpC)') + D('M0 268C80 256 150 274 230 264S380 262 440 270V336Q440 350 426 350H14Q0 350 0 336Z', '#6B4226') + D('M0 268C80 256 150 274 230 264S380 262 440 270', 0, '#8FBF3F', 7);
      s += [[40, 300], [96, 326], [210, 330], [270, 300], [330, 328], [400, 306]].map(function (p) { return E(p[0], p[1], 9, 5, '#8A5A37'); }).join('');
      s += C(48, 48, 25, '#FFC800'); for (i = 0; i < 10; i++) s += G('translate(48 48) rotate(' + i * 36 + ')', D('M32 0H41', 0, '#FFC800', 4));
      s += flecha('M80 72L116 106', '#FFC800') + punta(120, 110, 45, '#FFC800');
      s += D('M140 266C126 284 112 288 96 310M140 266C142 288 138 300 142 326M140 266C154 284 168 288 182 306M118 288L104 288M160 286L172 284', 0, '#E3C08D', 5);
      s += D('M140 268C144 210 136 170 140 92', 0, '#3FA01E', 9);
      s += D('M140 212C100 214 66 194 52 160C96 152 134 172 140 212Z', 'url(#lpH)', '#226B10', 3) + D('M138 208C112 192 86 174 60 164', 0, '#C9F29B', 2.5);
      s += D('M141 176C176 180 212 164 226 128C182 118 146 138 141 176Z', 'url(#lpH)', '#226B10', 3) + D('M143 172C168 156 192 140 218 131', 0, '#C9F29B', 2.5);
      s += D('M140 98C116 86 108 58 124 32C150 44 158 74 140 98Z', 'url(#lpH)', '#226B10', 3) + D('M139 94C136 76 130 58 126 42', 0, '#C9F29B', 2.5);
      // lupa con el cloroplasto
      s += D('M205 140L262 150M205 144L268 224', 0, 'rgba(255,255,255,.45)', 2) + C(330, 186, 74, '#0E2A1C', ' stroke="#EEEAF7" stroke-width="4"');
      s += E(330, 186, 62, 40, '#3FA01E', ' stroke="#A6E86B" stroke-width="4"') + E(330, 186, 53, 31, '#2C7A14');
      [[296, 188], [322, 180], [348, 192]].forEach(function (p) { for (var j = 0; j < 4; j++) s += R(p[0] - 10, p[1] - 14 + j * 8, 21, 6, 3, '#8FE34F'); });
      s += D('M307 186H312M333 188H337', 0, '#8FE34F', 3) + HX(372, 178, 13, AZ);
      s += flecha('M142 326V252', AZ) + punta(142, 246, -90, AZ);
      s += flecha('M56 122L92 166', GR) + punta(96, 171, 52, GR) + flecha('M222 122C232 100 238 84 244 66', '#FF9CC8') + punta(246, 58, -70, '#FF9CC8');
      return svg(s + L(N, 0, 130, 18, 66, 40) + L(N, 1, 40, 112, 74, 146) + L(N, 2, 236, 318, 146, 300) + L(N, 3, 350, 284, 318, 214) + L(N, 4, 290, 52, 246, 66) + L(N, 5, 394, 92, 372, 172), 350, 'Planta haciendo fotosíntesis con sus partes');
    },
    // 1 glucocálix · 2 ADN · 3 ARN · 4 glucógeno · 5 mitocondria · 6 glucosa
    celula: function (N) {
      var s = '<defs>' + grad('lcC', '#3A2E6B', '#241C47') + grad('lcN', '#7A4FD0', '#4B2C93') + '</defs>', i, a;
      for (i = 0; i < 26; i++) { // cadenas de azúcar por fuera de la membrana
        a = (i / 26) * 2 * Math.PI; var x = 220 + 172 * Math.cos(a), y = 186 + 116 * Math.sin(a);
        s += G('translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (Math.atan2(Math.sin(a) / 116, Math.cos(a) / 172) * 180 / Math.PI + 90).toFixed(0) + ')', D('M0 0V-12M0 -11L-6 -19M0 -11L6 -19', 0, '#CFC8EA', 2) + C(0, -9, 3.6, AZ) + C(-6, -20, 3.6, RO) + C(6, -20, 3.6, LI));
      }
      s += E(220, 186, 172, 116, 'url(#lcC)', ' stroke="#F2B35B" stroke-width="9"') + E(220, 186, 172, 116, 'none', ' stroke="#7E5317" stroke-width="2" stroke-dasharray="3 4"');
      s += C(196, 180, 55, 'url(#lcN)', ' stroke="#C6A6FF" stroke-width="4"') + G('rotate(35 196 180)', helice(196, 144, 13, 72, 2, '#FF8FC0', '#FFD34D'));
      // ARN con ribosomas
      s += D('M262 128C278 116 290 140 306 128S334 122 344 136', 0, NA, 4) + [[272, 124], [300, 131], [330, 126]].map(function (p) { return E(p[0], p[1] - 5, 9, 7, '#8FE3FF', ' stroke="#17375C" stroke-width="2"') + E(p[0], p[1] + 5, 7, 4.5, '#5BB9DE', ' stroke="#17375C" stroke-width="2"'); }).join('');
      // glucógeno: rosetas
      [[88, 206], [112, 230], [82, 236]].forEach(function (p) { for (var j = 0; j < 7; j++) { var b = j * Math.PI / 3.5; s += C((p[0] + 8 * Math.cos(b)).toFixed(1), (p[1] + 8 * Math.sin(b)).toFixed(1), 4.6, AZ); } s += C(p[0], p[1], 5, '#8FDBFF'); });
      // mitocondria
      s += G('rotate(-18 304 218)', E(304, 218, 45, 24, '#D9622B', ' stroke="#FFB48A" stroke-width="4"') + D('M272 212C276 230 284 230 286 214S296 200 298 216S308 236 311 218S322 202 324 216S332 228 336 214', 0, '#FFD9C2', 4));
      s += HX(222, 262, 11, AZ) + HX(246, 252, 11, AZ) + flecha('M264 246L278 238', AZ);
      return svg(s + L(N, 0, 86, 24, 106, 84) + L(N, 1, 236, 26, 200, 168) + L(N, 2, 392, 66, 330, 124) + L(N, 3, 66, 326, 92, 226) + L(N, 4, 372, 326, 318, 222) + L(N, 5, 222, 334, 222, 268), 352, 'Célula animal con los lugares donde hay glúcidos');
    },
    // 1 carbonilo · 2 carbonos quirales · 3 último C quiral · 4 grupos –OH · 5 alcohol primario
    osa: function (N) {
      var s = FIS(215, 48, 47, 'DIDD', AZ, 5, true);
      s += D('M150 84H142V258H150', 0, AZ, 3);
      return svg(s + L(N, 0, 350, 40, 234, 36) + L(N, 1, 60, 170, 142, 170) + L(N, 2, 360, 236, 278, 236) + L(N, 3, 360, 142, 270, 98) + L(N, 4, 350, 304, 246, 302), 322, 'Glucosa en cadena abierta con sus partes');
    },
    // 1 manosa · 2 glucosa · 3 galactosa
    epimeros: function (N) {
      var s = R(152, 4, 136, 306, 18, 'rgba(28,176,246,.12)');
      s += FIS(76, 72, 36, 'IIDD', '#B98CFF', 2) + FIS(220, 72, 36, 'DIDD', AZ, 0) + FIS(364, 72, 36, 'DIID', RO, 4);
      return svg(s + L(N, 0, 76, 26) + L(N, 1, 220, 26) + L(N, 2, 364, 26), 316, 'Manosa, glucosa y galactosa: en qué carbono se diferencian');
    },
    // figura: D y L en el espejo
    espejo: function () {
      var s = FIS(104, 66, 33, 'DIDD', AZ, 5) + FIS(336, 66, 33, 'IDII', RO, 5);
      s += R(211, 26, 18, 238, 9, '#9FDDFF', ' fill-opacity=".45" stroke="#DDF4FF" stroke-width="2"') + D('M216 60L224 44M216 90L224 74', 0, '#fff', 2.5) + T(220, 286, 'espejo', 14, '#9FDDFF');
      s += T(104, 32, 'D-glucosa', 17, AZ) + T(336, 32, 'L-glucosa', 17, RO) + T(104, 284, '–OH a la derecha', 14, LI) + T(336, 284, '–OH a la izquierda', 14, LI);
      return svg(s, 296, 'D-glucosa y L-glucosa son imágenes en el espejo');
    },
    // 1 oxígeno del anillo · 2 carbono anomérico · 3 –OH anomérico · 4 CH₂OH (C6) · 5 borde grueso
    anillo: function (N, HAW) {
      var s = G('translate(220 170) scale(1.55) translate(-220 -170)', HAW(214, 172, 'pir', [['H', 'OH'], ['H', 'OH'], ['OH', 'H'], ['H', 'OH'], ['CH₂OH', 'H']], AZ, 0, 0));
      return svg(s + L(N, 0, 262, 40, 283, 112) + L(N, 1, 392, 84, 338, 168) + L(N, 2, 384, 300, 345, 245) + L(N, 3, 50, 40, 101, 84) + L(N, 4, 176, 304, 200, 226), 322, 'Anillo de la glucosa con sus partes');
    },
    // 1 glucosa · 2 fructosa · 3 galactosa · 4 ribosa · 5 desoxirribosa · 6 ribulosa
    osas: function (N) {
      var s = '', i, cj = [[0, 0], [148, 0], [296, 0], [0, 164], [148, 164], [296, 164]];
      cj.forEach(function (p, k) { s += R(p[0] + 2, p[1] + 2, 140, 156, 18, '#1D1834', ' stroke="' + CO[k] + '" stroke-opacity=".5" stroke-width="2"'); });
      // sangre
      s += D('M72 14C52 44 40 58 40 78A32 32 0 0 0 104 78C104 58 92 44 72 14Z', '#D8263C', '#8E1022', 3) + D('M52 78A20 20 0 0 0 66 96', 0, '#FF9AA6', 5) + E(76, 72, 11, 8, '#F2606F', ' stroke="#A3182B" stroke-width="2"') + E(76, 72, 4.500, 3, '#C4283C') + HX(122, 34, 11, AZ);
      // uvas y miel
      s += [[184, 52], [202, 52], [220, 52], [193, 67], [211, 67], [202, 82]].map(function (p) { return C(p[0], p[1], 10.5, '#8E4FE0', ' stroke="#4D228A" stroke-width="2"') + C(p[0] - 3, p[1] - 4, 2.6, '#DCC2FF'); }).join('') + D('M202 42C202 32 206 26 212 20', 0, '#7A5230', 4) + D('M206 32C218 22 230 26 234 36C222 42 212 40 206 32Z', VE);
      s += R(238, 62, 36, 38, 9, '#FFB21C', ' stroke="#A86400" stroke-width="2.5"') + R(241, 54, 30, 11, 4, '#EEEAF7') + R(243, 74, 26, 15, 3, '#FFF1C9') + T(256, 86, 'miel', 11, '#8A4B00') + PE(268, 32, 11, NA);
      // leche
      s += vaso(362, 62, 1.35) + HX(412, 34, 11, RO);
      // ARN
      var ar = 'M30 184'; for (i = 1; i <= 24; i++) ar += 'L' + (30 + i * 3.5).toFixed(1) + ' ' + (204 + 13 * Math.sin(i / 24 * 4 * Math.PI) + (i < 1 ? 0 : 0)).toFixed(1);
      ar = ar.replace('M30 184', 'M30 204'); for (i = 2; i < 24; i += 3) { var yy = 204 + 13 * Math.sin(i / 24 * 4 * Math.PI); s += D('M' + (30 + i * 3.5) + ' ' + yy.toFixed(1) + 'v22', 0, ['#FFD34D', '#8FE3FF', '#FF8FC0', '#7BE03A'][(i / 3 | 0) % 4], 6); }
      s += D(ar, 0, NA, 6) + PE(72, 254, 13, NA);
      // ADN
      s += G('rotate(90 220 218)', helice(220, 170, 20, 96, 2, '#FF8FC0', '#B98CFF')) + PE(220, 260, 13, '#B98CFF');
      // hoja
      s += D('M322 252C312 206 344 180 408 184C408 232 372 262 322 252Z', '#4DB81F', '#226B10', 3) + D('M316 262C340 236 366 212 396 194M348 230L346 208M366 214L388 218', 0, '#C9F29B', 3) + T(338, 200, 'CO₂', 15, '#fff');
      return svg(s + L(N, 0, 72, 136) + L(N, 1, 220, 136) + L(N, 2, 368, 136) + L(N, 3, 72, 300) + L(N, 4, 220, 300) + L(N, 5, 368, 300), 326, 'Dónde se encuentra cada monosacárido');
    },
    // 1 maltosa · 2 lactosa · 3 sacarosa
    disacaridos: function (N) {
      var s = '', f = [[AZ, 'Glu', AZ, 'Glu', 'α(1→4)'], [RO, 'Gal', AZ, 'Glu', 'β(1→4)'], [AZ, 'Glu', NA, 'Fru', 'α1→β2']];
      f.forEach(function (r, k) {
        var y = 6 + k * 112;
        s += R(2, y, 436, 104, 18, '#1D1834', ' stroke="' + CO[k] + '" stroke-opacity=".5" stroke-width="2"');
        s += D('M190 ' + (y + 66) + 'H350', 0, BL, 5) + HX(172, y + 66, 32, r[0], r[1]) + (k === 2 ? PE(372, y + 66, 32, r[2], r[3]) : HX(372, y + 66, 32, r[2], r[3]));
        s += C(272, y + 66, 13, '#E03C3C', ' stroke="#100C22" stroke-width="2"') + T(272, y + 71, 'O', 14, '#fff') + T(272, y + 44, r[4], 16, LI);
      });
      // cebada
      s += D('M62 104C62 84 60 66 64 40', 0, '#C99A2E', 4); for (var i = 0; i < 4; i++) s += E(54, 50 + i * 12, 5, 9, '#F0C75A', ' stroke="#9A6E12" stroke-width="1.5" transform="rotate(-28 54 ' + (50 + i * 12) + ')"') + E(72, 50 + i * 12, 5, 9, '#F0C75A', ' stroke="#9A6E12" stroke-width="1.5" transform="rotate(28 72 ' + (50 + i * 12) + ')"');
      s += vaso(62, 184, 1.02);
      // caña y azúcar
      s += [44, 60].map(function (x, j) { return R(x, 270 + j * 6, 12, 64 - j * 6, 4, '#8CC63F', ' stroke="#4B7A17" stroke-width="2"') + D('M' + x + ' 292h12M' + x + ' 312h12', 0, '#4B7A17', 2.5); }).join('') + D('M50 272C40 262 34 264 28 272M66 276C74 264 84 264 90 272', 0, VE, 4) + R(80, 314, 17, 17, 3, '#fff', ' stroke="#CFC8EA" stroke-width="2"') + R(98, 317, 14, 14, 3, '#fff', ' stroke="#CFC8EA" stroke-width="2"');
      return svg(s + L(N, 0, 190, 24) + L(N, 1, 190, 136) + L(N, 2, 190, 248), 346, 'Maltosa, lactosa y sacarosa con sus osas y su enlace');
    },
    // 1 boca · 2 estómago · 3 páncreas · 4 intestino delgado · 5 intestino grueso
    digestion: function (N) {
      var s = '<defs>' + grad('ldP', '#4A3F78', '#2C2549') + '</defs>';
      s += D('M220 8C190 8 176 30 178 58C180 78 188 90 200 98V116C176 126 132 128 118 158C106 190 112 250 122 300C126 340 122 376 126 412H314C318 376 314 340 318 300C328 250 334 190 322 158C308 128 264 126 240 116V98C252 90 260 78 262 58C264 30 250 8 220 8Z', 'url(#ldP)', '#7D72B0', 3);
      s += E(220, 72, 17, 8, '#8E1022', ' stroke="#F28A96" stroke-width="4"') + E(220, 76, 9, 3.500, '#F2606F');
      s += D('M220 82V176', 0, '#C9586A', 11) + D('M220 82V176', 0, '#F29AA6', 4);
      s += higado(180, 196, .92);
      s += D('M218 172C224 186 232 180 246 174C274 166 290 188 284 214C278 240 250 252 226 240C216 234 210 238 206 246', '#E8798A', '#9E3346', 4) + D('M250 188C264 186 270 198 268 210', 0, '#FFC2CB', 5);
      s += pancreas(236, 254, .8);
      // grueso (marco) y delgado (asas)
      s += D('M160 376V296C160 278 172 276 184 280C210 288 236 288 258 280C272 276 282 282 282 298V364C282 380 262 378 246 380C228 382 222 388 222 404', 0, '#8A4A2C', 25) + D('M160 376V296C160 278 172 276 184 280C210 288 236 288 258 280C272 276 282 282 282 298V364C282 380 262 378 246 380C228 382 222 388 222 404', 0, '#D08A5E', 18, ' stroke-dasharray="15 6" style="stroke-linecap:butt"');
      s += D('M188 308H250C262 308 262 322 250 322H192C180 322 180 336 192 336H250C262 336 262 350 250 350H192C182 350 182 362 194 362H228', 0, '#A83E63', 13) + D('M188 308H250C262 308 262 322 250 322H192C180 322 180 336 192 336H250C262 336 262 350 250 350H192C182 350 182 362 194 362H228', 0, '#FFA3C0', 7);
      return svg(s + L(N, 0, 356, 60, 234, 73) + L(N, 1, 374, 176, 270, 200) + L(N, 2, 52, 262, 208, 256) + L(N, 3, 372, 330, 254, 329) + L(N, 4, 52, 350, 158, 340), 420, 'Aparato digestivo y dónde se digieren los glúcidos');
    },
    // 1 papa · 2 amiloplasto · 3 amilosa · 4 amilopectina
    almidon: function (N) {
      var s = '', i, j;
      s += D('M20 74C16 38 56 22 92 30C126 36 146 60 138 92C130 122 92 130 62 120C36 112 22 98 20 74Z', '#B9803E', '#6E4515', 3) + D('M34 76C32 50 62 38 90 44C116 48 130 66 124 88C118 108 90 114 66 106C46 100 36 92 34 76Z', '#F6DFA0') + [[58, 66], [96, 62], [80, 90], [108, 84], [56, 88]].map(function (p) { return E(p[0], p[1], 6, 4, '#E0BE6C'); }).join('');
      s += D('M88 84L190 24M88 96L196 136', 0, 'rgba(255,255,255,.45)', 2) + C(222, 80, 60, '#2A2350', ' stroke="#EEEAF7" stroke-width="4"');
      s += E(222, 82, 44, 34, '#FFF3CF', ' stroke="#D6A93E" stroke-width="3"') + E(216, 84, 32, 24, 'none', ' stroke="#D6A93E" stroke-width="2.5"') + E(211, 86, 21, 15, 'none', ' stroke="#D6A93E" stroke-width="2.500"') + E(207, 87, 9, 6, '#D6A93E');
      s += D('M270 116C290 140 270 160 232 172', 0, GR, 3, ' stroke-dasharray="5 6"');
      // hélice de amilosa
      var atras = '', frente = '';
      for (i = 0; i < 60; i++) {
        var a = i / 15 * 2 * Math.PI, x = (22 + i * 2.95).toFixed(1), y = (232 + 25 * Math.sin(a)).toFixed(1);
        if (Math.cos(a) < 0) atras += C(x, y, 4.5, '#14688F', ' stroke="#100C22" stroke-width="1"'); else frente += C(x, y, 7, AZ, ' stroke="#100C22" stroke-width="1.5"');
      }
      s += atras + frente;
      // amilopectina
      function rama(x0, y0, dx, dy, n, c) { var o = D('M' + x0 + ' ' + y0 + 'l' + dx * n + ' ' + dy * n, 0, '#6A6196', 3); for (var q = 0; q <= n; q++) o += C((x0 + dx * q).toFixed(1), (y0 + dy * q).toFixed(1), 6.5, c, ' stroke="#100C22" stroke-width="1.5"'); return o; }
      s += rama(236, 262, 13, 0, 14, NA) + rama(275, 262, 9, -10, 5, '#FFC06B') + rama(340, 262, 9, -10, 5, '#FFC06B') + rama(302, 232, 13, 0, 3, '#FFC06B') + C(275, 262, 8, '#E03C3C', ' stroke="#fff" stroke-width="2"') + C(340, 262, 8, '#E03C3C', ' stroke="#fff" stroke-width="2"') + T(330, 288, 'punto rojo: rama α(1→6)', 12.5, '#FF9C9C');
      return svg(s + L(N, 0, 78, 148, 78, 112) + L(N, 1, 364, 52, 262, 76) + L(N, 2, 110, 296, 110, 262) + L(N, 3, 344, 186, 374, 228), 316, 'Del tubérculo de papa a las moléculas del almidón');
    },
    // 1 hígado · 2 músculo · 3 centro (glucogenina) · 4 ramas
    glucogeno: function (N) {
      var s = '', k;
      s += higado(88, 66, 1.12);
      s += D('M22 230C22 196 44 178 84 178C124 178 146 196 150 230C146 250 128 262 86 262C46 262 26 250 22 230Z', '#C9384B', '#7E1626', 3) + D('M34 226C50 196 116 194 138 226M34 234C56 214 114 214 138 234M36 242C60 234 112 234 136 242M60 252C76 249 96 249 112 252', 0, '#F2919D', 3) + D('M22 230L6 226M150 230L166 226', 0, '#F6E9D8', 12);
      s += D('M146 88L214 110M162 214L214 196', 0, 'rgba(255,255,255,.4)', 2, ' stroke-dasharray="5 6"');
      function ramo(x, y, ang, niv, largo) {
        var o = '', q, X = x, Y = y;
        for (q = 0; q < largo; q++) { X += 11.500 * Math.cos(ang); Y += 11.500 * Math.sin(ang); o += C(X.toFixed(1), Y.toFixed(1), 6, niv ? '#8FDBFF' : AZ, ' stroke="#100C22" stroke-width="1.3"'); }
        return niv ? o : D('M' + X + ' ' + Y + 'l0 0', 0, '#fff', 1) + ramo(X, Y, ang - .52, 1, 3) + ramo(X, Y, ang + .16, 1, 3) + o + C(X.toFixed(1), Y.toFixed(1), 6.5, '#E03C3C', ' stroke="#fff" stroke-width="1.5"');
      }
      s += C(314, 152, 100, 'rgba(28,176,246,.10)', ' stroke="#1CB0F6" stroke-opacity=".4" stroke-width="2"');
      for (k = 0; k < 9; k++) s += ramo(314 + 14 * Math.cos(k * .698), 152 + 14 * Math.sin(k * .698), k * .698, 0, 4);
      s += C(314, 152, 19, '#FFC800', ' stroke="#8A5A00" stroke-width="3"');
      return svg(s + L(N, 0, 88, 132, 66, 72) + L(N, 1, 88, 290, 88, 250) + L(N, 2, 246, 290, 312, 160) + L(N, 3, 384, 22, 355, 111), 312, 'Glucógeno en el hígado y el músculo, y su molécula ramificada');
    },
    // 1 pared celular · 2 fibra · 3 microfibrilla · 4 cadena de β-glucosas · 5 puentes de hidrógeno
    celulosa: function (N) {
      var s = '', i, j;
      s += D('M30 44L64 14H140L172 44V126L140 156H64L30 126Z', '#6FBF2D', '#2F6B0F', 3) + D('M44 50L70 28H134L158 50V120L134 142H70L44 120Z', '#DDF5B8', '#A5742C', 3);
      s += R(72, 54, 66, 62, 20, '#8FD3F5', ' stroke="#4BA3D1" stroke-width="2"') + C(62, 112, 12, '#9B6BFF', ' stroke="#5B32B8" stroke-width="2"') + [[62, 62], [88, 40], [120, 40], [146, 72], [144, 104], [112, 128]].map(function (p) { return E(p[0], p[1], 9, 6, '#3FA01E'); }).join('');
      s += C(166, 84, 15, 'none', ' stroke="#fff" stroke-width="3"') + D('M178 76L222 40M180 94L224 118', 0, 'rgba(255,255,255,.5)', 2);
      // fibra: cilindro con microfibrillas
      s += D('M236 42H398V116H236Z', '#8CC63F') + D('M236 42H398M236 60H398M236 79H398M236 98H398M236 116H398', 0, '#4B7A17', 2) + E(398, 79, 17, 37, '#B7E36F', ' stroke="#4B7A17" stroke-width="2.500"') + E(236, 79, 17, 37, '#8CC63F');
      s += [[398, 55], [391, 70], [405, 70], [391, 88], [405, 88], [398, 103]].map(function (p) { return C(p[0], p[1], 6.5, '#EAF9C9', ' stroke="#4B7A17" stroke-width="2"'); }).join('');
      s += D('M398 110C402 150 380 160 330 176', 0, 'rgba(255,255,255,.5)', 2, ' stroke-dasharray="5 6"');
      // cadenas
      for (j = 0; j < 3; j++) {
        var y = 214 + j * 42; s += D('M14 ' + y + 'H426', 0, BL, 4);
        for (i = 0; i < 8; i++) { s += HX(38 + i * 52, y, 19, AZ); if (j < 2) s += D('M' + (38 + i * 52) + ' ' + (y + 16) + 'v11', 0, '#FF8FC0', 3.5, ' stroke-dasharray="1 6"'); }
      }
      return svg(s + L(N, 0, 100, 170, 100, 150) + L(N, 1, 316, 20, 316, 50) + L(N, 2, 330, 140, 391, 88) + L(N, 3, 92, 330, 90, 300) + L(N, 4, 330, 330, 298, 278), 350, 'De la pared celular vegetal a las cadenas de celulosa');
    },
    // 1 planta · 2 hongo · 3 artrópodo · 4 bacteria
    seres: function (N) {
      var s = '', i;
      [[2, 2], [222, 2], [2, 164], [222, 164]].forEach(function (p, k) { s += R(p[0], p[1], 216, 156, 18, '#1D1834', ' stroke="' + CO[k] + '" stroke-opacity=".5" stroke-width="2"'); });
      // árbol
      s += D('M100 112C104 90 102 76 98 62H122C118 76 116 90 122 112Z', '#8A5A37') + C(84, 56, 22, '#3FA01E') + C(136, 56, 22, '#3FA01E') + C(110, 38, 27, '#58CC02') + C(110, 62, 20, '#4DB81F') + C(100, 30, 6, '#A6E86B');
      // hongo
      s += D('M316 110C322 92 320 78 318 66H342C340 78 340 92 346 110Z', '#F6E9D8', '#B99C74', 2.500) + D('M284 70C284 34 308 16 330 16S376 34 376 70C360 78 300 78 284 70Z', '#E03C3C', '#8E1022', 3) + E(330, 72, 42, 6, '#F6D9B8') + C(312, 42, 7, '#fff') + C(340, 32, 6, '#fff') + C(354, 54, 7, '#fff') + C(328, 56, 5, '#fff');
      // cangrejo
      s += D('M76 236L52 226M74 246L48 246M78 256L56 266M144 236L168 226M146 246L172 246M142 256L164 266', 0, '#C44A1C', 6) + D('M80 226C66 214 62 206 62 196M140 226C154 214 158 206 158 196', 0, '#E8622B', 8) + D('M62 204C44 200 44 180 58 174L62 188L72 176C80 188 76 202 62 204ZM158 204C176 200 176 180 162 174L158 188L148 176C140 188 144 202 158 204Z', '#FF7B3D', '#A33A10', 2.500) + E(110, 242, 40, 27, '#FF7B3D', ' stroke="#A33A10" stroke-width="3"') + D('M98 218V206M122 218V206', 0, '#A33A10', 4) + C(98, 204, 6, '#fff') + C(122, 204, 6, '#fff') + C(98, 204, 3, '#111') + C(122, 204, 3, '#111') + D('M100 250Q110 258 120 250', 0, '#8E2F0A', 3) + D('M82 232C90 224 100 222 106 222', 0, '#FFC2A0', 4);
      // bacteria
      s += D('M390 232C404 222 408 242 420 230', 0, '#7BE03A', 4) + R(262, 196, 128, 68, 34, '#A560FF', ' stroke="#E6D3FF" stroke-width="3"') + R(270, 204, 112, 52, 26, '#2F6B3A', ' stroke="#7BE03A" stroke-width="3"') + D('M296 230C304 212 318 246 326 228S346 216 354 234', 0, '#FFD34D', 4) + [[288, 218], [312, 244], [340, 244], [366, 222], [334, 214]].map(function (p) { return C(p[0], p[1], 3, '#C9F29B'); }).join('');
      for (i = 0; i < 6; i++) s += D('M' + (290 + i * 14) + ' 196v-9', 0, '#B98CFF', 3);
      return svg(s + L(N, 0, 110, 136) + L(N, 1, 330, 136) + L(N, 2, 110, 298) + L(N, 3, 330, 298), 324, 'Seres vivos y su polisacárido estructural');
    },
    // 1 páncreas · 2 insulina · 3 célula · 4 glucagón · 5 hígado
    glucemia: function (N) {
      var s = R(2, 2, 214, 336, 18, 'rgba(255,95,162,.10)') + R(224, 2, 214, 336, 18, 'rgba(28,176,246,.10)'), i;
      s += T(109, 28, 'Glucosa ALTA', 16, '#FF9CC8') + T(331, 28, 'Glucosa BAJA', 16, '#8FDBFF');
      function vena(x, n) { var o = R(x, 40, 178, 38, 19, '#B5172C', ' stroke="#F2606F" stroke-width="3"'), q; for (q = 0; q < 3; q++) o += E(x + 32 + q * 58, 59, 11, 8, '#F2606F') + E(x + 32 + q * 58, 59, 4.500, 3, '#C4283C'); for (q = 0; q < n; q++) o += HX(x + 18 + q * (n > 3 ? 23 : 70), q % 2 ? 68 : 50, 8, AZ); return o; }
      s += vena(20, 7) + vena(242, 2);
      s += pancreas(220, 132, 1.25);
      s += flecha('M150 82C156 96 164 104 172 112', RO) + flecha('M290 82C284 96 276 104 268 110', AZ);
      s += flecha('M176 156C140 172 116 186 108 214', RO) + punta(106, 220, 105, RO) + flecha('M264 152C300 170 324 186 332 214', AZ) + punta(334, 220, 75, AZ);
      s += [[150, 186], [128, 182], [140, 204]].map(function (p) { return C(p[0], p[1], 6, RO, ' stroke="#fff" stroke-width="1.5"'); }).join('') + [[290, 186], [312, 182], [300, 204]].map(function (p) { return D('M' + p[0] + ' ' + (p[1] - 7) + 'l7 12h-14z', AZ, '#fff', 1.5); }).join('');
      // célula que recibe glucosa
      s += E(106, 262, 66, 36, '#4B3B86', ' stroke="#F2B35B" stroke-width="5"') + C(126, 266, 15, '#7A4FD0', ' stroke="#C6A6FF" stroke-width="3"') + HX(76, 254, 10, AZ) + HX(96, 280, 10, AZ) + HX(66, 276, 10, AZ) + R(94, 218, 8, 20, 3, LI) + R(110, 218, 8, 20, 3, LI);
      s += higado(334, 262, 1.02) + flecha('M390 244C412 200 414 130 404 90', AZ) + punta(402, 84, -100, AZ) + HX(410, 170, 10, AZ) + HX(406, 214, 10, AZ);
      return svg(s + L(N, 0, 220, 186, 220, 142) + L(N, 1, 60, 170, 126, 182) + L(N, 2, 106, 320, 106, 296) + L(N, 3, 356, 154, 312, 180) + L(N, 4, 334, 320, 312, 272), 340, 'Insulina y glucagón regulan la glucosa de la sangre');
    }
  };
  // ---- Dibujos sin partes, para acompañar un texto ([FIGURA] nombre justo debajo del bloque) ----
  LAM.glualimentos = function () {
    var s = E(220, 196, 190, 20, 'rgba(255,255,255,.07)');
    s += D('M44 150C30 118 60 88 104 88S180 118 166 150V188H44Z', '#D9943F', '#8A5414', 4) + D('M74 108L88 130M100 102L114 126M128 106L140 128', 0, '#FBE0B0', 7);
    s += [[214, 150], [236, 150], [258, 150], [225, 168], [247, 168], [236, 186]].map(function (p) { return C(p[0], p[1], 13, '#8E4FE0', ' stroke="#4D228A" stroke-width="2.5"') + C(p[0] - 4, p[1] - 5, 3, '#DCC2FF'); }).join('') + D('M236 138C236 122 242 112 250 104', 0, '#7A5230', 5) + D('M242 124C256 108 274 110 282 122C268 132 252 132 242 124Z', VE);
    s += vaso(340, 148, 1.45) + R(376, 168, 24, 24, 4, '#fff', ' stroke="#CFC8EA" stroke-width="2.5"') + R(394, 146, 22, 22, 4, '#fff', ' stroke="#CFC8EA" stroke-width="2.5"');
    s += HX(110, 48, 20, AZ) + PE(236, 48, 20, NA) + HX(340, 48, 20, RO) + T(110, 82, 'glucosa', 13, '#8FDBFF') + T(236, 82, 'fructosa', 13, '#FFC06B') + T(340, 82, 'lactosa', 13, '#FF9CC8');
    return svg(s, 224, 'Pan, uvas, leche y azúcar: alimentos con glúcidos');
  };
  LAM.glucho = function (N, HAW) {
    var s = '';
    [['C', '#8B84B3', 'carbono'], ['H', AZ, 'hidrógeno'], ['O', RO, 'oxígeno']].forEach(function (a, k) { var x = 90 + k * 130; s += '<g' + ap(.2 * k) + '>' + C(x, 38, 27, a[1], ' stroke="#100C22" stroke-width="3"') + C(x - 9, 29, 6, 'rgba(255,255,255,.4)') + T(x, 47, a[0], 26, '#fff') + T(x, 84, a[2], 14, GR) + '</g>'; });
    s += G('translate(220 192) scale(1.2) translate(-220 -170)', HAW(214, 172, 'pir', [['H', 'OH'], ['H', 'OH'], ['OH', 'H'], ['H', 'OH'], ['CH₂OH', 'H']], AZ, .4, 0));
    return svg(s + T(220, 305, 'α-glucosa · C₆H₁₂O₆', 17, LI), 318, 'Carbono, hidrógeno y oxígeno forman la glucosa');
  };
  LAM.gluosas = function () {
    var s = '';
    [[3, 'Triosa', LI], [5, 'Pentosa', NA], [6, 'Hexosa', AZ]].forEach(function (g, k) {
      var x = 78 + k * 142, p = [], i; for (i = 0; i < g[0]; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / g[0]; p.push([(x + 44 * Math.cos(a)).toFixed(1), (74 + 44 * Math.sin(a)).toFixed(1)]); }
      s += '<g' + ap(.25 * k) + '>' + D('M' + p.map(function (q) { return q.join(' '); }).join('L') + 'Z', g[2], g[2], 4, ' fill-opacity=".15"') + p.map(function (q) { return C(q[0], q[1], 13, g[2], ' stroke="#100C22" stroke-width="2"') + T(q[0], +q[1] + 5, 'C', 14, '#0E1024'); }).join('') + T(x, 148, g[1], 17, g[2]) + T(x, 168, g[0] + ' carbonos', 13.5, GR) + '</g>';
    });
    return svg(s, 180, 'Triosa, pentosa y hexosa según sus carbonos');
  };
  LAM.glunombre = function () {
    var s = '';
    [['ALDO', 'C=O en C1', NA], ['HEX', '6 carbonos', AZ], ['OSA', 'es azúcar', LI]].forEach(function (g, k) { var x = 20 + k * 136; s += '<g' + ap(.3 * k) + '>' + D('M' + x + ' 30H' + (x + 128) + 'V52C' + (x + 142) + ' 48 ' + (x + 142) + ' 76 ' + (x + 128) + ' 72V94H' + x + 'Z', g[2], '#100C22', 3) + T(x + 62, 71, g[0], 25, '#0E1024') + T(x + 62, 120, g[1], 15, g[2]) + '</g>'; });
    return svg(s + T(220, 156, '= glucosa', 20), 170, 'Aldo más hex más osa: aldohexosa, como la glucosa');
  };
  LAM.glusoluble = function () {
    var s = D('M130 40H310L292 224H148Z', 'rgba(159,221,255,.10)', '#CFEFFF', 5) + D('M136 92C170 80 200 104 232 92S288 84 304 92L292 220H149Z', 'rgba(28,176,246,.45)');
    s += R(192, 22, 34, 34, 5, '#fff', ' stroke="#CFC8EA" stroke-width="3" transform="rotate(-14 209 39)"') + R(232, 46, 32, 32, 5, '#fff', ' stroke="#CFC8EA" stroke-width="3" transform="rotate(18 248 62)"');
    s += [[178, 130], [214, 150], [252, 128], [190, 182], [236, 190], [270, 166]].map(function (p, k) { return '<g' + ap(.3 + .15 * k) + '>' + HX(p[0], p[1], 13, '#fff') + '</g>'; }).join('') + D('M330 30L262 196', 0, '#B9B2D6', 7) + E(258, 204, 13, 19, '#B9B2D6', ' transform="rotate(22 258 204)"');
    return svg(s + T(66, 74, 'blancos', 16) + T(66, 124, 'dulces', 16, '#FF9CC8') + T(372, 124, 'solubles', 16, '#8FDBFF') + T(368, 176, 'cristales', 16, LI), 240, 'El azúcar es blanco, dulce, cristalino y se disuelve en agua');
  };
  LAM.gluoligo = function () {
    var s = '', f = [['2 · disacárido', 2, 44], ['3 · trisacárido', 3, 116], ['hasta 10 osas', 6, 188]];
    f.forEach(function (r, k) { var i; s += '<g' + ap(.3 * k) + '>' + T(12, r[2] + 6, r[0], 15, CO[k], 'start') + D('M164 ' + r[2] + 'h' + (r[1] - 1) * 48, 0, BL, 4); for (i = 0; i < r[1]; i++) s += i % 3 === 1 ? HX(164 + i * 48, r[2], 20, RO) : i % 3 === 2 ? PE(164 + i * 48, r[2], 20, NA) : HX(164 + i * 48, r[2], 20, AZ); s += '</g>'; });
    return svg(s, 226, 'Cadenas de dos, tres y hasta diez osas');
  };
  LAM.gluhomo = function () {
    var s = T(220, 24, 'Homopolisacárido: todas iguales', 16, '#8FDBFF') + T(220, 124, 'Heteropolisacárido: se mezclan', 16, '#FF9CC8'), i;
    s += D('M26 62H414M26 162H414', 0, BL, 4); for (i = 0; i < 8; i++) s += '<g' + ap(.08 * i) + '>' + HX(38 + i * 52, 62, 21, AZ) + (i % 2 ? HX(38 + i * 52, 162, 21, RO) : PE(38 + i * 52, 162, 21, '#B98CFF')) + '</g>';
    return svg(s, 196, 'Homopolisacárido y heteropolisacárido');
  };
  LAM.gluinulina = function () {
    var s = D('M110 214C112 180 106 156 110 122', 0, '#3FA01E', 7) + D('M110 190C84 186 68 172 64 154C88 156 106 168 110 190Z', VE), i;
    for (i = 0; i < 12; i++) s += E(110, 46, 11, 26, i % 2 ? '#FF5FA2' : '#E0337E', ' transform="rotate(' + i * 30 + ' 110 78)"'); for (i = 0; i < 8; i++) s += E(110, 60, 8, 15, '#FF9CC8', ' transform="rotate(' + (i * 45 + 12) + ' 110 78)"'); s += C(110, 78, 10, '#FFC800');
    s += T(110, 240, 'dalia', 16) + D('M196 82H420', 0, BL, 4); for (i = 0; i < 5; i++) s += PE(208 + i * 50, 82, 21, NA); s += T(308, 124, 'inulina = solo fructosa', 15.5, '#FFC06B');
    s += D('M262 204C268 188 266 176 264 166H296C294 176 292 188 298 204Z', '#F6E9D8') + D('M232 170C234 146 256 136 280 136S326 146 328 170Z', '#E03C3C', '#8E1022', 3) + C(262, 154, 5, '#fff') + C(292, 150, 6, '#fff') + T(280, 240, 'hongo: quitina', 16);
    return svg(s, 252, 'Dalia con inulina y hongo con quitina');
  };
  LAM.glusalud = function () {
    var s = '';
    s += '<g' + ap(0) + '>' + R(44, 20, 84, 120, 20, '#2F6FD0', ' stroke="#CFE4FF" stroke-width="4"') + R(56, 36, 60, 44, 8, '#D8F5E0') + T(86, 67, '210', 24, '#B3261E') + C(86, 108, 13, '#CFE4FF') + D('M86 150C78 162 74 168 74 175A12 12 0 0 0 98 175C98 168 94 162 86 150Z', '#D8263C') + T(86, 212, 'diabetes', 15.5) + '</g>';
    s += '<g' + ap(.25) + '>' + vaso(220, 92, 1.7) + D('M172 40L268 144', 0, '#E03C3C', 9) + T(220, 212, 'sin lactasa', 15.5) + '</g>';
    s += '<g' + ap(.5) + '>' + D('M318 66C318 36 344 34 356 44C368 34 394 36 394 66C394 98 384 104 380 138C378 152 366 150 364 134C362 118 350 118 348 134C346 150 334 152 332 138C328 104 318 98 318 66Z', '#fff', '#BFD3E6', 4) + D('M344 62C350 54 364 56 368 64C374 74 362 84 352 80C342 78 338 70 344 62Z', '#5A3A22') + T(356, 212, 'caries', 15.5) + '</g>';
    return svg(s, 226, 'Diabetes, intolerancia a la lactosa y caries');
  };
  window.MCLaminas = LAM;
})();
