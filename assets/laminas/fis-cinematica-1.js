/* Láminas de Física · Cinemática I: MRU y MRUV (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, GR, st, M, V, pil, F, cota, raya, panel, malla, suelo, pasto, auto, gente, mueve, ejes, hoja, celda, f1 } = K;
  // pista de asfalto con líneas blancas
  const pista = (w, y, h) => R(0, y, w, h, 0, '#2B3048') + D(`M0 ${y}H${w}M0 ${y + h}H${w}`, 0, '#8E98BF', 2) + raya(`M0 ${y + h / 2}H${w}`, '#FFE48A', 2.4, '16 12');
  const cielo = (w, h) => panel(w, h, '#2C5C9E', '#173566');
  const cerros = (w, y) => D(`M0 ${y}L${w * .14} ${y - 34}L${w * .27} ${y - 8}L${w * .42} ${y - 48}L${w * .6} ${y - 6}L${w * .76} ${y - 38}L${w} ${y}Z`, '#24487C') + D(`M${w * .42} ${y - 48}l-9 12l6 -2l4 5l5 -5l5 2Z`, '#DCEBFF');

  LAM.elemmov = function (N) {
    const d = 'M90 262C120 150 190 90 240 150S330 250 372 104', pt = [[90, 262], [108, 212], [138, 160], [176, 128], [210, 126], [240, 150], [268, 182], [300, 200], [330, 188], [354, 150], [372, 104]];
    let s = panel(440, 350, '#2F7A3C', '#14431F') + D(d, 0, '#1E2336', 40) + D(d, 0, '#3B4260', 34) + raya(d, '#FFE48A', 2.6, '12 10');
    s += [[40, 110], [70, 60], [300, 60], [410, 220], [180, 220], [400, 300]].map((q, i) => D(`M${q[0]} ${q[1]}v14`, 0, '#5A3310', 5) + C(q[0], q[1], 13 + i % 3 * 2, '#4FAE45', st('#1C5A24', 2)) + C(q[0] - 4, q[1] - 4, 4, '#9BE07A')).join('');
    s += F(28, 322, 92, 322, '#fff', 3) + F(28, 322, 28, 258, '#fff', 3) + M(104, 314, 'x', 14) + M(16, 262, 'y', 14) + gente(48, 316, .72, MO);
    s += F(90, 262, 372, 104, RO, 6) + C(90, 262, 8, AM, st(OS, 2.4)) + C(372, 104, 8, AM, st(OS, 2.4)) + V(262, 224, 'd', RO, 20) + pil(90, 236, 'inicio', AM, 11) + pil(398, 84, 'final', AM, 11);
    s += mueve(G('scale(.62)', auto(0, 10, 1, 'rj', .8)), q => { const z = Math.min(9.999, q * 10), i = Math.floor(z), r = z - i; return [pt[i][0] + (pt[i + 1][0] - pt[i][0]) * r, pt[i][1] + (pt[i + 1][1] - pt[i][1]) * r]; }, 6, 30, .3);
    s += L(N, 0, 170, 334, 30, 300) + L(N, 1, 70, 146, 136, 162) + L(N, 2, 266, 98, 246, 156) + L(N, 3, 372, 262, 316, 199) + L(N, 4, 300, 306, 176, 214);
    return hoja(s, 350, 'Elementos del movimiento');
  };

  LAM.velocimetro = function () {
    const a = v => (210 - v * 2) * Math.PI / 180, p = (v, r, X) => [f1(X + r * Math.cos(a(v))), f1(128 - r * Math.sin(a(v)))];
    const reloj = (X, u, f, c, v) => C(X, 128, 84, '#0E1024', st('#5B688F', 5)) + [0, 20, 40, 60, 80, 100, 120].map(q => { const A = p(q, 76, X), B = p(q, 64, X), Z = p(q, 49, X); return D(`M${A}L${B}`, 0, '#fff', 3) + T(Z[0], Z[1] + 4, f(q), 12, GR); }).join('') + T(X, 178, u, 15, c) + `<g>${D(`M${X} 128L${p(72, 60, X)}`, 0, c, 5)}<animateTransform attributeName="transform" type="rotate" values="-144 ${X} 128;0 ${X} 128;0 ${X} 128;-144 ${X} 128" keyTimes="0;.35;.75;1" dur="5s" repeatCount="indefinite"/></g>` + C(X, 128, 8, '#fff', st(OS, 2)) + pil(X, 200, v, c, 14);
    return hoja(panel(440, 230) + reloj(112, 'km/h', q => q, AM, '72 km/h') + reloj(328, 'm/s', q => Math.round(q * 5 / 18), AZ, '20 m/s') + F(204, 104, 236, 104, VE, 4) + M(220, 92, '× 5/18', 14, VE) + F(236, 150, 204, 150, NA, 4) + M(220, 176, '× 18/5', 14, NA), 230, 'De km/h a m/s');
  };

  LAM.mrutira = function () {
    let s = cielo(440, 200) + cerros(440, 104) + pasto(440, 104, 130) + pista(440, 122, 44);
    s += [0, 1, 2, 3].map(i => G('', '<g opacity=".3">' + auto(62 + i * 104, 146, .8, 'rj') + '</g>')).join('') + mueve(auto(0, 146, .8, 'rj', .7), q => [62 + 312 * q, 0], 4, 6, 0);
    s += [0, 1, 2, 3].map(i => pil(62 + i * 104, 26, i + ' s', AM, 14) + raya(`M${62 + i * 104} 40V112`, '#fff', 1.6) + (i < 3 ? cota(64 + i * 104, 182, 164 + i * 104, 182, '') + pil(114 + i * 104, 182, '10 m', AZ, 13) : '')).join('');
    s += mueve(F(0, 88, 46, 88, VE, 5), q => [84 + 312 * q, 0], 4, 6, 0);
    return hoja(s, 200, 'MRU: distancias iguales en tiempos iguales');
  };

  LAM.encuentros = function (N, _h, k) {
    const w = 210, h = 130; let s = cielo(w, h) + cerros(w, 62) + pasto(w, 62, 84) + pista(w, 78, 34);
    if (k === 0) s += mueve(auto(0, 98, .58, 'rj', .7) + F(22, 74, 52, 74, AM, 4), q => [30 + 62 * Math.min(1, q * 1.25), 0], 4) + mueve(G('scale(-1 1)', auto(0, 98, .58, 'az', .7)) + F(-22, 74, -46, 74, AZ, 4), q => [180 - 46 * Math.min(1, q * 1.25), 0], 4) + V(38, 56, 'v', AM, 15) + M(46, 62, '1', 10, AM) + V(166, 56, 'v', AZ, 15) + M(174, 62, '2', 10, AZ) + cota(30, 122, 180, 122, '') + pil(105, 121, 'd', '#fff', 13, 24);
    else s += mueve(auto(0, 98, .58, 'rj', .5) + F(22, 74, 58, 74, AM, 4), q => [28 + 120 * Math.min(1, q * 1.25), 0], 4) + mueve(auto(0, 98, .58, 'az', .9) + F(22, 74, 40, 74, AZ, 4), q => [112 + 40 * Math.min(1, q * 1.25) + 6, 0], 4) + V(30, 56, 'v', AM, 15) + M(38, 62, '1', 10, AM) + V(122, 56, 'v', AZ, 15) + M(130, 62, '2', 10, AZ) + cota(28, 122, 118, 122, '') + pil(73, 121, 'd', '#fff', 13, 24);
    return celda(s, w, h, N[k]);
  };
  LAM.encuentros.rejilla = 2;

  LAM.trenpuente = function () {
    const vag = (x, c) => R(x, -26, 34, 22, 4, c, st(OS, 2)) + [5, 15, 25].map(z => R(x + z - 1, -21, 7, 8, 1.5, '#CDEFFF')).join('') + C(x + 8, -3, 4, '#1B1F33', st('#8E9ABF', 1.4)) + C(x + 26, -3, 4, '#1B1F33', st('#8E9ABF', 1.4));
    const tren = vag(-108, '#1CB0F6') + vag(-72, '#1CB0F6') + D('M-36 -26H-12Q0 -22 0 -4H-36Z', '#FF5A4F', OS, 2) + D('M-16 -22Q-7 -20 -5 -13H-16Z', '#CDEFFF') + C(-28, -3, 4, '#1B1F33', st('#8E9ABF', 1.4)) + C(-10, -3, 4, '#1B1F33', st('#8E9ABF', 1.4));
    let s = cielo(440, 236) + D('M0 96H130V236H0ZM310 96H440V236H310Z', '#3C7A3A', '#1C4A20', 2) + D('M130 206Q220 190 310 206V236H130Z', '#2E8FD0');
    s += D('M130 96H310V108H130Z', '#B5793E', '#5A3310', 2) + D('M140 108Q220 210 300 108M160 108V130M190 108V150M220 108V158M250 108V150M280 108V130', 0, '#8A5A2E', 4) + D('M0 96H440', 0, '#D5DCEC', 3);
    s += G('translate(130 94)', '<g opacity=".32">' + tren + '</g>') + mueve(tren, q => [130 + 288 * q, 94], 5, 6, .55);
    s += cota(130, 40, 418, 40, '') + pil(274, 40, 'd = puente + tren', AM, 14, 140) + raya('M130 32V66M418 32V66', '#fff', 1.6) + cota(130, 132, 310, 132, '') + pil(220, 132, 'puente', AZ, 12) + cota(310, 132, 418, 132, '') + pil(364, 132, 'tren', '#fff', 12) + raya('M310 98V140', '#fff', 1.6);
    return hoja(s, 236, 'Un tren cruza un puente');
  };

  LAM.signoacel = function (N, _h, k) {
    const w = 210, h = 130, n = 24, v = q => k ? 1 - q : q; let s = cielo(w, h) + cerros(w, 62) + pasto(w, 62, 84) + pista(w, 78, 34);
    const X = q => k ? 30 + 140 * (2 * q - q * q) : 30 + 140 * q * q, u = f => Array.from({ length: n + 1 }, (_, i) => f(i / n)).join(';');
    const fl = `<path d="M22 72H50" stroke="${AZ}" stroke-width="5" stroke-linecap="round" fill="none"><animate attributeName="d" values="${u(q => `M22 72H${f1(24 + 44 * v(q))}`)}" dur="4s" repeatCount="indefinite"/></path>` + mueve(D('M0 -7L11 0L0 7Z', AZ, AZ, 1.5), q => [26 + 44 * v(q), 72], 4, n, .4);
    s += [0, 1, 2, 3, 4].map(i => C(f1(X(i / 4)), 121, 4, AM, st(OS, 1.4))).join('');
    s += mueve(auto(0, 98, .62, k ? 'mo' : 'rj', .7) + fl + (k ? F(8, 52, -26, 52, RO, 4.6) : F(-8, 52, 26, 52, RO, 4.6)), q => [X(q), 0], 4, n, .4);
    s += V(24, 24, 'v', AZ, 16) + V(48, 24, 'a', RO, 16) + pil(156, 22, k ? 'frena' : 'acelera', k ? NA : VE, 13);
    return celda(s, w, h, N[k]);
  };
  LAM.signoacel.rejilla = 2;

  LAM.galileo = function (N) {
    const u = 23, x0 = 34, x = i => x0 + u * i * i; let s = cielo(440, 270) + cerros(440, 128) + pasto(440, 128, 270) + pista(440, 146, 46);
    s += [0, 1, 2, 3, 4].map(i => raya(`M${x(i)} 92V206`, '#fff', 1.8) + T(x(i), 84, i + ' s', 13, AM)).join('') + [1, 2, 3, 4].map(i => R(x(i - 1) + 2, 208, x(i) - x(i - 1) - 4, 18, 5, [VE, AZ, RO, NA][i - 1], st(OS, 1.6)) + T((x(i - 1) + x(i)) / 2, 222, (i === 1 ? '' : 2 * i - 1) + 'k', 14, OS)).join('');
    s += [1, 2, 3].map(i => '<g opacity=".28">' + auto(x(i), 172, .6, 'rj') + '</g>').join('') + mueve(auto(0, 172, .6, 'rj', .6), q => [x0 + u * 16 * q * q, 0], 4, 28, .1);
    s += L(N, 0, 74, 252, 46, 227) + L(N, 1, 82, 40, 72, 207) + L(N, 2, 236, 40, 206, 207) + L(N, 3, 352, 252, 370, 227);
    return hoja(s, 270, 'Números de Galileo');
  };

  LAM.grafmov = function (N, _h, k) {
    const w = 160, h = 120, g = ejes(34, 92, 100, 58, 't', ['x', 'v', 'x', 'v'][k]), f = [q => .1 + .85 * q, () => .62, q => .95 * q * q + .02, q => .15 + .8 * q][k];
    return celda(panel(w, h, ['#22306B', '#22306B', '#4A2350', '#4A2350'][k]) + malla(w, h, 16) + g.s + (k % 2 ? g.area([[0, 0], [0, f(0)], [1, f(1)], [1, 0]], [0, AZ, 0, RO][k]) : '') + g.cur(f, 0, 1, k < 2 ? AZ : RO, 4.5) + g.pto(q => [q, f(q)], 3.5), w, h, N[k]);
  };
  LAM.grafmov.rejilla = 4;

  LAM.areavt = function (N) {
    const g = ejes(58, 236, 330, 160, '', 'v (m/s)'), t = q => q / 10, f = q => q < .4 ? q / .4 : q < .8 ? 1 : (1 - q) / .2;
    let s = panel(440, 300) + g.s + g.area([[0, 0], [.4, 1], [.8, 1], [1, 0]], AZ) + g.guia(.4, 1, '4', '20') + g.guia(.8, 1, '8') + M(g.p(1, 0)[0], 253, '10', 13) + M(48, 252, '0', 13) + M(424, 228, 't (s)', 13, GR);
    s += g.lin([[0, 0], [.4, 1]], VE, 6) + g.lin([[.4, 1], [.8, 1]], AM, 6) + g.lin([[.8, 1], [1, 0]], RO, 6) + M(256, 176, 'd = 140 m', 21);
    s += g.pto(q => [q, f(q)], 5) + mueve(auto(0, 288, .52, 'rj', .5), q => { const T0 = q * 10, d = T0 < 4 ? 2.5 * T0 * T0 : T0 < 8 ? 40 + 20 * (T0 - 4) : 120 + 20 * (T0 - 8) - 5 * (T0 - 8) * (T0 - 8); return [40 + d * 2.55, 0]; }, 5, 40) + D('M10 289H430', 0, '#8E98BF', 2);
    s += L(N, 0, 92, 116, 128, 152) + L(N, 1, 256, 36, 256, 76) + L(N, 2, 392, 120, 358, 160) + L(N, 3, 150, 212, 196, 200);
    return hoja(s, 300, 'Gráfica velocidad-tiempo por tramos');
  };
});
