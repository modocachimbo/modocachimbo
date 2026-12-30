/* Láminas de Física · Estática (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, suelo, techo, bola, bloque, gente, muelle, polea, cuerda, mueve, gira, varia, ejes, hoja, celda, f1, pizarra, late, auto, GU, tt, sombra, med, medv, ej, mc, mcv, capa, pas, tx, CE, YA, V2 } = K.fina;
  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);
  // plano inclinado: (x, y) = vértice de abajo a la izquierda, b = base, a = ángulo; h = lo que va sobre el plano, a la distancia l del vértice
  const plano = (x, y, b, a, l, h) => D(`M${x} ${y}H${x + b}V${f1(y - b * Math.tan(a * Math.PI / 180))}Z`, '#3B4C8F', '#C9D3F5', 3) + G(`translate(${f1(x + l * cs(a))} ${f1(y - l * sn(a))}) rotate(${-a})`, h);
  const caja = (x, y, w, s) => bloque(x, y, w, w * .8, 'ma', s);

  LAM.fuerzasdcl = function (N, _h, k) {
    const w = 160, h = 120; let s = panel(w, h, ['#22306B', '#23492F', '#4A2350', '#4A3416', '#1C4560', '#33276B'][k]) + malla(w, h, 16);
    if (k === 0) s += suelo(20, 140, 78) + caja(58, 77, 40) + F(78, 60, 78, 110, VE, 5) + V(98, 110, 'P', VE, 15);
    if (k === 1) s += suelo(20, 140, 100) + caja(58, 99, 40) + F(78, 96, 78, 22, MO, 5) + V(98, 40, 'N', MO, 15);
    if (k === 2) s += techo(30, 130, 18) + cuerda('M80 18V74') + bola(80, 88, 17, 'az') + F(80, 72, 80, 34, NA, 5) + V(100, 52, 'T', NA, 15);
    if (k === 3) s += suelo(10, 150, 92) + caja(62, 91, 40) + F(20, 74, 58, 74, AZ, 5) + F(80, 100, 40, 100, RJ, 5) + V(28, 60, 'F', AZ, 15) + V(96, 114, 'f', RJ, 14);
    if (k === 4) s += R(8, 34, 10, 62, 2, '#5B688F', st('#2B3352')) + suelo(8, 150, 92) + mueve('', () => [0, 0]) + muelle(18, 74, 88, 74, 7, 9) + caja(88, 91, 36) + F(104, 50, 62, 50, RO, 5) + V(120, 52, 'F', RO, 15);
    if (k === 5) s += R(8, 24, 12, 74, 2, '#5B688F', st('#2B3352')) + D('M20 62H140', 0, '#5A3310', 14) + D('M20 62H140', 0, '#E9BE86', 10) + cuerda('M134 58L70 6') + C(24, 62, 8, '#D5DCEC', st(OS, 2)) + C(24, 62, 3, OS) + F(24, 62, 66, 36, RO, 5) + V(48, 32, 'R', RO, 15);
    return celda(s, w, h, N[k]);
  };
  LAM.fuerzasdcl.rejilla = 3;

  LAM.hooke = function () {
    const X = [80, 220, 360], y = [92, 124, 156]; let s = panel(440, 240) + malla(440, 240, 20) + techo(30, 410, 24);
    s += X.map((x, i) => muelle(x, 24, x, y[i], 8, 12) + (i ? bloque(x - (i === 2 ? 20 : 15), y[i] + (i === 2 ? 34 : 26), i === 2 ? 34 : 26, i === 2 ? 34 : 26, 'am', i + 'P', 13) : '')).join('') + raya('M40 92H410', '#fff', 1.8) + cota(258, 92, 258, 124, 'x', 13, 5, AM) + cota(402, 92, 402, 156, '2x', 16, 5, AM) + raya('M232 124H264M372 156H408', AM, 1.6);
    s += pil(80, 222, 'sin peso', GR, 13) + pil(220, 222, 'peso P', AZ, 13) + pil(360, 222, 'peso 2P', RO, 13);
    return hoja(s, 240, 'Ley de Hooke: doble fuerza, doble deformación');
  };

  LAM.dclplano = function (N) {
    const a = 30, x = 40, y = 290, b = 370, l = 230, cx = x + l * cs(a) - 20 * sn(a), cy = y - l * sn(a) - 20 * cs(a), P = 120;
    let s = panel(440, 340) + malla(440, 340, 20) + plano(x, y, b, a, l, bloque(-27, 0, 54, 40, 'ma')) + arco(x, y, 56, 0, a, AM, 'θ', 14);
    s += raya(`M${f1(cx - P * sn(a) * cs(a))} ${f1(cy + P * sn(a) * sn(a))}L${f1(cx)} ${f1(cy + P)}L${f1(cx + P * cs(a) * sn(a))} ${f1(cy + P * cs(a) * cs(a))}`, '#fff', 1.6);
    s += F(cx, cy, cx - P * sn(a) * cs(a), cy + P * sn(a) * sn(a), AZ, 4.5) + F(cx, cy, cx + P * cs(a) * sn(a), cy + P * cs(a) * cs(a), NA, 4.5) + F(cx, cy, cx, cy + P, VE, 6) + F(cx, cy, cx - 104 * sn(a), cy - 104 * cs(a), MO, 6) + F(cx + 27 * cs(a) - 10 * sn(a) * 0, cy - 27 * sn(a) + 0, cx + 84 * cs(a), cy - 84 * sn(a), RJ, 6) + C(f1(cx), f1(cy), 5, '#fff', st(OS, 2));
    s += V(cx + 14, cy + P + 4, 'P', VE, 17) + V(cx - 90, cy - 72, 'N', MO, 17) + V(cx + 60, cy - 54, 'f', RJ, 17);
    s += L(N, 0, 112, 322, cx, cy + P * .8) + L(N, 1, 90, 40, cx - 90 * sn(a), cy - 90 * cs(a)) + L(N, 2, 366, 46, cx + 78 * cs(a), cy - 78 * sn(a)) + L(N, 3, 112, 216, cx - 44 * cs(a), cy + 44 * sn(a)) + L(N, 4, 322, 322, cx + 94 * sn(a), cy + 94 * cs(a));
    return hoja(s, 340, 'Fuerzas sobre un bloque en un plano inclinado');
  };

  LAM.semaforo = function (N) {
    const O = [150, 108], k = .92; let s = panel(440, 400) + malla(440, 400, 20) + techo(30, 260, 34);
    s += cuerda(`M${O}L${f1(150 - 74 / Math.tan(37 * Math.PI / 180))} 34`) + cuerda(`M${O}L${f1(150 + 74 / Math.tan(53 * Math.PI / 180))} 34`) + cuerda(`M${O}V128`) + arco(52, 34, 26, -37, 0, AM) + arco(206, 34, 22, 180, 233, AM) + T(92, 52, '37°', 12, AM) + T(174, 52, '53°', 12, AM);
    s += R(133, 128, 34, 76, 8, '#2B3352', st(OS, 2.4)) + [['#FF5A4F', 142], ['#FFD21A', 165], ['#7BE03A', 188]].map((q, i) => `<g>${C(150, q[1], 9, q[0], st(OS, 1.6))}${varia('opacity', [0, 1, 2].map(j => i === j ? 1 : .25).concat(i ? .25 : 1), 4.5)}</g>`).join('');
    const Q = [340, 116]; s += F(...Q, Q[0], Q[1] + 100 * k, VE, 6) + F(...Q, Q[0] - 60 * k * cs(37), Q[1] - 60 * k * sn(37), RO, 6) + F(...Q, Q[0] + 80 * k * cs(53), Q[1] - 80 * k * sn(53), AZ, 6) + C(...Q, 6, '#fff', st(OS, 2)) + M(282, 70, 'T_1', 16, RO) + M(404, 72, 'T_2', 16, AZ) + T(378, 196, '100 N', 14, VE);
    const A = [200, 252], B = [200, 352], Z = [200 - 48 * 1, 352 - 36]; s += D('M20 230H420', 0, '#3B4580', 2) + F(...A, ...B, VE, 6) + F(...B, 200 - 60 * cs(37), 352 - 60 * sn(37), RO, 6) + F(200 - 60 * cs(37), 352 - 60 * sn(37), ...A, AZ, 6) + T(228, 306, '100 N', 14, VE) + T(136, 340, '60 N', 14, RO) + T(142, 282, '80 N', 14, AZ);
    s += mueve(C(0, 0, 7, '#fff', st(OS, 2)), q => { const p = [A, B, [152, 316], A], i = Math.min(2, Math.floor(q * 3)), z = q * 3 - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * z, p[i][1] + (p[i + 1][1] - p[i][1]) * z]; }, 4.5, 30);
    s += pil(340, 268, 'T_1 cos 37° = T_2 cos 53°', AM, 13, 172) + pil(340, 300, '60 · 4/5 = 80 · 3/5', AM, 13, 150) + pil(340, 332, '48 N = 48 N', VE, 13, 100);
    s += L(N, 0, 62, 180, 134, 160) + L(N, 1, 270, 212, 338, 170) + L(N, 2, 118, 384, 188, 345) + L(N, 3, 340, 378, 340, 344);
    return hoja(s, 400, 'Un semáforo en equilibrio');
  };

  LAM.lamyfig = function () {
    const O = [220, 124], q = [[150, 74, AZ, 'F_1'], [35, 84, RO, 'F_2'], [270, 80, AM, 'F_3']]; let s = panel(440, 230) + malla(440, 230, 20);
    s += arco(...O, 30, -90, 35, AZ) + arco(...O, 38, 150, 270, RO) + arco(...O, 24, 35, 150, AM) + M(262, 146, 'α', 17, AZ) + M(168, 146, 'β', 17, RO) + M(218, 90, 'γ', 17, AM);
    s += q.map(p => F(...O, O[0] + p[1] * cs(p[0]), O[1] - p[1] * sn(p[0]), p[2], 6)).join('') + C(...O, 7, '#fff', st(OS, 2)) + M(134, 78, 'F_1', 17, AZ) + M(306, 74, 'F_2', 17, RO) + M(244, 206, 'F_3', 17, AM) + T(354, 138, 'cada ángulo,', 13, GR) + T(354, 155, 'al frente de su fuerza', 13, GR);
    return hoja(s, 230, 'Teorema de Lamy');
  };

  LAM.poleas = function (N, _h, k) {
    const w = 160, h = 170, t = 4, on = q => Math.sin(q * Math.PI) ** 2; let s = panel(w, h) + techo(16, 144, 18);
    // bloque, cuerda y polea al mismo ritmo: gp gira lo que avanza la cuerda (grados)
    const va = (hh, d, dx) => mueve(hh, q => [(dx || 0) * on(q), d * on(q)], t, 32), gp = (x, y, r, a) => gira(polea(x, y, r), x, y, t, Array.from({ length: 33 }, (_, i) => a * on(i / 32))), pesa = (x, y) => bloque(x - 16, y + 28, 32, 28, 'am', 'P', 14);
    if (k === 0) s += D('M80 18V44', 0, '#C9D3F5', 4) + cuerda('M60 52V100M100 52V84') + gp(80, 50, 20, 40) + va(cuerda('M60 96V114') + pesa(60, 112), -14) + va(cuerda('M100 70V96') + F(100, 96, 100, 140, RO, 5) + V(120, 128, 'F', RO, 15), 14);
    if (k === 1) s += cuerda('M56 18V84') + va(cuerda('M56 76V92M96 92V66') + gp(76, 92, 20, -20) + D('M76 92V122', 0, '#C9D3F5', 4) + pesa(76, 120) + F(56, 84, 56, 56, NA, 4), -7) + va(cuerda('M96 80V66') + F(96, 74, 96, 34, RO, 5) + V(118, 46, 'F', RO, 15), -14);
    if (k === 2) s += R(42, 24, 62, 9, 3, '#C9D3F5', st('#2B3352')) + D('M73 18V24', 0, '#C9D3F5', 4) + cuerda('M46 40V100M66 40V100M80 40V100M100 40V100M112 42L132 92') + gp(56, 40, 10, 57) + gp(90, 40, 10, 115) + D('M100 36Q110 34 112 42', 0, '#F0D9A8', 2.6) + va(gp(56, 100, 10, -29) + gp(90, 100, 10, -86) + R(42, 108, 62, 9, 3, '#C9D3F5', st('#2B3352')) + pesa(73, 122), -5) + va(cuerda('M119 60L127 80') + F(127, 80, 139, 112, RO, 5) + V(114, 112, 'F', RO, 15), 18.6, 7.4) + [46, 66, 80, 100].map((x, i) => C(x, 70, 7, '#0A0D20', st(AM, 1.4)) + T(x, 74, i + 1, 10, AM)).join('');
    return celda(s, w, h, N[k]);
  };
  LAM.poleas.rejilla = 3;

  LAM.friccion = function (N) {
    const g = ejes(64, 330, 320, 126, '', 'fricción (N)'), f = q => q < .5 ? 2 * q * .95 : q < .56 ? .95 - (q - .5) / .06 * .27 : .68, t = 6;
    let s = panel(440, 380) + suelo(20, 420, 138) + D(Array.from({ length: 40 }, (_, i) => `M${22 + i * 10} 137l5 -4l5 4`).join(''), 0, '#C9D3F5', 1.6);
    const X = q => q < .52 ? 0 : 420 * (q - .52) ** 2 + 10 * (q - .52);
    s += mueve(gente(118, 137, 1, MO, 'e') + bloque(146, 137, 74, 58, 'ma', '10 kg', 14) + F(230, 104, 272, 104, AZ, 5.5) + F(196, 146, 152, 146, RJ, 5.5), q => [X(q), 0], t, 30);
    s += pil(330, 34, 'tu fuerza crece', AZ, 13) + pil(330, 62, 'la fricción se opone', RJ, 13);
    s += g.s + raya(`M${g.p(.5, .95)[0]} 330V${g.p(.5, .95)[1]}`, '#fff') + g.cur(f, 0, .5, AM, 5) + g.lin([[.5, .95], [.56, .68]], NA, 5) + g.lin([[.56, .68], [1, .68]], RJ, 5) + mueve(C(0, 0, 8, '#fff', st(OS, 2.4)), q => g.p(q, f(q)), t, 40, .25);
    s += T(376, 350, 'fuerza que aplicas (N)', 13, GR, 'end') + T(142, 350, 'quieto', 13, AM) + M(420, 246, 'f_k', 15, RJ) + M(172, 300, 'f_s', 15, AM);
    s += L(N, 0, 106, 224, 142, 270) + L(N, 1, 306, 192, 226, 211) + L(N, 2, 330, 288, 320, 246);
    return hoja(s, 380, 'Fricción estática y cinética');
  };

  LAM.planoangulo = function () {
    const p = (x, a, t, c, mv) => { const l = 118; return D(`M${x} 176H${x + 176}`, 0, '#8E98BF', 3) + G(`translate(${x + 8} 174) rotate(${-a})`, D('M0 0H172', 0, '#5A3310', 9) + D('M0 0H172', 0, '#B5793E', 6) + (mv ? mueve(bloque(-18, -4, 36, 28, 'az'), q => [l - 88 * Math.max(0, q * 1.4 - .4) ** 2, 0], 3, 24) : bloque(l - 18, -4, 36, 28, 'az'))) + arco(x + 8, 174, 40, 0, a, AM) + T(x + 64, 166, a + '°', 13, AM) + pil(x + 88, 206, t, c, 13); };
    return hoja(panel(440, 226) + malla(440, 226, 20) + p(22, 25, 'quieto', VE) + p(240, 37, 'por resbalar', NA, 1) + pil(120, 34, 'μ_s = tan 37° = 3/4', AM, 14, 158), 226, 'Ángulo en que empieza a resbalar');
  };

  LAM.momento = function (N) {
    const O = [96, 196]; let s = panel(440, 320) + malla(440, 320, 20);
    s += '<g>' + D(`M70 196a26 26 0 1 1 44 18l-8 -10h-20l-10 12a26 26 0 0 1 -6 -20Z`, '#94A2C4', OS, 2.4) + D('M112 182H360a14 14 0 0 1 0 28H112Z', '#D5DCEC', '#3A4668', 2.4) + D('M124 190H352', 0, '#fff', 3, ' opacity=".6"') + '</g>' + D(giroHex(96, 196, 17), '#F2B61E', '#8A5A00', 2.4);
    s += F(340, 196, 340, 96, AZ, 7) + V(362, 120, 'F', AZ, 20) + raya('M340 210V262M96 214V262', '#fff', 1.8) + cota(96, 254, 340, 254, '') + pil(218, 254, 'd', RO, 16, 30) + D('M340 180h-14v14', 0, '#fff', 1.8);
    s += D('M150 128A86 86 0 0 0 52 122', 0, VE, 5) + D('M62 108L50 124L68 130', 0, VE, 5);
    s += F(200, 196, 132, 196, NA, 5) + pil(214, 172, 'no hace girar', NA, 12) + T(98, 150, '+', 26, VE) + D('M392 60A34 34 0 0 1 424 96', 0, RJ, 5) + D('M412 90L424 98L432 84', 0, RJ, 5) + T(398, 100, '−', 26, RJ);
    s += L(N, 0, 88, 294, 96, 200) + L(N, 1, 292, 294, 280, 254) + L(N, 2, 262, 84, 338, 130) + L(N, 3, 84, 32, 104, 114) + L(N, 4, 372, 32, 396, 62);
    return hoja(s, 320, 'Momento de una fuerza');
  };
  function giroHex(x, y, r) { return 'M' + [0, 60, 120, 180, 240, 300].map(a => f1(x + r * cs(a)) + ' ' + f1(y + r * sn(a))).join('L') + 'Z'; }

  LAM.subibaja = function () {
    const nino = (x, k, c) => G(`translate(${x} 112) scale(${k})`, D('M-6 0Q8 -2 10 14', 0, OS, 8) + D('M-6 0Q8 -2 10 14', 0, '#3B4C8F', 5.4) + D('M-8 -26Q0 -31 8 -26L8 0H-8Z', c, OS, 2) + D('M6 -22L16 -10', 0, '#E8B48A', 4.6) + C(0, -38, 10, '#E8B48A', st(OS, 2)) + D('M-10 -39C-11 -52 11 -53 10 -39C6 -44 -4 -45 -10 -39Z', '#2A1A12'));
    let s = panel(440, 230) + malla(440, 230, 20) + suelo(20, 420, 186) + D('M220 122L196 185H244Z', '#94A2C4', '#3A4668', 2.4);
    s += gira(D('M36 118H400', 0, '#5A3310', 13) + D('M36 118H400', 0, '#E9BE86', 9) + nino(60, .95, AZ) + nino(340, 1.25, RO), 220, 118, 5, [0, 3, 0, -3, 0]) + C(220, 118, 5, '#fff', st(OS, 2)) + F(60, 128, 60, 168, VE, 5) + F(340, 128, 340, 181, VE, 5) + pil(92, 160, '300 N', VE, 12) + pil(376, 160, '400 N', VE, 12);
    s += cota(60, 208, 220, 208, '') + pil(140, 208, '2 m', AM, 13) + cota(220, 208, 340, 208, '') + pil(280, 208, '1,5 m', AM, 13) + pil(220, 28, '300 · 2 = 400 · 1,5', AM, 14, 156);
    return hoja(s, 230, 'Sube y baja en equilibrio');
  };

  LAM.palancas = function (N, _h, k) {
    const w = 160, h = 120; let s = panel(w, h, ['#22306B', '#23492F', '#4A2350'][k]) + malla(w, h, 16);
    const apo = x => D(`M${x} 74l-11 20h22Z`, '#94A2C4', '#3A4668', 2), p = [[80, 26, 134], [26, 80, 134], [26, 134, 76]][k], sube = k > 0;   // apoyo, carga, fuerza
    s += D('M14 70H146', 0, '#5A3310', 10) + D('M14 70H146', 0, '#E9BE86', 6.6) + apo(p[0]) + bloque(p[1] - 12, 65, 22, 20, 'am', 'Q', 13) + (sube ? F(p[2], 66, p[2], 24, RO, 5) : F(p[2], 26, p[2], 64, RO, 5)) + V(p[2] + (p[2] > 120 ? -16 : 16), 42, 'F', RO, 14);
    s += T(p[0], 110, 'apoyo', 11, GR) + T(p[1], k === 2 ? 92 : 92, 'carga', 11, AM) + T(p[2], 92, 'fuerza', 11, RO);
    return celda(s, w, h, N[k]);
  };
  LAM.palancas.rejilla = 3;

  const bis = (x, y) => D(`M${x - 9} ${y + 14}L${x} ${y}L${x + 9} ${y + 14}Z`, '#5B688F', '#C9D3F5', 1.8) + C(x, y, 4.5, '#D5DCEC', st(OS, 1.8));
  const viga = (x, x2, y, g) => R(x, y - (g || 5), x2 - x, 2 * (g || 5), 2, '#B5793E', st('#5A3310', 1.8));

  LAM.inercia = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h);
    if (!k) s += D('M20 78H150M34 78V118M136 78V118', 0, '#B5793E', 9) + mueve(D('M-50 0H60', 0, RO, 5) + D('M60 0q8 4 12 0', 0, RO, 5), q => [90 + 130 * Math.min(1, q * 1.8) ** 2, 73], 3, 16, .25) + D('M52 70Q54 56 70 56Q86 56 88 70Z', '#E8ECF8', '#8E9ABF', 1.8) + D('M104 70V52H120V70Z', '#CDEFFF', '#8E9ABF', 1.8) + F(162, 58, 196, 58, AM, 5) + pil(80, 26, 'se quedan', VE, 12);
    else s += suelo(0, w, 112) + mueve(R(-62, -58, 124, 50, 8, 'none', st(AZ, 4)) + [-38, 38].map(x => C(x, -4, 7, '#1B1F33', st('#8E9ABF', 2))).join('') + D('M-30 -12V-34H-14', 0, '#6E5BC8', 8), q => [92 + 18 * Math.min(1, q * 2), 112], 3, 16, .5) + mueve(G('rotate(0)', C(0, 0, 8, '#E8B48A', st(OS, 1.6)) + D('M-7 26V14Q0 6 7 14V26Z', MO, OS, 1.6)), q => { const z = Math.min(1, q * 2); return [84 + 18 * z + (q > .5 ? 22 * Math.sin((q - .5) * 2 * Math.PI) : 0), 66]; }, 3, 24, .72) + F(120, 24, 160, 24, AM, 5) + tt(92, 29, 'sigue', 13, AM);
    return celda(s, w, h, N[k]);
  };
  LAM.inercia.rejilla = 2;

  LAM.accionreac = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h);
    if (!k) s += suelo(0, w, 104) + gente(104, 104, 1.05, MO) + F(94, 110, 46, 110, RJ, 5) + F(116, 98, 166, 98, VE, 5) + tt(50, 92, 'al piso', 12, RJ) + tt(168, 84, 'al pie', 12, VE);
    else s += mueve(D('M0 -34Q14 -18 12 14H-12Q-14 -18 0 -34Z', '#E8ECF8', OS, 2) + C(0, -8, 5, AZ, st(OS, 1.6)) + D('M-12 0L-22 16H-12ZM12 0L22 16H12Z', RO, OS, 1.6) + late(D('M-7 16Q0 44 7 16Z', '#FF9F2E'), .4), q => [104, 66 - 6 * Math.sin(q * 6.28)], 2, 12) + F(70, 70, 70, 30, VE, 5) + F(138, 80, 138, 120, RJ, 5) + tt(36, 48, 'al cohete', 12, VE) + tt(174, 104, 'a los gases', 12, RJ);
    return celda(s, w, h, N[k]);
  };
  LAM.accionreac.rejilla = 2;

  LAM.resortes = function (N, _h, k) {
    const w = 210, h = 170; let s = pizarra(w, h) + techo(50, 160, 16);
    if (!k) s += muelle(105, 16, 105, 66, 6, 10, AZ) + D('M99 66H111', 0, '#C9D3F5', 4) + muelle(105, 66, 105, 122, 6, 10, RO) + bloque(88, 154, 32, 30, 'am', 'P', 14) + M(136, 48, 'k_1', 15, AZ) + M(136, 100, 'k_2', 15, RO);
    else s += muelle(78, 16, 78, 86, 7, 10, AZ) + muelle(132, 16, 132, 86, 7, 10, RO) + D('M64 88H146', 0, '#C9D3F5', 7) + D('M105 88V106', 0, '#C9D3F5', 3) + bloque(87, 138, 34, 32, 'am', 'P', 14) + M(48, 56, 'k_1', 15, AZ) + M(162, 56, 'k_2', 15, RO);
    return celda(s, w, h, N[k]);
  };
  LAM.resortes.rejilla = 2;

  LAM.dclcasos = function (N, _h, k) {
    const w = 160, h = 150; let s = pizarra(w, h);
    if (k === 0) s += techo(20, 76, 20) + cuerda('M48 20V64') + bola(48, 78, 14, 'az') + C(118, 78, 5, '#fff') + F(118, 78, 118, 34, NA, 5) + F(118, 78, 118, 122, VE, 5) + V(136, 44, 'T', NA, 14) + V(136, 122, 'P', VE, 14);
    if (k === 1) s += D('M14 16V130', 0, '#C9D3F5', 4) + cuerda('M14 22L36 80') + bola(33, 92, 17, 'az') + C(110, 82, 5, '#fff') + F(110, 82, 88, 28, NA, 5) + F(110, 82, 110, 132, VE, 5) + F(110, 82, 142, 82, MO, 5) + V(76, 36, 'T', NA, 14) + V(126, 132, 'P', VE, 14) + V(146, 72, 'N', MO, 14);
    if (k === 2) s += D('M14 16V130', 0, '#C9D3F5', 4) + viga(14, 146, 92) + cuerda('M14 24L140 88') + C(16, 92, 5, '#D5DCEC', st(OS, 1.8)) + F(80, 92, 80, 136, VE, 5) + F(140, 88, 104, 70, NA, 5) + F(16, 92, 50, 64, RO, 5) + V(94, 134, 'P', VE, 14) + V(118, 62, 'T', NA, 14) + V(62, 70, 'R', RO, 14);
    return celda(s, w, h, N[k]);
  };
  LAM.dclcasos.rejilla = 3;

  LAM.fricplano = function (N, _h, k) {
    const w = 160, h = 130, a = 30; let s = pizarra(w, h);
    const p = (h2) => plano(8, 116, 140, a, 78, h2);
    if (k === 0) s += p(bloque(-17, 0, 34, 24, 'ma') + F(20, -12, 54, -12, RJ, 5) + F(-20, -24, -48, -24, AZ, 4)) + V(134, 26, 'f', RJ, 14);
    if (k === 1) s += p(bloque(-17, 0, 34, 24, 'ma') + F(-58, -14, -20, -14, AM, 5) + F(-17, -3, -50, -3, RJ, 5)) + V(36, 70, 'F', AM, 14) + V(40, 118, 'f', RJ, 14);
    if (k === 2) s += D('M50 10V122', 0, '#C9D3F5', 4) + D('M50 20l-8 -7M50 38l-8 -7M50 56l-8 -7M50 74l-8 -7M50 92l-8 -7M50 110l-8 -7', 0, '#7E8AB8', 2) + bloque(52, 84, 34, 40, 'ma') + F(136, 64, 94, 64, AM, 5) + F(56, 44, 56, 12, RJ, 5) + F(70, 66, 70, 110, VE, 5) + V(120, 52, 'F', AM, 14) + V(74, 26, 'f', RJ, 14) + V(86, 112, 'P', VE, 14);
    return celda(s, w, h, N[k]);
  };
  LAM.fricplano.rejilla = 3;

  LAM.cupla = function () {
    const vol = (x, y, r) => gira(C(x, y, r, 'none', st('#8E9ABF', 13)) + [90, 210, 330].map(a => D(`M${x} ${y}L${f1(x + r * cs(a))} ${f1(y - r * sn(a))}`, 0, '#8E9ABF', 9)).join('') + C(x, y, 13, '#5B688F', st(OS, 2)), x, y, 5, [0, -90, 0]); let s = pizarra(440, 190);
    s += vol(120, 95, 62) + F(58, 60, 58, 124, AZ, 6) + F(182, 130, 182, 66, AZ, 6) + V(38, 100, 'F', AZ, 17) + V(204, 100, 'F', AZ, 17) + med(58, 182, 176, 'd', RO);
    s += pil(322, 46, 'resultante = 0', GR, 13) + pil(322, 84, 'pero gira', VE, 13) + pil(322, 122, 'M = F · d', AM, 15);
    return hoja(s, 190, 'Cupla: dos fuerzas iguales y opuestas que hacen girar');
  };

  LAM.vuelco = function (N, _h, k) {
    const w = 160, h = 130, g = [12, 26.57, 40][k], P = [104, 100]; let s = pizarra(w, h) + suelo(0, w, 100);
    const dx = -20, dy = -40, r = q => [dx * cs(q) - dy * sn(q), dx * sn(q) + dy * cs(q)], c = r(g);
    s += G(`translate(${P}) rotate(${g})`, R(-40, -80, 40, 80, 2, '#2E9BDC', st('#0E3F66', 2.4))) + C(P[0] + c[0], P[1] + c[1], 4.5, '#fff', st(OS, 1.8)) + F(P[0] + c[0], P[1] + c[1], P[0] + c[0], 122, [VE, AM, RJ][k], 5) + C(P[0], P[1], 4, AM, st(OS, 1.6)) + tt(26, 24, 'C. G.', 12);
    return celda(s, w, h, N[k]);
  };
  LAM.vuelco.rejilla = 3;

  // ---- ejemplos con dibujo por pasos
  ej('ejempujes', 'Tres fuerzas sobre una caja', () => suelo(0, 320, 150) + bloque(126, 149, 66, 52, 'ma') + gente(66, 150, .9, AZ, 'e') + G('translate(262 150) scale(-1 1)', gente(0, 0, .9, RO, 'e')) + F(92, 112, 124, 112, AZ, 5) + tx(104, 84, '30 N', 13, AZ) + F(236, 124, 194, 124, RO, 5) + tx(222, 84, '50 N', 13, RO) + F(196, 106, 218, 106, VE, 5) + tx(196, 66, '20 N', 13, VE) +
    capa(1, pas(86, 182, 'derecha: 50 N', CE)) + capa(2, pas(236, 182, 'izquierda: 50 N', YA)) + capa(3, pas(160, 28, 'resultante = 0', V2, 14)));

  ej('ejbalanza', 'Persona que jala una soga sobre una balanza', () => techo(60, 160, 16) + cuerda('M124 16V128') + suelo(20, 300, 188) + R(76, 176, 60, 12, 3, '#D5DCEC', st(OS, 2)) + gente(104, 176, 1.25, AZ, 'a') + F(86, 126, 86, 166, VE, 5) + tx(50, 150, '600 N', 13, VE) + tx(204, 60, 'jala con 100 N', 13, AM) + F(142, 52, 142, 86, AM, 5) +
    capa(1, F(124, 104, 124, 64, CE, 5.5) + pas(222, 96, 'soga: 100 N arriba', CE, 12)) + capa(2, F(118, 184, 118, 146, YA, 5.5) + pas(222, 128, 'N + 100 = 600', YA, 12)) + capa(3, pas(222, 164, 'marca 500 N', V2, 14)));

  ej('ejresortes', 'Dos resortes en serie', () => techo(40, 140, 14) + muelle(90, 14, 90, 78, 6, 11, AZ) + muelle(90, 78, 90, 142, 6, 11, RO) + bloque(72, 180, 36, 32, 'am', '20 N', 12) + tx(34, 50, '100 N/m', 12, AZ) + tx(34, 112, '100 N/m', 12, RO) +
    capa(1, pas(230, 22, '20 N en cada uno', CE, 12) + mcv(136, 48, 78, '0,2 m', CE, 12)) + capa(2, mcv(136, 112, 142, '0,2 m', YA, 12) + pas(236, 112, '0,2 + 0,2', YA)) + capa(3, pas(236, 156, '40 cm', V2, 15)));

  const pl2 = (a, l, h2, b) => plano(16, 180, b || 200, a, l, h2);
  ej('ejplanodcl', 'Bloque quieto en un plano de 37°', () => { const cx = 16 + 128 * cs(37) - 15 * sn(37), cy = 180 - 128 * sn(37) - 15 * cs(37); return pl2(37, 128, bloque(-20, 0, 40, 30, 'ma')) + arco(16, 180, 34, 0, 37, AM, '37°', 16) +
    capa(1, F(cx, cy, cx, cy + 62, YA, 5.5) + pas(cx + 34, cy + 62, '100 N', YA)) + capa(2, F(cx, cy, cx - 50 * sn(37) * 1.3, cy - 50 * cs(37) * 1.3, CE, 5.5) + pas(48, 40, 'N = 80 N', CE)) + capa(3, F(cx + 20 * cs(37), cy - 20 * sn(37), cx + 68 * cs(37), cy - 68 * sn(37), RO, 5.5) + pas(206, 22, 'f = 60 N', '#FF9CC6')) + capa(4, pas(274, 120, '80 y 60 N', V2)); });

  ej('ejfuerzaplano', 'Fuerza que sostiene un bloque en un plano liso', () => pl2(30, 124, bloque(-22, 0, 44, 32, 'az', '50 kg', 11) + F(26, -16, 74, -16, AM, 5.5) + capa(2, F(-24, -16, -72, -16, CE, 5.5)), 230) + tx(196, 60, 'F', 16, AM) + arco(16, 180, 36, 0, 30, AM, '30°', 16) +
    capa(1, G('translate(262 60) rotate(-30)', D('M-26 0H26M0 24V-24', 0, YA, 3)) + tx(292, 42, 'x', 14, YA) + tx(236, 34, 'y', 14, YA)) + capa(2, pas(54, 84, '250 N', CE)) + capa(3, pas(210, 200, 'F = 250 N, la mitad', V2)));

  ej('ejdoscajas', 'Dos cajas atadas en una rampa', () => pl2(30, 78, bloque(-22, 0, 44, 30, 'az', 'A', 14) + D('M29 -15H100', 0, '#F0D9A8', 3.4) + bloque(100, 0, 34, 26, 'na', 'B', 14), 260) + D('M154 100L256 41', 0, '#FF9F2E', 5, ' stroke-dasharray="3 4"') + arco(16, 180, 34, 0, 30, AM, '30°', 16) + tx(60, 88, '40 N', 13, AZ) + tx(150, 40, '20 N', 13, NA) +
    capa(1, pas(62, 30, 'juntas: 60 N', YA)) + capa(2, G('translate(16 180) rotate(-30)', F(130, 14, 78, 14, CE, 5.5)) + pas(154, 160, '30 N', CE)) + capa(3, G('translate(16 180) rotate(-30)', F(216, -13, 258, -13, RO, 5.5))) + capa(4, pas(262, 18, 'f = 30 N', V2, 14)));

  ej('ejesfera', 'Esfera sostenida en un plano de 60°', () => { const c = [96, 92]; return G('translate(24 0)', D('M20 184H140V-24Z', '#3B4C8F', '#C9D3F5', 3) + suelo(0, 190, 184) + arco(20, 184, 28, 0, 60, AM, '60°', 14) + bola(...c.map((v, i) => v - [46, 0][i]), 28, 'na') + F(-4, 92, 20, 92, AM, 5) + tx(8, 78, 'F', 15, AM)) +
    capa(1, F(74, 92, 74, 146, VE, 5) + F(74, 92, 38, 71, MO, 5) + F(236, 60, 236, 130, VE, 5) + tx(210, 100, '100 N', 13, VE) + F(236, 130, 312, 130, AM, 5) + tx(276, 148, 'F', 15, AM) + F(312, 130, 236, 60, MO, 5) + tx(290, 92, 'N', 15, MO)) + capa(2, arco(236, 60, 22, -90, -42, CE) + pas(264, 40, '60°', CE, 12)) + capa(3, pas(254, 182, 'F = 100√3 N', V2, 14)); });

  ej('ejcuadro', 'Cuadro colgado de dos cuerdas', () => C(110, 22, 4, '#C9D3F5') + cuerda('M110 22L66 98M110 22L154 98') + R(46, 98, 128, 78, 3, '#2E9BDC', st('#B5793E', 9)) + D('M52 170L90 128L118 156L138 138L168 170Z', '#7BE03A') + C(146, 120, 8, '#FFD21A') + tx(110, 198, '80 N', 14, VE) + arco(110, 22, 32, 240, 300, AM, '60°', 14) +
    capa(1, raya('M110 22V96', CE, 2) + F(66, 98, 88, 60, CE, 5) + F(154, 98, 132, 60, CE, 5) + pas(238, 40, '30° cada una', CE)) + capa(2, pas(248, 92, '2T cos 30° = 80', YA, 12)) + capa(3, pas(248, 140, 'T ≈ 46 N', V2, 14)));

  ej('ejsilla', 'Hombre que se sostiene a sí mismo', () => techo(50, 170, 14) + D('M110 14V34', 0, '#C9D3F5', 4) + cuerda('M90 40V140M130 40V104') + polea(110, 40, 20) + D('M76 178V140H128M78 160H124V184', 0, '#B5793E', 6) + C(104, 100, 10, '#E8B48A', st(OS, 1.8)) + D('M94 154V122Q104 108 114 122V154Z', AZ, OS, 2) + D('M112 122L129 104', 0, '#E8B48A', 6) + D('M98 154H124V180', 0, '#3B4C8F', 8) + tx(42, 122, '600 N', 13, AZ) + tx(42, 180, '100 N', 13, NA) +
    capa(1, `<rect x="64" y="84" width="80" height="106" rx="12" fill="none" stroke="${CE}" stroke-width="1.6" stroke-dasharray="6 4"/>` + F(104, 188, 104, 208, VE, 5) + pas(238, 160, 'pesan 700 N', CE)) + capa(2, F(90, 84, 90, 54, YA, 5.5) + F(130, 84, 130, 54, YA, 5.5) + tx(74, 70, 'T', 15, YA) + tx(148, 70, 'T', 15, YA) + pas(238, 80, '2T = 700', YA)) + capa(3, pas(238, 118, 'T = 350 N', V2, 14)));

  ej('ejmovil', 'Carga con una polea móvil', () => techo(20, 200, 14) + cuerda('M60 14V104M100 104V50M136 50V96') + D('M118 14V48', 0, '#C9D3F5', 4) + polea(118, 48, 18) + polea(80, 104, 20) + D('M80 104V138', 0, '#C9D3F5', 4) + bloque(60, 176, 40, 36, 'am', '80 N', 12) + tx(28, 108, '20 N', 13, GR) + F(136, 90, 136, 124, RO, 5.5) + tx(152, 114, 'F', 15, RO) +
    capa(1, pas(240, 156, 'bajan 100 N', CE)) + capa(2, F(60, 84, 60, 48, YA, 5.5) + F(100, 88, 100, 66, YA, 5.5) + pas(240, 90, '2F = 100', YA)) + capa(3, pas(240, 122, 'F = 50 N', V2, 14)));

  ej('ejropero', 'Fricción con 40 N y con 60 N', () => suelo(0, 320, 84) + suelo(0, 320, 178) + bloque(120, 83, 50, 40, 'ma', '10 kg', 12) + mueve(bloque(120, 177, 50, 40, 'ma', '10 kg', 12), q => [44 * q * q, 0], 3, 16, 0) + F(66, 62, 116, 62, AZ, 5.5) + tx(44, 67, '40 N', 14, AZ) + F(50, 156, 116, 156, AZ, 5.5) + tx(28, 161, '60 N', 14, AZ) +
    capa(1, pas(246, 20, 'máximo: 50 N', YA)) + capa(2, F(170, 90, 124, 90, RJ, 5.5) + pas(246, 62, 'quieto: f = 40 N', CE, 12)) + capa(3, F(170, 184, 134, 184, RJ, 5.5) + pas(258, 144, 'resbala: 30 N', CE, 12)) + capa(4, pas(160, 114, '40 N y 30 N', V2)));

  ej('ejladrillos', 'Bloque en la mesa y platillo', () => D('M20 92H196M34 92V188M178 92V188', 0, '#B5793E', 8) + bloque(60, 87, 58, 38, 'az', '3,6 kg', 12) + cuerda('M128 68H202M216 82V140') + polea(204, 80, 13) + D('M216 140L194 158H238L216 140Z', 'none', '#F0D9A8', 2.4) + D('M190 160Q216 172 242 160Z', '#D5DCEC', OS, 1.8) + tx(270, 164, '0,1 kg', 12, GR) +
    capa(1, F(112, 96, 60, 96, RJ, 5.5) + pas(86, 116, 'f = 9 N', '#FF9CC6')) + capa(2, pas(266, 60, 'quedan 8 N', YA)) + capa(3, pas(266, 92, '8 ÷ 2', CE)) + capa(4, [0, 1].map(i => [0, 1].map(k => R(198 + 18 * k, 149 - 11 * i, 17, 10, 1, '#E2572B', st(OS, 1.4))).join('')).join('') + pas(120, 24, '4 ladrillos', V2, 14)));

  ej('ejrango', 'Menor y mayor fuerza en un plano', () => { const d = (x, h2) => plano(x, 150, 130, 37, 84, bloque(-15, 0, 30, 22, 'ma') + h2); return d(12, F(18, -12, 40, -12, AM, 5) + capa(3, F(16, 7, 50, 7, RJ, 5))) + d(172, F(18, -12, 60, -12, AM, 5) + capa(4, F(-16, 7, -50, 7, RJ, 5))) + tx(52, 60, 'menor F', 13, AM) + tx(212, 60, 'mayor F', 13, AM) +
    capa(1, pas(70, 24, 'lo baja: 60 N', CE)) + capa(2, pas(232, 24, 'f máx = 40 N', '#FF9CC6')) + capa(3, pas(76, 176, '60 − 40 = 20 N', YA, 12)) + capa(4, pas(238, 176, '60 + 40 = 100 N', YA, 12)) + capa(5, pas(160, 200, 'de 20 N a 100 N', V2)); }, 216);

  ej('ejlibro', 'Libro apretado contra la pared', () => D('M80 14V196', 0, '#C9D3F5', 5) + D(Array.from({ length: 9 }, (_, i) => `M80 ${26 + i * 20}l-10 -8`).join(''), 0, '#7E8AB8', 2) + R(83, 66, 20, 76, 2, '#E23F35', st('#6E120C', 2)) + R(87, 69, 12, 70, 1, '#F4F7FF') + F(176, 104, 108, 104, AM, 5.5) + tx(152, 92, 'F', 16, AM) + F(94, 130, 94, 180, VE, 5) + tx(124, 176, '20 N', 13, VE) +
    capa(1, F(68, 104, 104, 104, CE, 5.5) + pas(38, 104, 'N = F', CE, 12)) + capa(2, F(84, 90, 84, 40, RO, 5.5) + pas(130, 40, 'f = 0,4F', '#FF9CC6')) + capa(3, pas(240, 120, '0,4F = 20', YA) + pas(240, 154, 'F = 50 N', V2, 14)));

  ej('ejtorque', 'Fuerza inclinada en una barra', () => suelo(56, 126, 186) + bis(90, 172) + R(84, 18, 12, 154, 3, '#D5DCEC', st('#3A4668', 2)) + C(90, 172, 5, AM, st(OS, 2)) + tx(68, 170, 'O', 15, AM) + F(90, 68, 56, 9, AZ, 6) + tx(28, 24, '50 N', 14, AZ) + raya('M90 68L148 168', AZ, 1.8) + arco(90, 68, 28, 90, 120, AM) + tx(68, 58, '30°', 12, AM, 'end') + mcv(34, 68, 172, '4 m', '#C9D3F5') + raya('M82 68H38', GU, 1.4) +
    capa(1, D('M90 172L135 146', 0, CE, 4) + pas(160, 184, 'd = 2 m', CE)) + capa(2, pas(250, 50, '50 × 2', YA)) + capa(3, D('M284 142A34 34 0 1 0 250 176', 0, V2, 4) + D('M242 168L251 176L242 184', 0, V2, 4) + tx(250, 148, '+', 24, V2)) + capa(4, pas(250, 82, '+100 N·m', V2, 14)));

  ej('ejbarracuerda', 'Barra con articulación y cuerda', () => { const X = m => 46 + 56 * m; return techo(236, 304, 16) + cuerda(`M${X(4)} 16V92`) + D('M40 60V130', 0, '#C9D3F5', 5) + viga(X(0), X(4), 97) + C(X(0), 97, 6, '#D5DCEC', st(OS, 2)) + cuerda(`M${X(1)} 102V124`) + bloque(X(1) - 14, 150, 28, 26, 'am', '40 N', 10) + [1, 2, 3].map(i => D(`M${X(i)} 86v6`, 0, GU, 2)).join('') +
    capa(1, late(C(X(0), 97, 12, 'none', st(CE, 4))) + pas(66, 40, 'giro', CE)) + capa(2, F(X(2), 97, X(2), 150, VE, 5.5) + pas(X(2) + 34, 146, '60 N', VE)) + capa(3, mc(X(0), X(1), 176, '1 m', YA, 12) + mc(X(0), X(2), 196, '2 m', YA, 12) + F(X(4), 90, X(4), 44, YA, 5.5)) + capa(4, pas(196, 50, 'T = 40 N', V2, 14)); });

  ej('ejescalera', 'Escalera en una pared lisa', () => { const x = 66, y = 180, X = x + 96, Y = y - 128; return suelo(10, 176, 181) + D(`M${X + 5} 20V181`, 0, '#C9D3F5', 5) + G(`translate(${x} ${y}) rotate(-53)`, D('M0 -5H160M0 5H160' + Array.from({ length: 9 }, (_, i) => `M${12 + i * 17} -5V5`).join(''), 0, '#E9BE86', 4)) + arco(x, y, 26, 0, 53, AM, '53°', 14) + F(x + 48, y - 64, x + 48, y - 20, VE, 5) + tx(x + 76, y - 24, '100 N', 12, VE) +
    capa(1, late(C(x, y, 10, 'none', st(CE, 4))) + mc(x, x + 48, 198, '1,5 m', CE, 11.5) + mcv(194, Y, y, '4 m', CE, 12)) + capa(2, F(X, Y, X - 48, Y, YA, 5.5) + pas(66, 34, 'pared: 37,5 N', YA, 12)) + capa(3, F(x - 6, y - 4, x + 34, y - 4, RO, 5.5) + pas(258, 90, 'f = Np', '#FF9CC6')) + capa(4, pas(258, 128, '37,5 N', V2, 15)); });

  ej('ejpintor', 'Pintor en el borde de un andamio', () => { const X = m => 48 + 58 * m; return suelo(0, 320, 190) + D(`M${X(1)} 128V190M${X(3)} 128V190M${X(1)} 190L${X(3)} 128M${X(1)} 128L${X(3)} 190`, 0, '#8E9ABF', 4) + viga(X(0), X(4), 122, 5) + gente(X(.75), 117, .95, AZ) + tx(X(.75) - 40, 74, '800 N', 13, AZ) + [0, 1, 2, 3].map(i => i ? '' : '').join('') +
    capa(1, late(C(X(1), 127, 9, 'none', st(CE, 4))) + pas(X(1) + 40, 180, 'giro', CE, 12)) + capa(2, F(X(2), 122, X(2), 166, VE, 5.5) + tx(X(2) + 30, 164, '200 N', 13, VE) + mc(X(1), X(2), 98, '1 m', YA, 12)) + capa(3, pas(236, 60, '800x = 200(1)', YA)) + capa(4, K.fina.cota(X(.75), 140, X(1), 140, '', 0, 0, V2) + pas(X(0) + 6, 158, 'x = 0,25 m', V2, 12)); });
});
