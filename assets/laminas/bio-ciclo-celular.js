/* Láminas de Biología · Ciclo celular (ver MCLamKit en assets/teoria-laminas.js) */
(function () {
  const { LAM, AZ, T, C, E, R, D, G, L, esfera, punta, svg, recorta, euDefs, euR, euBic, meCel, meF, meQ, meP, meATP, meFl, meLa, meGi, meBri, meEnz, vpAnillo } = window.MCLamKit;
  const P1 = ['#0B4F78', '#1CB0F6', '#BDEBFF'], P2 = ['#8E1F52', '#FF5FA2', '#FFD6E8'], OS = '#0A0D20', AGUA = '#123A5C', CREMA = '#1C1740';
  // v: pares «x y» por donde pasa; empieza y termina quieto en su sitio
  const mueve = (h, v, t, b) => `<g>${h}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${t || 3}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  const trazo = (d, c, w) => D(d, 0, OS, w + 3) + D(d, 0, c[1], w) + D(d, 0, c[2], w * .28, ' stroke-opacity=".8"');
  // cromosoma: q = 2 cromátidas (o 1); s = color que recibió por entrecruzamiento
  function cr(x, y, k, c, g, o) {
    o = o || {}; const l = o.l || 18; let h = '';
    if (o.uno) h = trazo(`M0 ${-l}Q3 0 0 ${l}`, c, 6) + (o.s ? trazo(`M1 ${l * .45}Q1 ${l * .7} 0 ${l}`, o.s, 6) : '') + C(1.4, 0, 3, '#FFD21A', ` stroke="${OS}"`);
    else if (o.v) h = trazo(`M-10 ${l * .8}Q-3 ${l * .3} 0 ${-l * .3}Q3 ${l * .3} 10 ${l * .8}`, c, 6) + (o.s ? trazo(`M6.6 ${l * .5}Q8.500 ${l * .64} 10 ${l * .8}`, o.s, 6) : '') + C(0, -l * .3, 3, '#FFD21A', ` stroke="${OS}"`);
    else { const a = m => `M${3 * m} 0C${4 * m} ${-l * .4} ${8 * m} ${-l * .6} ${8 * m} ${-l}M${3 * m} 0C${4 * m} ${l * .4} ${8 * m} ${l * .6} ${8 * m} ${l}`; h = trazo(a(-1), c, 6) + trazo(a(1), c, 6) + (o.s ? trazo(`M${7.5 * (o.iz ? -1 : 1)} ${l * .62}Q${8 * (o.iz ? -1 : 1)} ${l * .8} ${8 * (o.iz ? -1 : 1)} ${l}`, o.s, 6) : '') + E(0, 0, 5, 3.4, '#FFD21A', ` stroke="${OS}"`); }
    return G(`translate(${x} ${y}) rotate(${g || 0}) scale(${k})`, h);
  }
  const celula = (x, y, a, b, f) => E(x + 1, y + 3, a, b, '#000', ' fill-opacity=".3"') + E(x, y, a, b, f || AGUA, ' stroke="#8FDBFF" stroke-width="3"') + E(x, y, a - 4, b - 4, 'none', ' stroke="#8FDBFF" stroke-width="1" stroke-opacity=".5"');
  const nucleo = (x, y, a, b, roto) => E(x, y, a, b, '#3E2478', ` stroke="#D9BFFF" stroke-width="2.6"${roto ? ' stroke-dasharray="9 8"' : ''}`);
  const polo = (x, y, g) => G(`translate(${x} ${y}) rotate(${g || 0})`, D('M0 -11V11M-9.500 -5.500L9.500 5.500M-9.500 5.500L9.500 -5.500', 0, '#FFD86B', 1.6) + R(-4, -6, 8, 5, 2, '#FF9600', ` stroke="${OS}"`) + R(-3, 1, 6, 6, 2, '#FFC06B', ` stroke="${OS}"`));
  function huso(x1, x2, y, h, n) { let s = '', i; for (i = 0; i < n; i++) { const d = h * (2 * i / (n - 1) - 1); s += `M${x1} ${y}Q${(x1 + x2) / 2} ${y + 2 * d} ${x2} ${y}`; } return D(s, 0, '#FFD86B', 1.3, ' stroke-opacity=".75"'); }
  function husoV(x, y1, y2, h, n) { let s = '', i; for (i = 0; i < n; i++) { const d = h * (2 * i / (n - 1) - 1); s += `M${x} ${y1}Q${x + 2 * d} ${(y1 + y2) / 2} ${x} ${y2}`; } return D(s, 0, '#FFD86B', 1.3, ' stroke-opacity=".75"'); }
  const hilos = (x, y, k) => G(`translate(${x} ${y}) scale(${k})`, D('M-22 -4C-14 -20 -4 8 6 -8C14 -20 22 -6 16 4', 0, P1[1], 3) + D('M-18 10C-8 -4 0 20 10 8C16 0 22 8 20 14', 0, P2[1], 3) + D('M-10 -14C-2 -20 4 -2 -6 4', 0, '#7BE03A', 3) + D('M0 16C6 22 14 18 12 10', 0, '#FFB347', 3));

  LAM.ciclocel = function (N) {
    const H = 572, x0 = 220, y0 = 268, r = 106; let s = euDefs() + R(0, 0, 440, H, 14, CREMA) + '<g transform="translate(0 24)">', mv = '';
    const pt = (h, q) => { const a = (h / 24 * 360 - 90) * Math.PI / 180; return [x0 + q * Math.cos(a), y0 + q * Math.sin(a)]; };
    const sec = (a, b, c) => { const p = pt(a, r), q = pt(b, r); return D(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${b - a > 12 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`, 0, c, 40).replace('stroke-linecap="round"', 'stroke-linecap="butt"'); };
    s += E(x0, y0, r + 24, r + 24, OS) + sec(0, 11, '#1C8FD6') + sec(11, 19, '#D9468A') + sec(19, 22.6, '#7A4FD0') + sec(22.6, 24, '#E08A1A');
    s += [0, 11, 19, 22.6].map(h => { const a = pt(h, r - 21), b = pt(h, r + 21); return D(`M${a.join(' ')}L${b.join(' ')}`, 0, OS, 3); }).join('');
    s += [[5.5, 'G₁', '11 h'], [15, 'S', '8 h'], [20.8, 'G₂', '4 h'], [23.3, 'M', '1 h']].map(q => { const p = pt(q[0], r); return T(p[0].toFixed(1), (p[1] + 2).toFixed(1), q[1] + '  ', 21, '#fff') + T(p[0].toFixed(1), (p[1] + 16).toFixed(1), q[2] + '  ', 11.5, '#fff'); }).join('');
    // aguja que da la vuelta y célula del centro
    s += E(x0, y0, 82, 82, '#0B1630') + meGi(D(`M${x0} ${y0 - 66}V${y0 - 78}`, 0, '#FFE066', 5) + D(`M${x0 - 9} ${y0 - 70}L${x0} ${y0 - 81}L${x0 + 9} ${y0 - 70}Z`, '#FFE066', '#FFE066', 2), x0, y0, 12) + celula(x0, y0, 52, 50) + nucleo(x0, y0, 28, 26) + hilos(x0, y0, .85) + [[-38, 14], [36, 18], [-30, -28], [34, -26]].map(p => E(x0 + p[0], y0 + p[1], 7, 4, 'url(#euM)', ` stroke="${OS}"`)).join('');
    s += D(`M${x0 + 34} ${y0 - 128}A132 132 0 0 1 ${x0 + 132} ${y0 - 20}`, 0, '#fff', 2.5, ' stroke-dasharray="3 7" stroke-opacity=".6"');
    // qué se ve en cada fase
    s += celula(390, 214, 34, 32) + nucleo(390, 214, 19, 18) + cr(382, 214, .5, P1, 0, { uno: 1 }) + cr(398, 214, .42, P2, 0, { uno: 1 }) + T(390, 262, '1 cromátida', 12, '#9BDCFF');
    s += G('translate(330 432)', D('M-46 -8C-20 -8 -8 -8 4 0C16 -14 30 -22 46 -22M-46 8C-20 8 -8 8 4 0C16 14 30 22 46 22', 0, OS, 8) + D('M-46 -8C-20 -8 -8 -8 4 0C16 -14 30 -22 46 -22', 0, P1[1], 5) + D('M-46 8C-20 8 -8 8 4 0C16 14 30 22 46 22', 0, P1[1], 5) + D('M14 -4C22 -10 32 -14 46 -14M14 4C22 10 32 14 46 14', 0, P2[1], 5) + D('M-40 -6V6M-30 -6V6M-20 -6V6M-10 -5V5M24 -14V-9M34 -18V-13M24 14V9M34 18V13', 0, '#FFE066', 2.4) + meEnz(12, 0, .8, 'Ve')) + T(334, 476, 'el ADN se copia', 12.5, '#FFB3D2') + meFl('M376 414Q352 412 342 430', meBri('#FFB3D2'), 2.4) + meFl('M376 450Q352 452 342 434', meBri('#FFB3D2'), 2.4, 1.2);
    s += celula(52, 330, 36, 34) + nucleo(52, 330, 22, 21) + cr(44, 330, .58, P1, 0) + cr(61, 330, .46, P2, 0) + T(56, 382, '2 cromátidas', 12, '#D9BFFF') + G('translate(66 352)', D('M-6 6L6 -6', 0, '#C6E000', 4) + C(9, -9, 7, 'none', ' stroke="#C6E000" stroke-width="3.5"'));
    s += mueve(celula(94, 92, 26, 28) + nucleo(94, 92, 14, 14) + hilos(94, 92, .45), '0 0;-7 0;-7 0;0 0', 4) + mueve(celula(142, 92, 26, 28) + nucleo(142, 92, 14, 14) + hilos(142, 92, .45), '0 0;7 0;7 0;0 0', 4);
    // G0
    s += meQ('M306 178Q336 142 360 122', 362, 119, -45, '#A99FC8', 4) + G('translate(384 88)', E(0, 0, 21, 18, '#4A2A5A', ' stroke="#E3CBFF" stroke-width="2.5"') + D('M-18 -9L-34 -20M-10 -16L-18 -32M12 -15L18 -30M20 -4L38 -12M-21 5L-38 10M14 14L30 30', 0, '#E3CBFF', 4) + E(0, 0, 8, 8, '#8A55DD')) + T(384, 134, 'neurona  ', 12, '#E3CBFF');
    return recorta(svg(s + mv + L(N, 0, 330, 316, 312, 296) + L(N, 1, 236, 494, 226, 374) + L(N, 2, 62, 262, 114, 262) + L(N, 3, 226, 124, 214, 150) + L(N, 4, 110, 34, 118, 72) + L(N, 5, 330, 30, 372, 74) + '</g>', H, 'Ciclo celular: G1, S, G2, fase M y G0'));
  };

  LAM.controlciclo = function (N) {
    const H = 640, X = 150; let s = euDefs() + R(0, 0, 440, H, 14, '#0B1630') + D('M0 0H440V250H0Z', AGUA) + D('M0 250H440V430H0Z', '#3E2478') + D(`M0 430H440V${H}H0Z`, '#4A2402');
    // camino
    s += D(`M${X} 24V${H - 24}`, 0, OS, 62) + D(`M${X} 24V${H - 24}`, 0, '#3A3F5C', 54) + D(`M${X} 24V${H - 24}`, 0, '#FFE066', 3, ' stroke-dasharray="12 14"') + [[60, 'G₁'], [300, 'S'], [372, 'G₂'], [488, 'M']].map(q => T(24, q[0] + 8, q[1] + '   ', 24, '#fff')).join('');
    const sem = (y, i) => R(X - 46, y - 7, 92, 14, 5, '#FFC21A', ` stroke="${OS}" stroke-width="2"`) + D(`M${X - 34} ${y + 6}l10 -12M${X - 12} ${y + 6}l10 -12M${X + 10} ${y + 6}l10 -12M${X + 30} ${y + 6}l8 -10`, 0, OS, 5) + R(X + 50, y - 30, 24, 54, 8, '#14102A', ' stroke="#fff" stroke-width="2"') + C(X + 62, y - 18, 7, '#FF5A4A') + C(X + 62, y - 1, 7, '#5A4A12') + C(X + 62, y + 14, 6.5, '#7BE03A') + `<g opacity="0">${C(X + 62, y + 14, 12, '#7BE03A', ' fill-opacity=".5"')}<animate attributeName="opacity" values="0;1;0" dur="3s" begin="${i}s" repeatCount="indefinite"/></g>`;
    s += sem(222, 0) + sem(432, 1) + sem(560, 2);
    // célula que avanza
    const cel = E(0, 0, 21, 19, '#0E4468', ' stroke="#8FDBFF" stroke-width="3"') + E(0, 0, 9, 9, '#8A55DD', ' stroke="#E3CBFF" stroke-width="1.6"');
    s += G(`translate(${X} 150)`, cel) + meFl(`M${X} 34V${H - 30}`, cel, 9);
    // ciclina + CDK
    const cic = (x, y) => G(`translate(${x} ${y})`, D('M-18 -10C-14 -22 14 -22 18 -8C22 4 12 14 4 10C0 4 -8 6 -8 12C-20 10 -22 0 -18 -10Z', 'url(#lxRo)', OS, 2)), cdk = (x, y) => G(`translate(${x} ${y})`, D('M-24 -6C-22 -14 -12 -10 -6 -14C2 -18 6 -10 12 -14C24 -14 28 4 20 14C10 24 -14 24 -22 14C-28 8 -26 0 -24 -6Z', 'url(#lxAz)', OS, 2) + D('M-14 4Q0 12 12 4', 0, OS, 2.4));
    s += cic(264, 60) + T(264, 92, 'sube y baja', 12, '#FFD6E8') + D('M290 104H424', 0, '#fff', 1.6) + D('M290 104C304 104 308 76 318 76S330 104 344 104S358 76 370 76S384 104 398 104S416 80 424 78', 0, '#FF5FA2', 3.4) + cdk(262, 144) + T(300, 100, '', 1) + meF(294, 142, 326, 142, '#fff', 3) + cdk(362, 152) + mueve(cic(360, 130), '0 0;0 0;0 -16;0 0', 4) + G('translate(396 150)', esfera(0, 0, 9, 'Na') + T(0, 4, 'P', 11, '#fff')) + D('M328 188Q270 212 230 206', 0, '#C6E000', 3.4) + punta(227, 206, 185, '#C6E000');
    // p53 y daño
    s += G('translate(300 290)', D('M-58 -9C-40 -9 -40 9 -22 9S-4 -9 8 -6M22 6C30 9 36 -9 54 -9S72 9 84 9', 0, AZ, 5) + D('M-58 9C-40 9 -40 -9 -22 -9S-4 9 8 6M22 -6C30 -9 36 9 54 9S72 -9 84 -9', 0, '#FF5FA2', 5) + D('M12 -18L20 -4L10 2L20 18', 0, '#FFE066', 4)) + T(296, 322, 'ADN roto', 12.5, '#FFE066') + meLa(376, 254, D('M-24 -8C-24 -22 -8 -24 0 -16C8 -24 24 -22 24 -8C28 6 14 20 0 22C-14 20 -28 6 -24 -8Z', 'url(#lxVe)', OS, 2) + T(0, 6, 'p53 ', 14, '#fff'), 2.4) + D('M350 256Q296 246 240 232M247 222L236 241', 0, '#FF5A4A', 4.4);
    // G2/M y huso
    s += G('translate(300 398)', cr(0, 0, .95, P1, 0) + cr(38, 0, .8, P2, 0) + D('M66 2L74 11L90 -10', 0, '#7BE03A', 5.5));
    s += G('translate(330 520)', huso(-76, 76, 0, 22, 5) + polo(-78, 0) + polo(78, 0) + cr(0, -20, .72, P1, 0) + cr(0, 16, .6, P2, 0)) + T(330, 574, 'todos unidos al huso', 12.5, '#FFE2C4');
    return recorta(svg(s + L(N, 0, 336, 32, 276, 50) + L(N, 1, 270, 184, 262, 158) + L(N, 2, 334, 218, X + 40, 222) + L(N, 3, 398, 344, 386, 272) + L(N, 4, 306, 446, X + 40, 432) + L(N, 5, 326, 606, X + 40, 560), H, 'Control del ciclo celular: ciclinas, CDK, p53 y tres puntos de control'));
  };

  LAM.apopnec = function (N, _h, k) {
    const g = k ? '#4A2402' : AGUA; let s = R(0, 0, 280, 124, 0, CREMA);
    s += celula(40, 60, 28, 28, g) + nucleo(40, 60, 13, 13) + meF(74, 60, 94, 60, '#fff', 3.4);
    if (!k) s += D('M112 42C120 28 134 40 142 34C156 32 158 48 164 56C168 70 154 74 150 84C138 94 130 82 118 84C106 78 112 68 106 60C102 52 108 46 112 42Z', g, '#8FDBFF', 3) + [[126, 52], [142, 56], [132, 70]].map(p => C(p[0], p[1], 5.5, '#8A55DD', ' stroke="#E3CBFF" stroke-width="1.5"')).join('') + meF(172, 60, 188, 60, '#fff', 3.4) + [[204, 36, 10], [200, 66, 9], [216, 86, 8], [222, 52, 9]].map((p, i) => mueve(C(p[0], p[1], p[2], '#0E4468', ' stroke="#8FDBFF" stroke-width="2.4"') + C(p[0], p[1], p[2] * .4, '#8A55DD'), '0 0;5 0;0 0', 3, i * .4)).join('') + D('M236 38C262 26 278 44 276 66C274 90 252 98 238 86C228 78 248 72 246 62C244 54 226 48 236 38Z', 'url(#lxMi)', OS, 2) + C(262, 62, 7, '#8A4200') + T(40, 112, 'célula', 12, '#9BDCFF') + T(134, 112, 'se encoge', 12, '#9BDCFF') + T(232, 114, 'fagocito la limpia', 12, '#FFE066');
    else s += meLa(136, 60, E(0, 0, 38, 36, g, ' stroke="#FFB347" stroke-width="2" stroke-dasharray="14 5"') + C(0, 0, 18, '#5A2A8A', ' stroke="#E3CBFF" stroke-width="2"'), 3) + meF(180, 60, 196, 60, '#fff', 3.4) + D('M212 36C204 46 204 74 214 86M262 34C274 48 272 76 260 88', 0, '#FFB347', 4) + [[232, 54, 'Ro'], [244, 70, 'Or'], [222, 68, 'Az'], [240, 38, 'Na'], [252, 54, 'Ro'], [230, 84, 'Or']].map((p, i) => mueve(esfera(p[0], p[1], 5, p[2]), `0 0;${(p[0] - 238) * .7} ${(p[1] - 60) * .7};0 0`, 3, i * .3)).join('') + G('translate(238 60)', D('M-30 -34L-38 -44M30 -34L38 -44M-32 28L-40 38M32 28L38 38', 0, '#FF5A4A', 4)) + T(40, 112, 'célula', 12, '#FFC79A') + T(136, 114, 'se hincha', 12, '#FFC79A') + T(238, 114, 'revienta', 12, '#FF9CA6');
    return meCel(s, 280, 124, N[k]);
  };
  LAM.apopnec.rejilla = 2;

  // an: un atributo que cambia en el tiempo; v = valores, kt = momentos (0 a 1). El dibujo quieto (PDF) usa el valor propio del elemento
  const an = (at, v, kt, t, b) => `<animate attributeName="${at}" values="${v}" keyTimes="${kt}" dur="${t}s" begin="${b || 0}s" repeatCount="indefinite" calcMode="spline" keySplines="${kt.split(';').slice(1).map(() => '.4 0 .4 1').join(';')}"/>`;
  const conA = (h, a) => h.replace(/\/>/g, '>' + a + '</path>');
  // cromátida que se dobla: recta mientras está unida a su hermana, en V cuando el huso la jala del centrómero (m = -1 a la izquierda, 1 a la derecha)
  function cromatida(m, k, c, kt, t, b) {
    const l = 18, un = `M${11 * m} ${-l}C${10 * m} -10 ${2.6 * m} -7 ${2.6 * m} 0C${2.6 * m} 7 ${10 * m} 10 ${11 * m} ${l}`, ve = `M${-16 * m} -14C${-6 * m} -10 ${3 * m} -7 ${3 * m} 0C${3 * m} 7 ${-6 * m} 10 ${-16 * m} 14`;
    return G(`scale(${k})`, conA(trazo(ve, c, 6.4), an('d', [un, un, ve, ve].join(';'), kt, t, b)) + C(2.6 * m, 0, 3.4, '#FFD21A', ` stroke="${OS}"`));
  }
  // ella las prefiere solo dibujadas: quita el movimiento y deja el dibujo final
  const quieto = h => h.replace(/<animate\w*[^>]*\/>/g, '');
  function anafase(x, y) {
    const t = 6, b = -3.6, kt = '0;.2;.72;1', ap = `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.05;.93;1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/>`;
    const el = (rx, ry, f, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}>${an('rx', `${rx - 9};${rx - 9};${rx};${rx}`, kt, t, b)}${an('ry', `${ry + 3};${ry + 3};${ry};${ry}`, kt, t, b)}</ellipse>`;
    let s = el(94, 57, AGUA, 'stroke="#8FDBFF" stroke-width="3"') + el(90, 53, 'none', 'stroke="#8FDBFF" stroke-width="1" stroke-opacity=".5"'), cro = '';
    s += huso(20, 180, y, 46, 4).replace('stroke-opacity=".75"', 'stroke-opacity=".4"');
    // y en la placa, y al llegar, x al llegar (distancia al centro), color y tamaño
    [[28, 35, 43, P1, .72], [56, 58, 54, P2, .72], [82, 80, 54, P1, .56], [106, 100, 43, P2, .56]].forEach(q => [-1, 1].forEach(m => {
      const xf = x + m * q[2], x0 = x + m * 1.5, p = x + m * 81;
      cro += `<line x1="${p}" y1="${y}" x2="${xf}" y2="${q[1]}" stroke="#FFD86B" stroke-width="2">${an('x1', `${x + m * 73};${x + m * 73};${p};${p}`, kt, t, b)}${an('x2', `${x0};${x0};${xf};${xf}`, kt, t, b)}${an('y2', `${q[0]};${q[0]};${q[1]};${q[1]}`, kt, t, b)}</line>`
        + G(`translate(${xf} ${q[1]})`, `<g>${cromatida(m, q[4], q[3], kt, t, b)}<animateTransform attributeName="transform" type="translate" values="${x0 - xf} ${q[0] - q[1]};${x0 - xf} ${q[0] - q[1]};0 0;0 0" keyTimes="${kt}" calcMode="spline" keySplines=".4 0 .4 1;.4 0 .4 1;.4 0 .4 1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></g>`);
    }));
    // cohesina: une a las hermanas y se corta
    cro += [28, 56, 82, 106].map(q => `<g opacity="0">${C(x, q, 4, 'none', ' stroke="#7BE03A" stroke-width="2.4"')}<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.17;.23;1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></g>`).join('');
    s += `<g>${cro}${ap}</g>`;
    return s + [-1, 1].map(m => `<g>${polo(x + m * 81, y)}<animateTransform attributeName="transform" type="translate" values="${-8 * m} 0;${-8 * m} 0;0 0;0 0" keyTimes="${kt}" calcMode="spline" keySplines=".4 0 .4 1;.4 0 .4 1;.4 0 .4 1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></g>`).join('');
  }
  function telofase(x, y) {
    const t = 7, b = -5.6, kt = '0;.12;.78;1', a0 = 'M100 11C132 8 193 12 193 68C193 124 132 128 100 125C68 128 7 124 7 68C7 12 68 8 100 11Z', a1 = 'M100 46C110 4 194 4 194 68C194 132 110 132 100 90C90 132 6 132 6 68C6 4 90 4 100 46Z';
    const op = (h, v, k, q) => `<g opacity="${q}">${h}<animate attributeName="opacity" values="${v}" keyTimes="${k}" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></g>`;
    let s = conA(D(a1, AGUA, '#8FDBFF', 3), an('d', [a0, a0, a1, a1].join(';'), kt, t, b));
    // el huso se deshace y queda el puente del medio
    s += op(huso(20, 180, y, 34, 7), '1;1;0;0', '0;.15;.5;1', 0) + D(`M80 ${y - 7}H120M80 ${y}H120M80 ${y + 7}H120`, 0, '#FFD86B', 1.6) + [15, 185].map(q => G(`translate(${q} ${y}) scale(.8)`, polo(0, 0))).join('');
    [-1, 1].forEach(m => {
      const q = x + m * 50;
      // carioteca: primero pedazos, luego entera
      s += op(E(q, y, 28, 31, '#3E2478', ' stroke="none"'), '0;0;1;1', '0;.3;.6;1', 1) + op(E(q, y, 28, 31, 'none', ' stroke="#D9BFFF" stroke-width="2.6" stroke-dasharray="9 9"'), '0;0;1;1', '0;.18;.35;1', 1) + op(E(q, y, 28, 31, 'none', ' stroke="#D9BFFF" stroke-width="2.6"'), '0;0;1;1', '0;.5;.68;1', 1);
      // cromosomas que se aflojan y vuelven a ser cromatina
      s += op([[-19, P1, .62], [-5, P2, .62], [8, P1, .48], [19, P2, .48]].map((c, i) => cr(q + m * (i % 3 ? 5 : -1), y + c[0], c[2], c[1], 90 * m, { v: 1 })).join(''), '1;1;0;0', '0;.36;.6;1', 0);
      s += op(hilos(q, y, 1), '0;0;1;1', '0;.4;.66;1', 1) + op(C(q + 10, y - 15, 5.4, '#8A4FE0', ' stroke="#D9BFFF" stroke-width="1"'), '0;0;1;1', '0;.62;.78;1', 1);
    });
    // la membrana se estrecha
    s += [[1, 42, 20], [-1, 94, 116]].map(f => `<g>${meF(100, f[2], 100, f[1], '#FF9CA6', 3)}<animateTransform attributeName="transform" type="translate" values="0 ${-32 * f[0]};0 ${-32 * f[0]};0 0;0 0" keyTimes="${kt}" calcMode="spline" keySplines=".4 0 .4 1;.4 0 .4 1;.4 0 .4 1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></g>`).join('');
    return `<g>${s}<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.05;.95;1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></g>`;
  }

  LAM.mitosis = function (N, _h, k) {
    const W = 200, H = 136, x = 100, y = 68; let s = R(0, 0, W, H, 0, CREMA);
    if (k === 0) return meCel(s + celula(x, y, 90, 60) + nucleo(x, y, 46, 42) + hilos(x, y, 1.5) + C(x + 22, y - 18, 8, '#6A35C0') + polo(42, 38) + polo(56, 30) + [[30, 84], [160, 40], [156, 98], [46, 104]].map(p => E(p[0], p[1], 9, 5, 'url(#euM)', ` stroke="${OS}"`)).join(''), W, H, N[0]);
    k--; if (k < 3) s += celula(x, y, 90, 60);
    if (k === 0) s += nucleo(x, y, 42, 40) + cr(82, 58, .75, P1, 20) + cr(116, 60, .75, P2, -18) + cr(92, 86, .5, P1, 70) + cr(118, 88, .5, P2, 100) + mueve(polo(46, 34), '0 0;-10 16;0 0', 5) + mueve(polo(154, 102), '0 0;10 -16;0 0', 5) + C(102, 44, 6, '#6A35C0', ' fill-opacity=".6"');
    if (k === 1) s += nucleo(x, y, 48, 46, 1) + huso(22, 178, y, 26, 7) + polo(22, y) + polo(178, y) + mueve(cr(78, 46, .75, P1, 40), '0 0;8 6;0 0', 3) + mueve(cr(122, 54, .75, P2, -30), '0 0;-7 4;0 0', 3, .4) + mueve(cr(86, 92, .5, P1, 20), '0 0;5 -5;0 0', 3, .8) + mueve(cr(118, 92, .5, P2, 60), '0 0;-6 -3;0 0', 3, .2);
    if (k === 2) s += D(`M${x} 12V124`, 0, '#fff', 1.6, ' stroke-dasharray="4 5" stroke-opacity=".6"') + huso(20, 180, y, 34, 9) + polo(20, y) + polo(180, y) + mueve([[28, P1, .62], [54, P2, .62], [80, P1, .46], [104, P2, .46]].map(q => cr(x, q[0], q[2], q[1], 0)).join(''), '0 0;2 0;-2 0;0 0', 2.4);
    if (k === 3) s += anafase(x, y);
    if (k === 4) s += telofase(x, y);
    return meCel(quieto(s), W, H, N[k + 1]);
  };
  LAM.mitosis.rejilla = 3;

  LAM.citocin = function (N, _h, k) {
    let s = R(0, 0, 280, 140, 0, CREMA);
    if (!k) s += conA(D('M140 34C166 2 268 8 268 70C268 132 166 138 140 106C114 138 12 132 12 70C12 8 114 2 140 34Z', AGUA, '#8FDBFF', 3.4), an('d', 'M140 14C176 8 268 10 268 70C268 130 176 132 140 126C104 132 12 130 12 70C12 10 104 8 140 14Z;M140 52C152 2 268 0 268 70C268 140 152 138 140 88C128 138 12 140 12 70C12 0 128 2 140 52Z;M140 52C152 2 268 0 268 70C268 140 152 138 140 88C128 138 12 140 12 70C12 0 128 2 140 52Z', '0;.75;1', 5, -2)) + [74, 206].map(q => nucleo(q, 70, 32, 32) + hilos(q, 70, 1.05) + E(q - 40 * (q < 140 ? 1 : -1), 92, 9, 5, 'url(#euM)', ` stroke="${OS}"`)).join('') + `<ellipse cx="140" cy="70" rx="9" ry="37" fill="none" stroke="#FF5FA2" stroke-width="5">${an('ry', '56;18;18', '0;.75;1', 5, -2)}${an('rx', '11;6;6', '0;.75;1', 5, -2)}</ellipse>` + [1, -1].map(m => `<g>${meF(140, 70 - 48 * m, 140, 70 - 28 * m, '#FFE066', 4)}<animateTransform attributeName="transform" type="translate" values="0 ${-34 * m};0 0;0 0" keyTimes="0;.75;1" calcMode="spline" keySplines=".4 0 .4 1;.4 0 .4 1" dur="5s" begin="-2s" repeatCount="indefinite"/></g>`).join('');
    else {
      const t = 6, b = -4.2, kt = '0;.1;.7;1', cre = (at, a, z) => an(at, `${a};${a};${z};${z}`, kt, t, b);
      s += R(10, 10, 260, 120, 12, '#7FB24A', ' stroke="#16380A" stroke-width="2"') + D(euR(17, 17, 246, 106, 8), '#33663A', '#B9E07A', 2) + [56, 224].map(q => nucleo(q, 70, 30, 32) + hilos(q, 70, 1)).join('');
      // fragmoplasto: microtúbulos a los dos lados de la placa
      s += D([30, 43, 56, 70, 84, 97, 110].map(y => `M94 ${y}H132M148 ${y}H186`).join(''), 0, '#FFD86B', 1.8);
      // placa: nace al centro y crece hacia las dos paredes
      s += [['#16380A', 13], ['#C9EA8C', 9]].map(q => `<line x1="140" x2="140" y1="30" y2="110" stroke="${q[0]}" stroke-width="${q[1]}" stroke-linecap="round">${cre('y1', 64, 30)}${cre('y2', 76, 110)}</line>`).join('');
      s += [-1, 1].map(m => `<g>${D(`M130 ${70 + m * 41}L140 ${70 + m * 51}L150 ${70 + m * 41}`, 0, OS, 7) + D(`M130 ${70 + m * 41}L140 ${70 + m * 51}L150 ${70 + m * 41}`, 0, '#FFE066', 4)}<animateTransform attributeName="transform" type="translate" values="0 ${-34 * m};0 ${-34 * m};0 0;0 0" keyTimes="${kt}" calcMode="spline" keySplines=".4 0 .4 1;.4 0 .4 1;.4 0 .4 1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></g>`).join('');
      // vesículas: llegan por la izquierda y por la derecha, primero al centro y después a los bordes
      s += [70, 56, 84, 43, 97, 30, 110].map((y, i) => [-1, 1].map(m => { const a = .05 + i * .09, x = 140 + m * (i % 2 ? 26 : 38); return `<g>${esfera(x, y, 5.4, 'Ro')}<animateTransform attributeName="transform" type="translate" values="${140 + m * 48 - x} 0;${140 + m * 48 - x} 0;${140 + m * 5 - x} 0;${140 + m * 5 - x} 0" keyTimes="0;${a.toFixed(2)};${(a + .17).toFixed(2)};1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${(a - .04).toFixed(2)};${a.toFixed(2)};${(a + .16).toFixed(2)};${(a + .19).toFixed(2)};1" dur="${t}s" begin="${b}s" repeatCount="indefinite"/></g>`; }).join('')).join('');
    }
    return meCel(quieto(s), 280, 140, N[k]);
  };
  LAM.citocin.rejilla = 2;

  LAM.profaseuno = function (N, _h, k) {
    let s = R(0, 0, 200, 116, 0, CREMA); const lar = (dx, c, w, d) => trazo(d, c, w);
    if (k < 5) s += nucleo(100, 58, 92, 52, k === 4);
    if (k === 0) s += D('M30 40C60 16 80 70 110 42S150 30 168 52', 0, P1[1], 3.4) + D('M34 74C60 96 86 60 112 84S152 72 166 74', 0, P2[1], 3.4) + D('M60 30C76 44 92 24 104 34', 0, P1[1], 3.4, ' stroke-opacity=".8"') + D('M84 98C100 88 120 100 134 92', 0, P2[1], 3.4);
    if (k === 1) s += trazo('M36 26C60 26 84 42 104 42H164', P1, 5) + trazo('M36 80C60 80 84 58 104 58H164', P2, 5) + D('M108 46V54M118 46V54M128 46V54M138 46V54M148 46V54M158 46V54', 0, '#FFE066', 2.6) + T(120, 88, 'se aparean', 13, '#FFE066');
    if (k === 2) { const X = 'M62 56C86 56 100 56 112 56L128 74'; s += trazo('M40 32H160', P1, 7) + trazo('M40 86H160', P2, 7) + trazo('M40 46H108L124 72H160', P1, 7) + trazo('M40 72H108L124 46H160', P2, 7) + trazo('M124 72H160', P1, 7) + C(116, 59, 17, 'none', ' stroke="#FFE066" stroke-width="3" stroke-dasharray="5 4"') + meFl('M70 46H108L124 72H156', meBri('#fff'), 2.6) + meFl('M70 72H108L124 46H156', meBri('#fff'), 2.6, 1.3); }
    if (k === 3) s += trazo('M36 26C70 30 84 54 100 58C120 64 140 30 166 26', P1, 6) + trazo('M36 38C66 42 82 58 100 58C124 58 136 88 166 90', P1, 6) + trazo('M36 90C70 86 84 62 100 58C120 52 140 88 166 78', P2, 6).replace('166 78', '166 78') + trazo('M36 78C66 74 82 62 100 58C122 54 138 40 166 38', P2, 6) + C(100, 58, 13, 'none', ' stroke="#FFE066" stroke-width="3"') + T(100, 26, 'quiasma', 12.5, '#FFE066');
    if (k === 4) s += cr(66, 50, .9, P1, 0, { s: P2 }) + cr(92, 50, .9, P2, 0, { s: P1 }).replace(/x/g, 'x') + cr(126, 66, .68, P1, 0, { s: P2 }) + cr(146, 66, .68, P2, 0) + polo(16, 20) + polo(184, 96);
    if (k === 5) s += [[34, P1, null], [78, P1, P2], [122, P2, P1], [166, P2, null]].map((q, i) => cr(q[0], 48, 1.5, q[1], 0, { uno: 1, s: q[2] })).join('') + T(34, 100, 'igual', 12, '#9BDCFF') + T(100, 100, 'recombinantes', 12.5, '#FFE066') + T(166, 100, 'igual', 12, '#FFB3D2');
    return meCel(s, 200, 116, N[k]);
  };
  LAM.profaseuno.rejilla = 3;

  LAM.meiosis = function (N) {
    const H = 760; let s = euDefs() + R(0, 0, 440, H, 14, CREMA) + D('M0 0H440V410H0Z', '#1E1838') + D('M0 408H440', 0, '#FFE066', 2, ' stroke-dasharray="6 7"') + T(428, 22, 'MEIOSIS I', 13, '#FFE066', 'end') + T(220, 400, 'MEIOSIS II', 13, '#FFE066');
    const fle = (x, y, x2, y2) => meF(x, y, x2, y2, '#fff', 4);
    // profase I
    s += celula(220, 62, 74, 50) + nucleo(220, 62, 50, 38) + cr(202, 58, .82, P1, 0, { s: P2 }) + cr(222, 58, .82, P2, 0, { s: P1, iz: 1 }) + cr(244, 70, .58, P1, 0) + cr(258, 70, .58, P2, 0) + T(136, 40, '2n = 4', 15, '#9BDCFF', 'end') + fle(220, 116, 220, 134);
    // metafase I
    s += celula(220, 188, 84, 50) + huso(142, 298, 188, 28, 7) + polo(142, 188) + polo(298, 188) + cr(208, 170, .7, P1, 0, { s: P2 }) + cr(232, 170, .7, P2, 0, { s: P1, iz: 1 }) + cr(210, 208, .5, P2, 0) + cr(231, 208, .5, P1, 0) + fle(220, 242, 220, 260);
    // anafase I: cada homólogo, con sus dos cromátidas, va a un polo con los brazos hacia atrás
    const doble = (m, k, c, o) => G(`scale(${k})`, [-1, 1].map(q => G(`rotate(${q * 17})`, trazo(`M${-19 * m} -13C${-8 * m} -9 ${m} -6 ${m} 0C${m} 6 ${-8 * m} 9 ${-19 * m} 13`, c, 5.6) + (o && q > 0 ? trazo(`M${-11 * m} 10Q${-15 * m} 11.500 ${-19 * m} 13`, o, 5.6) : ''))).join('') + C(m, 0, 4, '#FFD21A', ` stroke="${OS}"`));
    s += celula(220, 308, 106, 47) + huso(122, 318, 308, 34, 4).replace('stroke-opacity=".75"', 'stroke-opacity=".4"');
    s += [[-1, 287, .8, P1, P2], [-1, 328, .62, P2], [1, 287, .8, P2, P1], [1, 328, .62, P1]].map(q => D(`M${220 + q[0] * 97} 308L${220 + q[0] * 62} ${q[1]}`, 0, '#FFD86B', 2.2) + G(`translate(${220 + q[0] * 60} ${q[1]})`, doble(q[0], q[2], q[3], q[4]))).join('') + polo(122, 308) + polo(318, 308);
    s += fle(176, 354, 138, 376) + fle(264, 354, 302, 376);
    // telofase I → 2 células n
    const a = 110, b = 330;
    s += celula(a, 428, 52, 40) + celula(b, 428, 52, 40) + cr(a - 14, 426, .7, P1, 0, { s: P2 }) + cr(a + 16, 430, .5, P2, 0) + cr(b - 14, 426, .7, P2, 0, { s: P1, iz: 1 }) + cr(b + 16, 430, .5, P1, 0) + T(a + 58, 420, 'n = 2', 14, '#9BDCFF', 'start') + T(b - 58, 420, 'n = 2', 14, '#FFB3D2', 'end') + fle(a, 472, a, 488) + fle(b, 472, b, 488);
    // metafase II (ejes verticales)
    [[a, P1, P2, P2], [b, P2, P1, P1]].forEach(q => { const x = q[0]; s += celula(x, 536, 56, 44) + husoV(x, 498, 574, 24, 7) + cr(x - 16, 536, .62, q[1], 90, q[3] ? { s: q[3] } : {}) + cr(x + 20, 536, .46, q[2], 90) + fle(x, 584, x, 598); });
    // anafase II
    [[a, P1, P2, P2], [b, P2, P1, P1]].forEach(q => { const x = q[0]; s += D(`M${x - 56} 640C${x - 56} 592 ${x + 56} 592 ${x + 56} 640C${x + 56} 690 ${x - 56} 690 ${x - 56} 640Z`, AGUA, '#8FDBFF', 3) + husoV(x, 606, 674, 22, 7) + [[1, 606, 617], [-1, 674, 663]].map(f => [[-15, .62, q[1], f[0] < 0 ? q[3] : null], [17, .48, q[2]]].map(c => D(`M${x} ${f[1]}L${x + c[0]} ${f[2] - f[0] * 2}`, 0, '#FFD86B', 2) + cr(x + c[0], f[2] + f[0] * 3, c[1], c[2], f[0] > 0 ? 0 : 180, { v: 1, s: c[3] })).join('')).join(''); });
    // cuatro células
    [[54, P1, P2, null], [164, P1, P2, P2], [276, P2, P1, null], [386, P2, P1, P1]].forEach(q => { s += celula(q[0], 722, 44, 30) + cr(q[0] - 12, 722, .62, q[1], 0, { uno: 1, s: q[3] }) + cr(q[0] + 13, 724, .46, q[2], 0, { uno: 1 }); });
    s += fle(96, 680, 78, 694) + fle(124, 680, 142, 694) + fle(316, 680, 300, 694) + fle(344, 680, 364, 694);
    return recorta(svg(s + L(N, 0, 356, 62, 236, 50) + L(N, 1, 64, 160, 206, 180) + L(N, 2, 64, 270, 172, 308) + L(N, 3, 220, 462, 156, 444) + L(N, 4, 220, 520, 144, 536) + L(N, 5, 220, 624, 132, 628) + L(N, 6, 220, 676, 180, 706), H, 'Meiosis: de una célula 2n a cuatro células n'));
  };

  LAM.gametogen = function (N) {
    const H = 640, a = 104, b = 336; let s = euDefs() + R(0, 0, 440, H, 14, CREMA) + D('M0 0H220V640H0Z', AGUA) + D('M220 0H440V640H220Z', '#4A2A5A') + T(a, 24, 'VARÓN', 15, '#9BDCFF') + T(b, 24, 'MUJER', 15, '#FFB3D2');
    const c = (x, y, r, t, f, z) => E(x + 1, y + 3, r, r, '#000', ' fill-opacity=".3"') + E(x, y, r, r, f ? '#8E2F5E' : '#1C6FA6', ` stroke="${f ? '#FFB3D2' : '#9BDCFF'}" stroke-width="2.6"`) + E(x, y, r * .52, r * .52, '#3E2478', ' stroke="#D9BFFF" stroke-width="1.6"') + T(x, y + 5, t + '    ', z || 14, '#fff');
    const nom = (x, y, t, f) => T(x, y, t, 12.5, f ? '#FFD6E8' : '#D9F1FF');
    s += c(a, 62, 21, '2n') + nom(a, 98, 'espermatogonia') + c(b, 62, 21, '2n', 1) + nom(b, 98, 'ovogonia', 1);
    s += meQ(`M${a + 24} 52C${a + 58} 40 ${a + 58} 84 ${a + 28} 72`, a + 25, 71, 195, '#7BE03A', 3) + meQ(`M${b + 24} 52C${b + 58} 40 ${b + 58} 84 ${b + 28} 72`, b + 25, 71, 195, '#7BE03A', 3) + T(a + 72, 66, 'mitosis', 12, '#B5F08A') + T(b + 72, 66, 'mitosis', 12, '#B5F08A');
    s += meF(a, 104, a, 132, '#fff', 4) + meF(b, 104, b, 126, '#fff', 4) + c(a, 162, 27, '2n', 0, 16) + nom(a, 204, 'espermatocito primario') + c(b, 162, 33, '2n', 1, 17) + nom(b, 210, 'ovocito primario', 1);
    s += meF(a - 10, 210, a - 40, 248, '#fff', 4) + meF(a + 10, 210, a + 40, 248, '#fff', 4) + c(a - 48, 272, 21, 'n') + c(a + 48, 272, 21, 'n') + nom(a, 310, 'espermatocitos secundarios') + meF(b, 216, b - 8, 240, '#fff', 4) + meF(b + 18, 214, b + 52, 252, '#fff', 3) + c(b - 14, 274, 32, 'n', 1, 17) + c(b + 62, 266, 10, 'n', 1, 10) + nom(b - 16, 324, 'ovocito secundario', 1) + nom(b + 58, 292, 'c. polar', 1);
    s += [-72, -24, 24, 72].map((d, i) => meF(a + (d < 0 ? -48 : 48) + (i % 2 ? 6 : -6), 318, a + d, 366, '#fff', 3.4) + c(a + d, 386, 16, 'n', 0, 12)).join('') + nom(a, 420, 'espermátidas') + meF(b - 14, 332, b - 14, 394, '#fff', 4) + meF(b + 6, 330, b + 48, 398, '#fff', 3) + c(b + 58, 412, 10, 'n', 1, 10) + c(b - 14, 438, 38, 'n', 1, 18) + nom(b + 58, 438, 'c. polar', 1);
    // espermatozoide que fecunda y ovocito
    const esp = (x, y, k) => G(`translate(${x} ${y}) scale(${k})`, D('M-4 0C-24 -9 -34 9 -52 0S-78 -8 -88 0', 0, OS, 5) + D('M-4 0C-24 -9 -34 9 -52 0S-78 -8 -88 0', 0, '#9BDCFF', 2.6) + R(-12, -4, 14, 8, 3, '#FF9600', ` stroke="${OS}" stroke-width="1.4"`) + E(10, 0, 13, 8, 'url(#lxAz)', ` stroke="${OS}" stroke-width="1.6"`) + D('M14 -6Q22 -4 23 0Q22 4 14 6Z', '#D9F1FF'));
    s += [-72, -24, 24, 72].map((d, i) => meF(a + d, 430, a + d, 458, '#fff', 3) + mueve(G(`rotate(-90 ${a + d} 494)`, esp(a + d - 0, 494, .62)), '0 0;0 -5;0 0', 1.6, i * .3)).join('') + nom(a, 578, 'espermatozoides (n)');
    s += mueve(esp(b - 74, 520, .5).replace('scale(0.5)', 'rotate(-42) scale(.5)'), '0 0;8 -8;0 0', 2.4) + T(b - 6, 502, 'si es fecundado', 12, '#FFE066') + meF(b - 14, 508, b - 14, 528, '#FFE066', 3.4) + E(b - 14, 572, 40, 40, '#FFC9DE', ' stroke="#fff" stroke-width="4" stroke-opacity=".8"') + c(b - 14, 572, 33, 'n', 1, 17) + nom(b - 14, 628, 'óvulo', 1);
    return recorta(svg(s + L(N, 0, 220, 118, 150, 78) + L(N, 1, 220, 170, 136, 164) + L(N, 2, 220, 236, 142, 236) + L(N, 3, 220, 352, 164, 356) + L(N, 4, 220, 600, 160, 530), H, 'Gametogénesis en el varón y en la mujer'));
  };

  LAM.nodisyun = function (N, _h, k) {
    let s = R(0, 0, 280, 190, 0, CREMA);
    const f = (a, b, c, d, r) => meF(a, b, c, d, r ? '#FF5A4A' : '#fff', 3), ce = (x, y, r) => celula(x, y, r, r - 3);
    const par = (x, y, z) => cr(x - 8, y, z, P1, 0) + cr(x + 9, y, z, P2, 0);
    s += ce(140, 28, 25) + par(140, 28, .55) + f(122, 52, 92, 66, !k) + f(158, 52, 188, 66, !k);
    s += ce(74, 88, 25) + ce(206, 88, 25) + (k ? cr(74, 88, .6, P1, 0) + cr(206, 88, .6, P2, 0) : par(74, 88, .55) + T(206, 93, 'vacía   ', 12, '#fff'));
    s += f(62, 113, 44, 130, k) + f(86, 113, 104, 130, k) + f(194, 113, 176, 130) + f(218, 113, 236, 130);
    const u = (x, c) => cr(x, 150, .6, c, 0, { uno: 1 }), g = k ? [['n + 1', u(28, P1) + u(44, P1)], ['n − 1', ''], ['n', u(174, P2)], ['n', u(242, P2)]] : [['n + 1', u(28, P1) + u(44, P2)], ['n + 1', u(96, P1) + u(112, P2)], ['n − 1', ''], ['n − 1', '']];
    s += g.map((q, i) => { const x = [36, 104, 174, 242][i], ma = q[0] !== 'n'; return ce(x, 150, 23) + q[1] + T(x, 186, q[0] + (ma ? '' : ' normal'), 12.5, ma ? '#FF9CA6' : '#B5F08A'); }).join('') + (k ? '' : T(50, 34, 'no se', 12.5, '#FF9CA6') + T(50, 50, 'separan', 12.5, '#FF9CA6')) + (k ? T(74, 128, 'falla', 12, '#FF9CA6') : '');
    return meCel(s, 280, 190, N[k]);
  };
  LAM.nodisyun.rejilla = 2;
  ['ciclocel', 'controlciclo', 'meiosis', 'gametogen'].forEach(n => { LAM[n].par = true; });
})();
