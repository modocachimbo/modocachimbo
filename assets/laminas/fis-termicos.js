/* Láminas de Física · Fenómenos térmicos (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, panel, malla, suelo, bola, bloque, mueve, gira, varia, late, ejes, hoja, celda, f1, pizarra, auto, GU, tt, sombra, med, medv, tray, reloj, agua, plano: EJP, ej, mc, mcv, capa, pas, tx, CE, YA, V2, gente, muelle, polea, techo, arco, cuerda, llanta } = K.fina;
  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);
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
    let s = panel(440, 220) + malla(440, 220, 20) + f(62, 0) + f(158, 1) + pil(74, 36, 'de noche', AZ, 13) + pil(82, 132, 'mediodía', RJ, 13) + T(220, 48, 'espacio', 13, AM) + T(220, 146, 'casi se tocan', 13, AM);
    s += D('M372 40a14 14 0 1 1 -14 -20a11 11 0 0 0 14 20Z', '#FFF2A8', OS, 1.6) + gira(Array.from({ length: 8 }, (_, i) => G(`rotate(${i * 45} 366 126)`, D('M366 104V110', 0, AM, 3.4))).join('') + C(366, 126, 11, AM, st(OS, 1.6)), 366, 126, 12);
    return hoja(s, 220, 'Junta de dilatación en los rieles');
  };

  LAM.equilibrio = function () {
    const t = 6, col = (a, b) => varia('fill', [a, b, b], t), r = (x, n, dy, c1) => Array.from({ length: n }, (_, i) => part(x + i % 4 * 24, 78 + Math.floor(i / 4) * 24, 7, '#fff', dy, 1)).join('');
    let s = panel(440, 250) + malla(440, 250, 20) + `<rect x="60" y="52" width="130" height="112" rx="8" fill="#E2482F" stroke="${OS}" stroke-width="3">${col('#E2482F', '#B5529A')}</rect><rect x="250" y="52" width="130" height="112" rx="8" fill="#2E9BDC" stroke="${OS}" stroke-width="3">${col('#2E9BDC', '#B5529A')}</rect>` + R(190, 80, 60, 56, 0, '#8E9ABF', st(OS, 3));
    s += r(88, 12, 5) + r(278, 12, 1.6) + [96, 108, 120].map((y, i) => K.meFl(`M184 ${y}H258`, D('M-9 0H4M0 -5L6 0L0 5', 0, AM, 3.4), 1.6, i * .5)).join('') + T(220, 72, 'calor', 14, AM);
    s += pil(125, 34, '80 °C', RJ, 15) + pil(315, 34, '20 °C', AZ, 15) + pil(220, 206, 'al final: igual temperatura', MO, 13) + T(125, 182, 'pierde calor', 13, GR) + T(315, 182, 'gana calor', 13, GR);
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

  // ---- láminas y ejemplos nuevos
  const vaso = (x, y, w, h, n, c, x2) => agua(`M${x} ${y + n}H${x + w}V${y + h}H${x}Z`, c) + (x2 || '') + D(`M${x} ${y}V${y + h}H${x + w}V${y}`, 0, '#C9D3F5', 4);
  const term = (x, y, h, q, c) => R(x - 5, y, 10, h, 5, '#EAF2FF', st(OS, 1.6)) + R(x - 2.5, f1(y + h - h * q), 5, f1(h * q), 2, c || RJ) + C(x, y + h + 5, 9, c || RJ, st(OS, 1.6));
  const hiel = (x, y, s) => R(x, y, s, s, 3, '#CFEBFF', st('#7FB4DD', 1.6)) + D(`M${x + 4} ${y + s * .4}l${s * .3} ${-s * .2}`, 0, '#fff', 2);
  const humo = (x, y) => [0, 1, 2].map(i => late(D(`M${x + i * 12} ${y}q5 -6 0 -12t0 -12`, 0, GU, 2.4), 2, i * .4)).join('');

  LAM.particulas = function (N, _h, k) {
    const w = 210, h = 130, a = k ? 4.6 : 1, c = k ? '#FF8A6B' : '#7CC8FF'; let s = pizarra(w, h) + R(20, 20, 118, 92, 5, '#0E1330', st('#8FA0D0', 2.4), ' data-papel="#EEF2FB"');
    s += Array.from({ length: 12 }, (_, i) => part(38 + i % 4 * 28, 38 + Math.floor(i / 4) * 28, 8, c, a, k ? .7 : 1.6)).join('') + term(174, 22, 70, k ? .86 : .22, k ? RJ : AZ);
    return celda(s, w, h, N[k]);
  };
  LAM.particulas.rejilla = 2;

  LAM.agujero = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h);
    if (k === 0) s += `<g>${R(50, 18, 110, 84, 3, '#8E9ABF', st('#2B3352', 2))}${C(105, 60, 22, '#141B3E', st('#2B3352', 2), ).replace('fill="#141B3E"', 'fill="#141B3E" data-papel="#fff"')}<animateTransform attributeName="transform" type="scale" values="1;1.05;1.05;1" dur="4s" repeatCount="indefinite"/></g>` + llama(76, 122, .5) + llama(105, 122, .5) + llama(134, 122, .5) + F(105, 60, 124, 49, AM, 4.4);
    else s += D('M105 6V30', 0, '#F0D9A8', 2.6) + mueve(D('M105 -60V-14', 0, '#F0D9A8', 2.6) + bola(105, 0, 21, 'na'), q => [0, 46 + 44 * Math.max(0, Math.min(1, (q - .45) * 2.4))], 4.5, 24, 0) + D('M83 76A22 7 0 0 0 127 76', 0, '#8E9ABF', 9) + D('M130 76H176', 0, '#8E9ABF', 7) + R(172, 69, 32, 14, 4, '#8A5A2E', st('#3A1F08', 1.6)) + llama(84, 112, .55) + llama(126, 112, .55);
    return celda(s, w, h, N[k]);
  };
  LAM.agujero.rejilla = 2;

  LAM.lagohielo = function () {
    let s = pizarra(440, 210) + agua('M20 62H420Q400 180 220 188Q40 180 20 62Z', '#1B5C94') + D('M20 50H420V66Q220 74 20 66Z', '#CFEBFF', '#7FB4DD', 2) + D('M20 66Q40 180 220 188Q400 180 420 66', 0, '#8FA0D0', 3);
    const pez = (x, y, t) => mueve(D('M-14 0Q0 -10 14 0Q0 10 -14 0ZM-13 0L-23 -7V7Z', '#FFB547', '#8A4600', 1.8) + C(8, -2, 1.6, OS), q => [x + 34 * Math.sin(q * 6.283), y + 3 * Math.sin(q * 12.566)], t, 24, .1);
    s += pez(112, 112, 6) + pez(310, 134, 7) + tt(220, 40, 'aire bajo cero', 13) + tt(220, 62, 'hielo a 0 °C', 13, OS) + tt(220, 92, 'agua a 1 °C', 13, '#CFE4FF') + tt(220, 118, 'agua a 2 °C', 13, '#CFE4FF') + tt(220, 172, 'agua a 4 °C: la más densa', 13.5, AM) + F(352, 88, 330, 142, AM, 5);
    return hoja(s, 210, 'Un lago se congela solo por arriba');
  };

  LAM.calentar = function (N, _h, k) {
    const w = 210, h = 140; let s = pizarra(w, h) + suelo(6, 204, 128);
    s += k ? vaso(22, 58, 54, 48, 8, '#2374B8') + bloque(126, 106, 50, 40, 'gr', '', 12) + tt(49, 48, 'agua', 12, AZ) + tt(151, 48, 'hierro', 12) : vaso(26, 74, 46, 32, 6, '#2374B8') + vaso(122, 42, 60, 64, 8, '#2374B8') + tt(49, 66, '1 kg', 12) + tt(152, 34, '3 kg', 12);
    s += llama(k ? 49 : 49, 120, .5) + llama(152, 120, .5) + term(88, 34, 62, k ? .22 : .8, k ? AZ : RJ) + term(194, 34, 62, k ? .85 : .32, k ? RJ : AZ);
    return celda(s, w, h, N[k]);
  };
  LAM.calentar.rejilla = 2;

  LAM.joulefig = function () {
    let s = pizarra(440, 230) + vaso(160, 70, 120, 130, 22, '#2374B8') + suelo(20, 420, 202);
    s += D('M220 26V176', 0, '#C9D3F5', 4) + R(204, 26, 32, 16, 3, '#8E9ABF', st('#2B3352', 2)) + [112, 140, 168].map(y => `<g>${D(`M188 ${y}H252`, 0, AM, 7)}<animateTransform attributeName="transform" type="translate" values="0 0;0 0" dur="1s"/></g>` + `<rect x="188" y="${y - 6}" width="64" height="12" rx="2" fill="${AM}">${varia('width', [64, 8, 64], 1.2)}${varia('x', [188, 216, 188], 1.2)}</rect>`).join('').replace(/<g>.*?<\/g>/g, '');
    s += D('M204 34H76M236 34H364', 0, '#F0D9A8', 2.6) + [[66, -481], [374, 481]].map(p => gira(polea(p[0], 42, 10), p[0], 42, 6, [0, p[1]])).join('') + [56, 384].map(x => mueve(D(`M${x} -160V0`, 0, '#F0D9A8', 2.6) + bloque(x - 17, 32, 32, 32, 'na'), q => [0, 66 + 84 * q], 6, 8, .4)).join('');
    s = pizarra(440, 230) + `<g>${s.slice(s.indexOf('</g>') < 0 ? 0 : 0)}</g>` + R(30, 0, 60, 30, 0, '#141B3E', ' data-papel="#fff"') + R(354, 0, 60, 30, 0, '#141B3E', ' data-papel="#fff"');
    s += term(262, 60, 90, .3, RJ).replace(/(<rect x="259.5"[^>]*?)\/>/, (_, a) => `${a}>${varia('height', [27, 63], 6)}${varia('y', [123, 87], 6)}</rect>`) + F(28, 90, 28, 146, VE, 5.4) + tt(112, 118, 'la pesa cae', 13, NA) + tt(220, 222, 'el agua se calienta', 13, RJ);
    return hoja(s, 230, 'Experimento de Joule');
  };

  LAM.termofig = function () {
    let s = pizarra(440, 220) + R(150, 40, 110, 160, 16, '#8E9ABF', st('#2B3352', 2.4)) + R(160, 48, 90, 144, 12, '#0E1330', st('#C9D3F5', 1.6), ' data-papel="#fff"') + R(172, 56, 66, 126, 8, '#C9D3F5', st('#2B3352', 2)) + agua('M176 78H234V172Q234 178 228 178H182Q176 178 176 172Z', '#6B3E1E') + R(178, 26, 54, 26, 5, '#5B688F', st('#2B3352', 2)) + humo(192, 74);
    s += C(166, 122, 4, AM, st(OS, 1.6)) + D('M166 122L112 96', 0, AM, 2) + tt(70, 84, 'vacío: sin', 13, AM) + tt(70, 101, 'conducción', 13, AM) + tt(70, 118, 'ni convección', 13, AM) + C(240, 140, 4, RO, st(OS, 1.6)) + D('M240 140L298 118', 0, RO, 2) + tt(356, 106, 'pared brillante:', 13, RO) + tt(356, 123, 'sin radiación', 13, RO) + C(222, 38, 4, AZ, st(OS, 1.6)) + D('M222 38H296', 0, AZ, 2) + tt(350, 42, 'tapa aislante', 13, AZ);
    return hoja(s, 220, 'Partes de un termo');
  };

  LAM.estados = function (N, _h, k) {
    const w = 160, h = 130; let s = pizarra(w, h) + D('M30 16V112H130V16', 0, '#C9D3F5', 4);
    if (k === 0) s += Array.from({ length: 12 }, (_, i) => part(50 + i % 4 * 20, 64 + Math.floor(i / 4) * 19, 9, '#7CC8FF', .8, 1.4)).join('');
    if (k === 1) s += agua('M32 56H128V110H32Z') + Array.from({ length: 13 }, (_, i) => part(42 + i % 5 * 19 + (i > 9 ? 12 : i > 4 ? 6 : 0) - (i % 5 === 4 && i > 4 ? 8 : 0), 68 + Math.floor(i / 5) * 17, 7.6, '#7CC8FF', 3, 2.4)).join('');
    if (k === 2) s += [[50, 90, 14], [100, 34, 20], [74, 60, 24], [112, 84, 16], [48, 38, 18], [84, 98, 22]].map((q, i) => mueve(C(0, 0, 6, '#FF9C7A', st(OS, 1.4)), z => [Math.max(40, Math.min(120, q[0] + q[2] * Math.sin(z * 6.283 + i))), Math.max(26, Math.min(102, q[1] + q[2] * Math.cos(z * 12.566 + i)))], 2.6 + i * .3, 24, .1)).join('');
    return celda(s, w, h, N[k]);
  };
  LAM.estados.rejilla = 3;

  LAM.mezclahielo = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h) + vaso(34, 26, 84, 86, 24, '#2374B8', k ? hiel(46, 42, 22) + hiel(76, 40, 24) : '') + term(146, 28, 66, k ? .3 : .62, k ? AZ : RJ) + tt(190, k ? 82 : 60, k ? '0 °C' : '> 0 °C', 12.5, k ? AZ : RJ).replace('x="190"', 'x="159" style="text-anchor:start"');
    return celda(s, w, h, N[k]);
  };
  LAM.mezclahielo.rejilla = 2;

  ej('ejdosvasos', 'Agua caliente en dos vasos', () => vaso(24, 60, 66, 110, 14, '#2374B8') + humo(44, 58) + tx(57, 126, '80 °C', 15, '#fff') + tx(57, 194, '1 litro', 13) + F(104, 118, 142, 118, GU, 5) + vaso(156, 90, 56, 80, 24, '#2374B8') + vaso(238, 90, 56, 80, 24, '#2374B8') + tx(184, 194, 'medio litro', 13) + tx(266, 194, 'medio litro', 13) +
    capa(1, pas(184, 142, '80 °C', CE) + pas(266, 142, '80 °C', CE)) + capa(2, pas(184, 64, 'mitad', YA) + pas(266, 64, 'mitad', YA)) + capa(3, pas(225, 28, 'igual temperatura', V2)));

  ej('ejescalanueva', 'Comparación de dos escalas', () => { const Y = v => 176 - 1.36 * v, t = (x, c, a, b, u) => R(x - 7, 30, 14, 156, 7, '#EAF2FF', st(OS, 2)) + R(x - 3, Y(40), 6, 186 - Y(40), 2, c) + C(x, 188, 12, c, st(OS, 2)) + tx(x, 22, u, 14, c) + tx(x - 28, Y(100) + 5, a, 13) + tx(x - 28, Y(0) + 5, b, 13); return raya(`M74 ${Y(0)}H134M74 ${Y(100)}H134`, GU, 1.6) + t(66, RJ, '100', '0', '°C') + t(180, NA, '170', '20', '°X') + tx(38, Y(40) + 5, '40', 14, AM) +
    capa(1, raya(`M74 ${Y(40)}H172`, CE, 2.4) + pas(258, 58, '0,4 = (X−20)/150', CE, 11.5)) + capa(2, pas(258, 92, 'X − 20 = 60', YA)) + capa(3, pas(218, Y(40), '80 °X', V2, 14)); });

  ej('ejriel', 'Riel que se dilata', () => tx(56, 40, 'a 15 °C', 13, AZ) + R(20, 50, 220, 16, 2, '#94A2C4', st(OS, 2)) + tx(56, 104, 'a 65 °C', 13, RJ) + R(20, 114, 220, 16, 2, '#F2856E', st(OS, 2)) + med(20, 240, 84, '20 m', '#C9D3F5') +
    capa(1, pas(104, 176, 'ΔT = 50 °C', CE)) + capa(2, R(240, 114, 22, 16, 2, YA, st(OS, 1.6)) + raya('M240 44V150M262 108V150', GU, 1.6) + pas(236, 176, '20 × 0,000012 × 50', YA, 11.5)) + capa(3, pas(286, 98, '1,2 cm', V2, 13)));

  ej('ejdosbarras', 'Dos barras que se juntan', () => D('M14 60V130M306 60V130', 0, '#8FA0D0', 6) + R(17, 82, 124, 24, 2, '#2E9BDC', st('#0E3F66', 2)) + R(179, 82, 124, 24, 2, '#F0A13A', st('#8A4600', 2)) + tx(79, 99, '1 m', 14, OS) + tx(241, 99, '1 m', 14, OS) + med(141, 179, 60, '', '#C9D3F5').replace(/<rect[^>]*>/, '') + tx(160, 46, '1,5 mm', 13) +
    capa(1, R(141, 82, 12.6, 24, 0, CE) + R(153.6, 82, 25.4, 24, 0, CE) + D('M153.6 80V108', 0, OS, 2) + pas(160, 134, 'ΔL₁ + ΔL₂', CE)) + capa(2, pas(104, 176, '3 × 10⁻⁵ ΔT = 0,0015', YA, 12)) + capa(3, pas(256, 176, 'ΔT = 50 °C', V2)));

  ej('ejplancha', 'Plancha que se dilata', () => R(40, 46, 116, 116, 2, '#8E9ABF', st('#2B3352', 2)) + med(40, 156, 186, '2 m', '#C9D3F5') + tx(98, 110, '4 m²', 17, OS) +
    capa(1, pas(240, 58, 'β = 2α = 0,00004', CE, 12)) + capa(2, D('M156 46H164V170H40V162H156Z', YA, OS, 1.4) + pas(240, 94, '4 × 0,00004 × 50', YA, 12)) + capa(3, pas(240, 134, '80 cm²', V2, 15)));

  ej('ejderrame', 'Mercurio que se derrama', () => D('M60 50V60Q30 76 30 110V170H130V110Q130 76 100 60V50', '#B9C3D6', '#C9D3F5', 4) + tx(80, 126, 'mercurio', 13, OS) + tx(80, 146, '1000 cm³', 13, OS) + llama(60, 192, .6) + llama(100, 192, .6) +
    capa(1, pas(236, 60, 'vidrio: +3 cm³', CE)) + capa(2, pas(236, 96, 'mercurio: +18 cm³', YA, 12)) + capa(3, D('M100 50Q112 46 118 62Q144 88 142 120', 0, '#B9C3D6', 5) + late(C(142, 130, 5, '#B9C3D6', st(OS, 1.4)), 1) + pas(236, 140, 'sale: 15 cm³', V2, 14)));

  ej('ejvasocalor', 'Vaso con agua que se calienta', () => vaso(48, 40, 90, 116, 24, '#2374B8') + D('M44 40V160H142V40', 0, '#CFEBFF', 7) + tx(93, 104, 'agua', 14, '#fff') + tx(93, 124, '120 g', 14, '#fff') + tx(93, 28, 'vidrio: 200 g', 13, '#CFEBFF') + llama(72, 188, .7) + llama(114, 188, .7) + term(166, 50, 80, .7, RJ) + tx(190, 74, '75', 13, RJ) + tx(190, 122, '25', 13, AZ) +
    capa(1, pas(256, 60, 'agua: 6000', CE)) + capa(2, pas(256, 94, 'vidrio: 1800', YA)) + capa(3, pas(256, 134, '7800 cal', V2, 14)));

  ej('ejaguaagua', 'Mezcla de agua caliente y fría', () => vaso(14, 50, 62, 90, 38, '#D8503C') + vaso(96, 50, 62, 90, 16, '#2374B8') + tx(45, 116, '80 °C', 14, '#fff') + tx(127, 108, '20 °C', 14, '#fff') + tx(45, 160, '200 g', 13) + tx(127, 160, '300 g', 13) +
    capa(1, pas(56, 28, '200(80 − T)', '#FF9CC6', 12)) + capa(2, pas(152, 28, '300(T − 20)', CE, 12)) + capa(3, pas(82, 190, '22 000 = 500T', YA)) + capa(4, F(170, 100, 200, 100, GU, 5) + vaso(214, 44, 82, 104, 14, '#8A5A9C') + pas(255, 102, '44 °C', V2, 15)));

  ej('ejcalorimetro', 'Metal caliente dentro del agua', () => vaso(40, 50, 110, 120, 40, '#2374B8') + D('M34 46V176H156V46', 0, '#8FA0D0', 5) + D('M94 12V108', 0, '#F0D9A8', 2.6) + bloque(74, 146, 38, 34, 'gr', '', 12) + tx(214, 38, 'metal: 100 g, 95 °C', 12.5, GR, 'start').replace('x="214"', 'x="176"') + tx(176, 58, 'agua: 70 g, 20 °C', 12.5, AZ, 'start') +
    capa(1, pas(244, 90, 'gana 350 cal', CE)) + capa(2, pas(244, 122, 'pierde 7000 c', '#FF9CC6')) + capa(3, pas(244, 162, 'c = 0,05', V2, 15)));

  ej('ejbalaplomo', 'Bala que se detiene en una pared', () => R(210, 20, 40, 160, 2, '#5B688F', st('#2B3352', 2.4)) + D('M40 88H70Q88 100 70 112H40Z', '#94A2C4', OS, 2) + F(94, 100, 150, 100, AZ, 6) + tx(120, 84, '200 m/s', 13, AZ) +
    capa(1, D('M184 86H204V114H184Q172 100 184 86Z', '#FF7A5A', OS, 2) + humo(180, 78) + pas(98, 38, '½ m v² = m c ΔT', CE)) + capa(2, pas(98, 150, '20 000 = 125 ΔT', YA)) + capa(3, pas(98, 186, 'ΔT = 160 °C', V2, 14)));

  ej('ejhervidor', 'Hervidor eléctrico', () => D('M46 60H124L136 166H34Z', '#8E9ABF', '#2B3352', 2.6) + D('M124 76Q160 80 150 124L132 130', 0, '#5B688F', 7) + D('M46 72L22 58', 0, '#8E9ABF', 9) + R(66, 48, 38, 12, 4, '#5B688F', st('#2B3352', 2)) + humo(16, 48) + tx(85, 108, '1 kg', 15, OS) + tx(85, 130, '1000 W', 14, OS) + D('M30 172H140', 0, '#5B688F', 8) +
    capa(1, pas(240, 44, '80 000 cal', CE)) + capa(2, pas(240, 78, '334 400 J', YA)) + capa(3, pas(240, 112, '÷ 1000 W', YA)) + capa(4, reloj(196, 162, 16, 5) + pas(258, 162, '334 s', V2, 15)));

  ej('ejvaporhielo', 'Vapor que derrite hielo', () => [0, 1, 2, 3, 4].map(i => part(48 + i % 3 * 22, 78 + Math.floor(i / 3) * 22, 7, '#DCE6FF', 5, 1.4)).join('') + tx(70, 138, '1 g de vapor', 13) + tx(70, 156, '100 °C', 13, RJ) + F(122, 90, 176, 90, RJ, 6.4) + hiel(200, 60, 34) + hiel(238, 60, 34) + hiel(219, 98, 34).replace(/.*/, '') + tx(238, 138, 'hielo a 0 °C', 13, AZ) +
    capa(1, pas(148, 62, '540 cal', '#FF9CC6')) + capa(2, pas(148, 180, '80 m = 540', YA)) + capa(3, pas(256, 180, '6,75 g', V2, 15)));

  ej('ejtramoscalor', 'Cuatro tramos de calor', () => { const P = [[34, 170], [58, 142], [104, 142], [156, 58], [290, 58]], c = ['#CFEBFF', CE, YA, NA], ln = i => D(`M${P[i].join(' ')}L${P[i + 1].join(' ')}`, 0, c[i], 6); return D('M34 186V24M34 186H304', 0, '#8FA3D9', 2.2) + tx(18, 146, '0', 13) + tx(16, 62, '100', 12) + tx(16, 176, '−10', 12) + tx(58, 24, 'T (°C)', 12, GR) + tx(290, 201, 'calor', 12, GR) + D('M' + P.map(q => q.join(' ')).join('L'), 0, '#4A568C', 2.4) +
    capa(1, ln(0) + pas(72, 174, '25', '#CFEBFF', 12)) + capa(2, ln(1) + pas(84, 124, '400', CE, 12)) + capa(3, ln(2) + pas(108, 88, '500', YA, 12)) + capa(4, ln(3) + pas(224, 38, '2700', '#FFC27A', 12)) + capa(5, pas(226, 122, '3625 cal', V2, 15)); });

  ej('ejnoalcanza', 'Hielo y agua: no alcanza el calor', () => hiel(24, 84, 30) + hiel(58, 84, 30) + hiel(41, 50, 30) + tx(56, 138, '100 g a 0 °C', 13, AZ) + tx(108, 96, '+', 20) + vaso(126, 44, 62, 76, 10, '#D8503C') + tx(157, 92, '30 °C', 14, '#fff') + tx(157, 138, '200 g', 13) +
    capa(1, pas(157, 26, 'da 6000', '#FF9CC6')) + capa(2, pas(56, 26, 'pide 8000', CE)) + capa(3, pas(100, 176, '6000 ÷ 80 = 75 g', YA)) + capa(4, F(198, 96, 220, 96, GU, 5) + vaso(232, 40, 74, 90, 16, '#2374B8', hiel(256, 48, 22)) + pas(269, 98, '0 °C', V2) + pas(260, 176, 'quedan 25 g', V2)));

  ej('ejsialcanza', 'Hielo y agua: sí alcanza el calor', () => hiel(26, 74, 32) + hiel(62, 74, 32).replace(/.*/, '') + tx(44, 130, '50 g a 0 °C', 12.5, AZ) + tx(82, 94, '+', 20) + vaso(100, 36, 70, 80, 10, '#D8503C') + tx(135, 84, '60 °C', 14, '#fff') + tx(135, 134, '200 g', 13) +
    capa(1, pas(94, 20, 'da 12 000 y pide 4000', CE, 11.5)) + capa(2, pas(56, 158, '4000 + 50T', YA)) + capa(3, pas(170, 158, '200(60 − T)', '#FF9CC6')) + capa(4, pas(110, 190, '250T = 8000', YA)) + capa(5, F(182, 84, 210, 84, GU, 5) + vaso(224, 34, 76, 92, 14, '#8A5A9C') + pas(262, 88, '32 °C', V2, 15)));
});
