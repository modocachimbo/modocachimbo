/* Láminas de Física · Fenómenos térmicos (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, panel, malla, suelo, bola, bloque, mueve, gira, varia, late, ejes, hoja, celda, f1 } = K.fina;
  const AG = '#2E8FD0';
  const llama = (x, y, k) => G(`translate(${x} ${y}) scale(${k || 1})`, `<g>${D('M0 -28C14 -12 16 2 9 9C5 14 -5 14 -9 9C-16 2 -12 -10 -6 -14C-5 -8 -2 -8 0 -28Z', '#FF7A2E', '#A83A08', 1.6)}${D('M0 -10C7 -2 7 6 0 11C-7 6 -6 -2 0 -10Z', '#FFE066')}<animateTransform attributeName="transform" type="scale" values="1 1;1.05 1.14;.96 .94;1 1" dur=".7s" repeatCount="indefinite"/></g>`);
  // partículas que vibran más si están calientes
  const part = (x, y, r, c, a, t) => mueve(C(0, 0, r, c, st(OS, 1.4)), q => [x + a * Math.sin(q * 6.283 + x), y + a * Math.cos(q * 12.566 + y)], t, 10);

  LAM.termometros = function (N) {
    const xs = [96, 220, 344], c = [RJ, NA, AZ], v = [['100', '0', '−273'], ['212', '32', '−459'], ['373', '273', '0']], u = ['°C', '°F', 'K'], Y = [84, 160, 282]; let s = panel(440, 370) + malla(440, 370, 20);
    s += Y.map((y, i) => raya(`M24 ${y}H416`, [RJ, AZ, MO][i], 1.8)).join('');
    s += xs.map((x, i) => R(x - 11, 54, 22, 250, 11, '#EAF2FF', st(OS, 2.4)) + `<rect x="${x - 5}" y="160" width="10" height="150" rx="4" fill="${c[i]}">${varia('y', [160, 84, 84, 160], 5)}${varia('height', [150, 226, 226, 150], 5)}</rect>` + C(x, 316, 19, c[i], st(OS, 2.4)) + C(x - 6, 310, 5, '#fff', ' opacity=".6"') + pil(x, 354, u[i], c[i], 14) + Y.map((y, j) => D(`M${x + 11} ${y}h8`, 0, '#fff', 2) + pil(x + 42, y, v[i][j], c[i], 13)).join('')).join('');
    s += T(30, 78, 'hierve', 12, RJ, 'start') + T(18, 154, 'se congela', 12, AZ, 'start');
    s += L(N, 0, 74, 28, 92, 60) + L(N, 1, 208, 28, 216, 60) + L(N, 2, 336, 28, 340, 60) + L(N, 3, 268, 250, 336, 282);
    return hoja(s, 370, 'Escalas de temperatura');
  };

  LAM.dilata = function (N, _h, k) {
    const w = 160, h = 130; let s = panel(w, h, ['#22306B', '#23492F', '#4A2350'][k]) + malla(w, h, 16);
    const cr = (at, a, b) => varia(at, [a, b, b, a], 4);
    if (k === 0) s += R(14, 50, 104, 16, 4, '#94A2C4', st(OS, 2)) + `<rect x="14" y="50" width="122" height="16" rx="4" fill="${RJ}" fill-opacity=".45" stroke="#FFB9AE" stroke-width="1.6" stroke-dasharray="4 3">${cr('width', 104, 122)}</rect>` + cota(14, 36, 118, 36, '') + pil(66, 35, 'L_0', '#fff', 12, 30) + pil(134, 82, 'ΔL', RJ, 12) + [36, 66, 96].map(x => llama(x, 104, .8)).join('');
    if (k === 1) s += D('M34 96L58 40H124L100 96Z', '#94A2C4', OS, 2) + `<path d="M24 102L54 32H138L108 102Z" fill="${RJ}" fill-opacity=".35" stroke="#FFB9AE" stroke-width="1.6" stroke-dasharray="4 3"><animate attributeName="d" values="M34 96L58 40H124L100 96Z;M24 102L54 32H138L108 102Z;M24 102L54 32H138L108 102Z;M34 96L58 40H124L100 96Z" dur="4s" repeatCount="indefinite"/></path>` + M(80, 74, 'A_0', 15) + llama(66, 122, .6) + llama(96, 122, .6);
    if (k === 2) s += '<g>' + bloque(48, 96, 50, 46, 'gr', 'V_0', 15) + `</g><g opacity=".5">` + `<g>${D('M40 104V46L54 32H118V88L104 104Z', RJ, '#FFB9AE', 1.6)}<animateTransform attributeName="transform" type="translate" values="0 0;0 0" dur="4s"/>${varia('opacity', [0, 1, 1, 0], 4)}</g></g>` + llama(60, 122, .6) + llama(92, 122, .6);
    return celda(s, w, h, N[k]);
  };
  LAM.dilata.rejilla = 3;

  LAM.junta = function () {
    const f = (y, caliente) => { const g = caliente ? 3 : 16; return Array.from({ length: 9 }, (_, i) => R(34 + i * 46, y + 14, 22, 9, 2, '#8A5A2E', st('#3A1F08', 1.4))).join('') + R(20, y, 200 - g / 2, 14, 2, caliente ? '#F2856E' : '#94A2C4', st(OS, 2)) + R(220 + g / 2, y, 200 - g / 2, 14, 2, caliente ? '#F2856E' : '#94A2C4', st(OS, 2)); };
    let s = panel(440, 220) + malla(440, 220, 20) + f(62, 0) + f(158, 1) + pil(74, 36, 'de noche', AZ, 13) + pil(82, 132, 'a mediodía', RJ, 13) + T(220, 48, 'espacio', 13, AM) + T(220, 146, 'casi se tocan', 13, AM);
    s += D('M372 40a14 14 0 1 1 -14 -20a11 11 0 0 0 14 20Z', '#FFF2A8', OS, 1.6) + gira(Array.from({ length: 8 }, (_, i) => G(`rotate(${i * 45} 366 126)`, D('M366 104V110', 0, AM, 3.4))).join('') + C(366, 126, 11, AM, st(OS, 1.6)), 366, 126, 12);
    return hoja(s, 220, 'Junta de dilatación en los rieles');
  };

  LAM.equilibrio = function () {
    const t = 6, col = (a, b) => varia('fill', [a, b, b], t), r = (x, n, dy, c1) => Array.from({ length: n }, (_, i) => part(x + i % 4 * 24, 78 + Math.floor(i / 4) * 24, 7, '#fff', dy, 1)).join('');
    let s = panel(440, 250) + malla(440, 250, 20) + `<rect x="60" y="52" width="130" height="112" rx="8" fill="#E2482F" stroke="${OS}" stroke-width="3">${col('#E2482F', '#B5529A')}</rect><rect x="250" y="52" width="130" height="112" rx="8" fill="#2E9BDC" stroke="${OS}" stroke-width="3">${col('#2E9BDC', '#B5529A')}</rect>` + R(190, 80, 60, 56, 0, '#8E9ABF', st(OS, 3));
    s += r(88, 12, 5) + r(278, 12, 1.6) + [96, 108, 120].map((y, i) => K.meFl(`M184 ${y}H258`, D('M-9 0H4M0 -5L6 0L0 5', 0, AM, 3.4), 1.6, i * .5)).join('') + T(220, 72, 'calor', 14, AM);
    s += pil(125, 34, '80 °C', RJ, 15) + pil(315, 34, '20 °C', AZ, 15) + pil(220, 206, 'al final, los dos a la misma temperatura', MO, 13) + T(125, 182, 'pierde calor', 13, GR) + T(315, 182, 'gana calor', 13, GR);
    return hoja(s, 236, 'Equilibrio térmico');
  };

  LAM.propaga = function (N, _h, k) {
    const w = 160, h = 130; let s = panel(w, h, ['#4A3416', '#1C4560', '#1C1740'][k]);
    if (k === 0) s += llama(26, 104, 1.1) + R(18, 52, 132, 22, 5, '#94A2C4', st(OS, 2)) + `<rect x="20" y="54" width="60" height="18" rx="4" fill="${RJ}" opacity=".75">${varia('width', [14, 126, 14], 5)}</rect>` + Array.from({ length: 9 }, (_, i) => part(28 + i * 14, 63, 5, ['#FFE066', '#FFD0A0', '#fff'][Math.floor(i / 3)], 3.4 - i * .35, 1)).join('') + F(62, 38, 112, 38, AM, 4);
    if (k === 1) s += D('M36 30V92Q36 100 44 100H116Q124 100 124 92V30', '#2E8FD0', '#DCEBFF', 4) + D('M38 34H122', 0, '#DCF3FF', 2.6) + llama(68, 124, .7) + llama(92, 124, .7) + [0, 1, 2, 3].map(i => mueve(C(0, 0, 4.4, '#FFB48A', st('#A83A08', 1.4)), q => { const a = (q + i / 4) * 2 * Math.PI; return [62 - 14 * Math.cos(a), 66 + 24 * Math.sin(a)]; }, 4, 20) + mueve(C(0, 0, 4.4, '#FFB48A', st('#A83A08', 1.4)), q => { const a = (q + i / 4) * 2 * Math.PI; return [98 + 14 * Math.cos(a), 66 + 24 * Math.sin(a)]; }, 4, 20)).join('') + F(80, 88, 80, 48, RJ, 4) + F(44, 48, 44, 84, AZ, 3) + F(116, 48, 116, 84, AZ, 3);
    if (k === 2) s += Array.from({ length: 22 }, (_, i) => C(i * 53 % 157, i * 37 % 127, .9, '#fff')).join('') + gira(Array.from({ length: 10 }, (_, i) => G(`rotate(${i * 36} 30 40)`, D('M30 8V14', 0, AM, 3.4))).join('') + C(30, 40, 20, AM, st('#E07A00', 2)), 30, 40, 14) + C(128, 94, 17, '#1C7FD0', st(OS, 2)) + D('M118 88q8 -6 12 0q0 8 -8 10ZM130 100q8 -4 10 2q-6 6 -10 -2Z', '#5DB82A') + [0, 1, 2].map(i => K.meFl(`M${52 + i * 5} ${62 - i * 11}l${52 + i * 3} ${26 + i * 2}`, D('M-12 0q3 -6 6 0t6 0t6 0', 0, '#FFE066', 2.8, ' transform="rotate(26)"'), 2, i * .6)).join('');
    return celda(s, w, h, N[k]);
  };
  LAM.propaga.rejilla = 3;

  LAM.curvafase = function (N) {
    // escala de calor comprimida: los tramos conservan el orden de tamaño
    const g = ejes(60, 292, 350, 220, '', 'T (°C)'), y = t => (t + 20) / 150, p = [[0, -20], [.07, 0], [.27, 0], [.47, 100], [.88, 100], [1, 122]].map(q => [q[0], y(q[1])]), c = ['#9FD8FF', AZ, VE, NA, RJ];
    let s = panel(440, 350) + malla(440, 350, 20) + g.s + [[0, '0'], [100, '100'], [-20, '−20']].map(q => { const Y = g.p(0, y(q[0]))[1]; return T(52, Y + 5, q[1], 13, 0, 'end') + (q[0] < 0 ? '' : raya(`M60 ${Y}H410`, 'rgba(255,255,255,.35)', 1.4)); }).join('');
    s += c.map((q, i) => g.lin([p[i], p[i + 1]], q, 7)).join('') + T(414, 316, 'calor (cal)', 13, GR, 'end');
    const lg = [0, .06, .24, .46, .9, 1]; s += mueve(C(0, 0, 8, '#fff', st(OS, 2.4)), q => { let i = 0; while (i < 4 && q > lg[i + 1]) i++; const z = (q - lg[i]) / (lg[i + 1] - lg[i]); return g.p(p[i][0] + (p[i + 1][0] - p[i][0]) * z, p[i][1] + (p[i + 1][1] - p[i][1]) * z); }, 8, 50, .3);
    s += T(120, 252, '80', 14, AZ) + T(212, 232, '100', 14, VE) + T(330, 138, '540', 14, NA) + T(98, 284, '10', 13, '#9FD8FF');
    s += L(N, 0, 60, 332, 72, 276) + L(N, 1, 190, 288, 140, 264) + L(N, 2, 128, 166, 188, 190) + L(N, 3, 268, 70, 300, 117) + L(N, 4, 372, 40, 396, 98);
    return hoja(s, 350, 'Curva de calentamiento del agua');
  };
});
