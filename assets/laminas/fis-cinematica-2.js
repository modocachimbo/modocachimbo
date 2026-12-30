/* Láminas de Física · Cinemática II: caída libre, parabólico y circular (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, pasto, bola, gente, polea, mueve, gira, late, hoja, celda, f1, pizarra, suelo, auto, GU, tt, sombra, med, medv, tray, reloj, ej, mc, mcv, capa, pas, tx, CE, YA, V2 } = K.fina;
  const cielo = (w, h) => panel(w, h, '#2C5C9E', '#173566');
  const edificio = (x, y, w, h) => R(x, y, w, h, 0, '#5B688F', st('#2B3352', 2)) + R(x - 4, y - 6, w + 8, 8, 2, '#8E9ABF', st('#2B3352', 2)) + Array.from({ length: Math.floor((h - 14) / 24) }, (_, i) => Array.from({ length: Math.floor((w - 8) / 20) }, (_, j) => R(x + 8 + j * 20, y + 12 + i * 24, 10, 13, 1.5, (i + j) % 3 ? '#FFE48A' : '#2B3352')).join('')).join('');

  LAM.plumapiedra = function () {
    const pluma = G('rotate(-28)', D('M0 -17C9 -10 9 6 0 15C-9 6 -9 -10 0 -17Z', '#F4F7FF', '#7E8AB8', 1.6) + D('M0 -14V22M0 -4l5 -4M0 3l-5 -4M0 9l5 -4', 0, '#7E8AB8', 1.4)), Y = q => 40 + 146 * Math.min(1, q * 1.4) ** 2;
    const tubo = (x, t, c) => R(x, 22, 150, 180, 16, '#0E1838', st('#9FD8FF', 3)) + D(`M${x + 12} 40V180`, 0, '#fff', 3, ' opacity=".35"') + pil(x + 75, 218, t, c, 13);
    let s = panel(440, 240) + tubo(50, 'con aire', NA) + tubo(240, 'sin aire', VE);
    s += Array.from({ length: 16 }, (_, i) => C(68 + i * 71 % 117, 40 + i * 43 % 149, 2.2, '#9FD8FF', ' opacity=".6"')).join('');
    s += mueve(bola(0, 0, 13, 'gr'), q => [96, Y(q)], 3, 24, .4) + mueve(pluma, q => [156 + 12 * Math.sin(q * 14), 40 + 60 * q], 3, 24, .4);
    s += mueve(bola(0, 0, 13, 'gr'), q => [286, Y(q)], 3, 24, .4) + mueve(pluma, q => [346, Y(q)], 3, 24, .4) + D('M56 199H194M246 199H384', 0, '#9FD8FF', 3);
    return hoja(s, 240, 'Caída con aire y sin aire');
  };

  LAM.lanzavertical = function (N) {
    const y = t => 326 - (30 * t - 5 * t * t) * 6, v = ['30', '20', '10', '0'];
    let s = cielo(440, 380) + pasto(440, 338, 380) + G('translate(26 338) scale(1)', gente(0, 0, 1, MO, 'a'));
    s += raya('M150 326V56M290 326V56', '#fff', 1.6) + raya('M150 56Q220 20 290 56', '#fff', 1.6) + [0, 1, 2, 3].map(t => { const q = y(t); return (t < 3 ? bola(150, q, 10, 'na') + F(150, q - 12, 150, q - 14 - (3 - t) * 13, AZ, 4.5) + bola(290, q, 10, 'na') + F(290, q + 12, 290, q + 14 + (3 - t) * (t ? 13 : 6), AZ, 4.5) + T(122, q + 5, v[t], 13, AM, 'end') + T(318, q + 5, v[t], 13, AM, 'start') : bola(220, 38, 12, 'na') + T(220, 72, '0 m/s', 13, AM)) + raya(t < 3 ? `M160 ${q}H280` : 'M0 0', 'rgba(255,255,255,.35)', 1.2); }).join('');
    s += mueve(C(0, 0, 10, '#FFE48A', st(OS, 2)), q => { const t = q * 6, h = y(Math.min(6, t)); return [t < 3 ? 150 + (t > 2.6 ? (t - 2.6) * 175 : 0) : 290 - (t < 3.4 ? (3.4 - t) * 175 : 0), Math.max(40, h)]; }, 5, 40);
    s += F(404, 250, 404, 312, RO, 5) + V(404, 240, 'g', RO, 18) + T(116, 70, 'm/s', 12, GR);
    s += L(N, 0, 88, 362, 148, 330) + L(N, 1, 56, 198, 146, 210) + L(N, 2, 100, 22, 208, 36) + L(N, 3, 372, 208, 294, 200) + L(N, 4, 356, 362, 294, 330);
    return hoja(s, 380, 'Lanzamiento vertical hacia arriba');
  };

  // trayectoria con v0 y ángulo dados, en metros; e = píxeles por metro
  const tiro = (x0, y0, vx, vy, e) => { const t = vy / 5, f = q => [x0 + vx * t * q * e, y0 - (vy * t * q - 5 * (t * q) ** 2) * e]; return { f, t, d: 'M' + Array.from({ length: 33 }, (_, i) => f(i / 32).map(f1).join(' ')).join('L') }; };

  LAM.parabola = function (N) {
    const e = 1.42, p = tiro(50, 250, 30, 40, e), X = 50 + 240 * e, H = 250 - 80 * e, k = 1.2;
    let s = cielo(440, 330) + pasto(440, 258, 330) + raya(p.d, '#fff', 2.4, '7 7');
    [0, 1 / 8, 2 / 8, .5, 6 / 8, 7 / 8].forEach(q => { const a = p.f(q), vy = 40 - 80 * q; s += F(a[0], a[1], a[0] + 30 * k, a[1], VE, 3.6) + (vy ? F(a[0], a[1], a[0], a[1] - vy * k, AZ, 3.6) : ''); });
    s += F(50, 250, 50 + 30 * k * 1.7, 250 - 40 * k * 1.7, AM, 6) + V(72, 166, 'v', AM, 18) + M(80, 173, '0', 11, AM) + arco(50, 250, 24, 0, 53, RO, 'θ', 11);
    s += mueve(bola(0, 0, 10, 'na'), p.f, 4, 32, .18) + cota(220, H + 4, 220, 254, '') + pil(204, 222, 'H', '#fff', 14) + cota(52, 284, X, 284, '') + pil(222, 284, 'L', '#fff', 14);
    s += F(398, 40, 398, 96, RO, 5) + V(414, 78, 'g', RO, 18) + M(272, H + 5, 'v_x', 15, VE) + M(32, 206, 'v_y', 15, AZ);
    s += L(N, 0, 90, 58, 104, 178) + L(N, 1, 250, 96, 220, H - 6) + L(N, 2, 312, 206, 222, 190) + L(N, 3, 340, 314, 340, 285) + L(N, 4, 340, 22, 396, 48);
    return hoja(s, 330, 'Movimiento parabólico');
  };

  LAM.angulostiro = function () {
    const e = 1.5, an = [[30, '#9FD8FF'], [37, AZ], [45, AM], [53, RO], [60, '#FFB9D8']], tr = an.map(a => tiro(26, 196, 50 * Math.cos(a[0] * Math.PI / 180), 50 * Math.sin(a[0] * Math.PI / 180), e));
    let s = cielo(440, 236) + pasto(440, 200, 236) + tr.map((t, i) => D(t.d, 0, OS, 5) + D(t.d, 0, an[i][1], 2.8)).join('');
    s += tr.map((t, i) => mueve(C(0, 0, 6, an[i][1], st(OS, 1.8)), q => t.f(Math.min(1, q * 7.7 / 0.9 / t.t * .9)), 5, 30, 0)).join('');
    s += tr.map((t, i) => { const a = t.f(.5); return [1, 2, 3].includes(i) ? pil(a[0], a[1] - 1, an[i][0] + '°', an[i][1], 12) : ''; }).join('') + pil(376, 220, '45°: el mayor', AM, 12) + pil(250, 220, '37° y 53°: igual', RO, 12);
    return hoja(s, 236, 'Alcance según el ángulo');
  };

  LAM.tirohorizontal = function (N) {
    const f = q => [96 + 230 * q, 66 + 180 * q * q];
    let s = cielo(440, 310) + pasto(440, 256, 310) + edificio(18, 78, 60, 178) + raya('M' + Array.from({ length: 21 }, (_, i) => f(i / 20).map(f1).join(' ')).join('L'), '#fff', 2.2) + raya('M96 66V246', '#fff', 2);
    s += [0, 1, 2, 3].map(i => { const q = i / 3, a = f(q); return (i ? raya(`M96 ${f1(a[1])}H${f1(a[0])}`, '#FFE48A', 1.4) : '') + '<g opacity=".45">' + bola(a[0], a[1], 9, 'na') + bola(96, a[1], 9, 'az') + '</g>' + F(a[0], a[1], a[0] + 38, a[1], VE, 4) + (i ? F(a[0], a[1], a[0], a[1] + 16 * i, AZ, 4) : ''); }).join('');
    s += mueve(bola(0, 0, 10, 'na'), q => f(Math.min(1, q * 1.2)), 2.6, 30) + mueve(bola(0, 0, 10, 'az'), q => [96, f(Math.min(1, q * 1.2))[1]], 2.6, 30) + M(152, 60, 'v_x', 14, VE) + cota(394, 66, 394, 254, '') + pil(394, 160, 'h', '#fff', 14) + raya('M110 66H400', 'rgba(255,255,255,.4)', 1.2);
    s += L(N, 0, 220, 28, 104, 62) + L(N, 1, 176, 214, 98, 180) + L(N, 2, 216, 292, 322, 250);
    return hoja(s, 310, 'Tiro horizontal');
  };

  LAM.circular = function (N) {
    const X = 206, Y = 176, r = 112, a = 40 * Math.PI / 180, P = [X + r * Math.cos(a), Y - r * Math.sin(a)];
    let s = panel(440, 340) + malla(440, 340, 22) + C(X, Y, r, 'none', st('#8FA3D9', 3)) + D(`M${X} ${Y}L${X + r} ${Y}A${r} ${r} 0 0 0 ${f1(P[0])} ${f1(P[1])}Z`, AM, 0, 0, ' opacity=".18"');
    s += D(`M${X} ${Y}H${X + r}M${X} ${Y}L${f1(P[0])} ${f1(P[1])}`, 0, '#fff', 2.4) + arco(X, Y, 36, 0, 40, AM, 'θ', 14);
    const mv = bola(P[0], P[1], 13, 'na') + F(P[0], P[1], P[0] - 78 * Math.sin(a), P[1] - 78 * Math.cos(a), AZ, 6) + F(P[0], P[1], P[0] - 56 * Math.cos(a), P[1] + 56 * Math.sin(a), RO, 6);
    s += mv + '<g opacity=".55">' + gira(bola(X - r, Y, 10, 'az') + F(X - r, Y, X - r, Y + 50, AZ, 4.5) + F(X - r, Y, X - r + 40, Y, RO, 4.5), X, Y, 6, 0, -360) + '</g>' + C(X, Y, 6, '#fff', st(OS, 2));
    s += D(`M${X - 20} ${Y + 58}A60 60 0 0 0 ${X + 44} ${Y + 42}`, 0, VE, 4) + D(`M${X + 34} ${Y + 40}L${X + 46} ${Y + 38}L${X + 46} ${Y + 51}`, 0, VE, 4) + M(X - 34, Y + 66, 'ω', 20, VE);
    s += V(224, 60, 'v', AZ, 20) + V(226, 148, 'a', RO, 17) + M(236, 154, 'c', 11, RO);
    s += L(N, 0, 352, 36, 262, 68) + L(N, 1, 104, 24, 262, 129) + L(N, 2, 366, 216, X + 80, Y) + L(N, 3, 380, 138, X + 74, Y - 14) + L(N, 4, 208, 316, 224, 236);
    return hoja(s, 340, 'Movimiento circular');
  };

  LAM.transmision = function (N, _h, k) {
    const w = 210, h = 130; let s = panel(w, h) + malla(w, h, 18);
    const rue = (x, y, r, t, c) => gira(C(x, y, r, c, st(OS, 2.4)) + C(x, y, r * .74, '#22295C', st(OS, 1.4)) + [0, 60, 120].map(a => G(`rotate(${a} ${x} ${y})`, D(`M${x - r * .8} ${y}H${x + r * .8}`, 0, c, 4))).join('') + C(x, y - r * .87, r * .1 + 1.6, '#fff', st(OS, 1)), x, y, t) + C(x, y, 5, '#fff', st(OS, 1.6));
    if (k === 0) s += D('M68 26L156 48A18 18 0 0 1 156 82L68 104', 0, '#0A0D20', 7) + D('M68 26L156 48A18 18 0 0 1 156 82L68 104', 0, '#B5793E', 4) + rue(62, 65, 39, 6, NA) + rue(152, 65, 17, 6 * 17 / 39, AZ) + F(92, 22, 130, 31, VE, 4) + V(116, 18, 'v', VE, 15) + M(62, 122, 'lenta', 12, NA) + M(158, 104, 'rápida', 12, AZ);
    else if (k === 1) { const eng = (x, y, r, n, t, c) => gira(C(x, y, r, c, st(OS, 2)) + Array.from({ length: n }, (_, i) => G(`rotate(${i * 360 / n} ${x} ${y})`, R(x - 3, y - r - 5, 6, 8, 1.5, c))).join('') + C(x, y, r * .7, '#22295C', st(OS, 1.4)) + D(`M${x} ${y}V${y - r * .66}`, 0, c, 4), x, y, Math.abs(t), t < 0 ? [0, -360] : 0) + C(x, y, 4, '#fff', st(OS, 1.6)); s += eng(72, 66, 40, 20, 8, NA) + eng(141, 66, 20, 10, -4, AZ) + D('M44 26A48 48 0 0 1 74 14', 0, NA, 3.4) + D('M66 10L75 14L68 20', 0, NA, 3.4) + D('M164 48A28 28 0 0 0 146 36', 0, AZ, 3.4) + D('M154 32L145 36L152 43', 0, AZ, 3.4) + M(72, 126, 'lenta', 12, NA) + M(142, 110, 'rápida', 12, AZ); }
    else s += gira(C(82, 66, 48, NA, st(OS, 2.4)) + C(82, 66, 38, '#22295C', st(OS, 1.4)) + C(82, 66, 24, AZ, st(OS, 2.4)) + C(82, 66, 15, '#22295C', st(OS, 1.4)) + D('M82 66V18', 0, '#fff', 2) + F(82, 18, 128, 18, VE, 4.4) + F(82, 42, 105, 42, RO, 4.4), 82, 66, 5) + C(82, 66, 5, '#fff', st(OS, 1.6)) + pil(171, 40, 'más lejos', VE, 10.5) + tt(171, 62, 'más rápido', 11.5) + pil(171, 92, 'más cerca', RO, 10.5);
    return celda(s, w, h, N[k]);
  };
  LAM.transmision.rejilla = 3;

  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);
  LAM.caidaseg = function () {
    const X = i => 60 + 104 * i, y = t => 30 + 4.4 * 5 * t * t / 1; let s = pizarra(440, 262) + D('M30 30V240', 0, '#8FA0D0', 2);
    s += [0, 1, 2, 3].map(t => { const Y = 26 + 4.5 * 5 * t * t; return raya(`M30 ${Y}H200`, GU, 1.4) + sombra(bola(80, Y, 9, 'na')) + tt(18, Y + 5, t + ' s', 13, AM) + M(238, Y + 5, ['0', '10 m/s', '20 m/s', '30 m/s'][t], 13.5, AZ) + (t ? F(80, Y, 80, Y + 7 + 7 * t, AZ, 5) : ''); }).join('');
    s += [0, 1, 2].map(t => med0(150, 26 + 22.5 * t * t, 26 + 22.5 * (t + 1) * (t + 1), ['5 m', '15 m', '25 m'][t], [VE, AM, RO][t])).join('') + mueve(bola(0, 0, 9, 'na'), q => [80, 26 + 202.5 * q * q], 3, 24, 0);
    s += pil(352, 60, 'caída en cada segundo', '#fff', 12) + tt(352, 92, '5 m, 15 m, 25 m…', 15, VE) + pil(352, 140, 'rapidez', AZ, 12) + tt(352, 170, '+10 m/s cada segundo', 13.5, AZ);
    return hoja(s, 262, 'Lo que cae un cuerpo en cada segundo');
  };
  const med0 = (x, a, b, s, c) => medv(x, a + 2, b - 2, s, c);

  LAM.doscaida = function (N, _h, k) {
    const w = 210, h = 150; let s = pizarra(w, h) + suelo(0, w, 136);
    if (!k) s += mueve(bola(0, 0, 9, 'az'), q => { const t = Math.min(2, q * 2.4); return [70, 20 + 9 * t * t]; }, 3, 24, 0) + mueve(bola(0, 0, 9, 'na'), q => { const t = Math.min(2, q * 2.4); return [70, 127 - 53.5 * t + 9 * t * t]; }, 3, 24, 0) + F(94, 126, 94, 96, AM, 5) + M(112, 112, 'v_1', 14, AM) + tt(46, 25, 'B', 14, AZ) + tt(46, 131, 'A', 14, NA) + raya('M82 20H152M82 127H152', GU, 1.4) + medv(150, 20, 127, 'h');
    else { const y = t => 16 + 5 * t * t; s += [1, 2, 3, 4].map(t => sombra(bola(60, y(t), 7, 'na') + bola(60, y(t - 1), 7, 'az')) + med1(64 + t * 27, y(t - 1), y(t), [5, 15, 25, 35][t - 1])).join('') + mueve(bola(0, 0, 8, 'na'), q => [60, y(4 * q)], 3, 24, .5) + mueve(bola(0, 0, 8, 'az'), q => [60, y(Math.max(0, 4 * q - 1))], 3, 24, .5) + tt(146, 124, 'se separan', 12.5, AM); }
    return celda(s, w, h, N[k]);
  };
  const med1 = (x, a, b, n) => K.fina.cota(x, a, x, b, '', 0, 0, VE) + tt(x + 4, Math.min(132, b) - 1, n + ' m', 11, VE, 'start');
  LAM.doscaida.rejilla = 2;

  LAM.tiroespecial = function (N, _h, k) {
    const w = 210, h = 150; let s = pizarra(w, h);
    if (!k) { const f = q => { const t = 8 * q; return [44 + 18 * t, 62 - (30 * t - 5 * t * t) * .8 ]; }; s += D('M0 62H44V150H0Z', '#2C3A72', '#8FA0D0', 2, ' data-papel="#E3E9F7"') + suelo(44, w, 126) + tray(f) + raya('M44 62H200', GU, 1.4) + F(44, 62, 78, 36, AM, 5) + V(66, 28, 'v', AM, 15) + mueve(bola(0, 0, 7, 'na'), f, 3.4, 24, .7) + medv(196, 62, 126, 'y', RO); }
    else { const f = q => [24 + 150 * q, 126 - 150 * q * .62 - 150 * q * (1 - q) * .9]; s += D('M24 126H198L198 18Z', '#26305F', '#8FA0D0', 2.4, ' data-papel="#E3E9F7"') + tray(f) + F(24, 126, 46, 92, AM, 5) + V(26, 90, 'v', AM, 15) + mueve(bola(0, 0, 7, 'na'), f, 3, 24, .6) + raya('M174 33V126', GU, 1.6) + arco(24, 126, 34, 0, 32, VE, 'α', 12) + M(110, 142, 'x', 15, AZ) + M(186, 90, 'y', 15, RO); }
    return celda(s, w, h, N[k]);
  };
  LAM.tiroespecial.rejilla = 2;

  LAM.radian = function () {
    const X = 110, Y = 104, r = 78, a = 57.3; let s = pizarra(440, 206) + C(X, Y, r, 'none', st('#8FA0D0', 3)) + D(`M${X} ${Y}H${X + r}A${r} ${r} 0 0 0 ${f1(X + r * cs(a))} ${f1(Y - r * sn(a))}Z`, AM, 0, 0, ' opacity=".2"') + D(`M${X + r} ${Y}A${r} ${r} 0 0 0 ${f1(X + r * cs(a))} ${f1(Y - r * sn(a))}`, 0, VE, 7) + D(`M${X} ${Y}H${X + r}`, 0, AZ, 5) + D(`M${X} ${Y}L${f1(X + r * cs(a))} ${f1(Y - r * sn(a))}`, 0, GU, 3) + M(X + 40, Y + 18, 'R', 16, AZ) + M(X + 84, Y - 42, 'R', 16, VE) + arco(X, Y, 22, 0, a, AM) + tt(X + 34, Y - 13, '1 rad', 12, AM);
    s += Array.from({ length: 6 }, (_, i) => D(`M${f1(X + (r - 6) * cs(a * (i + 1)))} ${f1(Y - (r - 6) * sn(a * (i + 1)))}L${f1(X + (r + 6) * cs(a * (i + 1)))} ${f1(Y - (r + 6) * sn(a * (i + 1)))}`, 0, AM, 3)).join('') + mueve(C(0, 0, 5, '#fff', st(OS, 2)), q => [X + r * cs(-360 * q), Y + r * sn(-360 * q)], 7, 48, .3);
    s += pil(318, 44, '1 vuelta = 2π rad', AM, 14) + pil(318, 84, '180° = π rad', AZ, 14) + pil(318, 124, '1 rad ≈ 57,3°', VE, 14) + tt(318, 166, 'el radio entra 6,28 veces en la vuelta', 11.5);
    return hoja(s, 206, 'Un radián: el arco mide igual que el radio');
  };

  LAM.mcuvel = function (N, _h, k) {
    const w = 210, h = 150, X = 105, Y = 75, r = 46; let s = pizarra(w, h) + C(X, Y, r, 'none', st('#8FA0D0', 3));
    if (!k) s += [0, 60, 120, 180, 240, 300].map((a, i) => D(`M${X} ${Y}L${f1(X + r * cs(a))} ${f1(Y - r * sn(a))}`, 0, GU, 1.8) + tt(X + 64 * cs(a + 30), Y - 60 * sn(a + 30) + 4, '1 s', 11.5, AM)).join('') + gira(bola(X + r, Y, 8, 'na'), X, Y, 6, [0, -360]) + C(X, Y, 3, '#fff');
    else s += [20, 110, 200, 290].map(a => { const x = X + r * cs(a), y = Y - r * sn(a); return sombra(bola(x, y, 7, 'na')) + F(x, y, x - 32 * sn(a), y - 32 * cs(a), AZ, 5) + F(x, y, x - 24 * cs(a), y + 24 * sn(a), RO, 5); }).join('') + V(196, 28, 'v', AZ, 15) + V(X, Y + 6, 'a', RO, 14) + gira(bola(X + r, Y, 7, 'na'), X, Y, 6, [0, -360]);
    return celda(s, w, h, N[k]);
  };
  LAM.mcuvel.rejilla = 2;

  LAM.acelmcuv = function (N, _h, k) {
    const w = 210, h = 150, X = 78, Y = 118, r = 84, a = 48, x = X + r * cs(a), y = Y - r * sn(a), t = k ? -1 : 1; let s = pizarra(w, h) + D(`M${X + r} ${Y + 20}A${r} ${r} 0 0 0 ${X - 60} ${Y - 60}`, 0, '#8FA0D0', 3) + C(X, Y, 3.5, '#fff') + raya(`M${X} ${Y}L${f1(x)} ${f1(y)}`, GU, 1.6);
    const u = [-sn(a), -cs(a)], c = [-cs(a), sn(a)], P = (p, q) => [x + p * u[0] + q * c[0], y + p * u[1] + q * c[1]], A = P(36 * t, 0), B = P(0, 38), Z = P(36 * t, 38), W = P(62, 0);
    s += F(x, y, W[0], W[1], AZ, 5) + F(x, y, A[0], A[1], RO, 5.4) + F(x, y, B[0], B[1], VE, 5) + raya(`M${A.map(f1)}L${Z.map(f1)}L${B.map(f1)}`, GU, 1.4) + F(x, y, Z[0], Z[1], AM, 6) + bola(x, y, 8, 'na') + V(W[0] - 6, W[1] + 4, 'v', AZ, 14) + (k ? M(174, 88, 'a_t', 14, RO) : M(124, 24, 'a_t', 14, RO)) + M(B[0] + (k ? -14 : 14), B[1] + 10, 'a_c', 14, VE) + V(Z[0] + (k ? 14 : -10), Z[1] + 8, 'a', AM, 15) + pil(174, 134, k ? 'frena' : 'acelera', k ? NA : VE, 12);
    return celda(s, w, h, N[k]);
  };
  LAM.acelmcuv.rejilla = 2;

  // ---- ejemplos con dibujo por pasos
  const torre = (x, y, w, h) => edificio(x, y, w, h);
  ej('ejllave', 'Llave que cae 80 m', () => { const y = t => 40 + 8.5 * t * t; return suelo(0, 320, 184) + torre(22, 40, 72, 144) + mcv0(262, 40, 180, '80 m') + mueve(D('M0 -9V8M0 4h5M0 8h4', 0, '#FFE48A', 5) + C(0, -12, 5, 'none', st('#FFE48A', 5)), q => [130, y(4 * Math.min(1, q * 1.1))], 3, 24, .4) + raya('M130 40V180', GU, 1.6) +
    capa(1, pas(196, 24, 'v0 = 0', CE)) + capa(2, [1, 2, 3, 4].map(t => D(`M124 ${y(t)}h12`, 0, YA, 3) + tx(148, y(t) + 4, t + ' s', 12, YA, 'start')).join('')) + capa(3, F(130, 150, 130, 178, CE, 5)) + capa(4, pas(206, 150, '40 m/s', V2, 14)); });
  const mcv0 = (x, a, b, s) => medv(x, a, b, s, '#C9D3F5', 13);

  ej('ejsubida', 'Pelota lanzada a 20 m/s', () => suelo(0, 320, 186) + gente(60, 186, .8, AZ, 'a') + raya('M100 146V36M130 146V36', GU, 1.6) + raya('M100 36Q115 22 130 36', GU, 1.6) + mueve(bola(0, 0, 8, 'na'), q => { const t = 4 * q; return [t < 1.8 ? 100 : t > 2.2 ? 130 : 100 + 75 * (t - 1.8), 146 - 27.5 * (4 * t - t * t)]; }, 4, 40, 0) + F(82, 142, 82, 108, AZ, 5) + tx(48, 104, '20 m/s', 13, AZ) +
    capa(1, pas(52, 66, 'sube 2 s', CE)) + capa(2, pas(168, 60, 'baja 2 s', YA) + pas(168, 118, 'vuelo: 4 s', YA)) + capa(3, mcv(230, 36, 146, '20 m', CE)) + capa(4, pas(270, 176, '4 s y 20 m', V2)));

  ej('ejazotea', 'Lanzada hacia arriba desde 60 m', () => { const y = t => 70 - 1.8 * (20 * t - 5 * t * t), f = q => { const t = 6 * q; return [116 + (t < 2 ? 0 : t < 2.6 ? 34 * (t - 2) : 20), y(t)]; }; return suelo(0, 320, 186) + torre(20, 76, 84, 110) + mueve(bola(0, 0, 7, 'na'), f, 4.5, 48, .3) + raya('M116 70V34M136 34V180', GU, 1.6) + F(104, 68, 104, 40, AZ, 5) + tx(76, 50, '20 m/s', 13, AZ) + raya('M110 70H290', GU, 1.4) +
    capa(1, mcv(214, 70, 184, 'y = −60 m', CE)) + capa(2, pas(236, 28, '(t − 6)(t + 2) = 0', CE, 12)) + capa(3, pas(172, 94, 't = 6 s', YA)) + capa(4, F(136, 150, 136, 182, V2, 5)) + capa(5, pas(272, 160, '40 m/s', V2, 14)); });

  ej('ejabajo', 'Lanzada hacia abajo desde 60 m', () => suelo(0, 320, 186) + torre(20, 46, 80, 140) + raya('M124 40V180', GU, 1.6) + mueve(bola(0, 0, 8, 'na'), q => { const t = 3 * Math.min(1, q * 1.1); return [124, 40 + 2.32 * (5 * t + 5 * t * t)]; }, 3, 24, 0) + F(142, 40, 142, 60, AZ, 5) + tx(172, 55, '5 m/s', 13, AZ) + mcv0(280, 40, 182, '60 m') +
    capa(1, pas(204, 92, 'sin tiempo', CE)) + capa(2, pas(204, 122, 'vf² = 1225', YA)) + capa(3, F(142, 142, 142, 182, V2, 5.5) + pas(204, 164, '35 m/s', V2, 14)));

  ej('ejdosbolas', 'Choque de dos bolas', () => { const y = h => 184 - 2.4 * h, t = q => Math.min(2, q * 2.3); return suelo(0, 320, 192) + raya('M110 40V184', GU, 1.6) + mueve(bola(0, 0, 8, 'na'), q => [110, y(30 * t(q) - 5 * t(q) * t(q))], 3.2, 28, 0) + mueve(bola(0, 0, 8, 'az'), q => [110, y(60 - 5 * t(q) * t(q))], 3.2, 28, 0) + tx(84, 45, 'B', 16, AZ) + tx(84, 188, 'A', 16, NA) + F(132, 184, 132, 150, AM, 5) + tx(166, 172, '30 m/s', 13, AM) + mcv0(40, y(60), y(0), '60 m') +
    capa(1, pas(214, 20, 't = 60 ÷ 30 = 2 s', CE)) + capa(2, raya(`M110 ${y(40)}H290`, GU, 1.8) + mcv(186, y(60), y(40), '20 m', YA)) + capa(3, mcv(262, y(40), y(0), '40 m', V2)) + capa(4, late(C(110, y(40), 13, 'none', st(V2, 4))))});

  ej('ejcocos', 'Dos cocos con 2 s de diferencia', () => { const y = h => 26 + 1.28 * h, co = D('M-7 0A7 7 0 1 0 7 0A7 7 0 1 0 -7 0', '#7A4A22', '#E9BE86', 2) + C(-2, -2, 1, OS) + C(2, -2, 1, OS); return raya(`M150 26V${y(125)}`, GU, 1.6) + D('M70 26H150', 0, '#8FA0D0', 3) + mueve(co, q => [150, y(5 * (5 * q) ** 2)], 4, 30, 1) + mueve(co, q => [150, y(5 * Math.max(0, 5 * q - 2) ** 2)], 4, 30, 1) + tx(180, y(125) + 5, '1.º', 13, NA) + tx(180, y(45) + 5, '2.º', 13, NA) +
    capa(1, mcv(40, 26, y(125), '125 m', CE)) + capa(2, mcv(96, 26, y(45), '45 m', YA)) + capa(3, raya(`M196 ${y(45)}H270M196 ${y(125)}H270`, GU, 1.6)) + capa(4, mcv(250, y(45), y(125), '80 m', V2, 14)); });

  const curva = (x0, y0, vx, vy, e, T) => q => { const t = T * q; return [x0 + vx * t * e, y0 - (vy * t - 5 * t * t) * e]; };
  ej('ejcomponentes', 'Los componentes un segundo después', () => { const f = curva(24, 176, 30, 40, 1.14, 8), P = f(.125); return suelo(0, 320, 184) + tray(f) + mueve(bola(0, 0, 7, 'na'), f, 4, 32, 0) + F(24, 176, 24 + 42, 176 - 56, AM, 5) + tx(214, 118, 'sale a 50 m/s', 13, AM) + arco(24, 176, 22, 0, 53, RO, '53°', 14) +
    capa(1, F(24, 176, 66, 176, V2, 5) + F(24, 176, 24, 120, CE, 5) + pas(120, 164, '30', V2) + pas(18, 112, '40', CE, 12)) + capa(2, F(P[0], P[1], P[0], P[1] - 42, CE, 5) + pas(P[0] - 4, P[1] - 60, 'vy = 30', CE, 12)) + capa(3, F(P[0], P[1], P[0] + 42, P[1], V2, 5) + F(P[0], P[1], P[0] + 42, P[1] - 42, YA, 5.5)) + capa(4, pas(232, 30, 'v = 30√2 m/s', V2, 14)); });

  ej('ejbalon', 'Tiempo, altura y alcance de un balón', () => { const f = curva(30, 160, 40, 30, 1.06, 6), P = f(.5); return suelo(0, 320, 168) + tray(f) + mueve(C(0, 0, 7, '#fff', st(OS, 2)) + D('M-3 -1.6L0 -3.6L3 -1.6L2 2H-2Z', OS), f, 4, 32, 0) + F(30, 160, 86, 118, AM, 5) + tx(56, 108, '50 m/s', 13, AM) + arco(30, 160, 24, 0, 37, RO, '37°', 15) +
    capa(1, F(30, 160, 74, 160, V2, 5) + F(30, 160, 30, 127, CE, 5) + pas(100, 150, '40', V2, 12) + pas(24, 114, '30', CE, 12)) + capa(2, pas(P[0], 34, '6 s de vuelo', YA)) + capa(3, raya(`M${P[0]} ${P[1]}V160`, GU, 1.6) + mcv(P[0], P[1] + 3, 160, '45 m', CE)) + capa(4, mc(30, 30 + 254.4, 192, '240 m', V2, 14)); });

  ej('ejangulo', 'Ángulo con la altura y el alcance', () => { const f = q => [36 + 248 * q, 160 - 4 * 47 * q * (1 - q)]; return suelo(0, 320, 168) + tray(f) + mueve(bola(0, 0, 7, 'na'), f, 4, 32, .3) + mc(36, 284, 192, 'L = 80 m', '#C9D3F5') + raya('M160 113V160', GU, 1.6) + tx(192, 140, 'H = 15 m', 13) + 
    capa(1, D('M36 160L160 66V160', 0, CE, 3) + pas(206, 90, '2H = 30 m', CE, 12)) + capa(2, pas(116, 149, 'L/2 = 40 m', YA, 12)) + capa(3, arco(36, 160, 32, 0, 37, V2) + pas(60, 100, '37°', V2, 14)); });

  ej('ejhoyo', 'Tiro horizontal hacia un hoyo', () => { const f = q => { const z = Math.min(1, q * 1.15); return [92 + 150 * z, 46 + 132 * z * z]; }; return suelo(0, 232, 184) + suelo(254, 320, 184) + D('M232 184v14h22v-14', 0, '#8FA0D0', 3) + torre(22, 60, 60, 124) + D('M18 54H92', 0, '#C9D3F5', 5) + tray(q => [92 + 150 * q, 46 + 132 * q * q]) + mueve(bola(0, 0, 7, 'na'), f, 3, 28, 0) + F(92, 46, 132, 46, AM, 5) + tx(120, 34, 'v0', 14, AM) + mcv0(290, 46, 184, '45 m') + mc(84, 242, 200, '15 m', '#C9D3F5') +
    capa(1, pas(230, 60, 't = 3 s', CE)) + capa(2, pas(130, 160, '15 = 3 v0', YA)) + capa(3, pas(230, 92, '5 m/s', V2, 14)); });

  ej('ejavion', 'Paquete soltado desde un avión', () => { const X = m => 26 + .44 * m, f = q => { const z = Math.min(1, q * 1.1); return [X(600 * z), 48 + 116 * z * z]; }; const av = D('M-26 0Q-24 -8 -10 -8H14Q28 -6 30 0Q20 5 -14 5Z', '#D5DCEC', OS, 2) + D('M-22 -5L-30 -18H-22L-12 -7ZM0 1L-12 13H-3L12 2Z', '#8E9ABF', OS, 1.6); const bo = D('M-20 0H20L13 10H-14Z', RO, OS, 2) + D('M-6 0V-9H7L11 0Z', '#E8ECF8', OS, 1.6); return D('M0 174H320V210H0Z', '#2374B8', 0, 0, ' data-papel="#CFE9FF"') + tray(q => [X(600 * q), 48 + 116 * q * q]) + mueve(av, q => [X(600 * Math.min(1, q * 1.1)), 40], 5, 28, 0) + mueve(R(-5, -5, 10, 10, 2, '#B5793E', st(OS, 1.6)), f, 5, 28, 0) + mueve(bo, q => [X(480 + 120 * Math.min(1, q * 1.1)), 166], 5, 28, 0) + mcv0(29, 60, 172, '180 m') + mc(X(0) + 10, X(480), 196, '480 m', '#C9D3F5') + tx(X(480) - 8, 146, '20 m/s', 12.5, RO) +
    capa(1, pas(120, 116, 't = 6 s', CE)) + capa(2, mc(X(480), X(600), 196, '120 m', YA, 12)) + capa(3, pas(110, 148, '6v = 600 m', YA)) + capa(4, pas(250, 78, '100 m/s', V2, 14)); });

  ej('ejacantilado', 'Lanzamiento desde un acantilado', () => { const f = curva(40, 74, 40, 30, .8, 8); const g = q => { const p = f(q); return [40 + 236 * q, 74 - (30 * 8 * q - 320 * q * q) * 1.3]; }; return D('M0 74H40V184H0Z', '#2C3A72', '#8FA0D0', 2.4, ' data-papel="#E3E9F7"') + suelo(40, 320, 184) + tray(g) + mueve(bola(0, 0, 7, 'na'), g, 4.5, 36, 0) + F(40, 74, 84, 41, AM, 5) + tx(40, 38, '50 m/s', 13, AM) + raya('M40 74H300', GU, 1.4) + mcv0(292, 74, 178, '80 m') +
    capa(1, F(40, 74, 84, 74, V2, 5) + pas(108, 88, '40', V2, 12) + F(40, 74, 40, 46, CE, 5) + pas(20, 60, '30', CE, 12)) + capa(2, pas(250, 22, '−80 = 30t − 5t²', CE, 12)) + capa(3, pas(170, 120, 't = 8 s', YA)) + capa(4, K.fina.cota(40, 200, 276, 200, '', 0, 0, V2)) + capa(5, pas(158, 172, '320 m', V2, 14)); });

  ej('ejpendientetiro', 'Tiro horizontal sobre una pendiente', () => { const f = q => { const z = Math.min(1, q * 1.15); return [40 + 176 * z, 36 + 132 * z * z]; }; return D('M40 36L237 184H40Z', '#26305F', '#8FA0D0', 2.4, ' data-papel="#E3E9F7"') + suelo(10, 310, 184) + tray(q => [40 + 176 * q, 36 + 132 * q * q]) + mueve(bola(0, -7, 7, 'na'), f, 3.4, 28, 0) + F(40, 30, 84, 30, AM, 5) + tx(112, 34, '20 m/s', 13, AM) + arco(237, 184, 34, 143, 180, RO) + tx(188, 181, '37°', 12, RO) +
    capa(1, raya('M216 168H40', GU, 1.8) + pas(256, 60, '5t/20 = 3/4', CE)) + capa(2, pas(256, 90, 't = 3 s', YA)) + capa(3, pas(110, 168, 'x = 60 m', CE, 12) + pas(40, 104, 'y = 45 m', CE, 12)) + capa(4, K.fina.cota(50, 32, 226, 164, '', 0, 0, V2)) + capa(5, pas(256, 120, 'd = 75 m', V2, 14)); });

  ej('ejventilador', 'Aspas de un ventilador', () => C(100, 104, 78, 'none', st('#8FA0D0', 3.4)) + gira([0, 120, 240].map(a => G(`rotate(${a} 100 104)`, D('M100 104C80 84 82 44 100 30C116 44 112 84 100 104Z', '#5CC8FF', '#0E3F66', 2))).join('') + C(100, 32, 5, AM, st(OS, 2)), 100, 104, 5) + C(100, 104, 9, '#D5DCEC', st(OS, 2)) + med(100, 178, 104, '0,5 m', '#C9D3F5') + tx(252, 34, '120 rpm', 15, AM) +
    capa(1, pas(252, 76, '× π/30', CE) + pas(252, 106, 'ω = 4π rad/s', CE)) + capa(2, F(100, 26, 154, 26, YA, 5.5) + tx(166, 22, 'v', 16, YA)) + capa(3, pas(252, 150, 'v = 2π m/s', V2, 14)));

  ej('ejhonda', 'Piedra atada a una cuerda', () => { const X = 104, Y = 106, r = 74, a = 40, x = X + r * cs(a), y = Y - r * sn(a); return C(X, Y, r, 'none', st('#8FA0D0', 2.4)) + gira(D(`M${X} ${Y}H${X + r}`, 0, '#F0D9A8', 4) + bola(X + r, Y, 9, 'gr'), X, Y, 4, [0, -360]) + C(X, Y, 5, AM, st(OS, 2)) + tx(X - 34, Y + 24, '0,5 m', 13) + tx(248, 34, 'ω = 6 rad/s', 15, AM) +
    capa(1, sombra(bola(x, y, 9, 'gr')) + F(x, y, x - 46 * sn(a), y - 46 * cs(a), CE, 5.5) + pas(248, 72, 'v = 3 m/s', CE)) + capa(2, F(x, y, x - 46 * cs(a), y + 46 * sn(a), YA, 5.5) + pas(248, 106, '36 (0,5)', YA)) + capa(3, pas(248, 142, '18 m/s²', V2, 15)); });

  ej('ejfrenarueda', 'Rueda que frena', () => { const X = 86, Y = 100; return `<g>${C(X, Y, 62, 'none', st('#8E9ABF', 14))}${[0, 45, 90, 135].map(a => G(`rotate(${a} ${X} ${Y})`, D(`M${X - 58} ${Y}H${X + 58}`, 0, '#C9D3F5', 3.4))).join('')}${C(X, Y - 62, 5, AM, st(OS, 2))}<animateTransform attributeName="transform" type="rotate" values="${Array.from({ length: 25 }, (_, i) => { const t = 4 * i / 24; return f1((20 * t - 2.5 * t * t) * 57.3 / 4) + ` ${X} ${Y}`; }).join(';')}" dur="5s" repeatCount="indefinite"/></g>` + C(X, Y, 8, '#D5DCEC', st(OS, 2)) + tx(230, 26, '20 rad/s → 0', 14, AM) + tx(230, 48, 'en 4 s', 14, AM) +
    capa(1, pas(230, 80, 'α = −5 rad/s²', CE)) + capa(2, D('M176 184V122L290 184Z', YA, 0, 0, ' opacity=".28"') + D('M176 184V116M170 184H304', 0, '#8FA3D9', 2.2) + D('M176 122L290 184', 0, AZ, 4.4) + tx(162, 126, '20', 12) + tx(290, 200, '4 s', 12) + tx(210, 174, '40 rad', 13, YA)) + capa(3, pas(86, 190, '6,4 vueltas', V2)); });

  ej('ejatotal', 'Aceleración total en una curva', () => { const X = 70, Y = 160, r = 108, a = 45, x = X + r * cs(a), y = Y - r * sn(a), u = [-sn(a), -cs(a)], c = [-cs(a), sn(a)], P = (p, q) => [x + p * u[0] + q * c[0], y + p * u[1] + q * c[1]], A = P(48, 0), B = P(0, 64), Z = P(48, 64); return D(`M${X + r} ${Y + 20}A${r} ${r} 0 0 0 ${X - 40} ${Y - 100}`, 0, '#8FA0D0', 3) + C(X, Y, 4, '#fff') + raya(`M${X} ${Y}L${f1(x)} ${f1(y)}`, GU, 1.6) + tx(X + 26, Y - 6, '2 m', 13) + F(x, y, A[0], A[1], RO, 5.4) + tx(A[0] + 22, A[1] - 8, '6 m/s²', 13, RO) + bola(x, y, 10, 'na') + tx(x + 34, y + 26, '4 m/s', 13, AZ) +
    capa(1, F(x, y, B[0], B[1], CE, 5.4) + pas(250, 88, 'ac = 8 m/s²', CE)) + capa(2, raya(`M${A.map(f1)}L${Z.map(f1)}L${B.map(f1)}`, GU, 1.8) + F(x, y, Z[0], Z[1], V2, 6) + pas(250, 120, '√(6² + 8²)', YA)) + capa(3, pas(250, 154, 'a = 10 m/s²', V2, 14)); });

  ej('ejpoleas', 'Tres poleas', () => { const ru = (x, y, r, t, c) => gira(C(x, y, r, c, st(OS, 2.4)) + C(x, y, r * .72, '#22295C', st(OS, 1.4)) + [0, 60, 120].map(a => G(`rotate(${a} ${x} ${y})`, D(`M${x - r * .74} ${y}H${x + r * .74}`, 0, c, 3))).join(''), x, y, t); return ru(232, 104, 60, 2.4, MO) + D('M88 46L236 80M88 162L236 128', 0, '#B5793E', 4.6) + ru(82, 104, 58, 6, NA) + ru(232, 104, 24, 2.4, AZ) + C(82, 104, 5, '#fff') + C(232, 104, 4, '#fff') + tx(20, 40, 'A', 16, NA) + tx(232, 96, 'B', 13, '#fff') + tx(300, 54, 'C', 16, MO) + tx(82, 184, '10 cm; 6 rad/s', 13, NA) + tx(206, 190, 'B: 4 cm; C: 12 cm', 13) +
    capa(1, F(120, 50, 162, 60, CE, 5) + pas(152, 34, 'igual v', CE)) + capa(2, pas(152, 104, '15 rad/s', YA, 12)) + capa(3, F(232, 44, 282, 44, V2, 5.5)) + capa(4, pas(262, 20, '180 cm/s', V2, 14)); });
});
