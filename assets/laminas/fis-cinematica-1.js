/* Láminas de Física · Cinemática I: MRU y MRUV (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, C, E, R, G, OS, AZ, RO, AM, VE, NA, MO, GR, pizarra, mueve, late, gira, hoja, celda, f1 } = K, GU = '#A9B8E6';
  // letras y trazos finos (regla de ella): afina lo que dibuja cada pieza
  const fino = h => h.replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${+(n * .56).toFixed(2)}"`).replace(/font-weight="1000"/g, 'font-weight="700"'), fi = f => (...a) => fino(f(...a));
  const [D, M, V, pil, raya, arco, cota, auto, gente] = ['D', 'M', 'V', 'pil', 'raya', 'arco', 'cota', 'auto', 'gente'].map(k => fi(K[k])), st = (c, w, x) => K.st(c, (w || 2) * .56, x), F = K.Ff;
  const tt = (x, y, s, z, c, a) => K.T(x, y, s, z || 13, c || GR, a).replace('font-weight="1000"', 'font-weight="700"');   // texto derecho, sin cursiva
  const eje = (...a) => { const g = K.ejes(...a); return Object.assign({}, g, { s: fino(g.s), lin: fi(g.lin), cur: fi(g.cur), guia: fi(g.guia) }); };
  // pista delgada, auto que mira a la izquierda, cota con su medida, fantasma y muestreo de una animación
  const via = (x, x2, y, h) => D(`M${x} ${y}H${x2}V${y + h}H${x}Z`, '#26305F', 0, 0, ' data-papel="#E9EDF8"') + D(`M${x} ${y}H${x2}M${x} ${y + h}H${x2}`, 0, '#8FA0D0', 2) + raya(`M${x + 4} ${y + h / 2}H${x2}`, '#8FA0D0', 1.8, '10 9');
  const izq = (y, k, c, t) => G('scale(-1 1)', auto(0, y, k, c, t)), sombra = h => `<g opacity=".32">${h}</g>`;
  const med = (x, x2, y, s, c, z) => cota(x, y, x2, y, '', 0, 0, c || GR) + pil((x + x2) / 2, y, s, c || '#fff', z || 12);
  const anim = (f, n) => Array.from({ length: (n || 24) + 1 }, (_, i) => f(i / (n || 24))).join(';');
  const linea = (f, c, w, t, s0) => `<path d="${f(s0 || 0)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"><animate attributeName="d" values="${anim(f)}" dur="${t}s" repeatCount="indefinite"/></path>`;
  // tren de n vagones con la punta en x = 0 (mide 34·n) y ruedas sobre y = 0
  const tren = (n, c) => Array.from({ length: n }, (_, i) => { const x = -34 * (i + 1); return (i ? R(x + 1, -24, 32, 20, 3.5, c, st(OS, 2)) + [5, 14, 23].map(z => R(x + z, -20, 6, 7, 1.5, '#CDEFFF')).join('') : D(`M${x + 1} -24H-13Q-1 -21 -1 -4H${x + 1}Z`, c, OS, 2) + D('M-16 -20Q-8 -18 -6 -12H-16Z', '#CDEFFF') + R(x + 5, -20, 7, 7, 1.5, '#CDEFFF')) + C(x + 8, -3, 3.6, '#1B1F33', st('#8E9ABF', 1.6)) + C(x + 26, -3, 3.6, '#1B1F33', st('#8E9ABF', 1.6)); }).join('');
  const riel = (x, x2, y) => { let d = ''; for (let k = x + 4; k < x2; k += 10) d += `M${k} ${y + 1}v5`; return D(d, 0, '#6E7CB0', 2) + D(`M${x} ${y}H${x2}`, 0, '#C9D3F5', 2.4); };
  const bus = (c, g) => E(0, 0, 50, 3, '#000', ' opacity=".3"') + D('M-50 -5V-38Q-50 -43 -44 -43H42Q50 -43 50 -34V-5Z', c, OS, 2) + [-43, -21, 1].map(x => R(x, -37, 18, 15, 2, '#CDEFFF', st(OS, 1.4))).join('') + D('M25 -37H40Q44 -36 44 -30V-20H25Z', '#CDEFFF', OS, 1.4) + (g ? [-34, -12].map((x, i) => C(x, -30, 4, '#E8B48A', st(OS, 1.2)) + D(`M${x - 5} -22Q${x} -28 ${x + 5} -22Z`, [MO, RO][i])).join('') : '') + [-30, 30].map(x => C(x, -4, 7, '#1B1F33', st('#8E9ABF', 2)) + C(x, -4, 2.6, '#D5DCEC')).join('');
  const reloj = (x, y, r, t) => C(x, y, r, '#0E1330', st(AM, 2.4, ' data-papel="#fff"')) + [0, 90, 180, 270].map(a => G(`rotate(${a} ${x} ${y})`, D(`M${x} ${y - r + 1.5}v${r * .2}`, 0, GR, 2))).join('') + gira(D(`M${x} ${y}V${y - r * .68}`, 0, GU, 2.8), x, y, t || 6) + C(x, y, 1.8, '#fff');
  const perro = () => E(0, 0, 18, 2.4, '#000', ' opacity=".3"') + D('M-13 -13L-17 -2M-9 -12L-6 -2M9 -12L6 -2M12 -13L17 -3', 0, '#8A5A2E', 6) + D('M-15 -17Q-4 -23 11 -19L16 -26Q24 -28 26 -21L31 -19Q29 -14 22 -15L14 -10H-13Z', '#C98A4B', '#5A3310', 2) + D('M-14 -17Q-24 -20 -25 -28', 0, '#C98A4B', 6) + D('M18 -26Q12 -26 13 -17Q18 -16 19 -22Z', '#7A4A22') + C(24, -22, 1.2, OS);
  const bez = (p, q) => { const n = (p.length - 1) / 3, i = Math.min(n - 1, Math.floor(q * n)), t = q * n - i, u = 1 - t, z = p.slice(i * 3, i * 3 + 4); return [0, 1].map(j => u * u * u * z[0][j] + 3 * u * u * t * z[1][j] + 3 * u * t * t * z[2][j] + t * t * t * z[3][j]); };

  LAM.elemmov = function (N) {
    const f = q => [112 + 290 * q, 206 - 124 * Math.sin(q * 2.2)], P = f(.55), d = 'M' + Array.from({ length: 41 }, (_, i) => f(i / 40).map(f1).join(' ')).join('L');
    let s = pizarra(440, 300) + D('M52 262V60M30 240H424', 0, '#8FA0D0', 2.2) + M(414, 258, 'x', 15, GR) + M(38, 70, 'y', 15, GR) + raya(d, GU, 3, '7 6');
    s += sombra(G(`translate(${f(0).map(f1)}) scale(.62)`, auto(0, 10, 1, 'rj'))) + sombra(G(`translate(${f(1).map(f1)}) scale(.62)`, auto(0, 10, 1, 'rj')));
    s += F(52, 240, P[0] - 4, P[1] + 4, AM, 6.5) + V(196, 128, 'r', AM, 21) + G(`translate(${P.map(f1)}) scale(.72)`, auto(0, 12, 1, 'rj')) + gente(52, 240, .78, MO) + reloj(92, 214, 12);
    s += mueve(C(0, 0, 5, '#fff', st(OS, 2)), f, 5, 30, .2);
    s += L(N, 0, 120, 276, 56, 232) + L(N, 1, 268, 36, P[0] + 2, P[1] - 12) + L(N, 2, 366, 170, f(.88)[0], f(.88)[1]) + L(N, 3, 226, 206, 168, 156);
    return hoja(s, 300, 'Elementos del movimiento');
  };

  LAM.cinrelativo = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h);
    if (!k) s += [0, 1, 2].map(i => mueve(D('M0 20V74', 0, '#8A5A2E', 5) + C(0, 24, 13, '#4FAE45', st('#1C5A24', 2)), q => [230 - 270 * q, 0], 4.5, 12, .2 + i * .3, -i * 1.5)).join('') + D('M0 0H210V20H0ZM0 74H210V130H0ZM0 20H16V74H0ZM100 20H110V74H100ZM194 20H210V74H194Z', '#33407E', 0, 0, ' data-papel="#DFE5F6"') + D('M16 20H100V74H16ZM110 20H194V74H110Z', 0, '#8FA0D0', 2) + D('M0 116H210', 0, '#C9D3F5', 2) + [62, 142].map((x, i) => R(x - 24, 62, 9, 48, 4, '#6E5BC8') + R(x - 24, 94, 36, 9, 4, '#6E5BC8') + C(x - 4, 50, 9, '#E8B48A', st(OS, 1.6)) + D(`M${x - 13} 50Q${x - 12} 38 ${x - 1} 40Q${x + 6} 42 ${x + 4} 47Q${x - 6} 45 ${x - 13} 50Z`, '#2B1B12') + D(`M${x - 14} 94V70Q${x - 4} 56 ${x + 6} 70V94Z`, [AZ, RO][i], OS, 1.8) + D(`M${x} 97H${x + 18}V115`, 0, '#3B4C8F', 11) + D(`M${x + 14} 115h12`, 0, '#E8ECF8', 5)).join('') + pil(105, 11, 'en reposo', VE, 10.5);
    else s += via(0, w, 78, 34) + mueve(bus(AZ, 1), q => [-10 + 230 * q, 100], 5, 6, .56) + F(140, 34, 182, 34, AM, 5) + V(160, 26, 'v', AM, 15) + gente(28, 126, .72, NA) + pil(150, 117, 'se mueve', AM, 11.5);
    return celda(s, w, h, N[k]);
  };
  LAM.cinrelativo.rejilla = 2;

  LAM.cintipos = function (N, _h, k) {
    const w = 160, h = 110; let s = pizarra(w, h);
    if (k === 0) s += raya('M8 52H152', AM, 3, '7 5') + riel(0, w, 82) + mueve(tren(2, AZ), q => [40 + 130 * q, 80], 4, 6, .55);
    if (k === 1) s += C(80, 55, 44, '#0E1330', st('#8FA0D0', 3, ' data-papel="#fff"')) + Array.from({ length: 12 }, (_, i) => G(`rotate(${i * 30} 80 55)`, D('M80 14v5', 0, GR, 2.4))).join('') + `<circle cx="80" cy="55" r="33" fill="none" stroke="${AM}" stroke-width="1.7" stroke-dasharray="6 5"/>` + D('M80 55L62 66', 0, GU, 4) + gira(D('M80 55V22', 0, RO, 3) + C(80, 22, 4.5, RO, st(OS, 1.6)), 80, 55, 6) + C(80, 55, 3, '#fff');
    if (k === 2) { const f = q => [36 + 104 * q, 92 - 272 * q * (1 - q)]; s += D('M0 98H160', 0, '#8FA0D0', 2.4) + raya('M' + Array.from({ length: 25 }, (_, i) => f(i / 24).map(f1).join(' ')).join('L'), AM, 3, '6 5') + gente(20, 98, .62, RO) + mueve(C(0, 0, 6, '#fff', st(OS, 2)) + D('M-2.600 -1.500L0 -3.200L2.600 -1.500L1.600 1.600H-1.600Z', OS), f, 2.6, 24, .4); }
    if (k === 3) s += `<ellipse cx="80" cy="56" rx="60" ry="44" fill="none" stroke="${AM}" stroke-width="1.7" stroke-dasharray="6 5"/>` + C(121, 56, 11, '#FFB52E', st('#8A5A00', 2)) + late(C(121, 56, 14.5, 'none', st('#FFD97A', 2))) + mueve(C(0, 0, 7, '#2E9BDC', st('#0E3F66', 2)) + D('M-4 -3Q0 -6 2 -2Q-1 1 -4 -3ZM0 3Q4 0 5 3Q3 6 0 3Z', '#7BE03A'), q => [80 + 60 * Math.cos(2 * Math.PI * q), 56 - 44 * Math.sin(2 * Math.PI * q)], 6, 36, .4);
    return celda(s, w, h, N[k]);
  };
  LAM.cintipos.rejilla = 4;

  LAM.cindespl = function (N) {
    const p = [[70, 206], [100, 50], [190, 40], [220, 140], [250, 240], [330, 240], [366, 96]];
    let s = pizarra(440, 280) + D(`M${p[0]}C${p[1]} ${p[2]} ${p[3]}C${p[4]} ${p[5]} ${p[6]}`, 0, AZ, 4.2);
    s += F(70, 206, 362, 97.5, AM, 6.5) + V(270, 116, 'd', AM, 21) + raya('M70 206L80.500 234M366 96L376.500 124', GU, 2) + cota(79, 230, 375, 120, '', 0, 0, VE);
    s += mueve(auto(0, 8, .5, 'rj'), q => bez(p, q), 5, 36, .72) + C(70, 206, 6, '#fff', st(OS, 2)) + C(366, 96, 6, '#fff', st(OS, 2)) + M(50, 212, 'A', 17) + M(388, 98, 'B', 17);
    s += L(N, 0, 90, 34, 130, 82) + L(N, 1, 250, 66, 236, 144) + L(N, 2, 296, 254, 250, 166.500);
    return hoja(s, 280, 'Recorrido, desplazamiento y distancia');
  };

  LAM.cincasos = function (N, _h, k) {
    const w = 160, h = 110; let s = pizarra(w, h);
    if (k === 0) s += F(20, 66, 140, 66, AM, 5) + mueve(auto(0, 62, .5, 'rj', .7), q => [22 + 112 * q, 0], 3, 6, .5) + cota(20, 86, 140, 86, '', 0, 0, VE) + pil(80, 86, '8 m', VE, 11.5);
    if (k === 1) s += D('M20 40H128Q140 40 140 50Q140 60 128 60H100', 0, AZ, 3.6) + D('M106 56L99 60L106 64', 0, AZ, 3.6) + mueve(C(0, 0, 5, '#fff', st(OS, 2)), q => q < .7 ? [20 + 120 * q / .7, 40] : [140 - 41 * (q - .7) / .3, 60], 4, 30, .3) + F(20, 82, 97, 82, AM, 5) + raya('M20 40V88M97 64V88', GU, 1.8) + M(74, 32, '8 m', 12, AZ) + M(118, 75, '3 m', 12, AZ) + M(58, 99, '5 m', 12, AM);
    if (k === 2) s += `<rect x="24" y="24" width="112" height="62" rx="31" fill="none" stroke="${AZ}" stroke-width="2.2"/>` + mueve(C(0, 0, 5, '#fff', st(OS, 2)), q => { const a = 2 * Math.PI * q, c = Math.sin(a); const e = 2 * 50 + 2 * Math.PI * 31; let r = q * e; if (r < 25) return [80 + r, 86]; r -= 25; if (r < Math.PI * 31) return [105 + 31 * Math.sin(r / 31), 55 + 31 * Math.cos(r / 31)]; r -= Math.PI * 31; if (r < 50) return [105 - r, 24]; r -= 50; if (r < Math.PI * 31) return [55 - 31 * Math.sin(r / 31), 55 - 31 * Math.cos(r / 31)]; r -= Math.PI * 31; return [55 + r, 86]; }, 5, 48, .3) + D('M80 78V94', 0, AM, 4) + M(80, 60, 'd = 0', 16, AM);
    return celda(s, w, h, N[k]);
  };
  LAM.cincasos.rejilla = 3;

  LAM.velocimetro = function () {
    const a = v => (210 - v * 2) * Math.PI / 180, p = (v, r, X) => [f1(X + r * Math.cos(a(v))), f1(112 - r * Math.sin(a(v)))];
    const cara = (X, u, f, c, v) => C(X, 112, 80, '#0E1330', st('#8FA0D0', 3.4)) + [0, 20, 40, 60, 80, 100, 120].map(q => { const A = p(q, 73, X), B = p(q, 64, X), Z = p(q, 50, X); return D(`M${A}L${B}`, 0, GU, 2.6) + M(Z[0], Z[1] + 4, String(f(q)), 12, GR); }).join('') + tt(X, 158, u, 14, c) + `<g>${D(`M${X} 112L${p(72, 58, X)}`, 0, c, 4.6)}<animateTransform attributeName="transform" type="rotate" values="-144 ${X} 112;0 ${X} 112;0 ${X} 112;-144 ${X} 112" keyTimes="0;.35;.75;1" dur="5s" repeatCount="indefinite"/></g>` + C(X, 112, 6, '#fff', st(OS, 2)) + pil(X, 190, v, c, 14);
    return hoja(pizarra(440, 216) + cara(106, 'km/h', q => q, AM, '72 km/h') + cara(334, 'm/s', q => Math.round(q * 5 / 18), AZ, '20 m/s') + F(196, 92, 244, 92, VE, 5) + M(220, 82, '× 5/18', 14, VE) + F(244, 134, 196, 134, NA, 5) + M(220, 156, '× 18/5', 14, NA), 216, 'De km/h a m/s');
  };

  LAM.mrutira = function () {
    const x = i => 56 + i * 108; let s = pizarra(440, 176) + via(0, 440, 88, 40);
    s += [0, 1, 2, 3].map(i => sombra(auto(x(i), 112, .74, 'rj'))).join('') + mueve(auto(0, 112, .74, 'rj', .7) + F(30, 72, 76, 72, VE, 6) + V(52, 64, 'v', VE, 15), q => [x(0) + 324 * q, 0], 5, 6, 0);
    s += [0, 1, 2, 3].map(i => pil(x(i), 24, i + ' s', AM, 13) + raya(`M${x(i)} 38V80M${x(i)} 130V158`, GU, 1.6) + (i < 3 ? med(x(i), x(i + 1), 150, '10 m', AZ) : '')).join('');
    return hoja(s, 176, 'MRU: distancias iguales en tiempos iguales');
  };

  LAM.cinkepler = function () {
    const O = '225 186', y = 48; let s = pizarra(440, 210);
    s += D(`M40 ${y}H110L${O}Z`, AZ, 0, 0, ' opacity=".3"') + D(`M190 ${y}H400L${O}Z`, RO, 0, 0, ' opacity=".28"') + D(`M40 ${y}L${O}L110 ${y}`, 0, AZ, 2.4) + D(`M190 ${y}L${O}L400 ${y}`, 0, RO, 2.4) + raya(`M10 ${y}H430`, GU, 2.4, '7 6');
    s += linea(q => `M225 186L${f1(40 + 360 * q)} ${y}`, '#fff', 1.5, 6, .72) + mueve(auto(0, 4, .5, 'rj', .7) + F(24, -5, 52, -5, VE, 5), q => [40 + 360 * q, y], 6, 12, .72);
    s += C(225, 186, 5, AM, st(OS, 2)) + M(246, 198, 'O', 16, AM) + pil(75, 18, '2 s', AZ, 12) + pil(295, 18, '6 s', RO, 12) + tt(109, 80, '10 m²', 13, '#fff') + tt(282, 96, '30 m²', 15, '#fff');
    return hoja(s, 210, 'Áreas iguales en tiempos iguales');
  };

  LAM.encuentros = function (N, _h, k) {
    const w = 210, h = 124, e = q => Math.min(1, q * 1.2), a = auto(0, 88, .54, 'rj', .7), b = auto(0, 88, .54, 'az', .7), bi = izq(88, .54, 'az', .7); let s = pizarra(w, h) + via(0, w, 66, 32);
    const f1_ = (l, y) => F(0, y, l, y, AM, 5), f2 = (l, y) => F(0, y, l, y, AZ, 5), n = (x, y, i, c) => V(x, y, 'v', c, 15) + M(x + 8, y + 5, i, 10, c);
    if (k === 0) s += mueve(a + f1_(40, 56), q => [28 + 74 * e(q), 0], 4, 12, .12) + mueve(bi + f2(-26, 56), q => [182 - 42 * e(q), 0], 4, 12, .12) + n(30, 34, 1, AM) + n(176, 34, 2, AZ) + med(28, 182, 112, 'd');
    if (k === 1) s += mueve(izq(88, .54, 'rj', .7) + f1_(-36, 56), q => [84 - 54 * e(q), 0], 4, 12, .7) + mueve(b + f2(30, 56), q => [126 + 48 * e(q), 0], 4, 12, .7) + n(30, 34, 1, AM) + n(176, 34, 2, AZ) + med(34, 170, 112, 'd');
    if (k === 2) s += mueve(a + f1_(46, 56), q => [28 + 106 * e(q), 0], 4, 12, .1) + mueve(b + f2(22, 56), q => [124 + 44 * e(q), 0], 4, 12, .1) + n(34, 34, 1, AM) + n(130, 34, 2, AZ) + med(28, 124, 112, 'd');
    if (k === 3) s += mueve(b + f2(22, 56), q => [28 + 34 * e(q), 0], 4, 12, .7) + mueve(a + f1_(40, 56), q => [72 + 94 * e(q), 0], 4, 12, .7) + n(40, 34, 2, AZ) + n(146, 34, 1, AM) + med(48, 128, 112, 'd');
    return celda(s, w, h, N[k]);
  };
  LAM.encuentros.rejilla = 2;

  LAM.trenpuente = function () {
    const t = tren(3, AZ); let s = pizarra(440, 216);
    s += D('M0 98H130V216H0ZM310 98H440V216H310Z', '#2C3A72', '#8FA0D0', 2, ' data-papel="#E3E9F7"') + D('M130 188Q175 180 220 188T310 188V216H130Z', '#2374B8', 0, 0, ' data-papel="#CFE9FF"') + D('M130 98H310V107H130Z', '#B5793E', '#5A3310', 2) + D('M140 107Q220 200 300 107M170 107V136M195 107V148M220 107V153M245 107V148M270 107V136', 0, '#B5793E', 4) + riel(0, 440, 96);
    s += G('translate(130 94)', sombra(t)) + mueve(t, q => [130 + 282 * Math.min(1, q * 1.15), 94], 6, 12, .5) + G('translate(412 94)', sombra(t));
    s += raya('M130 22V68M412 22V68M310 98V150M412 98V150', GU, 1.6) + med(130, 412, 30, 'd = puente + tren', AM, 13) + med(130, 310, 136, 'puente', '#fff') + med(310, 412, 136, 'tren', AZ);
    return hoja(s, 216, 'Un tren cruza un puente');
  };

  LAM.cincruce = function (N, _h, k) {
    const w = 160, h = 110; let s = pizarra(w, h);
    if (k === 0) s += riel(0, w, 80) + D('M96 24V78', 0, '#D5DCEC', 5) + D('M96 26H112', 0, '#D5DCEC', 4) + E(112, 29, 7, 3.4, '#FFE48A') + sombra(G('translate(96 78)', tren(2, AZ))) + mueve(tren(2, AZ), q => [96 + 70 * q, 78], 4, 6, .35) + med(28, 96, 98, 'L', AZ);
    if (k === 1) s += riel(0, w, 50) + riel(0, w, 86) + mueve(G('scale(-1 1)', tren(2, RO)), q => [106 - 84 * q, 48], 4.5, 6, .2) + mueve(tren(2, AZ), q => [54 + 100 * q, 84], 4.5, 6, .2) + F(34, 14, 10, 14, RO, 5) + F(120, 102, 150, 102, AZ, 5) + M(52, 19, 'v_2', 13, RO) + M(106, 106, 'v_1', 13, AZ);
    if (k === 2) s += riel(0, w, 50) + riel(0, w, 86) + mueve(tren(2, RO), q => [122 + 18 * q, 48], 5, 6, .1) + mueve(tren(2, AZ), q => [50 + 160 * q, 84], 5, 6, .1) + F(118, 14, 140, 14, RO, 5) + F(112, 102, 150, 102, AZ, 5) + M(104, 19, 'v_2', 13, RO) + M(98, 106, 'v_1', 13, AZ);
    return celda(s, w, h, N[k]);
  };
  LAM.cincruce.rejilla = 3;

  LAM.cinacel = function () {
    const x = i => 40 + 39 * i * i; let s = pizarra(440, 196) + via(0, 440, 104, 40);
    s += [0, 1, 2, 3].map(i => sombra(auto(x(i), 128, .62, 'rj')) + tt(x(i), 26, i + ' s', 13.5, AM) + raya(`M${x(i)} 34V98M${x(i)} 146V158`, GU, 1.6) + M(x(i), 176, ['0', '4 m/s', '8 m/s', '12 m/s'][i], 13, AZ) + (i ? F(x(i) - 6 * i, 86, x(i) + 14 * i - 6 * i + 10, 86, AZ, 6) : '')).join('');
    s += [0, 1, 2].map(i => i ? pil((x(i) + x(i + 1)) / 2, 62, '+4 m/s', RO, 12) : '').join('') + mueve(auto(0, 128, .62, 'rj', .6), q => [x(3 * Math.min(1, q * 1.1)), 0], 4.5, 30, 0);
    return hoja(s, 196, 'Aceleración de 4 m/s²: cada segundo gana 4 m/s');
  };

  LAM.signoacel = function (N, _h, k) {
    const w = 210, h = 120, n = 24, v = q => k ? 1 - q : q, X = q => k ? 30 + 140 * (2 * q - q * q) : 30 + 140 * q * q; let s = pizarra(w, h) + via(0, w, 66, 32);
    const l = q => f1(16 + 38 * v(q)), pv = `<g>${linea(q => `M0 56H${l(q)}`, AZ, 2.4, 4, .4)}${mueve(D('M0 -4L9 0L0 4Z', AZ), q => [l(q), 56], 4, n, .4)}</g>`;
    s += [0, 1, 2, 3, 4].map(i => C(f1(X(i / 4)), 110, 3, AM)).join('') + mueve(auto(0, 88, .58, k ? 'mo' : 'rj', .7) + pv + (k ? F(0, 38, -34, 38, RO, 5) : F(0, 38, 34, 38, RO, 5)), q => [X(q), 0], 4, n, .4);
    return celda(s + V(16, 24, 'v', AZ, 16) + V(38, 24, 'a', RO, 16) + pil(172, 18, k ? 'frena' : 'acelera', k ? NA : VE, 12), w, h, N[k]);
  };
  LAM.signoacel.rejilla = 2;

  LAM.cindatos = function () {
    let s = pizarra(440, 196) + via(0, 440, 96, 42) + sombra(auto(362, 122, .8, 'rj')) + mueve(auto(0, 122, .8, 'rj', .7), q => [70 + 292 * q * (.4 + .6 * q), 0], 4, 24, 0);
    s += F(56, 74, 98, 74, AZ, 6) + M(76, 62, 'v_0', 17, AZ) + F(330, 74, 408, 74, AZ, 6) + M(368, 62, 'v_f', 17, AZ) + F(184, 58, 246, 58, RO, 6) + V(214, 46, 'a', RO, 19) + reloj(292, 40, 17) + M(320, 46, 't', 17, AM) + raya('M70 142V174M362 142V174', GU, 1.6) + med(70, 362, 164, 'd', VE, 15);
    return hoja(s, 196, 'Los cinco datos del MRUV');
  };

  LAM.cinenesimo = function () {
    const x = i => 36 + 73 * i; let s = pizarra(440, 150);
    s += R(x(4), 48, 73, 40, 4, AM, ' opacity=".28"') + late(R(x(4), 48, 73, 40, 4, 'none', st(AM, 3))) + D(`M36 88H414`, 0, '#8FA0D0', 2.6) + [0, 1, 2, 3, 4, 5].map(i => D(`M${x(i)} 82V94`, 0, GU, 2.6) + M(x(i), 112, i + ' s', 13, GR)).join('');
    s += [1, 2, 3, 4, 5].map(i => M(x(i) - 36, 73, i + '.º', 15, i === 5 ? AM : '#fff')).join('') + mueve(C(0, 88, 5, '#fff', st(OS, 2)), q => [36 + 365 * q, 0], 5, 5, .5) + pil(x(4) + 36, 26, 'quinto segundo', AM, 12.5) + M(x(4) + 36, 136, 'dura 1 s', 13, AM);
    return hoja(s, 150, 'El quinto segundo va de 4 s a 5 s');
  };

  LAM.galileo = function (N) {
    const u = 23, x0 = 34, x = i => x0 + u * i * i, c = [VE, AZ, RO, NA]; let s = pizarra(440, 234) + via(0, 440, 104, 40);
    s += [0, 1, 2, 3, 4].map(i => raya(`M${x(i)} 78V176`, GU, 1.6) + M(x(i), 70, i + ' s', 13, AM)).join('') + [1, 2, 3, 4].map(i => R(x(i - 1) + 1.5, 160, x(i) - x(i - 1) - 3, 17, 4, c[i - 1]) + M((x(i - 1) + x(i)) / 2, 173.500, (i === 1 ? '' : 2 * i - 1) + 'k', 13, OS)).join('');
    s += [1, 2, 3].map(i => sombra(auto(x(i), 128, .5, 'rj'))).join('') + mueve(auto(0, 128, .5, 'rj', .6), q => [x0 + u * 16 * q * q, 0], 4, 28, .1);
    s += L(N, 0, 76, 212, 46, 180) + L(N, 1, 72, 28, 108, 163) + L(N, 2, 222, 28, 212, 163) + L(N, 3, 350, 212, 344, 180);
    return hoja(s, 234, 'Números de Galileo');
  };

  LAM.cinencac = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h) + via(0, w, 72, 32); const p = q => Math.min(1, q * 1.15), z = (x, y, t, i, c) => V(x, y, t, c, 15) + M(x + 8, y + 5, i, 10, c);
    if (!k) s += mueve(auto(0, 94, .54, 'rj', .6) + F(0, 62, 26, 62, AZ, 5) + F(0, 48, 34, 48, RO, 5), q => [28 + 70 * p(q) * p(q), 0], 4, 24, .1) + mueve(izq(94, .54, 'mo', .6) + F(0, 62, -26, 62, AZ, 5) + F(0, 48, -34, 48, RO, 5), q => [182 - 44 * p(q) * p(q), 0], 4, 24, .1) + z(26, 28, 'a', 1, RO) + z(172, 28, 'a', 2, RO) + med(28, 182, 118, 'd');
    else s += mueve(auto(0, 94, .54, 'rj', .5) + F(0, 62, 26, 62, AZ, 5) + F(0, 48, 40, 48, RO, 5), q => [28 + 112 * p(q) * p(q), 0], 4, 24, .1) + mueve(auto(0, 94, .54, 'mo', .8) + F(0, 62, 26, 62, AZ, 5) + F(0, 48, 18, 48, RO, 5), q => [120 + 54 * p(q) * p(q), 0], 4, 24, .1) + z(26, 28, 'a', 1, RO) + z(124, 28, 'a', 2, RO) + med(28, 120, 118, 'd');
    return celda(s, w, h, N[k]);
  };
  LAM.cinencac.rejilla = 2;

  LAM.cinmisma = function () {
    const a = t => 40 + 3 * 5 * t, b = t => 40 + 160 + 3 * .625 * t * t * .9, q0 = .5, T = 9; let s = pizarra(440, 190) + via(0, 440, 92, 40);   // el de atrás va parejo y el de adelante sale del reposo: se acercan y luego se separan
    const l = q => f1(4 + 11 * q * T * .9), eq = 15 / (3 * 1.25 * .9);   // instante en que igualan su rapidez
    s += mueve(auto(0, 118, .62, 'az', .6) + F(0, 74, 46, 74, AM, 6), q => [a(q * T), 0], 6, 30, eq / T) + mueve(auto(0, 118, .62, 'rj', .6) + linea(q => `M0 74H${f1(46 * q * T / eq)}`, AM, 2.7, 6, eq / T), q => [b(q * T), 0], 6, 30, eq / T) + mueve(D('M0 -4.500L10 0L0 4.500Z', AM), q => [b(q * T) + 46 * q * T / eq, 74], 6, 30, eq / T);
    s += raya(`M${f1(a(eq))} 134V164M${f1(b(eq))} 134V164`, GU, 1.6) + med(f1(a(eq)), f1(b(eq)), 156, 'mínima', VE, 12.5) + pil(220, 28, 'igual velocidad: no se acercan más', '#fff', 13);
    return hoja(s, 190, 'Separación mínima: igual velocidad');
  };

  const cuadro = (N, k, nx, ny, h) => { const w = 160, a = 116, g = eje(34, 92, 100, 58, nx, ny); return celda(pizarra(w, a) + g.s + h(g), w, a, N[k]); };
  LAM.cingrafmru = function (N, _h, k) {
    const f = [q => .1 + .8 * q, () => .55, q => .9 - .8 * q][k], c = [VE, AM, RO][k];
    return cuadro(N, k, 't', 'x', g => g.cur(f, 0, 1, c, 4.6) + g.pto(q => [q, f(q)], 3.5));
  };
  LAM.cingrafmru.rejilla = 3;

  LAM.cinareas = function (N) {
    const X = t => 64 + 66 * t, Y = v => 150 - 12 * v; let s = pizarra(440, 250) + D('M64 226V26M50 150H424', 0, '#8FA3D9', 2.4) + tt(420, 168, 't (s)', 13, GR, 'end') + tt(74, 32, 'v (m/s)', 13, GR, 'start');
    s += D(`M${X(0)} ${Y(8)}H${X(3)}V150H${X(0)}Z`, AZ, 0, 0, ' opacity=".3"') + D(`M${X(3)} 150H${X(5)}V${Y(-4)}H${X(3)}Z`, RO, 0, 0, ' opacity=".3"') + D(`M${X(0)} ${Y(8)}H${X(3)}`, 0, AZ, 4.8) + D(`M${X(3)} ${Y(-4)}H${X(5)}`, 0, RO, 4.8) + raya(`M${X(3)} ${Y(8)}V${Y(-4)}M${X(5)} 150V${Y(-4)}M64 ${Y(-4)}H${X(3)}`, GU, 1.8);
    s += M(54, Y(8) + 5, '8', 13, 0, 'end') + M(54, Y(-4) + 5, '−4', 13, 0, 'end') + M(X(3) + 10, 144, '3', 13) + M(X(5), 143, '5', 13) + M(X(1.5), 112, '24 m', 17) + M(X(4), 180, '8 m', 16);
    s += mueve(C(0, 0, 5, AM, st(OS, 2)), q => { const t = q * 5; return t < 3 ? [X(t), Y(8)] : [X(t), Y(-4)]; }, 5, 60, .2);
    s += L(N, 0, 316, 34, X(2.6), Y(8)) + L(N, 1, 348, 84, X(2.7), 104) + L(N, 2, 200, 228, X(3.5), 188);
    return hoja(s, 250, 'Áreas en la gráfica velocidad-tiempo');
  };

  LAM.grafmov = function (N, _h, k) {
    const f = [q => .04 + .9 * q * q, q => .12 + .78 * q, () => .58][k], c = [VE, AZ, RO][k];
    return cuadro(N, k, 't', ['x', 'v', 'a'][k], g => (k ? g.area([[0, 0], [0, f(0)], [1, f(1)], [1, 0]], c) : '') + g.cur(f, 0, 1, c, 4.6) + g.pto(q => [q, f(q)], 3.5));
  };
  LAM.grafmov.rejilla = 3;

  LAM.areavt = function (N) {
    const g = eje(58, 206, 330, 140, '', ''), f = q => q < .4 ? q / .4 : q < .8 ? 1 : (1 - q) / .2;
    let s = pizarra(440, 262) + g.s + g.area([[0, 0], [.4, 1], [.8, 1], [1, 0]], AZ) + g.guia(.4, 1, '4', '20') + g.guia(.8, 1, '8') + M(g.p(1, 0)[0], 223, '10', 13) + M(46, 222, '0', 13) + tt(424, 198, 't (s)') + tt(28, 46, 'v (m/s)', 13, GR, 'start');
    s += g.lin([[0, 0], [.4, 1]], VE, 5) + g.lin([[.4, 1], [.8, 1]], AM, 5) + g.lin([[.8, 1], [1, 0]], RO, 5) + M(256, 150, 'd = 140 m', 18) + g.pto(q => [q, f(q)], 5);
    s += mueve(auto(0, 254, .48, 'rj', .5), q => { const T = q * 10, d = T < 4 ? 2.5 * T * T : T < 8 ? 40 + 20 * (T - 4) : 120 + 20 * (T - 8) - 5 * (T - 8) * (T - 8); return [40 + d * 2.55, 0]; }, 5, 40) + D('M10 255H430', 0, '#8FA0D0', 2);
    s += L(N, 0, 96, 96, 132, 128) + L(N, 1, 236, 24, 256, 66) + L(N, 2, 388, 96, 358, 142) + L(N, 3, 164, 184, 214, 172);
    return hoja(s, 262, 'Gráfica velocidad-tiempo por tramos');
  };

  // ---- ejemplos con dibujo por pasos
  const { capa, pas, tx, CE, YA } = K.EJ, V2 = K.EJ.VE;
  const ej = (n, t, f, a) => { LAM[n] = () => { const h = a || 210; return celda(pizarra(320, h) + f(), 320, h, t); }; };
  const mc = (x, x2, y, s, c, z) => cota(x, y, x2, y, '', 0, 0, c || CE) + pas((x + x2) / 2, y, s, c || CE, z || 12.5);

  ej('ejposicion', 'Cambio de posición en el eje x', () => { const X = p => 98 + 20 * p; return D('M14 128H308', 0, '#8FA0D0', 2.4) + Array.from({ length: 14 }, (_, i) => D(`M${X(i - 4)} 124v8`, 0, '#8FA0D0', 2)).join('') + tx(X(0), 148, '0', 13) + tx(X(-3), 148, '−3', 13, AM) + tx(X(9), 148, '9', 13, AM) + tt(302, 166, 'x (m)', 12) + sombra(auto(X(9), 122, .6, 'rj')) + tx(X(-3), 84, 't = 2 s', 13, GR) + tx(X(9), 84, 't = 6 s', 13, GR) +
    mueve(auto(0, 122, .6, 'rj', .6), q => [X(-3) + 240 * q, 0], 4, 6, 0) + capa(1, mc(X(-3), X(9), 178, 'Δx = 12 m')) + capa(2, pas(160, 58, 'Δt = 4 s', YA)) + capa(3, F(X(-3), 104, X(9), 104, V2, 5) + pas(160, 24, '12 m a la derecha, en 4 s', V2)); });

  ej('ejhormiga', 'Recorrido y distancia de una hormiga', () => { const u = 17, x = 70, y = 176; return D(`M${x} ${y}H${x + 6 * u}V${y - 8 * u}`, 0, AZ, 4) + tx(x + 3 * u, y + 20, '6 cm', 14, AZ) + tx(x + 6 * u + 26, y - 4 * u, '8 cm', 14, AZ) + C(x, y, 4.5, '#fff') + C(x + 6 * u, y - 8 * u, 4.5, '#fff') +
    mueve(E(-6, 0, 4.4, 3.4, '#7A2E14') + C(0, 0, 2.6, '#7A2E14') + C(5, 0, 3, '#7A2E14') + D('M-2 -2l-3 -5M1 -2l1 -5M-2 2l-3 5M1 2l1 5', 0, '#D98A5A', 1.8), q => q < .43 ? [x + 6 * u * q / .43, y] : [x + 6 * u, y - 8 * u * (q - .43) / .57], 5, 30, .2) +
    capa(1, pas(262, 40, 'e = 14 cm', CE)) + capa(2, F(x, y, x + 6 * u, y - 8 * u, YA, 5.5) + V(98, 102, 'd', YA, 18)) + capa(3, pas(262, 72, 'd = 10 cm', V2)); });

  ej('ejmediavuelta', 'Media circunferencia', () => D('M66 158A94 94 0 0 1 254 158', 0, AZ, 4) + C(160, 158, 3.5, '#fff') + raya('M160 158L226.500 91.500', GU, 2) + tx(184, 118, '10 m', 13) + tx(48, 163, 'A', 16) + tx(272, 163, 'B', 16) +
    mueve(C(0, 0, 6, RO, st('#fff', 2)), q => [160 - 94 * Math.cos(Math.PI * q), 158 - 94 * Math.sin(Math.PI * q)], 4, 30, .25) + capa(1, pas(160, 40, 'e = 10π m', CE)) + capa(2, F(66, 158, 254, 158, YA, 5.5) + pas(160, 180, 'd = 20 m', YA)) + capa(3, pas(262, 24, 'e > d', V2, 14)));

  ej('ejidavuelta', 'Ida y vuelta entre Huacho y Lima', () => via(20, 300, 74, 26) + via(20, 300, 128, 26) + tx(34, 118, 'Huacho', 13, AM, 'start') + tx(286, 118, 'Lima', 13, AM, 'end') + mueve(G('scale(.42)', bus(AZ)), q => [48 + 224 * Math.min(1, q * 1.5), 92], 5, 30, .3) + mueve(G('scale(-.42 .42)', bus(RO)), q => [272 - 224 * Math.min(1, q), 146], 5, 30, .3) + tx(160, 62, '60 km/h', 13, AZ) + tx(160, 172, '40 km/h', 13, RO) +
    capa(1, mc(48, 272, 32, 'L') + pas(44, 196, 'e = 2L', CE)) + capa(2, pas(118, 196, 't = L/24', CE)) + capa(3, pas(192, 196, 'e ÷ t', YA)) + capa(4, pas(266, 196, '48 km/h', V2)));

  ej('ejposmru', 'Cuándo pasa por el origen', () => { const X = p => 200 + 14 * p; return D('M20 126H306', 0, '#8FA0D0', 2.4) + [-10, -5, 0, 5].map(p => D(`M${X(p)} 121v10`, 0, '#8FA0D0', 2) + tx(X(p), 148, String(p).replace('-', '−'), 13, p ? GR : AM)).join('') + tt(298, 148, 'x (m)', 12) + D(`M${X(0)} 62V118`, 0, AM, 2.4) + tx(X(0), 54, 'origen', 12.5, AM) +
    mueve(auto(0, 120, .56, 'rj', .6), q => [X(-10 + 14 * q), 0], 4, 6, 0) + capa(1, F(X(-10), 82, X(-6), 82, CE, 5.5) + pas(X(-8), 60, '4 m/s', CE)) + capa(2, mc(X(-10), X(0), 178, '10 m')) + capa(3, pas(264, 24, 't = 2,5 s', V2, 14)); });

  ej('ejrio', 'A favor y en contra de la corriente', () => { const bote = c => D('M-20 0H20L13 10H-14Z', c, OS, 2) + D('M-6 0V-9H7L11 0Z', '#E8ECF8', OS, 1.6); return D('M0 46H320V166H0Z', '#2374B8', 0, 0, ' data-papel="#CFE9FF"') + [62, 106, 152].map((y, i) => K.meFl(`M${-30 + i * 10} ${y}H340`, D('M-14 0Q-10 -5 -7 0T0 0T7 0', 0, '#CDEBFF', 2.6), 5, i * -1.6)).join('') + [40, 280].map(x => D(`M${x} 46V166`, 0, '#fff', 1.8, ' stroke-dasharray="4 5" opacity=".7"') + C(x, 106, 6, '#FF5A4F', st('#fff', 2.4))).join('') +
    mueve(bote(AM), q => [62 + 196 * Math.min(1, q * 2), 78], 6, 30, .2) + mueve(G('scale(-1 1)', bote(RO)), q => [258 - 196 * q, 130], 6, 30, .3) + pas(160, 106, 'corriente →', '#CDEBFF', 12) + tx(160, 24, 'a favor: 1 min', 13, AM) + tx(160, 190, 'en contra: 2 min', 13, RO) +
    capa(1, pas(262, 24, '6 + vr', CE) + pas(272, 190, '6 − vr', CE)) + capa(2, pas(48, 24, 'misma d', YA)) + capa(3, pas(48, 190, '3vr = 6', YA)) + capa(4, pas(160, 216, 'vr = 2 m/s', V2, 14)); }, 234);

  ej('ejencuentro', 'Dos ciclistas se encuentran', () => { const bici = c => D('M-10 -6L-3 -16H8L2 -6ZM8 -16L11 -6M-3 -16L-5 -20M8 -16L7 -21H11', 0, GU, 2.6) + [-10, 11].map(x => C(x, -6, 6, 'none', st(GU, 2.6))).join('') + D('M-4 -22L3 -33L9 -21', 0, c, 6) + C(6, -38, 4.500, '#E8B48A', st(OS, 1.4)) + D('M-4 -22L3 -14L1 -6', 0, '#3B4C8F', 4.4), X = m => 30 + 2.15 * m; return D('M14 116H306', 0, '#8FA0D0', 2.4) + mc(X(0), X(120), 146, '120 m', '#C9D3F5') + mueve(bici(AM), q => [X(70 * Math.min(1, q * 1.2)), 115], 4, 30, 0) + mueve(G('scale(-1 1)', bici(RO)), q => [X(120 - 50 * Math.min(1, q * 1.2)), 115], 4, 30, 0) + F(48, 60, 88, 60, AM, 5) + tx(68, 48, '7 m/s', 13, AM) + F(272, 60, 242, 60, RO, 5) + tx(256, 48, '5 m/s', 13, RO) +
    capa(1, pas(160, 24, 't = 120 ÷ 12 = 10 s', CE)) + capa(2, raya(`M${X(70)} 62V178`, GU, 2) + mc(X(0), X(70), 178, '70 m', YA) + mc(X(70), X(120), 178, '50 m', YA)) + capa(3, pas(X(70), 60, '10 s', V2)); });

  ej('ejalcance', 'Un policía alcanza a un ladrón', () => { const X = m => 24 + 1.08 * m; return D('M10 112H310', 0, '#8FA0D0', 2.4) + tx(X(0) + 4, 132, 'salida', 12, GR) + mueve(gente(0, 112, .8, AZ, 'e'), q => [X(240 * q), 0], 5, 30, 0) + mueve(gente(0, 112, .8, NA), q => [X(60 + 180 * q), 0], 5, 30, 0) + tx(60, 24, 'policía: 8 m/s', 13, AZ) + tx(60, 44, 'ladrón: 6 m/s', 13, NA) +
    capa(1, mc(X(0), X(60), 152, '60 m')) + capa(2, pas(236, 30, '8 − 6 = 2 m/s', YA)) + capa(3, mc(X(0), X(240), 184, '240 m los dos', V2) + pas(276, 56, '30 s', V2)); });

  ej('ejcamion', 'Un camión cruza un puente', () => { const cam = R(-46, -26, 32, 21, 2, AM, st(OS, 2)) + D('M-13 -20H-5L0 -12V-5H-13Z', RO, OS, 2) + [-38, -22, -7].map(x => C(x, -4, 4.4, '#1B1F33', st('#8E9ABF', 2))).join(''); return D('M0 100H64V210H0ZM232 100H320V210H232Z', '#2C3A72', '#8FA0D0', 2, ' data-papel="#E3E9F7"') + D('M64 100H232V108H64Z', '#B5793E', '#5A3310', 2) + D('M72 108Q148 172 224 108', 0, '#B5793E', 4) + G('translate(64 100)', sombra(cam)) + G('translate(278 100)', sombra(cam)) + mueve(cam, q => [64 + 214 * Math.min(1, q * 1.1), 100], 5, 30, .5) + tx(148, 92, '', 12) + mc(64, 232, 128, '63 m', '#C9D3F5') + tx(48, 24, '9 m/s, 8 s', 13, AM) +
    capa(1, raya('M64 44V70M278 44V70', GU, 1.8) + mc(64, 278, 54, '72 m')) + capa(2, mc(232, 278, 150, 'L', YA)) + capa(3, pas(262, 24, 'L = 9 m', V2, 14)); });

  ej('ejtrenes', 'Dos trenes se cruzan', () => { const T = (c, l) => R(-l, -18, l - 12, 16, 3, c, st(OS, 1.8)) + D('M-13 -18Q-1 -16 0 -2H-13Z', c, OS, 1.8) + Array.from({ length: Math.floor((l - 20) / 11) }, (_, i) => R(-l + 5 + i * 11, -14, 6, 6, 1, '#CDEFFF')).join(''); return riel(8, 312, 84) + riel(8, 312, 128) + mueve(T(AZ, 96), q => [130 + 120 * Math.min(1, q * 1.15), 83], 5, 30, 0) + mueve(G('scale(-1 1)', T(RO, 64)), q => [134 - 80 * Math.min(1, q * 1.15) , 127], 5, 30, 0) + F(36, 48, 72, 48, AZ, 5) + tx(108, 53, '15 m/s', 13, AZ) + F(286, 154, 262, 154, RO, 5) + tx(232, 159, '10 m/s', 13, RO) + tx(222, 53, '120 m', 13, AZ) + tx(120, 159, '80 m', 13, RO) +
    capa(1, pas(80, 22, 'L1 + L2 = 200 m', CE)) + capa(2, pas(234, 22, 'v1 + v2 = 25 m/s', YA)) + capa(3, pas(160, 188, 't = 8 s', V2, 15)); });

  ej('ejacel', 'De 3 m/s a 24 m/s en 7 s', () => via(10, 310, 92, 34) + sombra(auto(262, 113, .66, 'rj')) + mueve(auto(0, 113, .66, 'rj', .6), q => [48 + 214 * q * (.25 + .75 * q), 0], 4, 24, 0) + F(36, 74, 60, 74, AM, 5) + tx(48, 60, '3 m/s', 13, AM) + F(222, 74, 304, 74, AM, 5) + tx(262, 60, '24 m/s', 13, AM) + reloj(160, 58, 16) + tx(160, 32, '7 s', 13, AM) +
    capa(1, mc(48, 262, 148, 'cambió 21 m/s')) + capa(2, pas(92, 184, '21 ÷ 7', YA)) + capa(3, pas(210, 184, 'a = 3 m/s²', V2, 14)));

  ej('ejfrena', 'Distancia para detenerse', () => { const X = m => 48 + 5.4 * m; return via(10, 310, 92, 34) + sombra(auto(X(40), 113, .66, 'rj')) + mueve(auto(0, 113, .66, 'rj', .6), q => { const z = Math.min(1, q * 1.2); return [X(40 * (2 * z - z * z)), 0]; }, 4, 30, 0) + F(26, 70, 86, 70, AZ, 5) + tx(56, 58, '20 m/s', 13, AZ) + F(186, 70, 136, 70, RO, 5) + tx(160, 58, '5 m/s²', 13, RO) + tx(X(40), 72, 'v = 0', 14) +
    capa(1, pas(160, 26, 'sin tiempo: v² = v0² − 2ad', CE, 12.5)) + capa(2, pas(86, 184, '0 = 400 − 10d', YA)) + capa(3, mc(X(0), X(40), 148, 'd = 40 m', V2, 14)); });

  ej('ejtramos', 'Acelera y luego frena', () => { const x = 60, y = 168, X = t => x + 6.4 * t, Y = v => y - 1.8 * v; return D(`M${x} ${y + 6}V38M${x - 6} ${y}H306`, 0, '#8FA3D9', 2.2) + tx(x + 28, 40, 'v (m/s)', 12, GR) + tx(300, y + 16, 't (s)', 12, GR) + D(`M${X(0)} ${Y(0)}L${X(15)} ${Y(60)}`, 0, VE, 4.4) + D(`M${X(15)} ${Y(60)}L${X(35)} ${Y(0)}`, 0, RO, 4.4) + tx(84, 106, '4 m/s²', 12.5, VE) + tx(250, 106, '3 m/s²', 12.5, RO) + mueve(C(0, 0, 5, AM, st(OS, 2)), q => { const t = 35 * q; return [X(t), t < 15 ? Y(4 * t) : Y(60 - 3 * (t - 15))]; }, 5, 35, .2) +
    capa(1, D(`M${X(0)} ${Y(0)}L${X(15)} ${Y(60)}V${Y(0)}Z`, VE, 0, 0, ' opacity=".28"') + pas(X(10.5), 152, 'v²/8', CE, 11.5)) + capa(2, D(`M${X(15)} ${Y(60)}L${X(35)} ${Y(0)}H${X(15)}Z`, RO, 0, 0, ' opacity=".28"') + pas(X(21), 152, 'v²/6', CE, 11.5)) + capa(3, raya(`M${X(15)} ${Y(60)}H${x}`, GU, 2) + pas(32, Y(60), '60', YA)) + capa(4, mc(X(0), X(15), 194, '15 s', YA) + mc(X(15), X(35), 194, '20 s', YA)) + capa(5, pas(256, 34, '35 s', V2, 15)); });

  ej('ejenesimo', 'Recorrido en el quinto segundo', () => { const d = t => 10 * t + 2 * t * t, X = t => 28 + 2.6 * d(t); return via(8, 312, 92, 32) + [0, 1, 2, 3, 4, 5].map(t => raya(`M${f1(X(t))} 72V138`, GU, 1.6) + tx(f1(X(t)), 62, t + ' s', 12.5, t > 3 ? AM : GR)).join('') + mueve(auto(0, 111, .44, 'rj', .5), q => [X(5 * q), 0], 5, 30, .1) +
    capa(1, R(f1(X(4)), 92, f1(X(5) - X(4)), 32, 0, AM, ' opacity=".32"') + pas(250, 30, 'n = 5', CE)) + capa(2, pas(104, 176, '10 + 2(9)', YA)) + capa(3, mc(X(4), X(5), 152, '28 m', V2, 14)); });

  ej('ejreves', 'La frenada mirada al revés', () => { const X = m => 44 + 11.6 * m; return via(10, 310, 92, 32) + sombra(auto(X(20), 111, .56, 'rj')) + mueve(auto(0, 111, .56, 'rj', .6), q => { const z = Math.min(1, q * 1.2); return [X(20 * (2 * z - z * z)), 0]; }, 3.6, 30, 0) + tx(X(20), 70, 'v = 0', 13) + mc(X(15), X(20), 146, '5 m', '#C9D3F5', 12) + tx((X(15) + X(20)) / 2, 170, '1 s', 13) + raya(`M${X(15)} 80V138`, GU, 1.8) +
    capa(1, F(X(19.5), 48, X(13), 48, CE, 5) + pas(X(9), 48, 'al revés: k = 5 m', CE, 12)) + capa(2, mc(X(0), X(15), 146, '3k = 15 m', YA) + tx(X(7.5), 170, '1 s', 13, YA)) + capa(3, F(X(0) - 14, 76, X(0) + 40, 76, V2, 5) + pas(X(0) + 28, 20, 'v0 = 20 m/s', V2, 14)); });

  ej('ejalcanceac', 'A acelera y alcanza a B', () => { const X = m => 26 + 1.85 * m; return via(8, 312, 92, 32) + mueve(auto(0, 111, .5, 'rj', .5), q => [X(80 * q + 40 * q * q), 0], 5, 30, 0) + mueve(auto(0, 111, .5, 'az', .6), q => [X(40 + 80 * q), 0], 5, 30, 0) + tx(X(0), 136, 'A', 14, RO) + tx(X(40), 136, 'B', 14, AZ) + F(14, 74, 50, 74, AM, 5) + tx(34, 62, '4 m/s', 12.5, AM) + F(88, 74, 124, 74, AM, 5) + tx(108, 62, '4 m/s', 12.5, AM) + F(14, 40, 40, 40, RO, 5) + tx(72, 45, '0,2 m/s²', 12.5, RO) + mc(X(0), X(40), 154, '40 m', '#C9D3F5', 12) +
    capa(1, pas(238, 32, '4 − 4 = 0', CE)) + capa(2, pas(238, 60, '40 = 0,1 t²', CE)) + capa(3, pas(160, 186, 't² = 400', YA)) + capa(4, pas(258, 154, 't = 20 s', V2, 14)); });

  ej('ejperro', 'El perro no alcanza al auto', () => { const X = m => 34 + 1.75 * m, t = q => 20 * q; return D('M8 112H312', 0, '#8FA0D0', 2.4) + mueve(perro(), q => [X(6 * t(q)), 112], 6, 30, 0) + mueve(auto(0, 111, .54, 'rj', .7), q => [X(64 + .25 * t(q) * t(q)), 0], 6, 30, 0) + tx(44, 66, '6 m/s', 13, AM) + tx(X(64) + 6, 66, '0,5 m/s²', 13, RO) + mc(X(0), X(64), 134, '64 m', '#C9D3F5', 12) +
    capa(1, pas(76, 24, 'sin solución real', CE)) + capa(2, pas(238, 24, 'igual rapidez: 12 s', YA, 12)) + capa(3, mc(X(0), X(72), 160, 'perro: 72 m', YA, 12) + mc(X(64), X(100), 184, '36 m', YA, 12)) + capa(4, raya(`M${X(72)} 120V166M${X(100)} 120V190`, GU, 1.8) + mc(X(72), X(100), 146, '28 m', V2, 12)); });

  const plano = (x, y, w, h, nx, ny) => D(`M${x} ${y + 6}V${y - h}M${x - 6} ${y}H${x + w}`, 0, '#8FA3D9', 2.2) + D(`M${x - 4} ${y - h + 2}l4 -7l4 7ZM${x + w - 2} ${y - 4}l7 4l-7 4Z`, '#8FA3D9') + tx(x + 8, y - h + 4, ny, 12, GR, 'start') + tx(x + w + 4, y + 17, nx, 12, GR, 'end');
  ej('ejpendiente', 'La pendiente es la velocidad', () => { const X = t => 62 + 44 * t, Y = x => 172 - 5 * x; return plano(62, 172, 226, 146, 't (s)', 'x (m)') + D(`M${X(0)} ${Y(6)}L${X(4)} ${Y(26)}`, 0, AZ, 4.8) + C(X(0), Y(6), 4, AM) + C(X(4), Y(26), 4, AM) + tx(48, Y(6) + 5, '6', 13) + tx(46, Y(26) + 5, '26', 13) + tx(X(4), 189, '4', 13) + raya(`M${X(4)} 172V${Y(26)}H62`, GU, 1.6) + mueve(C(0, 0, 5, '#fff', st(OS, 2)), q => [X(4 * q), Y(6 + 20 * q)], 4, 6, .5) +
    capa(1, D(`M${X(4)} ${Y(6)}V${Y(26)}`, 0, CE, 4) + pas(X(4) + 32, Y(16), '20 m', CE)) + capa(2, D(`M${X(0)} ${Y(6)}H${X(4)}`, 0, YA, 4) + pas(X(2), Y(6) + 14, '4 s', YA)) + capa(3, arco(X(0), Y(6), 36, 0, 29.6, V2) + pas(124, 54, 'v = 5 m/s', V2, 14)); });

  ej('ejcruce', 'Dos rectas que se cruzan', () => { const X = t => 58 + 30 * t, Y = x => 176 - 1.7 * x; return plano(58, 176, 236, 150, 't (s)', 'x (m)') + D(`M${X(0)} ${Y(20)}L${X(7.4)} ${Y(57)}`, 0, AM, 4.6) + D(`M${X(0)} ${Y(80)}L${X(7.4)} ${Y(6)}`, 0, RO, 4.6) + tx(42, Y(20) + 5, '20', 13) + tx(42, Y(80) + 5, '80', 13) + tx(X(7.4) + 12, Y(57) + 4, 'A', 15, AM) + tx(X(7.4) + 12, Y(6) + 4, 'B', 15, RO) + mueve(C(0, 0, 5, AM, st(OS, 2)), q => [X(7 * q), Y(20 + 35 * q)], 4, 6, .2) + mueve(C(0, 0, 5, RO, st(OS, 2)), q => [X(7 * q), Y(80 - 70 * q)], 4, 6, .2) +
    capa(1, late(C(X(4), Y(40), 9, 'none', st(CE, 3))) + pas(X(4) + 26, 40, 'xA = xB', CE)) + capa(2, raya(`M${X(4)} ${Y(40)}V176`, YA, 2.4) + pas(X(4), 190, '4 s', YA)) + capa(3, raya(`M${X(4)} ${Y(40)}H58`, V2, 2.4) + pas(30, Y(40), '40 m', V2, 12)); });

  ej('ejtrapecio', 'Pendiente y área en la gráfica velocidad-tiempo', () => { const X = t => 58 + 34 * t, Y = v => 172 - 7.6 * v; return plano(58, 172, 236, 144, 't (s)', 'v (m/s)') + D(`M${X(0)} ${Y(4)}L${X(6)} ${Y(16)}`, 0, AZ, 4.8) + tx(44, Y(4) + 5, '4', 13) + tx(42, Y(16) + 5, '16', 13) + tx(X(6), 189, '6', 13) + raya(`M${X(6)} 172V${Y(16)}H58`, GU, 1.6) + mueve(C(0, 0, 5, AM, st(OS, 2)), q => [X(6 * q), Y(4 + 12 * q)], 4, 6, .4) +
    capa(1, D(`M${X(0)} ${Y(4)}H${X(6)}V${Y(16)}`, 0, CE, 3) + pas(X(6) + 26, Y(10), '12', CE) + pas(X(4.7), Y(4), '6 s', CE)) + capa(2, D(`M${X(0)} 172V${Y(4)}L${X(6)} ${Y(16)}V172Z`, YA, 0, 0, ' opacity=".28"') + pas(X(1.8), 158, 'área', YA, 12)) + capa(3, pas(150, 194, '2 m/s² y 60 m', V2, 14)); });

  ej('ejregresa', 'Se detiene y regresa', () => { const X = t => 64 + 52 * t, Y = v => 128 - 14 * v; return D('M64 186V30M54 128H300', 0, '#8FA3D9', 2.2) + tx(74, 34, 'v (m/s)', 12, GR, 'start') + tx(306, 120, 't (s)', 12, GR, 'end') + D(`M${X(0)} ${Y(6)}L${X(4)} ${Y(-2)}`, 0, AZ, 4.8) + tx(48, Y(6) + 5, '6', 13) + tx(46, Y(-2) + 5, '−2', 13) + raya(`M64 ${Y(-2)}H${X(4)}V128`, GU, 1.6) + tx(X(4), 120, '4', 13) + mueve(C(0, 0, 5, AM, st(OS, 2)), q => [X(4 * q), Y(6 - 8 * q)], 5, 6, .4) +
    capa(1, late(C(X(3), 128, 7, 'none', st(CE, 3))) + pas(X(3) + 4, 104, '3 s', CE)) + capa(2, D(`M64 128V${Y(6)}L${X(3)} 128Z`, VE, 0, 0, ' opacity=".32"') + pas(X(.8), 106, '9 m', YA)) + capa(3, D(`M${X(3)} 128H${X(4)}V${Y(-2)}Z`, RO, 0, 0, ' opacity=".4"') + pas(X(4) + 26, 146, '1 m', YA)) + capa(4, pas(214, 40, 'd = 8 m', V2) + pas(214, 66, 'e = 10 m', V2)); });
});
