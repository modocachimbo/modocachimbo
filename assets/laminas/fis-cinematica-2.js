/* Láminas de Física · Cinemática II: caída libre, parabólico y circular (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, pasto, bola, gente, polea, mueve, gira, hoja, celda, f1 } = K;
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
    s += F(404, 250, 404, 312, RO, 5) + V(404, 240, 'g', RO, 18) + T(136, 372, 'm/s', 12, GR);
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
    s += L(N, 0, 352, 36, 262, 68) + L(N, 1, 104, 24, 262, 129) + L(N, 2, 366, 216, X + 80, Y) + L(N, 3, 380, 128, X + 34, Y - 12) + L(N, 4, 208, 316, 224, 236);
    return hoja(s, 340, 'Movimiento circular');
  };

  LAM.transmision = function (N, _h, k) {
    const w = 210, h = 130; let s = panel(w, h) + malla(w, h, 18);
    const rue = (x, y, r, t, c) => gira(C(x, y, r, c, st(OS, 2.4)) + C(x, y, r * .74, '#22295C', st(OS, 1.4)) + [0, 60, 120].map(a => G(`rotate(${a} ${x} ${y})`, D(`M${x - r * .8} ${y}H${x + r * .8}`, 0, c, 4))).join('') + C(x, y - r * .87, r * .1 + 1.6, '#fff', st(OS, 1)), x, y, t) + C(x, y, 5, '#fff', st(OS, 1.6));
    if (k === 0) s += D('M68 26L156 48A18 18 0 0 1 156 82L68 104', 0, '#0A0D20', 7) + D('M68 26L156 48A18 18 0 0 1 156 82L68 104', 0, '#B5793E', 4) + rue(62, 65, 39, 6, NA) + rue(152, 65, 17, 6 * 17 / 39, AZ) + F(92, 22, 130, 31, VE, 4) + V(116, 18, 'v', VE, 15) + M(62, 122, 'lenta', 12, NA) + M(158, 104, 'rápida', 12, AZ);
    else s += gira(C(82, 66, 48, NA, st(OS, 2.4)) + C(82, 66, 38, '#22295C', st(OS, 1.4)) + C(82, 66, 24, AZ, st(OS, 2.4)) + C(82, 66, 15, '#22295C', st(OS, 1.4)) + D('M82 66V18', 0, '#fff', 2) + F(82, 18, 128, 18, VE, 4.4) + F(82, 42, 105, 42, RO, 4.4), 82, 66, 5) + C(82, 66, 5, '#fff', st(OS, 1.6)) + pil(174, 40, 'más lejos', VE, 11) + T(174, 62, 'más rápido', 12, GR) + pil(174, 92, 'más cerca', RO, 11);
    return celda(s, w, h, N[k]);
  };
  LAM.transmision.rejilla = 2;
});
