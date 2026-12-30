/* Láminas de Física · Trabajo, energía y potencia (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, suelo, techo, pasto, bola, bloque, gente, muelle, polea, cuerda, mueve, gira, varia, ejes, hoja, celda, f1, pizarra, late, auto, GU, tt, sombra, med, medv, tray, reloj, agua, plano: EJP, ej, mc, mcv, capa, pas, tx, CE, YA, V2 } = K.fina;
  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);
  // cae(puntos): recorre el camino con la rapidez real v = √(2g·desnivel); da el tiempo total T y el punto en cada instante
  const cae = (P, v0) => {
    const y0 = P[0][1], tt = [0]; for (let i = 1; i < P.length; i++) tt.push(tt[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) / Math.sqrt(Math.max(v0 || 1, (P[i][1] + P[i - 1][1]) / 2 - y0)));
    const T = tt[tt.length - 1];
    return { T, at: z => { if (z <= 0) return P[0]; if (z >= T) return P[P.length - 1]; let i = 1; while (tt[i] < z) i++; const u = (z - tt[i - 1]) / (tt[i] - tt[i - 1]); return [0, 1].map(j => P[i - 1][j] + (P[i][j] - P[i - 1][j]) * u); } };
  };
  const vivo = (vals, t, c, w, x) => `<path d="${vals[0]}" fill="${x ? c : 'none'}" stroke="${x ? 'none' : c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${varia('d', vals, t)}</path>`;
  // resorte echado de x a x2 que cambia de largo: xs = extremo en cada instante
  const resorte = (x, y, xs, n, a, c, t) => { const v = xs.map(z => { const p = (z - x) / n; let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += `l${(p / 4).toFixed(2)} ${-a}l${(p / 2).toFixed(2)} ${2 * a}l${(p / 4).toFixed(2)} ${-a}`; return d; }); return vivo(v, t, OS, 3) + vivo(v, t, c, 1.7); };
  // flecha echada que nace en (x, y) y cuyo largo cambia: ls = largo con signo
  const flechaviva = (x, y, ls, c, t) => { const s = ls.map(l => Math.abs(l) < 5 ? `M${x} ${y}h0` : `M${x} ${y}h${f1(l - Math.sign(l) * 5)}`), p = ls.map(l => { const k = Math.min(1, Math.abs(l) / 9), g = Math.sign(l) || 1; return `M${f1(x + l)} ${y}l${f1(-g * 8 * k)} ${f1(-4 * k)}v${f1(8 * k)}Z`; }); return vivo(s, t, c, 2.6) + vivo(p, t, c, 0, 1); };
  const gir = (x, y, r, f, t, n) => gira(polea(x, y, r), x, y, t, Array.from({ length: n + 1 }, (_, i) => f(i / n)));
  const corta = (id, x, y, w, h, s) => `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})">${s}</g>`;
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
    const c = [['M70 64V178', q => [70, 64 + 114 * q], AZ], ['M70 64L210 178', q => [70 + 140 * q, 64 + 114 * q], VE], ['M70 64C190 64 150 120 220 110S300 130 330 178', null, RO]];
    const bz = (p, q) => { const u = 1 - q; return [0, 1].map(i => u ** 3 * p[0][i] + 3 * u * u * q * p[1][i] + 3 * u * q * q * p[2][i] + q ** 3 * p[3][i]); }, A = [[70, 64], [190, 64], [150, 120], [220, 110]], B = [[220, 110], [290, 100], [300, 130], [330, 178]];
    c[2][1] = q => q < .5 ? bz(A, q * 2) : bz(B, q * 2 - 1);
    const R3 = c.map(q => cae(Array.from({ length: 241 }, (_, i) => q[1](i / 240)), 9)), TM = Math.max(...R3.map(q => q.T)) * 1.18;   // cada una con su tiempo real: la vertical llega primero
    let s = panel(440, 226) + malla(440, 226, 20) + suelo(20, 420, 190) + c.map(q => D(q[0], 0, OS, 6) + D(q[0], 0, q[2], 3, ' stroke-dasharray="8 6"')).join('') + c.map((q, i) => mueve(bola(0, 0, 10, q[2] === AZ ? 'az' : q[2] === VE ? 've' : 'ro'), z => R3[i].at(z * TM), 4.2, 60, .3)).join('');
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
    const at = q => xs[Math.round(q * (xs.length - 1))], h = q => (258 - f(at(q))) / 164, n = 60, H = Array.from({ length: n + 1 }, (_, i) => Math.max(0, Math.min(1, h(i / n))));
    let s = cielo(440, 350) + pasto(440, 276, 350) + pts.filter((_, i) => i % 5 === 0).map(q => D(`M${q} ${f1(f(q))}V278`, 0, '#C9D3F5', 2, ' opacity=".6"')).join('') + D('M' + pts.map(q => q + ' ' + f1(f(q))).join('L'), 0, OS, 9) + D('M' + pts.map(q => q + ' ' + f1(f(q))).join('L'), 0, RJ, 5);
    s += mueve(gira(R(-15, -22, 30, 15, 5, '#1CB0F6', st(OS, 2)) + C(-4, -26, 5, '#E8B48A', st(OS, 1.4)) + C(7, -26, 5, '#E8B48A', st(OS, 1.4)) + C(-8, -6, 4, '#1B1F33', st('#8E9ABF', 1.4)) + C(8, -6, 4, '#1B1F33', st('#8E9ABF', 1.4)), 0, 0, 6, Array.from({ length: n + 1 }, (_, i) => Math.atan(82 * Math.PI / 170 * sn((at(i / n) - 50) * 180 / 170)) * 180 / Math.PI)), q => [at(q), f(at(q))], 6, n, 0);
    s += barra(212, 178, 96, H, NA, 6) + barra(246, 178, 96, H.map(q => 1 - q), AZ, 6) + T(220, 196, 'Ep', 13, NA) + T(254, 196, 'Ec', 13, AZ) + D('M50 258H390', 0, '#fff', 1.4, ' stroke-dasharray="5 5" opacity=".6"') + cota(414, 96, 414, 258, '') + pil(414, 176, 'h', '#fff', 14, 26);
    s += L(N, 0, 88, 322, 52, 98) + L(N, 1, 216, 46, 137, 178) + L(N, 2, 270, 322, 222, 258);
    return hoja(s, 350, 'Conservación de la energía en una montaña rusa');
  };

  LAM.pendulo = function () {
    const X = 150, Y = 24, l = 140, t = 3; let s = panel(440, 230) + malla(440, 230, 20) + techo(80, 220, 24) + D(`M${f1(X - l * .643)} ${f1(Y + l * .766)}A${l} ${l} 0 0 0 ${f1(X + l * .643)} ${f1(Y + l * .766)}`, 0, '#8FA3D9', 1.8, ' stroke-dasharray="5 6"');
    const a = Array.from({ length: 49 }, (_, i) => 40 * Math.cos(i / 48 * 2 * Math.PI)), hh = a.map(q => (1 - Math.cos(q * Math.PI / 180)) / (1 - Math.cos(40 * Math.PI / 180)));
    s += '<g opacity=".35">' + G(`rotate(-40 ${X} ${Y})`, bola(X, Y + l, 13, 'na')) + '</g>' + gira(D(`M${X} ${Y}V${Y + l}`, 0, '#F0D9A8', 2.6) + bola(X, Y + l, 14, 'na') + flechaviva(X, Y + l, a.map((_, i) => 46 * Math.sin(i / 48 * 2 * Math.PI)), VE, t), X, Y, t, a);
    s += barra(320, 170, 120, hh, NA, t) + barra(364, 170, 120, hh.map(q => 1 - q), AZ, t) + T(328, 190, 'Ep', 14, NA) + T(372, 190, 'Ec', 14, AZ) + pil(350, 28, 'Ep + Ec = constante', AM, 13) + T(60, 212, 'arriba: v = 0', 12, GR) + T(176, 212, 'abajo: v máxima', 12, VE);
    return hoja(s, 230, 'Energía en un péndulo');
  };

  LAM.potenciafig = function () {
    // el motor recoge la cuerda por la polea: bloque, polea y tambor van al mismo ritmo
    const gr = (x, c, dur, seg, P, id) => { const f = q => Math.min(1, q * 9 / dur), H = 98, g = r => q => f(q) * H / r * 180 / Math.PI;
      return D(`M${x - 34} 188V20H${x + 34}M${x + 12} 20V34`, 0, '#C9D3F5', 4) + corta(id, x - 40, 34, 100, 156, mueve(cuerda(`M${x} -200V-26`) + bloque(x - 14, 0, 26, 28, 'ma', '', 12), q => [0, 186 - H * f(q)], 9, 72, .2)) + cuerda(`M${x + 24} 34V174`) + gir(x + 12, 34, 12, g(12), 9, 72) + R(x + 21, 163, 24, 25, 3, '#5B688F', st('#2B3352')) + gir(x + 31, 174, 7, g(7), 9, 72) + pil(x, 212, seg, c, 13) + pil(x + 66, 110, P, c, 13); };
    return hoja(panel(440, 236) + malla(440, 236, 20) + gr(96, AZ, 8, '8 s', '50 W', 'fptA') + gr(300, RO, 4, '4 s', '100 W', 'fptB') + R(40, 0, 340, 25, 0, '#22295C') + suelo(20, 420, 188) + pil(200, 60, 'mismo trabajo', AM, 13), 236, 'Mismo trabajo, distinta potencia');
  };

  LAM.eficiencia = function (N) {
    let s = panel(440, 280) + malla(440, 280, 20) + D('M20 96H150V176H20Z', AM, 0, 0, ' opacity=".85"') + D('M270 96H388L420 122L388 148H270Z', VE, 0, 0, ' opacity=".9"') + D('M250 150C300 160 306 190 306 214H286L318 250L350 214H332C332 176 310 150 270 150Z', RJ, 0, 0, ' opacity=".9"');
    s += R(140, 72, 140, 122, 16, '#5B688F', st(OS, 3)) + R(150, 82, 120, 102, 10, '#2B3352') + gira(C(196, 134, 26, '#C9D3F5', st(OS, 2)) + Array.from({ length: 8 }, (_, i) => G(`rotate(${i * 45} 196 134)`, R(191, 100, 10, 12, 2, '#C9D3F5', st(OS, 1.4)))).join('') + C(196, 134, 9, '#2B3352'), 196, 134, 5) + gira(C(240, 112, 15, NA, st(OS, 2)) + Array.from({ length: 6 }, (_, i) => G(`rotate(${i * 60} 240 112)`, R(236, 91, 8, 9, 2, NA, st(OS, 1.2)))).join('') + C(240, 112, 5, '#2B3352'), 240, 112, 3.75, 0, -360);
    s += T(80, 143, '100 J', 21, OS) + T(332, 129, '75 J', 21, OS) + T(310, 192, '25 J', 13) + K.flecha('M26 160H136', '#fff') + K.flecha('M284 106H386', '#fff');
    s += L(N, 0, 104, 40, 80, 100) + L(N, 1, 340, 50, 330, 100) + L(N, 2, 156, 262, 300, 232) + L(N, 3, 208, 220, 210, 190);
    return hoja(s, 280, 'Eficiencia de una máquina');
  };

  // ---- láminas y ejemplos nuevos
  const barras = (x, y, vals, tot) => vals.map((v, i) => R(x + i * 26, y - 50, 18, 50, 3, '#0E1330', st('#8FA0D0', 1.6), ' data-papel="#EEF2FB"') + R(x + 1 + i * 26, f1(y - 1 - 48 * v[1]), 16, f1(48 * v[1]), 2, v[2]) + tt(x + 9 + i * 26, y + 13, v[0], 10.5, v[2])).join('');

  LAM.trabajofuerzas = function (N, _h, k) {
    const w = 160, h = 130; let s = pizarra(w, h);
    if (k === 0) s += D('M14 118H146V46Z', '#26305F', '#8FA0D0', 2.4, ' data-papel="#E3E9F7"') + G('translate(14 118) rotate(-28.6)', mueve(bloque(-12, 0, 26, 20, 'az'), q => [124 - 60 * q * q, 0], 3, 14, .3)) + cota(152, 46, 152, 118, '') + M(142, 32, 'h', 15) + F(40, 44, 40, 82, VE, 5) + V(58, 66, 'P', VE, 15);
    if (k === 1) s += suelo(6, 154, 96) + mueve(bloque(0, 95, 40, 32, 'az') + F(20, 78, 20, 26, MO, 5), q => [16 + 66 * q, 0], 3) + V(18, 38, 'N', MO, 15) + tt(80, 122, 'no empuja en el camino', 11.5);
    if (k === 2) s += suelo(6, 154, 90) + mueve(bloque(0, 89, 40, 32, 'na') + F(0, 98, -34, 98, RJ, 5), q => [44 + 52 * (2 * q - q * q), 0], 3) + F(56, 34, 104, 34, AZ, 4.6) + V(120, 40, 'd', AZ, 15) + V(18, 120, 'f_k', RJ, 15);
    return celda(s, w, h, N[k]);
  };
  LAM.trabajofuerzas.rejilla = 3;

  LAM.resortetrabajo = function (N, _h, k) {
    const w = 210, h = 140; let s = pizarra(w, h);
    if (k === 0) s += R(8, 34, 8, 72, 2, '#5B688F') + suelo(8, 204, 106) + G('', `<g>${muelle(16, 84, 66, 84, 8, 9, AZ)}</g>`) + bloque(66, 105, 34, 34, 'az') + '<g opacity=".95">' + raya('M66 40V104M116 40V104', GU, 1.6) + F(66, 50, 112, 50, AM, .1 + 4.4) + M(91, 40, 'x', 15, AM) + '</g>' + sombra(bloque(116, 105, 34, 34, 'az')) + F(152, 86, 192, 86, RO, 5) + V(176, 70, 'F', RO, 15);
    else s += D('M40 112L160 30V112Z', AZ, 0, 0, ' opacity=".35"') + D('M40 20V112H196', 0, '#8FA3D9', 2.2) + D('M40 112L160 30', 0, AZ, 4) + raya('M40 30H160V112', GU, 1.6) + tt(28, 35, 'kx', 13, AM) + tt(160, 129, 'x', 14, AM) + tt(22, 16, 'F', 13) + tt(120, 94, 'área = W', 13, '#fff') + mueve(C(0, 0, 4.5, '#fff', st(OS, 1.4)), q => [40 + 120 * q, 112 - 82 * q], 3, 12);
    return celda(s, w, h, N[k]);
  };
  LAM.resortetrabajo.rejilla = 2;

  LAM.frenado = function () {
    let s = pizarra(440, 176);
    [['50 km/h', 64, 40, AZ], ['100 km/h', 150, 160, RO]].forEach((q, i) => { const y = 66 + i * 82; s += suelo(10, 430, y) + mueve(auto(0, y - 1, .72, i ? 'rj' : 'az', 0), z => { const u = Math.min(1, z * (i ? 1.05 : 2.1)); return [100 + q[2] * 1.55 * (2 * u - u * u), 0]; }, 4, 32, .999) + sombra(auto(100, y - 1, .72, i ? 'rj' : 'az', 0)) + tt(38, y - 14, q[0], 13, q[3]) + cota(100, y - 38, 100 + q[2] * 1.55, y - 38, '', 0, 0, q[3]) + tt(100 + q[2] * .775, y - 46, i ? '4d' : 'd', 14, q[3]); });
    return hoja(s, 176, 'Al doble de rapidez, cuatro veces la distancia de frenado');
  };

  LAM.potenciales = function (N, _h, k) {
    const w = 210, h = 140; let s = pizarra(w, h);
    if (k === 0) s += suelo(6, 204, 112) + R(26, 52, 62, 60, 3, '#26305F', st('#8FA0D0', 2.4), ' data-papel="#E3E9F7"') + bola(57, 38, 13, 'na') + raya('M72 40H150', GU, 1.6) + cota(136, 40, 136, 112, '') + M(152, 82, 'h', 16) + F(57, 40, 57, 78, VE, 5) + V(76, 84, 'P', VE, 14) + tt(172, 104, 'nivel 0', 11.5);
    else s += R(8, 26, 8, 88, 2, '#5B688F') + muelle(16, 52, 150, 52, 9, 9, AZ) + tt(172, 57, 'natural', 11.5) + muelle(16, 98, 92, 98, 9, 9, RO) + bloque(92, 114, 30, 32, 'na') + raya('M150 40V122', GU, 1.6) + cota(94, 126, 150, 126, '', 0, 0, AM) + M(166, 131, 'x', 15, AM) + suelo(8, 204, 114).replace(/.*/, '');
    return celda(s, w, h, N[k]);
  };
  LAM.potenciales.rejilla = 2;

  LAM.teorematrabajo = function (N, _h, k) {
    const w = 160, h = 130; let s = pizarra(w, h) + suelo(4, 156, 92);
    const f = [q => [22 + 96 * q * q, 0], q => [22 + 104 * q, 0], q => [22 + 96 * (2 * q - q * q), 0]][k];
    s += [0, .33, .66].map(q => sombra(bola(f(q)[0], 80, 10, 'az'))).join('') + mueve(bola(0, 80, 11, 'az') + (k === 0 ? F(12, 80, 40, 80, AM, 5) : k === 2 ? F(-12, 80, -34, 80, RJ, 5) : ''), f, 3, 20, 0);
    s += F(26, 34, 26 + [22, 34, 48][k], 34, VE, 5) + tt(36, 22, 'antes', 11.5) + F(98, 34, 98 + [48, 34, 18][k], 34, VE, 5) + tt(112, 22, 'después', 11.5) + tt(80, 122, ['gana rapidez', 'igual rapidez', 'pierde rapidez'][k], 12, [VE, AZ, RJ][k]);
    return celda(s, w, h, N[k]);
  };
  LAM.teorematrabajo.rejilla = 3;

  LAM.casosenergia = function (N, _h, k) {
    const w = 160, h = 150; let s = pizarra(w, h);
    if (k === 0) { const t = 3.4, n = 68, W = 2.4, pos = q => { const z = q * t - .5; return z < 0 ? 36 : z * W < Math.PI / 2 ? 58 - 22 * Math.cos(z * W) : 58 + 22 * W * (z - Math.PI / 2 / W); }, xs = Array.from({ length: n + 1 }, (_, i) => Math.min(58, pos(i / n)));   // el resorte empuja al bloque hasta su largo natural y ahí lo suelta
      s += R(6, 60, 8, 50, 2, '#5B688F') + suelo(6, 156, 110) + resorte(14, 94, xs, 9, 8, AZ, t) + sombra(bloque(36, 109, 26, 28, 'na')) + raya('M58 58V109', GU, 1.4) + mueve(bloque(0, 109, 26, 28, 'na'), q => [pos(q), 0], t, n, .1) + cota(36, 52, 58, 52, '', 0, 0, AM) + M(47, 44, 'x', 14, AM) + F(104, 60, 134, 60, VE, 5) + V(119, 48, 'v', VE, 15); }
    if (k === 1) { const n = 48, a = Array.from({ length: n + 1 }, (_, i) => 36 * Math.cos(i / n * 2 * Math.PI)), ls = a.map((_, i) => 34 * Math.sin(i / n * 2 * Math.PI));
      s += techo(50, 110, 16) + D('M22.6 85.8A94 94 0 0 0 137.4 85.8', 0, '#8FA0D0', 2, ' stroke-dasharray="4 5"') + raya('M80 16V112', GU, 1.5) + [-36, 36].map(z => sombra(G(`rotate(${z} 80 16)`, bola(80, 108, 10, 'na')))).join('') + gira(D('M80 16V108', 0, '#F0D9A8', 3) + bola(80, 108, 10, 'na') + flechaviva(80, 108, ls, VE, 3), 80, 16, 3, a) + arco(80, 16, 30, -90, -54, AM, 'θ', 12) + V(80, 140, 'v', VE, 15); }
    if (k === 2) { const X = 112, Y = 98, r = 32, e = 9.5, P = [];
      for (let i = 0; i <= 80; i++) { const z = i / 80, u = 1 - z, x = u * u * 8 + 2 * z * u * 24 + z * z * 70, y = u * u * 20 + 2 * z * u * 130 + z * z * 130, dx = 2 * u * 16 + 2 * z * 46, dy = 2 * u * 110, m = Math.hypot(dx, dy); P.push([x + e * dy / m, y - e * dx / m]); }   // el centro de la bola va a un radio del riel
      for (let i = 1; i <= 12; i++) P.push([70 + (X - 70) * i / 12, 130 - e]);
      for (let i = 1; i <= 72; i++) P.push([X + (r - e) * sn(5 * i), Y + (r - e) * cs(5 * i)]);
      for (let i = 1; i <= 16; i++) P.push([X + 60 * i / 16, 130 - e]);
      const b = cae(P, .6), t = 4.2;
      s += D(`M8 20Q24 130 70 130H156`, 0, '#8FA0D0', 5) + C(X, Y, r, 'none', st('#8FA0D0', 2.8)) + raya('M8 20H60', GU, 1.5) + cota(54, 20, 54, 128, '', 0, 0, AM) + M(66, 60, 'h', 15, AM) + D(`M${X} ${Y}L${X + 23} ${Y - 23}`, 0, GR, 2) + M(X - 8, Y + 4, 'R', 13) + mueve(bola(0, 0, 7, 'na'), q => b.at((q - .06) / .94 * b.T), t, 120, .3); }
    return celda(s, w, h, N[k]);
  };
  LAM.casosenergia.rejilla = 3;

  LAM.energiafriccion = function (N, _h, k) {
    const w = 160, h = 150, x = [10, 48, 88][k]; let s = pizarra(w, h) + suelo(4, 156, 112);
    s += (k ? D(`M14 113H${x}`, 0, RJ, 5) + [20, 34, 48, 62, 76].filter(q => q < x - 4).map((q, i) => late(D(`M${q} 106q4 -5 0 -9t0 -9`, 0, RJ, 2.4), 1.6, i * .3)).join('') : '') + bloque(x, 111, 36, 28, 'ma') + (k < 2 ? F(x + 44, 96, x + 44 + [40, 24][k], 96, VE, 5) : tt(x + 20, 136, 'quieto', 12)) + barras(100, 58, [['Ec', [1, .5, .03][k], AZ], ['calor', [.03, .5, 1][k], RJ]]);
    return celda(s, w, h, N[k]);
  };
  LAM.energiafriccion.rejilla = 3;

  LAM.potvel = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h);
    if (k === 0) s += D('M6 118H204V28Z', '#26305F', '#8FA0D0', 2.4, ' data-papel="#E3E9F7"') + G('translate(6 118) rotate(-24.4)', mueve(auto(0, -1, .75, 'rj', 0) + F(28, -14, 82, -14, AM, 5.6), q => [64 + 34 * q, 0], 4, 6, .3)) + V(44, 40, 'F', AM, 16) + F(100, 34, 122, 34, VE, 4.8) + V(88, 40, 'v', VE, 15);
    else s += suelo(6, 204, 96) + mueve(auto(0, 95, .75, 'rj', .5) + F(28, 82, 46, 82, AM, 5.6), q => [30 + 120 * q, 0], 2.2, 6, .3) + F(100, 40, 164, 40, VE, 4.8) + V(84, 46, 'v', VE, 15) + tt(105, 122, 'poca fuerza, mucha rapidez', 12);
    return celda(s, w, h, N[k]);
  };
  LAM.potvel.rejilla = 2;

  const maleta = (x, y) => R(x - 20, y - 46, 40, 40, 6, '#2E9BDC', st('#0E3F66', 2)) + D(`M${x - 10} ${y - 46}v40M${x + 10} ${y - 46}v40`, 0, '#0E3F66', 2) + C(x - 13, y - 3, 3.5, OS) + C(x + 13, y - 3, 3.5, OS);
  const casa = (x, y, w, h) => R(x, y - h, w, h, 2, '#26305F', st('#8FA0D0', 2.4), ' data-papel="#E3E9F7"');

  ej('ejmaletaw', 'Maleta jalada con una correa', () => suelo(0, 320, 140) + maleta(70, 139) + sombra(maleta(256, 139)) + F(90, 96, 154, 48, AM, 6) + tx(172, 42, '50 N', 14, AM) + arco(90, 96, 32, 0, 37, AM, '37°', 16) + raya('M90 96H170', GU, 1.5) + mc(70, 256, 166, '10 m', '#C9D3F5') +
    capa(1, F(90, 96, 154, 96, CE, 6) + pas(184, 112, '40 N', CE)) + capa(2, pas(250, 40, 'W = 40 × 10', YA)) + capa(3, pas(262, 74, '400 J', V2, 14)));

  ej('ejneto', 'Trabajo neto de una caja', () => suelo(0, 320, 128) + bloque(70, 127, 56, 44, 'ma', '10 kg', 13) + F(128, 98, 184, 56, AM, 6) + tx(204, 48, '50 N', 14, AM) + arco(128, 98, 30, 0, 37, AM, '37°', 16) + F(70, 137, 34, 137, RJ, 5.5) + tx(32, 122, '15 N', 13, RJ) + mc(98, 268, 156, '5 m', '#C9D3F5') + sombra(bloque(240, 127, 56, 44, 'ma')) +
    capa(1, F(128, 98, 184, 98, CE, 5.6) + pas(62, 36, '+200 J', CE)) + capa(2, pas(62, 62, '−75 J', '#FF9CC6')) + capa(3, F(98, 80, 98, 50, MO, 5) + tx(114, 58, 'N', 13, MO) + tx(270, 60, 'N y P: 0 J', 13, MO)) + capa(4, pas(160, 190, '200 − 75 = 125 J', V2, 14)));

  const inc = (x, y, b, a, l, h) => D(`M${x} ${y}H${x + b}V${f1(y - b * Math.tan(a * Math.PI / 180))}Z`, '#26305F', '#8FA0D0', 2.6, ' data-papel="#E3E9F7"') + G(`translate(${f1(x + l * cs(a))} ${f1(y - l * sn(a))}) rotate(${-a})`, h);
  ej('ejbajatrabajo', 'Trabajo al bajar un plano', () => inc(16, 182, 172, 37, 172, bloque(-16, 0, 34, 26, 'az', '5 kg', 11)) + G('translate(16 182) rotate(-37)', sombra(bloque(44, 0, 34, 26, 'az')) + cota(60, -44, 172, -44, '', 0, 0, '#C9D3F5')) + tx(76, 66, '4 m', 14) + arco(16, 182, 32, 0, 37, AM, '37°', 16) +
    capa(1, raya('M64 146H214M153 78H214', GU, 1.6) + mcv(208, 78, 146, '2,4 m', CE)) + capa(2, pas(264, 60, 'peso: +120 J', YA, 11.5)) + capa(3, pas(260, 172, 'fricción: −80 J', '#FF9CC6', 11.5)) + capa(4, pas(276, 116, '40 J', V2, 15)));

  ej('ejareavar', 'Área de un trapecio', () => { const X = x => 44 + 34 * x, Y = f => 170 - 4 * f; return EJP(X(0), 170, 164, 138, 'x (m)', 'F (N)') + D(`M${X(0)} ${Y(10)}L${X(4)} ${Y(30)}`, 0, RO, 5) + tx(X(4), 187, '4', 13) +
    capa(1, raya(`M${X(4)} 170V${Y(30)}H${X(0)}`, GU, 1.6) + tx(28, Y(10) + 5, '10', 14, CE) + tx(28, Y(30) + 5, '30', 14, CE)) + capa(2, D(`M${X(0)} 170V${Y(10)}L${X(4)} ${Y(30)}V170Z`, YA, 0, 0, ' opacity=".35"') + tx(X(2.3), 140, 'área', 14, '#fff') + pas(258, 76, '40 ÷ 2 × 4', YA)) + capa(3, pas(258, 116, 'W = 80 J', V2, 14)); });

  ej('ejdron', 'Energía mecánica de un dron', () => { const x = 104, y = 50; return suelo(0, 320, 186) + D(`M${x - 34} ${y - 6}H${x + 34}`, 0, '#C9D3F5', 5) + R(x - 13, y - 10, 26, 15, 5, '#2E9BDC', st('#0E3F66', 2)) + [-34, 34].map(q => D(`M${x + q} ${y - 6}v-8`, 0, '#C9D3F5', 3) + late(E(x + q, y - 15, 18, 3, '#C9D3F5'), .4)).join('') + tx(x, y + 24, '2 kg', 13) + F(x + 56, y - 4, x + 98, y - 4, AZ, 5.6) + tx(x + 80, y - 14, '6 m/s', 13, AZ) + mcv(40, y, 185, '15 m', '#C9D3F5') +
    capa(1, pas(254, 84, 'Ec = 36 J', CE)) + capa(2, pas(254, 114, 'Ep = 300 J', YA)) + capa(3, pas(254, 148, '336 J', V2, 15)); });

  ej('ejsobreresorte', 'Bloque sobre un resorte', () => suelo(20, 170, 186) + muelle(90, 186, 90, 106, 7, 13, AZ) + bloque(60, 106, 60, 44, 'na', '20 kg', 14) + D('M50 107H132', 0, '#C9D3F5', 4) + raya('M130 74H190', GU, 1.6) + tx(236, 34, 'k = 1000 N/m', 14, AM) +
    capa(1, F(90, 108, 90, 144, VE, 5.4) + tx(40, 134, '200 N', 13, VE) + mcv(160, 74, 107, '0,2 m', CE)) + capa(2, pas(250, 130, '500 × 0,04', YA)) + capa(3, pas(250, 164, '20 J', V2, 15)));

  ej('ejteorema', 'Trabajo neto y rapidez', () => suelo(0, 320, 120) + bloque(36, 119, 52, 42, 'az', '8 kg', 13) + F(92, 98, 140, 98, AM, 6) + tx(122, 84, '20 N', 13, AM) + F(36, 129, 4, 129, RJ, 5.5) + tx(24, 150, '14 N', 13, RJ) + sombra(bloque(220, 119, 52, 42, 'az')) + mc(62, 246, 152, '6 m', '#C9D3F5') +
    capa(1, pas(86, 36, 'neto: 6 × 6 = 36 J', CE)) + capa(2, pas(236, 36, '36 = 4v²', YA)) + capa(3, F(276, 98, 312, 98, V2, 6) + pas(256, 188, 'v = 3 m/s', V2, 14)));

  ej('ejbala', 'Bala que entra en una pared', () => R(150, 30, 120, 140, 2, '#5A3A20', st('#B5793E', 2.4), ' data-papel="#F0D9BC"') + Array.from({ length: 5 }, (_, i) => D(`M150 ${54 + i * 24}H270`, 0, '#B5793E', 1.2)).join('') + D('M40 92H60Q72 100 60 108H40Z', '#C9A24A', OS, 2) + F(78, 100, 124, 100, AZ, 6) + tx(64, 80, '20 g', 13) + tx(100, 126, '400 m/s', 13, AZ) + D('M150 96H214V104H150Z', '#141B3E', 0, 0, ' data-papel="#fff"') + sombra(D('M200 93H214Q224 100 214 107H200Z', '#C9A24A', OS, 2)) + mc(150, 222, 146, '10 cm', '#C9D3F5') +
    capa(1, pas(66, 36, '1600 J', CE)) + capa(2, F(246, 100, 218, 100, RJ, 6) + pas(210, 72, 'F × 0,1 = 1600', YA, 12)) + capa(3, pas(210, 192, 'F = 16 000 N', V2, 14)));

  ej('ejacantienergia', 'Lanzamiento desde un acantilado', () => { const p = q => [92 + 176 * q, 60 - 34 * q + 160 * q * q]; return D('M0 62H84L92 100L80 140L90 187H0Z', '#26305F', '#8FA0D0', 2.6, ' data-papel="#E3E9F7"') + suelo(88, 320, 187) + tray(q => p(q), GU, 2.4) + mueve(bola(0, 0, 8, 'na'), p, 3, 24, 0) + F(92, 58, 132, 48, AZ, 5.6) + tx(164, 48, '20 m/s', 13, AZ) + mcv(44, 62, 186, '25 m', '#C9D3F5') +
    capa(1, pas(90, 22, 'cinética + potencial', CE, 12)) + capa(2, pas(180, 170, 'solo cinética', YA, 12)) + capa(3, pas(254, 60, 'v² = 400 + 500', YA, 12)) + capa(4, F(262, 172, 278, 206, V2, 5.6) + pas(262, 92, 'v = 30 m/s', V2, 14)); });

  ej('ejtobogan', 'Rapidez en un tobogán', () => D('M40 186V40H66C100 44 120 120 158 142S210 184 268 185', 0, '#8FA0D0', 6) + suelo(0, 320, 187) + D('M20 186V40M20 60H40M20 86H40M20 112H40M20 138H40M20 164H40', 0, '#8FA0D0', 3) + gente(60, 40, .56, AZ) + bola(128, 108, 9, 'na') + mcv(92, 41, 185, '5 m', '#C9D3F5') + raya('M136 116H214', GU, 1.6) + med(136, 137, 200, '', GU).replace(/.*/, '') + mcv(206, 118, 185, '1,8 m', '#C9D3F5') +
    capa(1, raya('M70 40H170', GU, 1.6) + mcv(160, 41, 116, '3,2 m', CE)) + capa(2, pas(262, 52, 'v² = 64', YA)) + capa(3, pas(262, 86, 'v = 8 m/s', V2, 14)));

  ej('ejdispara', 'Resorte que dispara un bloque', () => R(10, 76, 10, 54, 2, '#5B688F') + suelo(10, 320, 130) + muelle(20, 110, 76, 110, 8, 11, AZ) + bloque(76, 129, 44, 38, 'na', '2 kg', 13) + raya('M76 60V128M126 60V128', GU, 1.6) + mc(76, 126, 56, '0,3 m', '#C9D3F5') + tx(70, 32, 'k = 800 N/m', 13, AM) +
    capa(1, pas(82, 172, '400 × 0,09 = 36 J', CE, 12)) + capa(2, sombra(bloque(210, 129, 44, 38, 'na')) + pas(232, 172, 'v² = 36', YA)) + capa(3, F(260, 110, 306, 110, V2, 6) + pas(258, 60, '6 m/s', V2, 14)));

  ej('ejsueltahilo', 'Esfera que se suelta desde la horizontal', () => { const X = 90, Y = 40, r = 116; return techo(60, 120, 28) + D(`M${X} 28V${Y}`, 0, '#C9D3F5', 3) + raya(`M${X + r} ${Y}A${r} ${r} 0 0 1 ${X} ${Y + r}`, GU, 2) + D(`M${X} ${Y}H${X + r}`, 0, '#F0D9A8', 3) + bola(X + r, Y, 11, 'na') + tx(X + r + 2, Y + 30, '4 kg', 13) + tx(X + 50, Y - 8, 'L', 15) + D(`M${X} ${Y}V${Y + r}`, 0, '#F0D9A8', 3) + bola(X, Y + r, 11, 'na') +
    capa(1, F(X + 14, Y + r, X + 58, Y + r, AZ, 5.6) + pas(X + 116, Y + r, 'v² = 2gL', CE)) + capa(2, F(X, Y + r - 10, X, Y + r - 68, NA, 6) + tx(X - 14, Y + r - 48, 'T', 15, NA) + F(X, Y + r + 8, X, Y + r + 34, VE, 5.4) + tx(X - 20, Y + r + 34, 'mg', 13, VE) + pas(250, 100, 'T − mg = 2mg', YA, 12)) + capa(3, pas(250, 128, 'T = 120 N', V2, 14)); });

  ej('ejzonaaspera', 'Bloque que entra en una zona áspera', () => suelo(0, 320, 128) + D(Array.from({ length: 19 }, (_, i) => `M${122 + i * 9} 127l4 -5l5 5`).join(''), 0, RJ, 2.4) + bloque(40, 127, 46, 38, 'az', '2 kg', 13) + F(92, 108, 130, 108, AZ, 6) + tx(112, 94, '10 m/s', 13, AZ) + tx(188, 112, 'f = 20 N', 14, RJ) +
    capa(1, pas(62, 60, 'Ec = 100 J', CE)) + capa(2, pas(230, 60, '20d = 100', YA)) + capa(3, sombra(bloque(246, 127, 46, 38, 'az')) + mc(122, 292, 162, 'd = 5 m', V2)));

  ej('ejrampapiso', 'Rampa lisa y piso áspero', () => D('M12 156V60Q50 150 118 156Z', '#26305F', '#8FA0D0', 2.6, ' data-papel="#E3E9F7"') + suelo(0, 320, 156) + D(Array.from({ length: 19 }, (_, i) => `M${122 + i * 10} 155l4 -5l5 5`).join(''), 0, RJ, 2.4) + bola(26, 64, 10, 'na').replace(/.*/, '') + G('translate(24 82) rotate(58)', bloque(-14, 0, 28, 22, 'az')) + raya('M36 66H100', GU, 1.6) + mcv(92, 66, 154, '2 m', '#C9D3F5') + tx(232, 138, 'μ = 0,4', 14, RJ) +
    capa(1, pas(70, 26, 'E = mg(2)', CE)) + capa(2, pas(224, 56, 'mg(2) = 0,4 mg d', YA, 12)) + capa(3, pas(224, 86, 'd = 2 ÷ 0,4', YA)) + capa(4, mc(122, 300, 186, 'd = 5 m', V2)));

  ej('ejescalerasube', 'Potencia al subir una escalera', () => suelo(0, 320, 190) + D('M66 190V20M100 190V20' + Array.from({ length: 10 }, (_, i) => `M66 ${178 - i * 16}H100`).join(''), 0, '#E8B878', 4) + mueve(gente(83, 0, 1, AZ), q => [0, 188 - 100 * q], 5, 12, .5) + mcv(34, 22, 188, '12 m', '#C9D3F5') + F(122, 110, 122, 156, VE, 5.5) + tx(148, 140, '750 N', 13, VE) + reloj(208, 52, 20, 5) + tx(254, 58, '15 s', 14, AM) +
    capa(1, pas(236, 104, 'W = 9000 J', CE)) + capa(2, pas(236, 136, '9000 ÷ 15', YA)) + capa(3, pas(236, 170, '600 W', V2, 15)));

  ej('ejmotorascensor', 'Potencia del motor de un ascensor', () => R(60, 8, 64, 26, 4, '#5B688F', st('#2B3352', 2)) + polea(92, 21, 11) + D('M92 32V70', 0, '#C9D3F5', 3.4) + R(48, 70, 88, 92, 4, '#0E1330', st('#8FA0D0', 4), ' data-papel="#EEF2FB"') + gente(74, 158, .95, AZ) + gente(110, 158, .95, RO) + tx(92, 182, 'cabina: 300 kg', 13) + tx(92, 199, 'personas: 60 y 70 kg', 12, GR) + F(26, 140, 26, 96, AZ, 5.6) + tx(30, 86, '0,5 m/s', 12, AZ) +
    capa(1, F(150, 96, 150, 150, VE, 5.8) + pas(232, 64, 'F = 4300 N', CE)) + capa(2, pas(232, 98, '4300 × 0,5', YA)) + capa(3, pas(232, 134, '2,15 kW', V2, 15)));

  ej('ejvelmax', 'Velocidad máxima de un auto', () => suelo(0, 320, 132) + auto(140, 131, 1.3, 'rj', .8) + F(94, 112, 52, 112, RJ, 6) + tx(48, 98, '1000 N', 13, RJ) + tx(140, 70, 'motor: 40 kW', 14, AM) +
    capa(1, F(188, 112, 230, 112, CE, 6) + pas(256, 90, '1000 N', CE)) + capa(2, pas(104, 172, 'v = 40 000 ÷ 1000', YA, 12)) + capa(3, pas(250, 172, '144 km/h', V2, 14)));

  ej('ejcemento', 'Motor que sube cemento', () => D('M36 190V24H120', 0, '#C9D3F5', 5) + suelo(0, 320, 190) + polea(112, 32, 12) + D('M124 32V112', 0, '#F0D9A8', 3.4) + R(100, 112, 48, 15, 6, '#C9C2B0', st('#6A6250', 2)) + R(100, 127, 48, 15, 6, '#C9C2B0', st('#6A6250', 2)) + D('M124 112L100 128M124 112L148 128', 0, '#F0D9A8', 2) + tx(124, 160, '300 kg', 13) + mcv(66, 40, 188, '12 m', '#C9D3F5') + tx(240, 28, '1 min; n = 75 %', 14, AM) +
    capa(1, pas(240, 60, 'W = 36 000 J', CE)) + capa(2, pas(240, 92, 'útil: 600 W', YA)) + capa(3, pas(240, 124, '600 ÷ 0,75', YA)) + capa(4, pas(240, 160, 'consume 800 W', V2, 13)));
});
