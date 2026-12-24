/* Láminas de Física · Vectores (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, C, D, G, OS, AZ, RO, AM, VE, NA, MO, GR, st, M, V, pil, F, raya, arco, panel, malla, mueve, late, hoja, celda, f1 } = K;
  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);
  // flecha polar: desde (x, y), largo l, ángulo a (antihorario)
  const P = (x, y, l, a, c, w) => F(x, y, x + l * cs(a), y - l * sn(a), c, w);

  LAM.elemvector = function (N) {
    const X = 96, Y = 268, a = 36.87, l = 250, x2 = X + l * cs(a), y2 = Y - l * sn(a);
    let s = panel(440, 340) + malla(440, 340, 25) + D(`M${X} 330V40M20 ${Y}H424`, 0, '#8FA0D0', 2.2) + M(418, Y + 20, 'x', 16, GR) + M(X - 14, 50, 'y', 16, GR);
    s += raya(`M${X - 66} ${Y + 49.5}L${X + 312} ${Y - 234}`, MO, 2.2, '8 6');
    s += P(X, Y, l, a, AM, 7) + [1, 2, 3, 4].map(i => { const q = i * l / 5; return G(`translate(${f1(X + q * cs(a))} ${f1(Y - q * sn(a))}) rotate(${-a})`, D('M0 -8V8', 0, '#fff', 2)); }).join('');
    s += arco(X, Y, 62, 0, a, VE, 'θ', 15) + V(X + 92, Y - 98, 'A', AM, 24);
    s += mueve(C(0, 0, 6, '#fff', st(OS, 2)), q => [X + (l - 12) * q * cs(a), Y - (l - 12) * q * sn(a)], 2.6) + C(X, Y, 9, RO, st(OS, 2.4));
    s += L(N, 0, 74, 312, X, Y) + L(N, 1, 300, 226, X + 150 * cs(a) + 4, Y - 150 * sn(a) + 6) + L(N, 2, 250, 296, X + 64 * cs(16), Y - 64 * sn(16)) + L(N, 3, 226, 72, x2 - 4, y2 + 4) + L(N, 4, 336, 26, X + 288, Y - 216);
    return hoja(s, 340, 'Elementos de un vector');
  };

  LAM.tiposvector = function (N, _h, k) {
    const w = 160, h = 110; let s = panel(w, h, ['#22306B', '#1C4560', '#4A2350', '#23492F', '#4A3416', '#33276B'][k]) + malla(w, h, 16);
    if (k === 0) s += raya('M6 91L154 17') + F(18, 85, 62, 63, AM, 5) + F(92, 48, 140, 24, RO, 5);
    if (k === 1) s += [[26, AM, 0], [48, RO, 20], [70, AZ, -8]].map(q => raya(`M${q[0] - 20} 96L${q[0] + 70} 20`, 'rgba(255,255,255,.35)') + F(q[0] - 6 + q[2], 84 - q[2] * .84, q[0] + 38 + q[2], 47 - q[2] * .84, q[1], 5)).join('');
    if (k === 2) s += F(30, 74, 92, 28, AM, 5) + F(130, 40, 68, 86, RO, 5) + V(50, 40, 'A', AM) + M(118, 88, '−', 17, RO) + V(130, 88, 'A', RO);
    if (k === 3) s += [[20, 60], [58, 86], [86, 52]].map((q, i) => F(q[0], q[1], q[0] + 46, q[1] - 34, [AM, RO, AZ][i], 5)).join('');
    if (k === 4) s += [[22, AM], [88, RO], [152, AZ], [215, VE]].map(q => P(80, 60, 44, q[0], q[1], 5)).join('') + C(80, 60, 6, '#fff', st(OS, 2)) + late(C(80, 60, 11, 'none', st('#fff', 1.6)));
    if (k === 5) s += D('M16 92L52 22H152L116 92Z', '#8E7BE8', '#D8CCFF', 2, ' fill-opacity=".45"') + F(56, 78, 100, 78, AM, 5) + F(50, 66, 72, 34, RO, 5) + F(92, 62, 128, 38, AZ, 5);
    return celda(s, w, h, N[k]);
  };
  LAM.tiposvector.rejilla = 3;

  LAM.porescalar = function () {
    const f = (y, x, l, c) => F(x, y, x + l, y, c, 7);
    return hoja(panel(440, 200) + malla(440, 200, 20) + raya('M220 14V190', '#8FA0D0') +
      f(46, 220, 80, AM) + f(90, 220, 160, NA) + f(134, 220, -80, RO) + f(178, 220, 40, AZ) +
      V(256, 34, 'A', AM, 17) + M(284, 78, '2', 17, NA) + V(297, 78, 'A', NA, 17) + M(166, 122, '−', 17, RO) + V(179, 122, 'A', RO, 17) + M(276, 184, '½', 16, AZ) + V(294, 184, 'A', AZ, 17) +
      M(64, 51, 'Original', 15, GR) + M(64, 95, 'Doble', 15, GR) + M(64, 139, 'Opuesto', 15, GR) + M(64, 183, 'Mitad', 15, GR), 200, 'Un vector multiplicado por un número');
  };

  LAM.poligono = function (N) {
    const p = [[70, 220], [150, 110], [258, 84], [330, 190]], c = [AM, AZ, VE];
    let s = panel(440, 420) + malla(440, 420, 22);
    s += F(70, 220, 330, 190, RO, 7) + p.slice(1).map((q, i) => F(p[i][0], p[i][1], q[0], q[1], c[i], 6)).join('');
    s += V(94, 158, 'A', AM, 19) + V(204, 82, 'B', AZ, 19) + V(312, 128, 'C', VE, 19) + V(224, 236, 'R', RO, 21);
    const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), tot = d[0] + d[1] + d[2];   // un punto recorre A, B y C; otro, la resultante: llegan juntos
    s += mueve(C(0, 0, 8, '#fff', st(OS, 2.4)), q => { let r = q * tot, i = 0; while (i < 2 && r > d[i]) { r -= d[i]; i++; } const z = r / d[i]; return [p[i][0] + (p[i + 1][0] - p[i][0]) * z, p[i][1] + (p[i + 1][1] - p[i][1]) * z]; }, 5, 36);
    s += mueve(C(0, 0, 8, RO, st('#fff', 2.4)), q => [70 + 260 * q, 220 - 30 * q], 5);
    const t = [[268, 390], [330, 300], [400, 390]]; s += D('M20 278H420', 0, '#3B4580', 2);
    s += t.map((q, i) => { const z = t[(i + 1) % 3]; return F(q[0], q[1], z[0], z[1], [AM, AZ, VE][i], 5.5); }).join('') + M(334, 368, 'R = 0', 18, RO);
    s += mueve(C(0, 0, 7, '#fff', st(OS, 2)), q => { const i = Math.min(2, Math.floor(q * 3)), z = q * 3 - i, a = t[i], b = t[(i + 1) % 3]; return [a[0] + (b[0] - a[0]) * z, a[1] + (b[1] - a[1]) * z]; }, 4, 30);
    s += L(N, 0, 84, 40, 108, 168) + L(N, 1, 312, 34, 258, 84) + L(N, 2, 96, 258, 140, 212) + L(N, 3, 118, 336, 290, 356);
    return hoja(s, 420, 'Método del polígono');
  };

  LAM.paralelog = function (N) {
    const O = [80, 262], A = [250, 262], B = [160, 92], S = [330, 92];
    let s = panel(440, 330) + malla(440, 330, 22) + D(`M${O}L${A}L${S}L${B}Z`, AZ, 0, 0, ' opacity=".13"') + raya(`M${A}L${S}L${B}`, '#fff', 2, '7 6');
    s += F(...B, ...A, MO, 5) + F(...O, ...S, RO, 7) + F(...O, ...A, AM, 6.5) + F(...O, ...B, AZ, 6.5) + arco(80, 262, 34, 0, 64.8, VE) + M(130, 252, 'θ', 15, VE);
    s += V(176, 288, 'A', AM, 20) + V(98, 168, 'B', AZ, 20) + V(284, 154, 'R', RO, 21) + V(208, 226, 'D', MO, 19);
    s += mueve(C(0, 0, 7, '#fff', st(OS, 2)), q => [80 + 250 * q, 262 - 170 * q], 3) + C(80, 262, 7, '#fff', st(OS, 2));
    s += L(N, 0, 332, 300, 232, 264) + L(N, 1, 66, 60, 150, 112) + L(N, 2, 356, 54, 322, 97) + L(N, 3, 372, 180, 201, 169);
    return hoja(s, 330, 'Método del paralelogramo');
  };

  LAM.casosres = function (N, _h, k) {
    const w = 160, h = 120, a = [0, 60, 90, 120, 180][k]; let s = panel(w, h, '#262E66') + malla(w, h, 16);
    if (k === 0) s += F(18, 48, 66, 48, AM, 5) + F(66, 48, 140, 48, AZ, 5) + F(18, 78, 140, 78, RO, 6) + raya('M18 40V88M140 40V88', '#fff') + V(40, 36, 'A', AM, 14) + V(102, 36, 'B', AZ, 14) + V(78, 104, 'R', RO, 15);
    else if (k === 4) s += F(56, 46, 104, 46, AM, 5) + F(104, 74, 30, 74, AZ, 5) + F(56, 100, 30, 100, RO, 5.5) + raya('M56 38V106M104 38V80M30 66V106', '#fff') + V(82, 34, 'A', AM, 14) + V(122, 80, 'B', AZ, 14) + V(74, 106, 'R', RO, 15);
    else {
      const O = [k === 3 ? 62 : 34, 96], l = k === 2 ? 60 : 56, m = k === 2 ? 76 : 56, q = [O[0] + l, O[1]], z = [O[0] + m * cs(a), O[1] - m * sn(a)], r = [q[0] + m * cs(a), z[1]];
      s += raya(`M${q}L${r}L${z}`, '#fff', 1.8) + F(...O, ...r, RO, 6) + F(...O, ...q, AM, 5) + F(...O, ...z, AZ, 5) + (k === 2 ? D('M34 84h12v12', 0, VE, 2) : arco(...O, 16, 0, a, VE)) + V(q[0] - 14, 115, 'A', AM, 14) + V(z[0] + (k === 3 ? -2 : -18), z[1] + (k === 3 ? 34 : 22), 'B', AZ, 14) + V(r[0] + 16, r[1] + 6, 'R', RO, 15);
    }
    return celda(s, w, h, N[k]);
  };
  LAM.casosres.rejilla = 5;

  // B gira de 0° a 180° y la resultante se acorta
  LAM.abanico = function () {
    const O = [150, 178], A = 110, B = 90, n = 24, X = q => { const a = 90 - 90 * Math.cos(q * 2 * Math.PI); return [A + B * cs(a), -B * sn(a)]; };
    const li = (f, c, w) => `<path d="${f([A + B * cs(60), -B * sn(60)])}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><animate attributeName="d" values="${Array.from({ length: n + 1 }, (_, i) => f(X(i / n))).join(';')}" dur="7s" repeatCount="indefinite"/></path>`;
    let s = panel(440, 214) + malla(440, 214, 20) + D(`M${O[0] + A + B} ${O[1]}A${B} ${B} 0 0 0 ${O[0] + A - B} ${O[1]}`, 0, '#8FA0D0', 1.8, ' stroke-dasharray="5 6"');
    s += li(p => `M${O}L${f1(O[0] + p[0])} ${f1(O[1] + p[1])}`, RO, 6) + li(p => `M${O[0] + A} ${O[1]}L${f1(O[0] + p[0])} ${f1(O[1] + p[1])}`, AZ, 6) + F(...O, O[0] + A, O[1], AM, 6);
    s += mueve(C(0, 0, 8, '#fff', st(RO, 4)), q => { const p = X(q); return [O[0] + p[0], O[1] + p[1]]; }, 7, 24, .27) + V(206, 206, 'A', AM, 17) + V(O[0] + A + 72, 128, 'B', AZ, 17) + V(208, 104, 'R', RO, 18);
    s += pil(394, 190, 'máxima', VE, 12) + pil(110, 190, 'mínima', NA, 12) + K.T(80, 40, 'Si B gira,', 15, GR) + K.T(80, 58, 'R cambia', 15, GR);
    return hoja(s, 214, 'La resultante cambia con el ángulo');
  };

  LAM.compovector = function (N) {
    const x = 320, y = 96;
    let s = panel(440, 330) + malla(440, 330, 20) + D('M80 306V34M34 256H424', 0, '#8FA0D0', 2.2) + M(418, 276, 'x', 16, GR) + M(64, 46, 'y', 16, GR);
    s += [0, 1, 2, 3, 4].map(i => { const q = 120 + i * 46, z = 256 - (q - 80) * 2 / 3; return K.meFl(`M${q} ${f1(z)}V246`, D('M0 0v9', 0, '#FFF2A8', 2.6), 2, i * .3); }).join('');   // luz que cae: la componente es la sombra
    s += raya(`M${x} ${y}V256M${x} ${y}H80`, '#fff', 2, '7 6') + F(80, 256, x, 256, AZ, 7.5) + F(80, 256, 80, y, VE, 7.5) + F(80, 256, x, y, AM, 7.5) + arco(80, 256, 56, 0, 33.7, RO, 'θ', 15) + D(`M${x - 14} 256v-14h14`, 0, '#fff', 2);
    s += V(186, 164, 'A', AM, 23) + pil(196, 284, 'A cos θ', AZ, 15, 80) + pil(374, 176, 'A sen θ', VE, 15, 80);
    s += L(N, 0, 236, 62, 300, 109) + L(N, 1, 348, 312, 296, 258) + L(N, 2, 92, 20, 81, 104) + L(N, 3, 66, 312, 128, 240);
    return hoja(s, 330, 'Componentes rectangulares');
  };

  LAM.notables = function (N, _h, k) {
    const w = 160, h = 120, q = [[96, 72, '37°', '53°', '4k', '3k', '5k', 36.87], [104, 60, '30°', '60°', 'k√3', 'k', '2k', 30], [78, 78, '45°', '45°', 'k', 'k', 'k√2', 45], [118, 34.4, '16°', '74°', '24k', '7k', '25k', 16.26]][k];
    const x = (w - q[0]) / 2 - 6, y = 96, X = x + q[0], Y = y - q[1], it = t => t.replace('k', '<tspan font-style="italic">k</tspan>'), te = (a, b, t) => K.T(f1(a), f1(b), it(t), 14);
    let s = panel(w, h, ['#23492F', '#22306B', '#4A2350', '#4A3416'][k]);
    s += D(`M${x} ${y}H${X}V${Y}Z`, [VE, AZ, RO, NA][k], '#fff', 2.6, ' fill-opacity=".34"') + D(`M${X - 9} ${y}v-9h9`, 0, '#fff', 1.8) + arco(x, y, k === 3 ? 44 : 20, 0, q[7], AM) + M(x + (k === 3 ? 60 : 36), y - (k === 3 ? 4 : 7), q[2], 12, AM) + (k === 3 ? M(X + 10, Y - 4, q[3], 12, AM) : M(X - 13, Y + 28, q[3], 12, AM));
    s += te((x + X) / 2, y + 17, q[4]) + te(X + 13, (y + Y) / 2 + 5, q[5]) + te((x + X) / 2 - 12, (y + Y) / 2 - 7, q[6]);
    return celda(s, w, h, N[k]);
  };
  LAM.notables.rejilla = 4;

  LAM.unitarios = function (N) {
    const u = 58; let s = panel(440, 320), i;
    for (i = 0; i < 6; i++) s += D(`M${70 + i * u} 270V30`, 0, '#4A5696', 1.4) + (i ? M(70 + i * u, 282, i, 13, GR) : ''); for (i = 0; i < 4; i++) s += D(`M62 ${262 - i * u}H410`, 0, '#4A5696', 1.4) + (i ? M(50, 267 - i * u, i, 13, GR) : '');
    s += D('M70 270V28M60 262H418', 0, '#C9D3F5', 2.4) + F(70, 262, 70 + 4 * u, 262 - 3 * u, AM, 7) + raya(`M${70 + 4 * u} ${262 - 3 * u}H70`, '#fff', 2);
    s += [0, 1, 2, 3].map(q => F(70 + q * u, 262, 70 + (q + 1) * u, 262, AZ, 5)).join('') + [0, 1, 2].map(q => F(70 + 4 * u, 262 - q * u, 70 + 4 * u, 262 - (q + 1) * u, VE, 5)).join('');
    const c = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3]]; s += mueve(C(0, 0, 8, '#fff', st(OS, 2)), q => { const z = Math.min(6.999, q * 7), j = Math.floor(z), r = z - j; return [70 + (c[j][0] + (c[j + 1][0] - c[j][0]) * r) * u, 262 - (c[j][1] + (c[j + 1][1] - c[j][1]) * r) * u]; }, 5, 28);
    s += V(168, 152, 'A', AM, 22) + pil(346, 76, '(4; 3)', AM, 15);
    s += L(N, 0, 70, 306, 100, 262) + L(N, 1, 372, 222, 70 + 4 * u, 236) + L(N, 2, 160, 52, 252, 126) + L(N, 3, 226, 306, 190, 172);
    return hoja(s, 320, 'Vectores unitarios');
  };

  LAM.sumaejes = function () {
    const e = 2.5, O = [168, 150]; let s = panel(440, 220) + malla(440, 220, 20) + D('M168 206V20M96 150H330', 0, '#8FA0D0', 2) + raya(`M${O[0] + 40 * e} ${O[1] - 30 * e}V150M${O[0] + 40 * e} ${O[1] - 30 * e}H168`, '#fff') + F(...O, O[0] + 40 * e, O[1] - 30 * e, AM, 6) + F(...O, O[0] - 40, 150, RO, 5.5) + F(...O, 168, 190, AZ, 5.5) + arco(...O, 30, 0, 36.87, VE);
    s += pil(302, 58, '50 N', AM, 14) + M(213, 143, '37°', 13, VE) + pil(112, 130, '10 N', RO, 13) + pil(204, 188, '10 N', AZ, 13) + M(262, 168, '40 N', 13) + M(146, 78, '30 N', 13);
    s += pil(384, 118, 'R_x = 30 N', RO, 13, 92) + pil(384, 150, 'R_y = 20 N', AZ, 13, 92);
    return hoja(s, 220, 'Fuerzas y sus componentes');
  };
});
