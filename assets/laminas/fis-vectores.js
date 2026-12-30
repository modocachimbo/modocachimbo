/* Láminas de Física · Vectores (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, C, E, R, G, OS, AZ, RO, AM, VE, NA, MO, GR, panel, malla, mueve, late, hoja, celda, f1, gente, bloque, llanta, pasto } = K;
  // letras y trazos finos (regla de ella): afina lo que dibuja cada pieza
  const fino = h => h.replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${+(n * .66).toFixed(2)}"`).replace(/font-weight="1000"/g, 'font-weight="700"'), fi = f => (...a) => fino(f(...a));
  const [D, M, V, pil, F, raya, arco, cota] = ['D', 'M', 'V', 'pil', 'F', 'raya', 'arco', 'cota'].map(k => fi(K[k])), st = (c, w, x) => K.st(c, (w || 2) * .66, x);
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
    let s = panel(440, 290) + malla(440, 290, 22);
    s += F(70, 220, 330, 190, RO, 7) + p.slice(1).map((q, i) => F(p[i][0], p[i][1], q[0], q[1], c[i], 6)).join('');
    s += V(94, 158, 'A', AM, 19) + V(204, 82, 'B', AZ, 19) + V(312, 128, 'C', VE, 19) + V(224, 236, 'R', RO, 21);
    const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), tot = d[0] + d[1] + d[2];   // un punto recorre A, B y C; otro, la resultante: llegan juntos
    s += mueve(C(0, 0, 8, '#fff', st(OS, 2.4)), q => { let r = q * tot, i = 0; while (i < 2 && r > d[i]) { r -= d[i]; i++; } const z = r / d[i]; return [p[i][0] + (p[i + 1][0] - p[i][0]) * z, p[i][1] + (p[i + 1][1] - p[i][1]) * z]; }, 5, 36);
    s += mueve(C(0, 0, 8, RO, st('#fff', 2.4)), q => [70 + 260 * q, 220 - 30 * q], 5);
    s += L(N, 0, 84, 40, 108, 168) + L(N, 1, 312, 34, 258, 84) + L(N, 2, 96, 262, 140, 212);
    return hoja(s, 290, 'Método del polígono');
  };

  LAM.paralelog = function (N) {
    const O = [80, 262], A = [250, 262], B = [160, 92], S = [330, 92];
    let s = panel(440, 330) + malla(440, 330, 22) + D(`M${O}L${A}L${S}L${B}Z`, AZ, 0, 0, ' opacity=".13"') + raya(`M${A}L${S}L${B}`, '#A9B8E6', 2, '7 6');
    s += F(...O, ...S, RO, 7) + F(...O, ...A, AM, 6.5) + F(...O, ...B, AZ, 6.5) + arco(80, 262, 34, 0, 64.8, VE) + M(130, 252, 'θ', 15, VE);
    s += V(176, 288, 'A', AM, 20) + V(98, 168, 'B', AZ, 20) + V(284, 154, 'R', RO, 21);
    s += mueve(C(0, 0, 7, '#fff', st(OS, 2)), q => [80 + 250 * q, 262 - 170 * q], 3) + C(80, 262, 7, '#fff', st(OS, 2));
    s += L(N, 0, 332, 300, 232, 264) + L(N, 1, 66, 60, 150, 112) + L(N, 2, 356, 54, 322, 97);
    return hoja(s, 330, 'Método del paralelogramo');
  };

  LAM.casosres = function (N, _h, k) {
    const w = 160, h = 120, a = [60, 90, 120][k]; k++; let s = panel(w, h, '#262E66') + malla(w, h, 16);
    {
      const O = [k === 3 ? 62 : 34, 96], l = k === 2 ? 60 : 56, m = k === 2 ? 76 : 56, q = [O[0] + l, O[1]], z = [O[0] + m * cs(a), O[1] - m * sn(a)], r = [q[0] + m * cs(a), z[1]];
      s += raya(`M${q}L${r}L${z}`, '#A9B8E6', 1.8) + F(...O, ...r, RO, 6) + F(...O, ...q, AM, 5) + F(...O, ...z, AZ, 5) + (k === 2 ? D('M34 84h12v12', 0, VE, 2) : arco(...O, 16, 0, a, VE)) + V(q[0] - 14, 115, 'A', AM, 14) + V(z[0] + (k === 3 ? -4 : k === 1 ? -22 : -18), z[1] + (k === 3 ? 36 : 22), 'B', AZ, 14) + V(r[0] + 16, r[1] + 6, 'R', RO, 15);
    }
    return celda(s, w, h, N[k - 1]);
  };
  LAM.casosres.rejilla = 3;

  // B gira de 0° a 180° y la resultante se acorta
  LAM.abanico = function () {
    const O = [150, 178], A = 110, B = 90, n = 24, X = q => { const a = 90 - 90 * Math.cos(q * 2 * Math.PI); return [A + B * cs(a), -B * sn(a)]; };
    const li = (f, c, w) => `<path d="${f([A + B * cs(60), -B * sn(60)])}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><animate attributeName="d" values="${Array.from({ length: n + 1 }, (_, i) => f(X(i / n))).join(';')}" dur="7s" repeatCount="indefinite"/></path>`;
    let s = panel(440, 214) + malla(440, 214, 20) + D(`M${O[0] + A + B} ${O[1]}A${B} ${B} 0 0 0 ${O[0] + A - B} ${O[1]}`, 0, '#8FA0D0', 1.8, ' stroke-dasharray="5 6"');
    s += li(p => `M${O}L${f1(O[0] + p[0])} ${f1(O[1] + p[1])}`, RO, 6) + li(p => `M${O[0] + A} ${O[1]}L${f1(O[0] + p[0])} ${f1(O[1] + p[1])}`, AZ, 6) + F(...O, O[0] + A, O[1], AM, 6);
    s += mueve(C(0, 0, 8, '#fff', st(RO, 4)), q => { const p = X(q); return [O[0] + p[0], O[1] + p[1]]; }, 7, 24, .27) + V(206, 206, 'A', AM, 17) + V(354, 108, 'B', AZ, 17) + V(178, 98, 'R', RO, 18);
    s += pil(394, 190, 'máxima', VE, 12) + pil(110, 190, 'mínima', NA, 12) + K.T(80, 40, 'Si B gira,', 15, GR) + K.T(80, 58, 'R cambia', 15, GR);
    return hoja(s, 214, 'La resultante cambia con el ángulo');
  };

  LAM.compovector = function (N) {
    const x = 320, y = 96;
    let s = panel(440, 330) + malla(440, 330, 20) + D('M80 306V34M34 256H424', 0, '#8FA0D0', 2.2) + M(418, 276, 'x', 16, GR) + M(64, 46, 'y', 16, GR);
    s += [0, 1, 2, 3, 4].map(i => { const q = 120 + i * 46, z = 256 - (q - 80) * 2 / 3; return K.meFl(`M${q} ${f1(z)}V246`, D('M0 0v9', 0, '#FFF2A8', 2.6), 2, i * .3); }).join('');   // luz que cae: la componente es la sombra
    s += raya(`M${x} ${y}V256M${x} ${y}H80`, '#A9B8E6', 2, '7 6') + F(80, 256, x, 256, AZ, 7.5) + F(80, 256, 80, y, VE, 7.5) + F(80, 256, x, y, AM, 7.5) + arco(80, 256, 56, 0, 33.7, RO, 'θ', 15) + D(`M${x - 14} 256v-14h14`, 0, '#fff', 2);
    s += V(186, 164, 'A', AM, 23) + pil(196, 284, 'A cos θ', AZ, 15, 80) + pil(374, 176, 'A sen θ', VE, 15, 80);
    s += L(N, 0, 236, 62, 300, 109) + L(N, 1, 348, 312, 296, 258) + L(N, 2, 92, 20, 81, 104);
    return hoja(s, 330, 'Componentes rectangulares');
  };

  LAM.notables = function (N, _h, k) {
    const w = 160, h = 120, q = [[96, 72, '37°', '53°', '4k', '3k', '5k', 36.87], [104, 60, '30°', '60°', 'k√3', 'k', '2k', 30], [78, 78, '45°', '45°', 'k', 'k', 'k√2', 45], [118, 34.4, '16°', '74°', '24k', '7k', '25k', 16.26], [104, 52, '53°/2', '', '2k', 'k', 'k√5', 26.57], [114, 38, '37°/2', '', '3k', 'k', 'k√10', 18.43]][k], z = k > 2;
    const x = (w - q[0]) / 2 - 6, y = 96, X = x + q[0], Y = y - q[1], it = t => t.replace('k', '<tspan font-style="italic">k</tspan>'), te = (a, b, t) => fino(K.T(f1(a), f1(b), it(t), 14));
    let s = panel(w, h, ['#23492F', '#22306B', '#4A2350', '#4A3416', '#1C4560', '#33276B'][k]);
    s += D(`M${x} ${y}H${X}V${Y}Z`, [VE, AZ, RO, NA, AZ, MO][k], '#fff', 2.6, ' fill-opacity=".34"') + D(`M${X - 9} ${y}v-9h9`, 0, '#fff', 1.8) + arco(x, y, z ? 34 : 20, 0, q[7], AM) + M(x + (z ? 54 : 36), y - (z ? 5 : 7), q[2], 12, AM) + (k === 3 ? M(X + 10, Y - 4, q[3], 12, AM) : M(X - 13, Y + 28, q[3], 12, AM));
    s += te((x + X) / 2, y + 17, q[4]) + te(X + 13, (y + Y) / 2 + 5, q[5]) + te((x + X) / 2 - 12, (y + Y) / 2 - 7, q[6]);
    return celda(s, w, h, N[k]);
  };
  LAM.notables.rejilla = 3;

  LAM.unitarios = function (N) {
    const u = 58; let s = panel(440, 320), i;
    for (i = 0; i < 6; i++) s += D(`M${70 + i * u} 270V30`, 0, '#4A5696', 1.4) + (i ? M(70 + i * u, 282, i, 13, GR) : ''); for (i = 0; i < 4; i++) s += D(`M62 ${262 - i * u}H410`, 0, '#4A5696', 1.4) + (i ? M(50, 267 - i * u, i, 13, GR) : '');
    s += D('M70 270V28M60 262H418', 0, '#C9D3F5', 2.4) + F(70, 262, 70 + 4 * u, 262 - 3 * u, AM, 7) + raya(`M${70 + 4 * u} ${262 - 3 * u}H70`, '#A9B8E6', 2);
    s += [0, 1, 2, 3].map(q => F(70 + q * u, 262, 70 + (q + 1) * u, 262, AZ, 5)).join('') + [0, 1, 2].map(q => F(70 + 4 * u, 262 - q * u, 70 + 4 * u, 262 - (q + 1) * u, VE, 5)).join('');
    const c = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3]]; s += mueve(C(0, 0, 8, '#fff', st(OS, 2)), q => { const z = Math.min(6.999, q * 7), j = Math.floor(z), r = z - j; return [70 + (c[j][0] + (c[j + 1][0] - c[j][0]) * r) * u, 262 - (c[j][1] + (c[j + 1][1] - c[j][1]) * r) * u]; }, 5, 28);
    s += V(168, 152, 'A', AM, 22) + pil(346, 76, '(4; 3)', AM, 15);
    s += L(N, 0, 70, 306, 100, 262) + L(N, 1, 372, 222, 70 + 4 * u, 236) + L(N, 2, 160, 52, 252, 126);
    return hoja(s, 320, 'Vectores unitarios');
  };

  // ---- láminas nuevas (2026-12-30)
  // fórmula con flechitas: ex(x, y, [['x', color], ' = ', ['A', color]…], tamaño), centrada en x
  const ex = (x, y, l, z) => { z = z || 15; const an = q => Array.isArray(q) ? z * .8 : String(q).replace(/[_^{}]/g, '').length * z * .5, t = l.reduce((n, q) => n + an(q), 0); let p = x - t / 2; return l.map(q => { const w = an(q), m = f1(p + w / 2); p += w; return Array.isArray(q) ? V(m, y, q[0], q[1], z) : M(m, y, q, z); }).join(''); };
  const eje = (x, y, a, b, c, d) => D(`M${x - a} ${y}H${x + b}M${x} ${y + d}V${y - c}`, 0, '#8FA0D0', 2.2) + M(x + b - 2, y + 15, 'x', 13, GR) + M(x - 10, y - c + 9, 'y', 13, GR);
  const FON = ['#22306B', '#4A2350', '#23492F', '#4A3416'];

  LAM.vemagnitud = function (N, _h, k) {
    const w = 220, h = 140; let s = panel(w, h, k ? '#4A2350' : '#1C4560') + D(`M0 122H${w}V${h}H0Z`, '#2A3350') + D(`M0 122H${w}`, 0, '#8FA0D0', 2.4);
    if (!k) s += R(66, 104, 88, 18, 5, '#C9D3EA', st('#3A4668', 2)) + R(90, 107, 40, 12, 3, '#0E1A2E') + M(110, 117, '5 kg', 11, VE) + D('M96 46C96 30 124 30 124 46', 0, '#7A1245', 6) + D('M80 104V62C80 44 140 44 140 62V104Z', '#EE4F94', '#5A0F35', 3) + D('M88 104V84Q88 78 94 78H126Q132 78 132 84V104Z', '#FF8FBE', '#5A0F35', 2.4) + D('M88 90H132M110 78V86', 0, '#5A0F35', 2) + D('M86 62Q110 52 134 62', 0, '#FFC0DC', 2.4);
    else s += bloque(30, 122, 54, 42, 'ma') + raya('M84 92H150', '#A9B8E6', 1.8) + F(84, 92, 84 + 88 * cs(37), 92 - 88 * sn(37), AM, 6) + arco(84, 92, 26, 0, 37, VE) + M(124, 86, '37°', 12, VE) + pil(112, 34, '20 N', AM, 14) + `<g>${gente(186, 122, .98, AZ)}</g>` + D('M174 94L156 40', 0, '#F0D9A8', 0);
    return celda(s, w, h, N[k]);
  };
  LAM.vemagnitud.rejilla = 2;

  LAM.venota = function (N, _h, k) {
    const w = 160, h = 100; let s = panel(w, h, FON[k]) + malla(w, h, 16);
    if (k === 0) s += F(24, 80, 118, 40, AM, 6) + V(64, 42, 'A', AM, 24);
    if (k === 1) s += F(24, 52, 134, 52, AM, 6) + cota(24, 72, 134, 72, '', 0, 0, '#fff') + M(79, 90, '5 u', 14) + M(79, 38, 'A = 5 u', 17, AM);
    if (k === 2) s += F(30, 76, 122, 36, AZ, 6) + C(30, 76, 5, '#fff', st(OS)) + M(24, 64, 'P', 17) + M(134, 32, 'Q', 17) + mueve(C(0, 0, 4.5, '#fff', st(OS)), q => [30 + 84 * q, 76 - 36.5 * q], 2.4);
    return celda(s, w, h, N[k]);
  };
  LAM.venota.rejilla = 3;

  LAM.vedirec = function (N, _h, k) {
    const w = 160, h = 140, a = [37, 127, 225, 330][k], O = [80, 72];
    let s = panel(w, h, FON[k]) + malla(w, h, 16) + eje(...O, 66, 68, 62, 58) + arco(...O, 24, 0, a, VE);
    s += mueve(C(0, 0, 3.6, '#fff', st(OS, 1.6)), q => [O[0] + 24 * cs(a * q), O[1] - 24 * sn(a * q)], 3, 24, 1) + P(...O, 58, a, AM, 5.5) + C(...O, 4, '#fff', st(OS));
    s += pil([122, 122, 122, 44][k], [106, 44, 40, 40][k], a + '°', VE, 13);
    return celda(s, w, h, N[k]);
  };
  LAM.vedirec.rejilla = 4;

  LAM.vecerrado = function (N, _h, k) {
    const w = 160, h = 126; let s = panel(w, h, FON[k]) + malla(w, h, 16), r;
    if (k === 0) { const t = [[28, 92], [92, 20], [136, 92]]; s += t.map((q, i) => F(...q, ...t[(i + 1) % 3], [AM, AZ, VE][i], 5)).join('') + M(84, 74, 'R = 0', 16, RO) + mueve(C(0, 0, 5, '#fff', st(OS)), q => { const i = Math.min(2, Math.floor(q * 3)), z = q * 3 - i, a = t[i], b = t[(i + 1) % 3]; return [a[0] + (b[0] - a[0]) * z, a[1] + (b[1] - a[1]) * z]; }, 4, 30) + V(50, 52, 'A', AM, 15) + V(128, 52, 'B', AZ, 15) + V(82, 112, 'C', VE, 15); }
    if (k === 1) s += F(24, 84, 76, 26, AM, 5) + F(76, 26, 138, 84, AZ, 5) + F(24, 84, 138, 84, RO, 5.5) + V(40, 48, 'A', AM, 15) + V(120, 48, 'B', AZ, 15) + V(81, 106, 'C', RO, 16);
    if (k === 2) s += F(20, 66, 70, 22, AM, 5) + F(70, 22, 142, 66, AZ, 5) + F(20, 66, 92, 106, VE, 5) + F(92, 106, 142, 66, NA, 5) + V(36, 38, 'A', AM, 15) + V(118, 38, 'B', AZ, 15) + V(44, 102, 'C', VE, 15) + V(130, 104, 'D', NA, 15);
    if (k) s += C(k === 1 ? 24 : 20, k === 1 ? 84 : 66, 4.5, '#fff', st(OS));
    return celda(s, w, h, N[k]);
  };
  LAM.vecerrado.rejilla = 3;

  LAM.vetriang = function (N) {
    const O = [70, 214], A = [250, 214], S = [330, 75.4];
    let s = panel(440, 280) + malla(440, 280, 20) + raya('M250 214H410', '#A9B8E6', 2) + D(`M${O}L${A}L${S}Z`, AZ, 0, 0, ' opacity=".14"') + arco(...A, 40, 0, 60, VE, 'θ', 14) + arco(...A, 22, 60, 180, NA) + M(206, 184, '180° − θ', 14, NA) + arco(...O, 58, 0, 28.1, AZ, 'β', 13) + arco(...S, 44, 208.1, 240, AM, 'α', 13);
    s += F(...O, ...S, RO, 6.5) + F(...O, ...A, AM, 6) + F(...A, ...S, AZ, 6) + V(160, 242, 'A', AM, 20) + V(312, 150, 'B', AZ, 20) + V(176, 132, 'R', RO, 21);
    s += mueve(C(0, 0, 6, '#fff', st(OS)), q => q < .56 ? [70 + 180 * q / .56, 214] : [250 + 80 * (q - .56) / .44, 214 - 138.6 * (q - .56) / .44], 4, 25) + mueve(C(0, 0, 6, RO, st('#fff')), q => [70 + 260 * q, 214 - 138.6 * q], 4);
    s += L(N, 0, 110, 62, 214, 137) + L(N, 1, 340, 256, 286, 196);
    return hoja(s, 280, 'Regla del triángulo');
  };

  LAM.vediferen = function (N) {
    const O = [84, 214], A = [340, 190], B = [160, 66];
    let s = panel(440, 270) + malla(440, 270, 20) + D(`M${O}L${A}L${B}Z`, MO, 0, 0, ' opacity=".15"') + F(...O, ...A, AM, 6) + F(...O, ...B, AZ, 6) + F(...B, ...A, RO, 6.5) + C(...O, 6, '#fff', st(OS)) + arco(...O, 34, 5.4, 62.8, VE, 'θ', 13);
    s += V(222, 226, 'A', AM, 20) + V(98, 138, 'B', AZ, 20) + ex(306, 106, [['D', RO], ' = ', ['A', AM], ' − ', ['B', AZ]], 18) + mueve(C(0, 0, 6, '#fff', st(OS)), q => [160 + 172 * q, 66 + 118.5 * q], 2.6);
    s += L(N, 0, 96, 248, ...O) + L(N, 1, 262, 40, 214, 103);
    return hoja(s, 270, 'Diferencia de vectores');
  };

  LAM.vesumadif = function (N, _h, k) {
    const w = 160, h = 126, a = [50, 90, 130][k], O = [[24, 104], [44, 104], [64, 104]][k], A = [O[0] + 72, O[1]], B = [f1(O[0] + 60 * cs(a)), f1(O[1] - 60 * sn(a))], S = [f1(A[0] + 60 * cs(a)), B[1]];
    let s = panel(w, h, FON[k]) + malla(w, h, 16) + raya(`M${A}L${S}L${B}`, '#A9B8E6', 1.8) + F(...B, ...A, RO, 5) + F(...O, ...S, VE, 5) + F(...O, ...A, AM, 4.5) + F(...O, ...B, AZ, 4.5);
    s += M(...[[136, 48], [126, 48], [106, 52]][k], 'S', 16, VE) + M(...[[70, 50], [92, 98], [118, 82]][k], 'D', 16, RO) + (k === 1 ? D(`M${O[0]} ${O[1] - 10}h10v10`, 0, '#fff', 1.8) : arco(...O, 14, 0, a, '#fff'));
    return celda(s, w, h, N[k]);
  };
  LAM.vesumadif.rejilla = 3;

  LAM.vecamino = function (N) {
    const p = [[56, 196], [130, 84], [290, 70], [384, 196]];
    let s = panel(440, 270) + malla(440, 270, 20) + F(...p[0], ...p[3], RO, 6.5) + F(...p[0], ...p[1], AM, 6) + F(...p[2], ...p[1], AZ, 6) + F(...p[2], ...p[3], VE, 6);
    s += V(76, 134, 'A', AM, 20) + V(210, 66, 'B', AZ, 20) + V(356, 128, 'C', VE, 20) + V(220, 190, 'x', RO, 21) + M(40, 202, 'P', 17) + M(402, 202, 'Q', 17) + ex(222, 140, [['x', RO], ' = ', ['A', AM], ' − ', ['B', AZ], ' + ', ['C', VE]], 20);
    const d = [0, 1, 2].map(i => Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1])), t = d[0] + d[1] + d[2];
    s += mueve(C(0, 0, 6, '#fff', st(OS)), q => { let r = q * t, i = 0; while (i < 2 && r > d[i]) { r -= d[i]; i++; } const z = r / d[i]; return [p[i][0] + (p[i + 1][0] - p[i][0]) * z, p[i][1] + (p[i + 1][1] - p[i][1]) * z]; }, 5, 36) + mueve(C(0, 0, 6, RO, st('#fff')), q => [56 + 328 * q, 196], 5);
    s += L(N, 0, 136, 244, 160, 196) + L(N, 1, 268, 26, 262, 72);
    return hoja(s, 270, 'Dos caminos entre los mismos puntos');
  };

  LAM.vemediana = function (N, _h, k) {
    const w = 160, h = 126, O = [18, 104], A = [142, 92], B = [62, 18], z = [.5, .5, 1 / 3][k], Q = [f1(A[0] + (B[0] - A[0]) * z), f1(A[1] + (B[1] - A[1]) * z)], X = k === 1 ? [f1((O[0] + A[0] + B[0]) / 3), f1((O[1] + A[1] + B[1]) / 3)] : Q;
    let s = panel(w, h, FON[k]) + malla(w, h, 16) + D(`M${A}L${B}`, 0, '#fff', 3) + (k === 1 ? raya(`M${X}L${Q}M${A}L${(O[0] + B[0]) / 2} ${(O[1] + B[1]) / 2}M${B}L${(O[0] + A[0]) / 2} ${(O[1] + A[1]) / 2}`, '#A9B8E6', 1.6) : '') + F(...O, ...A, AM, 4.5) + F(...O, ...B, AZ, 4.5) + F(...O, ...X, RO, 5) + V(92, 116, 'A', AM, 15) + V(28, 52, 'B', AZ, 15);
    if (k < 2) s += [[A, Q], [Q, B]].map(q => { const m = [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2]; return D(`M${f1(m[0] - 3)} ${f1(m[1] + 3.5)}l6 -7`, 0, VE, 3); }).join('') + (k ? M(X[0] + 10, X[1] - 6, 'G', 15) : M(112, 48, 'M', 15)) + V(k ? 48 : 60, k ? 86 : 74, 'x', RO, 15);
    else s += C(...Q, 4, '#fff', st(OS)) + M(140, 74, 'm', 15, VE) + M(98, 36, 'n', 15, VE) + V(68, 82, 'x', RO, 15);
    return celda(s, w, h, N[k]);
  };
  LAM.vemediana.rejilla = 3;

  LAM.venula = function (N, _h, k) {
    const w = 160, h = 130, O = [80, 66]; let s = panel(w, h, FON[k]) + malla(w, h, 16) + eje(...O, 68, 70, 60, 56);
    if (k === 0) s += P(...O, 50, 90, AM, 5) + P(...O, 44, 215, AZ, 5) + P(...O, 44, 325, VE, 5) + late(C(...O, 10, 'none', st('#fff', 2.4))) + pil(126, 28, 'R = 0', RO, 13);
    if (k === 1) s += F(80, 66, 80, 22, AM, 5) + F(80, 66, 80, 110, AZ, 5) + F(80, 66, 140, 66, RO, 6) + M(66, 34, '8', 14, AM) + M(66, 106, '8', 14, AZ) + M(116, 56, 'R', 16, RO);
    if (k === 2) s += F(80, 66, 30, 66, AM, 5) + F(80, 66, 130, 66, AZ, 5) + F(80, 66, 80, 16, RO, 6) + M(44, 58, '8', 14, AM) + M(118, 58, '8', 14, AZ) + M(94, 34, 'R', 16, RO);
    s += C(...O, 5, '#fff', st(OS));
    return celda(s, w, h, N[k]);
  };
  LAM.venula.rejilla = 3;

  LAM.veespacio = function (N) {
    const f = (x, y, z) => [190 - 34 * x + 46 * y, 226 + 25 * x - 27 * z], li = (...q) => 'M' + q.map(p => f(...p).join(' ')).join('L'), O = f(0, 0, 0), A = f(2, 3, 6), S = f(2, 3, 0);
    let s = panel(440, 340) + D(li([0, 0, 0], [4, 0, 0]), 0, '#8FA0D0', 2.4) + D(li([0, 0, 0], [0, 4.7, 0]), 0, '#8FA0D0', 2.4) + D(li([0, 0, 0], [0, 0, 7.4]), 0, '#8FA0D0', 2.4) + M(44, 324, 'x', 17, GR) + M(414, 232, 'y', 17, GR) + M(174, 36, 'z', 17, GR);
    s += D(li([0, 0, 0], [2, 0, 0], [2, 3, 0], [0, 3, 0]) + 'Z', AZ, 0, 0, ' opacity=".22"') + raya(li([2, 0, 0], [2, 3, 0], [0, 3, 0], [0, 3, 6], [2, 3, 6], [2, 0, 6], [2, 0, 0]) + li([0, 3, 6], [0, 0, 6], [2, 0, 6]) + li([2, 3, 0], [2, 3, 6]), '#A9B8E6', 1.8);
    s += F(...O, ...S, VE, 4.5) + F(...O, ...A, AM, 6.5) + F(...O, ...f(1, 0, 0), RO, 5) + F(...O, ...f(0, 1, 0), AZ, 5) + F(...O, ...f(0, 0, 1.3), MO, 5) + M(140, 246, 'i', 17, RO) + M(236, 218, 'j', 17, AZ) + M(176, 210, 'k', 17, MO) + V(204, 156, 'A', AM, 21);
    s += M(140, 284, '2', 15) + M(f(2, 1.4, 0)[0], 294, '3', 15) + M(f(0, 3, 3)[0] + 12, f(0, 3, 3)[1], '6', 15) + mueve(C(0, 0, 6, '#fff', st(OS)), q => { const z = q * 3, a = Math.min(1, z), b = Math.max(0, Math.min(1, z - 1)), c = Math.max(0, z - 2); return f(2 * a, 3 * b, 6 * c); }, 6, 30);
    s += L(N, 0, 74, 176, O[0], O[1] - 26) + L(N, 1, 330, 40, A[0] - 4, A[1] + 12) + L(N, 2, 336, 312, (O[0] + S[0]) / 2 + 14, (O[1] + S[1]) / 2 + 10);
    return hoja(s, 340, 'Un vector en el espacio');
  };

  // ---- ejemplos con dibujo por pasos
  const { cua, capa, pas, tx, CE, YA } = K.EJ, V2 = K.EJ.VE;
  const red = (x, y, u, n, m) => { let d = ''; for (let i = 0; i <= n; i++) d += `M${x + i * u} ${y}V${y - m * u}`; for (let j = 0; j <= m; j++) d += `M${x} ${y - j * u}H${x + n * u}`; return D(d, 0, '#46528C', 1.6); };
  const ej = (n, t, f, a) => { LAM[n] = () => cua(f(), t, 320, a || 210); };

  ej('ejcuadricula', 'Vector en una cuadrícula', () => red(40, 190, 36, 6, 4) + M(76, 205, '1', 12, GR) + M(220, 205, '5', 12, GR) + M(30, 158, '1', 12, GR) + M(30, 50, '4', 12, GR) + F(76, 154, 220, 46, AM, 6) + V(134, 92, 'A', AM, 19) +
    capa(1, raya('M76 154H220V46', CE, 3) + pas(148, 172, '4', CE) + pas(238, 100, '3', CE)) + capa(2, pas(172, 46, '5 u', CE)) + capa(3, arco(76, 154, 40, 0, 36.9, YA) + tx(134, 145, '37°', 14, YA)) + capa(4, pas(262, 22, '5 u, a 37°', V2, 13)));

  ej('ejiguales', 'Vectores iguales y opuestos', () => red(16, 190, 32, 9, 5) + [[1, 3, 4, 4, AM, 'A', -4, -12], [1, 1, 4, 2, AZ, 'B', -4, -12], [8, 2, 5, 1, RO, 'C', 0, -14], [5, 4, 8, 3, MO, 'D', 4, -12]].map(q => F(16 + 32 * q[0], 190 - 32 * q[1], 16 + 32 * q[2], 190 - 32 * q[3], q[4], 5) + V(16 + 16 * (q[0] + q[2]) + q[6], 190 - 16 * (q[1] + q[3]) + q[7], q[5], q[4], 16)).join('') +
    capa(1, pas(104, 100, '3; 1', CE) + pas(104, 164, '3; 1', CE)) + capa(2, pas(250, 164, '−3; −1', CE) + pas(188, 100, '3; −1', CE)) + capa(3, K.late(D('M40 62H156V190H40Z', 0, YA, 3))) + capa(4, pas(160, 16, 'A y B iguales · C opuesto', V2, 13)));

  ej('ejcolineal', 'Vectores colineales', () => { const u = 24, x = 36, f = (a, b, y, c) => F(x + a * u, y, x + b * u, y, c, 5); return D(`M${x} 14V196`, 0, '#46528C', 2) + f(0, 3, 36, AM) + V(20, 41, 'a', AM, 16) + tx(x + 90, 41, '3 u', 14) + f(0, 6, 72, AZ) + V(20, 77, 'b', AZ, 16) + f(1, 0, 108, RO) + V(20, 113, 'c', RO, 16) + tx(x + 44, 113, '1 u', 14) +
    capa(1, pas(x + 172, 72, '6 u', CE)) + capa(2, f(0, 3, 146, AM) + f(3, 9, 146, AZ) + pas(x + 244, 146, '9 u', CE)) + capa(3, f(9, 8, 164, RO) + raya(`M${x + 9 * u} 140V170`, '#A9B8E6', 2)) + capa(4, f(0, 8, 186, V2) + pas(x + 238, 188, 'R = 8 u', V2)); });

  ej('ejvideojuego', 'Desplazamientos seguidos', () => { const p = (a, b) => [34 + 32 * a, 172 - 32 * b]; return red(34, 172, 32, 8, 5) + F(...p(0, 0), ...p(2, 3), AM, 5) + F(...p(2, 3), ...p(6, 2), AZ, 5) + F(...p(6, 2), ...p(7, 4), MO, 5) + C(...p(0, 0), 5, '#fff', st(OS)) +
    capa(1, cota(34, 186, 258, 186, '', 0, 0, CE) + pas(146, 192, '7 cm', CE)) + capa(2, cota(276, 172, 276, 44, '', 0, 0, CE) + pas(290, 108, '4 cm', CE)) + capa(3, F(...p(0, 0), ...p(7, 4), YA, 5.5)) + capa(4, pas(80, 24, 'R = (7; 4)', V2)); });

  ej('ejsesenta', 'Paralelogramo a 60°', () => F(44, 168, 204, 168, AZ, 5.5) + F(44, 168, 92, 84.9, AM, 5.5) + arco(44, 168, 26, 0, 60, '#fff') + tx(80, 141, '60°', 13) + tx(124, 190, '10 N', 14, AZ) + tx(44, 120, '6 N', 14, AM) +
    capa(1, raya('M204 168L252 84.9H92', CE, 2.6)) + capa(2, F(44, 168, 252, 84.9, RO, 6) + V(176, 104, 'R', RO, 18)) + capa(3, pas(110, 40, 'R = √196', YA)) + capa(4, pas(224, 40, 'R = 14 N', V2, 15)));

  ej('ejmaxmin', 'Máxima, mínima y a 90°', () => F(20, 34, 100, 34, AM, 5) + F(100, 34, 160, 34, AZ, 5) + tx(196, 39, 'máx. 7 u', 13) + F(20, 72, 100, 72, AM, 5) + F(100, 84, 40, 84, AZ, 5) + tx(196, 80, 'mín. 1 u', 13) + D('M20 28V92M160 28V40M40 78V92', 0, GR, 1.8) +
    capa(1, tx(270, 39, 'A + B = 7', 13, CE) + tx(270, 80, 'A − B = 1', 13, CE)) + capa(2, pas(50, 120, 'A = 4 u', CE) + pas(124, 120, 'B = 3 u', CE)) + capa(3, F(110, 196, 190, 196, AM, 5) + F(190, 196, 190, 136, AZ, 5) + D('M180 196v-10h10', 0, '#fff', 2) + tx(150, 186, '4', 13, AM) + tx(202, 170, '3', 13, AZ)) + capa(4, F(110, 196, 190, 136, V2, 5.5) + pas(262, 150, 'R = 5 u', V2, 15)));

  ej('ejminima', 'La menor resultante', () => D('M24 150H306', 0, '#46528C', 2) + raya('M180 150H300', AM, 3.4) + V(296, 138, 'P', AM, 17) + F(180, 150, 76.2, 71.8, AZ, 5.5) + V(98, 116, 'Q', AZ, 17) + tx(152, 98, '20 N', 13, AZ) + arco(180, 150, 26, 0, 143, '#fff') + tx(206, 118, '143°', 13) +
    capa(1, arco(180, 150, 44, 143, 180, CE) + tx(120, 140, '37°', 13, CE)) + capa(2, raya('M76.2 71.8V150', CE, 2.4) + F(180, 150, 76.2, 150, CE, 5) + pas(118, 172, '16 N', CE)) + capa(3, F(180, 150, 284, 150, AM, 5.5) + pas(236, 172, 'P = 16 N', YA)) + capa(4, raya('M284 150L180 71.8H76.2', '#A9B8E6', 2) + F(180, 150, 180, 71.8, V2, 6) + pas(190, 48, 'R mínima = 12 N', V2)));

  ej('ejbote', 'Un bote cruza el río', () => { const x = 84, y = 158, u = 27; return D('M0 0H320V210H0Z', '#2374B8', 0, 0, ' data-papel="#CFE9FF"') + D('M0 0H320V22Q270 30 220 23T110 26T0 24Z', '#3F8A3A', '#2A5E28', 2) + D('M0 210H320V178Q270 172 220 177T100 175T0 179Z', '#3F8A3A', '#2A5E28', 2) +
    [48, 82, 116, 150].map((q, i) => K.meFl(`M${-20 + i * 14} ${q}H340`, D('M-14 0Q-10 -5 -7 0T0 0T7 0', 0, '#CDEBFF', 2.6), 5, i * -1.3)).join('') + pas(272, 194, 'corriente →', '#CDEBFF', 12) +
    F(x, y, x, y - 4 * u, AM, 5.5) + F(x, y, x + 3 * u, y, '#BFE6FF', 5.5) + pas(x - 38, 104, '4 m/s', AM, 12) + pas(x + 44, y + 18, '3 m/s', '#BFE6FF', 12) +
    capa(1, D(`M${x} ${y - 12}h12v12`, 0, '#fff', 2.4)) + capa(2, raya(`M${x} ${y - 4 * u}H${x + 3 * u}V${y}`, '#A9B8E6', 2.4) + F(x, y, x + 3 * u, y - 4 * u, RO, 6)) + capa(3, pas(228, 74, 'v = 5 m/s', V2, 15)) +
    mueve(D('M0 -19C10 -9 10 6 7 14H-7C-10 6 -10 -9 0 -19Z', '#C98A4B', '#4A2A0E', 2.4) + C(0, 1, 4, '#E8B48A', st(OS, 1.6)), q => [x + 3 * u * q, y - 4 * u * q], 6); });

  ej('ejdiferencia', 'Diferencia de vectores a 60°', () => F(50, 178, 242, 178, AZ, 5.5) + F(50, 178, 110, 74.1, AM, 5.5) + V(146, 200, 'B', AZ, 17) + V(60, 122, 'A', AM, 17) + tx(196, 198, '8 u', 13, AZ) + tx(44, 96, '5 u', 13, AM) +
    capa(1, arco(50, 178, 28, 0, 60, CE) + tx(96, 164, '60°', 13, CE)) + capa(2, F(242, 178, 110, 74.1, RO, 6) + ex(222, 104, [['D', RO], ' = ', ['A', AM], ' − ', ['B', AZ]], 16)) + capa(3, pas(110, 36, 'D = √49', YA)) + capa(4, pas(224, 36, 'D = 7 u', V2, 15)));

  ej('ejcuadrado', 'Vector dentro de un cuadrado', () => D('M50 42H194V186H50Z', '#22306B', '#A9B8E6', 2.4, ' data-papel="#E6ECFA"') + F(50, 186, 122, 42, RO, 5.5) + F(50, 186, 194, 186, AM, 5.5) + F(50, 186, 50, 42, AZ, 5.5) + V(122, 206, 'A', AM, 16) + V(32, 120, 'B', AZ, 16) + V(100, 124, 'x', RO, 18) + C(122, 42, 4.5, '#fff', st(OS)) + tx(140, 34, 'M', 15) +
    capa(1, mueve(C(0, 0, 5.5, '#fff', st(OS)), q => q < .66 ? [50, 186 - 144 * q / .66] : [50 + 72 * (q - .66) / .34, 42], 3.4)) + capa(2, F(50, 42, 118, 42, CE, 5) + pas(84, 22, 'mitad de A', CE, 12)) + capa(3, ex(258, 92, [['x', RO], ' = ', ['B', AZ], ' + ', ['A', AM], '/2'], 17)) + capa(4, pas(258, 140, '(A + 2B) / 2', V2, 14)));

  ej('ejapice', 'Tres vectores al mismo punto', () => D('M34 172H202', 0, '#A9B8E6', 2.6, ' stroke-dasharray="6 5"') + F(34, 172, 222, 63, AM, 5) + F(202, 172, 222, 63, AZ, 5) + F(160, 172, 222, 63, RO, 5.5) + tx(98, 201, '3', 15) + tx(181, 201, '1', 15) + tx(172, 134, '3', 15, RO) + D('M174 172A14 14 0 0 0 167 160', 0, V2, 2.6) + tx(184, 162, 'θ', 14, V2) + V(186, 109, 'b', RO, 14) +
    capa(1, F(34, 180, 154, 180, CE, 3.6) + F(202, 180, 166, 180, CE, 3.6)) + capa(2, ex(84, 34, [['R', '#fff'], ' = 3', ['b', RO], ' + 2', ['i', CE]], 17)) + capa(3, pas(268, 34, 'cos θ = 1/2', YA)) + capa(4, pas(272, 128, 'θ = 60°', V2, 15)));

  ej('ejmaleta', 'Componentes de una fuerza', () => K.suelo(10, 310, 186) + R(56, 112, 68, 66, 8, '#E23F35', st('#5A0F0A', 2.6)) + D('M72 112V178M108 112V178', 0, '#8E1A14', 3) + llanta(70, 180, 6) + llanta(110, 180, 6) + D('M124 118L142 104', 0, '#C9D3F5', 5) + F(142, 104, 242, 29, AM, 6) + tx(178, 54, '50 N', 14, AM) + arco(142, 104, 34, 0, 37, '#fff') + tx(192, 94, '37°', 13) +
    capa(1, raya('M142 104H242V29M142 104V29H242', CE, 2.2)) + capa(2, F(142, 104, 242, 104, CE, 5.5) + pas(206, 124, '40 N', CE)) + capa(3, F(142, 104, 142, 29, YA, 5.5) + pas(112, 60, '30 N', YA)) + capa(4, pas(226, 160, 'avanza 40 N, sube 30 N', V2, 12)), 204);

  ej('ejejes', 'Resultante con los ejes', () => { const e = 2.5, x = 96, y = 122, X = x + 40 * e, Y = y - 30 * e; return eje(x, y, 60, 120, 96, 60) + F(x, y, X, Y, AM, 5.5) + F(x, y, x - 10 * e, y, RO, 5) + F(x, y, x, y + 10 * e, AZ, 5) + arco(x, y, 24, 0, 36.87, '#fff') + tx(x + 42, y - 8, '37°', 12) + tx(x + 40, y - 52, '50 N', 13, AM) + tx(x - 34, y - 8, '10 N', 13, RO) + tx(x + 24, y + 34, '10 N', 13, AZ) +
    capa(1, raya(`M${X} ${Y}V${y}M${X} ${Y}H${x}`, CE, 2.2) + tx(X - 14, y + 16, '40 N', 13, CE) + tx(x - 24, Y + 18, '30 N', 13, CE)) + capa(2, pas(268, 74, 'Rx = 30 N', CE)) + capa(3, pas(268, 104, 'Ry = 20 N', CE)) + capa(4, F(x, y, x + 30 * e, y - 20 * e, YA, 5.5) + pas(268, 134, '√1300', YA)) + capa(5, pas(262, 178, 'R ≈ 36 N', V2, 15)); });

  ej('ejnula', 'Tres fuerzas que se anulan', () => { const x = 160, y = 104, e = 3.4; return eje(x, y, 130, 130, 98, 90) + F(x, y, x - 12 * e, y + 9 * e, AM, 5.5) + F(x, y, x + 12 * e, y + 16 * e, AZ, 5.5) + F(x, y, x, y - 25 * e, RO, 5.5) + tx(x - 56, y + 46, '15 u', 13, AM) + tx(x + 62, y + 70, '20 u', 13, AZ) + tx(x + 16, y - 70, 'F', 16, RO) + tx(x - 58, y + 16, '37°', 12) + tx(x + 42, y + 18, '53°', 12) +
    capa(1, F(x, y, x - 12 * e, y, CE, 4) + F(x, y, x + 12 * e, y, CE, 4) + pas(x - 62, y - 14, '12', CE) + pas(x + 62, y - 14, '12', CE)) + capa(2, pas(56, 178, 'baja 9', CE) + pas(278, 178, 'baja 16', CE)) + capa(3, pas(70, 28, '9 + 16 = 25', YA)) + capa(4, pas(248, 28, 'F = 25 u', V2, 15)); });

  ej('ejcinco', 'Cinco vectores en un rectángulo', () => { const x = 26, y = 160, u = 32; return raya(`M${x} ${y - 3 * u}H${x + 6 * u}M${x + 4 * u} ${y - 3 * u}V${y}`, '#A9B8E6', 2) + F(x, y, x, y - 3 * u, AM, 5) + F(x, y, x + 4 * u, y - 3 * u, AZ, 5) + F(x, y, x + 6 * u, y, VE, 5) + F(x + 6 * u, y, x + 4 * u, y - 3 * u, MO, 5) + F(x + 6 * u, y - 3 * u, x + 6 * u, y, NA, 5) + tx(x + 2 * u, 54, '4', 14) + tx(x + 5 * u, 54, '2', 14) + tx(x + 4 * u - 10, y - 30, '3', 14) +
    capa(1, [['0; 3', AM], ['4; 3', AZ], ['6; 0', VE], ['−2; 3', MO], ['0; −3', NA]].map((q, i) => tx(272, 40 + i * 20, '(' + q[0] + ')', 14, q[1])).join('')) + capa(2, D('M242 130H302', 0, GR, 2) + pas(272, 148, 'Rx = 8', CE)) + capa(3, pas(272, 176, 'Ry = 6', YA)) + capa(4, pas(112, 190, 'R = 10', V2, 15)); });

  ej('ejsumaij', 'Suma con i y j', () => { const p = (a, b) => [70 + 32 * a, 120 - 32 * b]; return red(38, 184, 32, 7, 5) + D('M38 120H262M70 184V24', 0, '#C9D3F5', 2.6) + F(...p(0, 0), ...p(3, -2), AM, 5) + F(...p(3, -2), ...p(4, 3), AZ, 5) + V(108, 168, 'A', AM, 16) + V(196, 146, 'B', AZ, 16) +
    capa(1, F(...p(0, 0), ...p(4, 0), CE, 4) + pas(130, 106, '4', CE)) + capa(2, F(...p(4, 0), ...p(4, 3), CE, 4) + pas(214, 76, '3', CE)) + capa(3, F(...p(0, 0), ...p(4, 3), YA, 5.5)) + capa(4, pas(106, 44, '5 u', V2, 15)); });

  ej('ejcubo', 'Dos vectores en un cubo', () => { const f = (x, y, z) => [112 - 46 * x + 104 * y, 128 + 38 * x - 96 * z], li = (...q) => 'M' + q.map(p => f(...p).join(' ')).join('L'); return raya(li([0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]) + li([1, 0, 0], [1, 0, 1]) + li([1, 1, 0], [1, 1, 1]) + li([0, 1, 0], [0, 1, 1]), '#A9B8E6', 1.8) + tx(54, 182, 'x', 14, GR) + tx(230, 132, 'y', 14, GR) + tx(100, 24, 'z', 14, GR) + F(...f(1, 1, 0), ...f(1, 0, 1), AM, 5) + F(...f(1, 1, 0), ...f(0, 0, 1), AZ, 5) + V(92, 124, 'A', AM, 16) + V(156, 92, 'B', AZ, 16) + tx(186, 184, '(1; 1; 0)', 12) +
    capa(1, tx(272, 54, '(0; −1; 1)', 14, AM)) + capa(2, tx(272, 78, '(−1; −1; 1)', 14, AZ)) + capa(3, D('M232 88H312', 0, GR, 2) + tx(272, 106, '(−1; −2; 2)', 14, YA)) + capa(4, pas(272, 150, '3 m', V2, 16)); });
});
