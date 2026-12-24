/* Láminas de Física · Estática (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, suelo, techo, bola, bloque, gente, muelle, polea, cuerda, mueve, gira, varia, ejes, hoja, celda, f1 } = K;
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
    const w = 160, h = 170, t = 4; let s = panel(w, h, ['#22306B', '#23492F', '#4A2350'][k]) + techo(16, 144, 18);
    const va = (hh, d) => mueve(hh, q => [0, d * Math.sin(q * Math.PI)], t, 16), pesa = (x, y) => bloque(x - 16, y + 28, 32, 28, 'am', 'P', 14);
    if (k === 0) s += D('M80 18V44', 0, '#C9D3F5', 4) + cuerda('M60 52V120M100 52V104') + polea(80, 50, 20, '0 80 50;-60 80 50;0 80 50') + va(pesa(60, 112), -14) + va(F(100, 96, 100, 140, RO, 5) + V(120, 128, 'F', RO, 15), 14);
    if (k === 1) s += cuerda('M56 18V96M96 96V40') + va(polea(76, 92, 20) + D('M76 92V122', 0, '#C9D3F5', 4) + pesa(76, 120) + F(96, 74, 96, 34, RO, 5) + V(118, 46, 'F', RO, 15) + F(56, 84, 56, 56, NA, 4), -10);
    if (k === 2) s += R(42, 24, 62, 9, 3, '#C9D3F5', st('#2B3352')) + D('M73 18V24', 0, '#C9D3F5', 4) + cuerda('M46 40V100M66 40V100M80 40V100M100 40V100M112 42L132 92') + polea(56, 40, 10) + polea(90, 40, 10) + D('M100 36Q110 34 112 42', 0, '#F0D9A8', 2.6) + va(polea(56, 100, 10) + polea(90, 100, 10) + R(42, 108, 62, 9, 3, '#C9D3F5', st('#2B3352')) + pesa(73, 122), -8) + va(F(127, 80, 139, 112, RO, 5), 6) + V(140, 140, 'F', RO, 15) + [46, 66, 80, 100].map((x, i) => C(x, 70, 7, '#0A0D20', st(AM, 1.4)) + T(x, 74, i + 1, 10, AM)).join('');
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
    return hoja(panel(440, 226) + malla(440, 226, 20) + p(22, 25, 'quieto', VE) + p(240, 37, 'a punto de resbalar', NA, 1) + pil(120, 34, 'μ_s = tan 37° = 3/4', AM, 14, 158), 226, 'Ángulo en que empieza a resbalar');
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
});
