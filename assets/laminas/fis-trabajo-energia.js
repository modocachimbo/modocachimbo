/* Láminas de Física · Trabajo, energía y potencia (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, suelo, techo, pasto, bola, bloque, gente, muelle, polea, cuerda, mueve, gira, varia, ejes, hoja, celda, f1 } = K.fina;
  const cielo = (w, h) => panel(w, h, '#2C5C9E', '#173566');
  const barra = (x, y, h, f, c, t) => R(x, y - h, 16, h, 3, '#0A0D20', st('#8FA3D9', 1.4)) + `<rect x="${x + 2}" y="${f1(y - 2 - (h - 4) * f[0])}" width="12" height="${f1((h - 4) * f[0])}" fill="${c}">${varia('height', f.map(q => f1((h - 4) * q)), t)}${varia('y', f.map(q => f1(y - 2 - (h - 4) * q)), t)}</rect>`;

  LAM.signotrabajo = function (N, _h, k) {
    const w = 160, h = 130; let s = panel(w, h, ['#23492F', '#22306B', '#4A2350'][k]) + malla(w, h, 16) + suelo(6, 154, 94);
    if (k === 0) s += mueve(bloque(0, 93, 36, 30, 'ma') + F(38, 76, 76, 76, AM, 5), q => [8 + 34 * q, 0], 3) + V(136, 58, 'F', AM, 15);
    if (k === 1) s += mueve(bloque(0, 93, 36, 30, 'ma') + F(18, 78, 18, 32, MO, 5), q => [14 + 74 * q, 0], 3) + V(20, 40, 'N', MO, 15);
    if (k === 2) s += mueve(bloque(0, 93, 36, 30, 'ma') + F(4, 100, -36, 100, RJ, 5), q => [44 + 50 * (2 * q - q * q), 0], 3) + V(20, 84, 'f', RJ, 15);
    s += F(46, 116, 114, 116, AZ, 4) + V(130, 121, 'd', AZ, 13) + pil(80, 20, ['W > 0', 'W = 0', 'W < 0'][k], [VE, AZ, RJ][k], 14);
    return celda(s, w, h, N[k]);
  };
  LAM.signotrabajo.rejilla = 3;

  LAM.caminospeso = function () {
    const c = [['M70 64V178', q => [70, 64 + 114 * q], AZ], ['M70 64L210 178', q => [70 + 140 * q, 64 + 114 * q], VE], ['M70 64C190 40 150 120 220 110S300 130 330 178', null, RO]];
    const bz = (p, q) => { const u = 1 - q; return [0, 1].map(i => u ** 3 * p[0][i] + 3 * u * u * q * p[1][i] + 3 * u * q * q * p[2][i] + q ** 3 * p[3][i]); }, A = [[70, 64], [190, 40], [150, 120], [220, 110]], B = [[220, 110], [290, 100], [300, 130], [330, 178]];
    c[2][1] = q => q < .5 ? bz(A, q * 2) : bz(B, q * 2 - 1);
    let s = panel(440, 226) + malla(440, 226, 20) + suelo(20, 420, 190) + c.map(q => D(q[0], 0, OS, 6) + D(q[0], 0, q[2], 3, ' stroke-dasharray="8 6"')).join('') + c.map(q => mueve(bola(0, 0, 10, q[2] === AZ ? 'az' : q[2] === VE ? 've' : 'ro'), q[1], 3.4, 24, .3)).join('');
    s += raya('M80 64H396', '#fff', 1.4) + cota(384, 64, 384, 188, '') + pil(384, 126, 'h', '#fff', 14, 28) + pil(236, 28, 'por los tres caminos: W = mgh', AM, 13, 214);
    return hoja(s, 226, 'El trabajo del peso no depende del camino');
  };

  LAM.areafd = function (N) {
    const g = ejes(60, 220, 330, 144, '', 'F (N)'); let s = panel(440, 290) + malla(440, 290, 20) + g.s;
    s += g.area([[0, 0], [0, 1], [.5, 1], [.5, 0]], AZ) + g.area([[.5, 0], [.5, 1], [1, 0]], RO) + g.lin([[0, 1], [.5, 1]], AZ, 6) + g.lin([[.5, 1], [1, 0]], RO, 6) + g.guia(.5, 1, '4', '20') + T(390, 238, '8', 13) + T(50, 236, '0', 13) + T(414, 212, 'd (m)', 12, GR) + T(142, 166, '80 J', 20) + T(276, 196, '40 J', 18);
    s += g.pto(q => [q, q < .5 ? 1 : 2 - 2 * q], 4) + pil(320, 62, '80 + 40 = 120 J', AM, 14);
    s += L(N, 0, 132, 30, 130, 76) + L(N, 1, 350, 116, 316, 160) + L(N, 2, 210, 270, 210, 210);
    return hoja(s, 290, 'El área bajo la gráfica fuerza-distancia es el trabajo');
  };

  LAM.energias = function (N, _h, k) {
    const w = 160, h = 130; let s = cielo(w, h);
    if (k === 0) s += R(0, 84, 160, 46, 0, '#2B3048') + raya('M0 108H160', '#FFE48A', 2.4, '14 10') + mueve(K.auto(0, 104, .8, 'rj', .5), q => [-34 + 228 * q, 0], 3, 6, 0) + [48, 60, 72].map((y, i) => D(`M${20 + i * 8} ${y}h${26 - i * 4}`, 0, '#fff', 2.4, ' opacity=".5"')).join('') + V(120, 40, 'v', AZ, 17) + F(76, 50, 108, 50, AZ, 4.5);
    if (k === 1) s += pasto(160, 108, 130) + D('M0 108V52H64V108Z', '#8A5A2E', '#5A3310', 2.4) + D('M0 52H64', 0, VE, 4) + bola(44, 39, 12, 'na') + raya('M58 40H124', '#fff', 1.6) + cota(114, 40, 114, 106, '') + pil(114, 74, 'h', '#fff', 14, 26) + V(24, 88, 'g', RO, 14);
    if (k === 2) s += suelo(0, 160, 98) + R(6, 40, 10, 58, 2, '#5B688F', st('#2B3352')) + `<g>${[0].map(() => { const n = 9, f = q => { const l = 52 - 20 * Math.sin(q * Math.PI) ** 2, p = l / n; let d = 'M16 78'; for (let i = 0; i < n; i++) d += `l${f1(p / 4)} -9l${f1(p / 2)} 18l${f1(p / 4)} -9`; return d; }, v = Array.from({ length: 17 }, (_, i) => f(i / 16)).join(';'); return [[OS, 5.4], ['#D5DCEC', 2.8]].map(z => `<path d="${f(.5)}" fill="none" stroke="${z[0]}" stroke-width="${z[1]}" stroke-linejoin="round"><animate attributeName="d" values="${v}" dur="2.4s" repeatCount="indefinite"/></path>`).join(''); }).join('')}</g>` + mueve(bloque(68, 97, 32, 32, 'ma'), q => [-20 * Math.sin(q * Math.PI) ** 2, 0], 2.4, 16, .5) + raya('M68 30V112', '#fff', 1.6) + cota(48, 36, 68, 36, '') + M(84, 42, 'x', 15);
    return celda(s, w, h, N[k]);
  };
  LAM.energias.rejilla = 3;

  LAM.montana = function (N) {
    // carril y = f(x); el carrito va con v = √(2g·desnivel) para que el movimiento sea real
    const f = x => 176 - 82 * Math.cos((x - 50) * Math.PI / 170), X0 = 52, X1 = 388, pts = Array.from({ length: 57 }, (_, i) => 50 + i * 6), dt = [0]; let x = X0; const xs = [x];
    while (x < X1 && xs.length < 900) { const v = Math.sqrt(Math.max(.012, (f(x) - 93.6) / 164)); x += v * 1.4 / Math.sqrt(1 + (82 * Math.PI / 170 * Math.sin((x - 50) * Math.PI / 170)) ** 2) + .02; xs.push(Math.min(X1, x)); }
    const at = q => xs[Math.round(q * (xs.length - 1))], h = q => (258 - f(at(q))) / 164, n = 40, H = Array.from({ length: n + 1 }, (_, i) => Math.max(0, Math.min(1, h(i / n))));
    let s = cielo(440, 350) + pasto(440, 276, 350) + pts.filter((_, i) => i % 5 === 0).map(q => D(`M${q} ${f1(f(q))}V278`, 0, '#C9D3F5', 2, ' opacity=".6"')).join('') + D('M' + pts.map(q => q + ' ' + f1(f(q))).join('L'), 0, OS, 9) + D('M' + pts.map(q => q + ' ' + f1(f(q))).join('L'), 0, RJ, 5);
    s += mueve(R(-15, -22, 30, 15, 5, '#1CB0F6', st(OS, 2)) + C(-4, -26, 5, '#E8B48A', st(OS, 1.4)) + C(7, -26, 5, '#E8B48A', st(OS, 1.4)) + C(-8, -6, 4, '#1B1F33', st('#8E9ABF', 1.4)) + C(8, -6, 4, '#1B1F33', st('#8E9ABF', 1.4)), q => [at(q), f(at(q)) - 1], 6, n, 0);
    const col = (xx, yy, p) => R(xx, yy, 16, 44, 3, '#0A0D20', st('#fff', 1.4)) + R(xx + 2, yy + 2 + 40 * (1 - p), 12, 40 * p, 1, NA) + R(xx + 26, yy, 16, 44, 3, '#0A0D20', st('#fff', 1.4)) + R(xx + 28, yy + 2 + 40 * p, 12, 40 * (1 - p), 1, AZ) + T(xx + 8, yy + 57, 'Ep', 11, NA) + T(xx + 34, yy + 57, 'Ec', 11, AZ);
    s += col(74, 26, 1) + col(150, 78, .5) + col(200, 176, 0) + D('M50 258H390', 0, '#fff', 1.4, ' stroke-dasharray="5 5" opacity=".6"') + cota(414, 96, 414, 258, '') + pil(414, 176, 'h', '#fff', 14, 26);
    s += L(N, 0, 88, 322, 52, 98) + L(N, 1, 216, 46, 137, 178) + L(N, 2, 270, 322, 222, 258);
    return hoja(s, 350, 'Conservación de la energía en una montaña rusa');
  };

  LAM.pendulo = function () {
    const X = 150, Y = 24, l = 140, t = 3; let s = panel(440, 230) + malla(440, 230, 20) + techo(80, 220, 24) + D(`M${f1(X - l * .643)} ${f1(Y + l * .766)}A${l} ${l} 0 0 0 ${f1(X + l * .643)} ${f1(Y + l * .766)}`, 0, '#8FA3D9', 1.8, ' stroke-dasharray="5 6"');
    const a = Array.from({ length: 25 }, (_, i) => 40 * Math.cos(i / 24 * 2 * Math.PI)), hh = a.map(q => (1 - Math.cos(q * Math.PI / 180)) / (1 - Math.cos(40 * Math.PI / 180)));
    s += '<g opacity=".35">' + G(`rotate(-40 ${X} ${Y})`, bola(X, Y + l, 13, 'na')) + '</g>' + gira(D(`M${X} ${Y}V${Y + l}`, 0, '#F0D9A8', 2.6) + bola(X, Y + l, 14, 'na'), X, Y, t, a);
    s += barra(320, 170, 120, hh, NA, t) + barra(364, 170, 120, hh.map(q => 1 - q), AZ, t) + T(328, 190, 'Ep', 14, NA) + T(372, 190, 'Ec', 14, AZ) + pil(350, 28, 'Ep + Ec = constante', AM, 13) + T(60, 212, 'arriba: v = 0', 12, GR) + T(166, 212, 'abajo: v máxima', 12, GR);
    return hoja(s, 230, 'Energía en un péndulo');
  };

  LAM.potenciafig = function () {
    const gr = (x, c, dur, seg, P) => D(`M${x - 34} 188V26H${x + 34}`, 0, '#C9D3F5', 4) + `<g>${mueve(cuerda(`M${x} -130V-34`) + bloque(x - 17, 0, 32, 30, 'ma', '', 12), q => [0, 186 - 112 * Math.min(1, q * 8 / dur)], 8, 32, .2)}</g>` + polea(x, 34, 10) + pil(x, 212, seg, c, 13) + pil(x + 62, 110, P, c, 13);
    return hoja(panel(440, 236) + malla(440, 236, 20) + gr(96, AZ, 8, '8 s', '50 W') + gr(300, RO, 4, '4 s', '100 W') + R(40, 0, 340, 25, 0, '#22295C') + suelo(20, 420, 188) + pil(200, 60, 'mismo trabajo', AM, 13), 236, 'Mismo trabajo, distinta potencia');
  };

  LAM.eficiencia = function (N) {
    let s = panel(440, 280) + malla(440, 280, 20) + D('M20 96H150V176H20Z', AM, 0, 0, ' opacity=".85"') + D('M270 96H388L420 122L388 148H270Z', VE, 0, 0, ' opacity=".9"') + D('M250 150C300 160 306 190 306 214H286L318 250L350 214H332C332 176 310 150 270 150Z', RJ, 0, 0, ' opacity=".9"');
    s += R(140, 72, 140, 122, 16, '#5B688F', st(OS, 3)) + R(150, 82, 120, 102, 10, '#2B3352') + gira(C(196, 134, 26, '#C9D3F5', st(OS, 2)) + Array.from({ length: 8 }, (_, i) => G(`rotate(${i * 45} 196 134)`, R(191, 100, 10, 12, 2, '#C9D3F5', st(OS, 1.4)))).join('') + C(196, 134, 9, '#2B3352'), 196, 134, 5) + gira(C(240, 112, 15, NA, st(OS, 2)) + Array.from({ length: 6 }, (_, i) => G(`rotate(${i * 60} 240 112)`, R(236, 91, 8, 9, 2, NA, st(OS, 1.2)))).join('') + C(240, 112, 5, '#2B3352'), 240, 112, 2.8, 0, -360);
    s += T(80, 143, '100 J', 21, OS) + T(332, 129, '75 J', 21, OS) + T(310, 192, '25 J', 13) + K.flecha('M26 160H136', '#fff') + K.flecha('M284 106H386', '#fff');
    s += L(N, 0, 104, 40, 80, 100) + L(N, 1, 340, 50, 330, 100) + L(N, 2, 156, 250, 300, 226) + L(N, 3, 208, 220, 210, 190);
    return hoja(s, 280, 'Eficiencia de una máquina');
  };
});
