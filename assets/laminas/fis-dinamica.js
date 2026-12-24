/* Láminas de Física · Dinámica y gravitación (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, suelo, techo, pasto, bola, bloque, auto, gente, polea, cuerda, mueve, gira, hoja, celda, f1 } = K;
  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);

  LAM.segundaley = function (N, _h, k) {
    const w = 160, h = 130, a = [1, 2, .5][k]; let s = panel(w, h, '#22306B') + malla(w, h, 16) + suelo(6, 154, 92);
    s += mueve((k === 2 ? bloque(0, 91, 30, 24, 'ma', 'm', 13) + bloque(0, 65, 30, 24, 'ma', 'm', 13) : bloque(0, 91, 30, 24, 'ma', 'm', 13)) + F(33, 79, k === 1 ? 78 : 56, 79, AM, 5) + (k === 1 ? '' : ''), q => [8 + 46 * a * q * q * (k === 1 ? .7 : 1), 0], 3, 24, .35);
    s += pil(36, 20, k === 1 ? '2F' : 'F', AM, 13) + pil(80, 114, k === 0 ? 'a' : k === 1 ? '2a' : 'a/2', RO, 14) + F(104, 114, 104 + 16 * a + 8, 114, RO, 5) + pil(118, 20, k === 2 ? '2m' : 'm', NA, 13);
    return celda(s, w, h, N[k]);
  };
  LAM.segundaley.rejilla = 3;

  LAM.ascensor = function (N, _h, k) {
    const w = 160, h = 200, c = [NA, AZ, VE, RJ][k], kg = ['72', '60', '48', '0'][k]; let s = panel(w, h, '#1C2350', '#0E1130') + D('M22 0V200M138 0V200', 0, '#3B4580', 5) + raya('M30 0V200M130 0V200', '#3B4580', 2, '10 10');
    const cab = (k < 3 ? D('M80 -60V0', 0, '#C9D3F5', 3) : D('M80 -10q6 -8 -2 -14q-6 -6 4 -12', 0, '#C9D3F5', 3)) + R(40, 0, 80, 116, 6, '#4A5696', st('#C9D3F5', 3)) + R(46, 6, 68, 104, 4, '#DDE6FF') + R(58, 100, 44, 9, 2, '#2B3352', st(OS, 1.4)) + G(`translate(80 ${k === 3 ? 95 : 100})`, gente(0, 0, k === 3 ? .82 : .92, AZ, k === 3 ? 'a' : '')) + pil(80, 20, kg + ' kg', c, 11);
    s += mueve(cab, q => [0, [58 - 18 * q * q, 50 - 0 * q, 38 + 18 * q * q, 34 + 40 * q * q][k]], 2.6, 16, .3);
    s += (k === 0 ? F(18, 120, 18, 70, RO, 5) : k === 1 ? '' : F(18, 70, 18, k === 3 ? 140 : 114, RO, 5)) + V(18, k === 0 ? 62 : 58, 'a', k === 1 ? 'transparent' : RO, 15) + (k === 1 ? pil(80, 184, 'a = 0', RO, 12) : '') + D('M0 0', 0, OS, 1);
    return celda(s, w, h, N[k]);
  };
  LAM.ascensor.rejilla = 4;

  LAM.sistemas = function (N, _h, k) {
    const w = 160, h = 150, t = 3; let s = panel(w, h, ['#22306B', '#23492F', '#4A2350'][k]) + malla(w, h, 16);
    if (k === 0) s += suelo(6, 154, 110) + mueve(F(0, 88, 28, 88, AM, 5) + bloque(32, 109, 38, 40, 'na', 'm_1', 15) + bloque(70, 109, 28, 30, 'az', 'm_2', 14), q => [6 + 40 * q * q, 0], t, 24, .2) + V(18, 66, 'F', AM, 15) + F(104, 34, 138, 34, RO, 4.5) + V(92, 40, 'a', RO, 14);
    if (k === 1) s += techo(40, 120, 14) + D('M80 14V38', 0, '#C9D3F5', 4) + `<defs><clipPath id="fdA"><rect x="0" y="40" width="160" height="110"/></clipPath></defs><g clip-path="url(#fdA)">${mueve(cuerda('M58 -60V34') + bloque(-20 + 60, 74, 36, 40, 'na', 'm_1', 15), q => [0, 6 + 36 * q * q], t, 24, .3)}${mueve(cuerda('M102 -60V34') + bloque(90, 62, 24, 28, 'az', 'm_2', 13), q => [0, 46 - 36 * q * q], t, 24, .3)}</g>` + polea(80, 40, 22, '0 80 40;-95 80 40') + F(22, 66, 22, 104, RO, 4.5) + F(140, 104, 140, 66, RO, 4.5) + V(22, 56, 'a', RO, 13) + V(140, 122, 'a', RO, 13);
    if (k === 2) s += D('M4 72H112V84H4Z', '#8A5A2E', '#3A1F08', 2) + D('M20 84V148M96 84V148', 0, '#5A3310', 7) + `<g>${mueve(bloque(0, 71, 34, 28, 'na', 'm_1', 14) + cuerda('M36 56H90'), q => [6 + 30 * q * q, 0], t, 24, .2)}</g>` + `<defs><clipPath id="fdB"><rect x="100" y="66" width="60" height="90"/></clipPath></defs><g clip-path="url(#fdB)">${mueve(cuerda('M132 -40V26') + bloque(118, 54, 26, 26, 'az', 'm_2', 13), q => [0, 44 + 30 * q * q], t, 24, .2)}</g>` + D('M100 78L122 66', 0, '#C9D3F5', 4) + polea(122, 66, 11, '0 122 66;160 122 66') + F(40, 26, 74, 26, RO, 4.5) + V(28, 32, 'a', RO, 14);
    return celda(s, w, h, N[k]);
  };
  LAM.sistemas.rejilla = 3;

  LAM.planodin = function (N, _h, k) {
    const w = 210, h = 150, a = 30, y = 132, x = 16, b = 180, L0 = 178; let s = panel(w, h, k ? '#4A2350' : '#22306B') + malla(w, h, 18) + D(`M${x} ${y}H${x + b}V${f1(y - b * Math.tan(a * Math.PI / 180))}Z`, '#3B4C8F', '#C9D3F5', 3);
    if (k) s += G(`translate(${x} ${y}) rotate(${-a})`, D(Array.from({ length: 20 }, (_, i) => `M${4 + i * 10} -1l5 -4l5 4`).join(''), 0, '#FFB9D8', 1.8));
    s += G(`translate(${x} ${y}) rotate(${-a})`, mueve(bloque(-18, k ? -4 : -1, 36, 26, k ? 'na' : 'az', 'm', 14) + F(-20, -16, -58, -16, RO, 5) + (k ? F(20, -10, 44, -10, RJ, 5) : ''), q => [L0 - (k ? 58 : 100) * q * q, 0], 2.8, 24, .5));
    s += arco(x, y, 34, 0, a, AM) + M(x + 46, y - 7, 'θ', 14, AM) + pil(62, 24, k ? 'baja más lento' : 'sin fricción', k ? RJ : VE, 12) + V(30, 66, 'a', RO, 15) + (k ? V(180, 30, 'f', RJ, 15) : '');
    return celda(s, w, h, N[k]);
  };
  LAM.planodin.rejilla = 2;

  LAM.centripeta = function (N, _h, k) {
    const w = 160, h = 130; let s;
    if (k === 0) s = panel(w, h, '#2F7A3C', '#14431F') + D('M-10 118A92 92 0 0 1 170 118', 0, '#2B3048', 34) + D('M-10 118A92 92 0 0 1 170 118', 0, '#FFE48A', 2, ' stroke-dasharray="10 9"') + G('translate(80 34)', R(-19, -11, 38, 22, 7, '#FF5A4F', st(OS, 2)) + R(-6, -8, 14, 16, 3, '#CDEFFF', st(OS, 1.2)) + R(-15, -14, 9, 4, 1, OS) + R(7, -14, 9, 4, 1, OS) + R(-15, 10, 9, 4, 1, OS) + R(7, 10, 9, 4, 1, OS)) + F(80, 48, 80, 92, RJ, 5) + V(98, 88, 'f', RJ, 15) + F(100, 34, 134, 34, AZ, 4.5) + V(146, 52, 'v', AZ, 14) + C(80, 118, 4, '#fff');
    if (k === 1) s = panel(w, h, '#1C4560') + malla(w, h, 16) + C(80, 72, 46, 'none', st('#8FA3D9', 2, ' stroke-dasharray="5 5"')) + gira(D('M80 72V34', 0, '#F0D9A8', 2.6) + D('M70 16H90L87 36H73Z', '#2E9BDC', OS, 2) + D('M71 24H89L87 36H73Z', '#9FD8FF'), 80, 72, 3.2) + C(80, 72, 5, '#E8B48A', st(OS, 2)) + F(40, 20, 40, 54, VE, 4.5) + V(24, 46, 'P', VE, 14) + F(120, 20, 120, 46, NA, 4.5) + V(136, 42, 'T', NA, 14);
    if (k === 2) s = panel(w, h, '#2C5C9E', '#173566') + D('M0 112Q80 26 160 112V130H0Z', '#5B688F', '#C9D3F5', 3) + D('M26 130Q80 62 134 130Z', '#2E8FD0') + auto(80, 68, .62, 'rj', .7) + F(66, 56, 66, 112, VE, 5) + F(94, 44, 94, 14, MO, 5) + V(48, 106, 'P', VE, 14) + V(112, 26, 'N', MO, 14);
    if (k === 3) s = panel(w, h, '#2C5C9E', '#173566') + D('M0 40Q80 144 160 40V130H0Z', '#2E7A34', '#7BE03A', 3) + auto(80, 91, .62, 'az', .7) + F(66, 82, 66, 116, VE, 5) + F(94, 64, 94, 12, MO, 5) + V(48, 116, 'P', VE, 14) + V(112, 26, 'N', MO, 14);
    return celda(s, w, h, N[k]);
  };
  LAM.centripeta.rejilla = 4;

  LAM.gravita = function (N) {
    const X = 118, Y = 118, tierra = r => C(X, Y, r, '#1C7FD0', st('#0E3F66', 2.4)) + D(`M${X - 30} ${Y - 26}q14 -16 30 -8q10 8 -2 16q2 14 -12 16q-20 -2 -16 -24ZM${X + 10} ${Y + 4}q18 -6 22 8q-4 18 -16 20q-10 -12 -6 -28ZM${X - 22} ${Y + 26}q10 -2 12 8q-8 8 -12 -8Z`, '#5DB82A', '#22560C', 1.4) + E(X - 18, Y - 26, 16, 8, '#fff', ' opacity=".25"'), luna = (x, y, r) => C(x, y, r, '#D5DCEC', st('#6A7698', 2)) + C(x - r * .3, y - r * .2, r * .22, '#A9B4D6') + C(x + r * .3, y + r * .3, r * .16, '#A9B4D6');
    let s = panel(440, 380, '#14183C', '#080A1C') + Array.from({ length: 46 }, (_, i) => C(i * 97 % 437, i * 61 % 377, i % 3 * .5 + .7, '#fff', ' opacity=".7"')).join('');
    s += tierra(48) + luna(338, 118, 22) + F(168, 118, 226, 118, AM, 6) + F(314, 118, 256, 118, AM, 6) + V(196, 102, 'F', AM, 17) + V(286, 102, 'F', AM, 17) + raya('M118 118V188M338 118V188', '#fff', 1.6) + cota(118, 182, 338, 182, '') + pil(228, 182, 'd', AZ, 15, 28) + M(118, 60, 'm_1', 16) + M(338, 84, 'm_2', 16);
    s += D('M20 214H420', 0, '#2B3368', 2) + [[40, 100, 'F', 5.5], [260, 150, 'F/4', 2.6]].map((q, i) => bola(q[0], 290, 14, 'na') + bola(q[0] + q[1], 290, 14, 'az') + F(q[0] + 16, 290, q[0] + 16 + (i ? 14 : 32), 290, AM, q[3]) + F(q[0] + q[1] - 16, 290, q[0] + q[1] - 16 - (i ? 14 : 32), 290, AM, q[3]) + cota(q[0], 322, q[0] + q[1], 322, '') + pil(q[0] + q[1] / 2, 322, i ? '2d' : 'd', AZ, 13) + pil(q[0] + q[1] / 2, 258, q[2], AM, 14)).join('');
    s += '<g>' + E(X, Y, 92, 78, 'none', st('#8FA3D9', 1.6, ' stroke-dasharray="4 6"')) + mueve(R(-7, -5, 14, 10, 2, '#FFE48A', st(OS, 1.6)) + R(-20, -4, 11, 8, 1, '#2E9BDC', st(OS, 1.2)) + R(9, -4, 11, 8, 1, '#2E9BDC', st(OS, 1.2)), q => [X + 92 * Math.cos(q * 2 * Math.PI + 2.4), Y - 78 * Math.sin(q * 2 * Math.PI + 2.4)], 7, 32) + '</g>';
    s += L(N, 0, 236, 30, 212, 118) + L(N, 1, 346, 212, 300, 182) + L(N, 2, 330, 358, 378, 322) + L(N, 3, 66, 224, 74, 187);
    return hoja(s, 380, 'Gravitación universal');
  };
});
