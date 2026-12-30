/* Láminas de Física · Electrostática (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, suelo, techo, gente, mueve, gira, varia, ejes, hoja, celda, f1, pizarra, late, auto, GU, tt, sombra, med, medv, tray, reloj, agua, plano: EJP, ej, mc, mcv, capa, pas, tx, CE, YA, V2, muelle, polea, bola, bloque, cuerda, llanta } = K.fina;
  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);
  const mas = (x, y, r) => C(x, y, r, '#E8392D', st(OS, r > 6 ? 2 : 1)) + D(`M${x - r * .5} ${y}h${r}M${x} ${y - r * .5}v${r}`, 0, '#fff', r > 6 ? r * .24 : 1.6);
  const men = (x, y, r) => C(x, y, r, '#1C7FD0', st(OS, r > 6 ? 2 : 1)) + D(`M${x - r * .5} ${y}h${r}`, 0, '#fff', r > 6 ? r * .24 : 1.6);
  const q = (x, y, r, s) => (s > 0 ? mas : men)(x, y, r) + (r > 9 ? E(x - r * .35, y - r * .5, r * .28, r * .18, '#fff', ' opacity=".45"') : '');
  // línea de campo desde puntos, con su punta a mitad de camino
  const lin = (p, c) => { const i = Math.floor(p.length * .5), a = p[i - 1], b = p[i], g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3; return D('M' + p.map(z => f1(z[0]) + ' ' + f1(z[1])).join('L'), 0, c, 2) + D('M-5 -4.5L3 0L-5 4.5', 0, c, 2.6, ` transform="translate(${f1(b[0])} ${f1(b[1])}) rotate(${f1(g)})"`); };
  // integra el campo real de varias cargas [x, y, signo]
  const campo = (qs, x, y, s, w, h) => { const p = [[x, y]]; for (let i = 0; i < 400; i++) { let ex = 0, ey = 0, r0 = 99; qs.forEach(z => { const dx = x - z[0], dy = y - z[1], r = Math.hypot(dx, dy) || .1; ex += z[2] * dx / r ** 3; ey += z[2] * dy / r ** 3; r0 = Math.min(r0, i > 8 ? r : 99); }); const e = Math.hypot(ex, ey) || 1e-9; x += s * 2 * ex / e; y += s * 2 * ey / e; if (x < 3 || y < 3 || x > w - 3 || y > h - 3 || r0 < 13) break; p.push([x, y]); } return s < 0 ? p.reverse() : p; };

  LAM.signocarga = function (N, _h, k) {
    const w = 200, h = 130, u = z => Math.sin(z * Math.PI) ** 2, d = k ? -10 : 10; let s = panel(w, h, ['#4A2350', '#23492F'][k]) + malla(w, h, 20);
    const par = (y, a, b) => mueve(q(0, 0, 16, a) + F(k ? 20 : -20, 0, k ? 44 : -44, 0, AM, 4.5), z => [(k ? 48 : 74) - d * u(z), y], 2.4, 12) + mueve(q(0, 0, 16, b) + F(k ? -20 : 20, 0, k ? -44 : 44, 0, AM, 4.5), z => [(k ? 152 : 126) + d * u(z), y], 2.4, 12);
    return celda(s + (k ? par(65, 1, -1) : par(40, 1, 1) + par(92, -1, -1)), w, h, N[k]);
  };
  LAM.signocarga.rejilla = 2;

  LAM.electriza = function (N, _h, k) {
    const w = 160, h = 130; let s = panel(w, h, ['#22306B', '#4A3416', '#23492F'][k]) + malla(w, h, 16);
    if (k === 0) s += D('M18 112Q14 58 44 46Q76 36 88 62L86 80Q92 88 84 92Q86 110 70 112Z', '#E8B48A', OS, 2.4) + D('M16 92Q8 44 42 32Q80 24 90 60Q70 48 54 58Q40 66 38 92Z', '#3A2418', OS, 2.4) + C(76, 72, 2.6, OS) + mueve(R(-8, -8, 74, 14, 4, '#E05A8A', st(OS, 2)) + D('M-4 6v12M2 6v12M8 6v12M14 6v12M20 6v12M26 6v12M32 6v12M38 6v12', 0, '#E05A8A', 3.4) + [0, 1, 2, 3].map(i => q(6 + i * 15, -1, 5, -1)).join(''), z => [72 - 16 * Math.sin(z * 6.283), 34 + 8 * Math.sin(z * 6.283)], 2, 12) + [[26, 78], [30, 60], [24, 96]].map(p => q(p[0], p[1], 5, 1)).join('');
    if (k === 1) s += D('M52 68V116M116 68V116', 0, '#C9D3F5', 6) + suelo(10, 150, 118) + C(52, 56, 25, '#94A2C4', st(OS, 2.4)) + C(104, 56, 25, '#94A2C4', st(OS, 2.4)) + [[40, 46], [54, 40], [38, 62], [54, 68]].map(p => q(p[0], p[1], 5.4, -1)).join('') + [0, .5].map(b => mueve(q(0, 0, 5.4, -1), z => [64 + 28 * z, 56], 1.6, 6, 1, b)).join('') + [[106, 40], [118, 52], [116, 68]].map(p => q(p[0], p[1], 5.4, -1)).join('');
    if (k === 2) s += mueve(E(0, 0, 26, 32, '#E05A8A', st(OS, 2.4)) + D('M0 32l-5 7h10ZM0 39q-8 12 2 20q8 8 0 16', '#E05A8A', OS, 1.6) + [[-4, -14], [10, 2], [-2, 16], [14, -14], [14, 17]].map(p => q(p[0], p[1], 5.2, -1)).join(''), z => [74 - 4 * Math.sin(z * 6.283), 50], 3, 10) + R(116, 0, 44, 130, 0, '#C99A5B') + D('M116 0V130', 0, '#5A3310', 2.4) + [18, 40, 62, 84].map((y, i) => q(124, y, 5.2, 1) + q(148, y + 4, 5.2, -1)).join('');
    return celda(s, w, h, N[k]);
  };
  LAM.electriza.rejilla = 3;

  LAM.grafcoulomb = function () {
    const f = d => 1 / (d * d), F1 = (y, d, n, t) => q(40, y, 13, 1) + mueve(q(0, 0, 13, 1), () => [40 + d, y], 9, 1) + F(40 + d + 16, y, 40 + d + 16 + n, y, AM, 6) + cota(40, y + 22, 40 + d, y + 22, '') + pil(40 + d + 34 + n, y, t, AM, 13);
    const g = ejes(262, 196, 150, 150, '', 'F'), P = Array.from({ length: 24 }, (_, i) => 1 + i * 2.2 / 23);
    let s = panel(440, 244) + malla(440, 244, 20) + F1(36, 40, 76, 'F') + F1(104, 80, 19, 'F/4') + F1(172, 120, 10, 'F/9') + M(60, 80, 'd', 14) + M(80, 148, '2d', 14) + M(100, 216, '3d', 14) + g.s;
    const p = d => [d / 3.4, f(d) * .9]; s += g.lin(P.map(p), RO, 5) + [1, 2, 3].map((d, i) => { const z = g.p(...p(d)); return raya(`M${z[0]} ${z[1]}V196`, GU, 1.4) + C(z[0], z[1], 5.5, AM, st(OS, 2)) + M(z[0], 214, ['d', '2d', '3d'][i], 13); }).join('') + g.pto(z => p(1 + 2.2 * z), 4) + T(394, 232, 'distancia', 12, GR);
    return hoja(s, 244, 'La fuerza baja con el cuadrado de la distancia');
  };

  LAM.lineascampo = function (N, _h, k) {
    const w = 200, h = 150, Q = [[[100, 75, 1]], [[100, 75, -1]], [[60, 75, 1], [140, 75, -1]], [[60, 75, 1], [140, 75, 1]]][k], c = [RO, AZ, VE, AM][k], n = k < 2 ? 12 : 12; let s = panel(w, h, ['#4A2350', '#1C4560', '#23492F', '#4A3416'][k]);
    Q.forEach((z, j) => { for (let i = 0; i < n; i++) { const a = (i + .5) * 2 * Math.PI / n, sg = z[2]; if (k === 2 && j && Math.cos(a) < .1) continue; const p = campo(Q, z[0] + 15 * Math.cos(a), z[1] + 15 * Math.sin(a), sg, w, h); if (p.length < 5) continue; s += lin(p, c); if (i % 2 === 0 || k > 1 && i % 3 === 1) s += K.meFl('M' + p.filter((_, m) => m % 3 === 0 || m === p.length - 1).map(v => v.map(f1).join(' ')).join('L'), C(0, 0, 2.6, '#fff'), Math.max(1.2, p.length / 28), i * .13); } });
    if (k === 3) s += C(100, 75, 5, OS, st('#fff', 1.8)) + pil(100, 134, 'E = 0', '#fff', 12);
    return celda(s + Q.map(z => q(z[0], z[1], 14, z[2])).join(''), w, h, N[k]);
  };
  LAM.lineascampo.rejilla = 4;

  LAM.campopunto = function () {
    const f = (y, sg) => q(70, y, 22, sg) + raya(`M94 ${y}H380`, GU, 1.6) + (sg > 0 ? F(270, y, 350, y, RO, 7) : F(270, y, 190, y, AZ, 7)) + C(270, y, 6.5, AM, st(OS, 2)) + M(270, y - 16, 'P', 16, AM) + V(sg > 0 ? 340 : 200, y - 16, 'E', sg > 0 ? RO : AZ, 17);
    return hoja(panel(440, 204) + malla(440, 204, 20) + f(54, 1) + f(140, -1) + T(92, 92, 'se aleja de la carga +', 12, GR, 'start') + T(92, 178, 'se acerca a la carga −', 12, GR, 'start') + K.meFl('M284 54H400', q(0, 0, 7, 1), 2.4, 0) + K.meFl('M256 140H112', q(0, 0, 7, 1), 2.8, 0), 204, 'Dirección del campo eléctrico en un punto');
  };

  LAM.campounif = function () {
    let s = panel(440, 230) + malla(440, 230, 20) + R(70, 34, 300, 16, 4, '#E8392D', st(OS, 2.4)) + R(70, 170, 300, 16, 4, '#1C7FD0', st(OS, 2.4)) + [90, 130, 170, 210, 250, 290, 330, 350].map(x => D(`M${x - 4} 42h8M${x} 38v8M${x - 4} 178h8`, 0, '#fff', 2)).join('');
    s += [100, 150, 200, 250, 300, 340].map(x => lin([[x, 52], [x, 80], [x, 116], [x, 142], [x, 168]], '#9FD8FF')).join('') + mueve(q(0, 0, 11, 1) + F(0, 14, 0, 38, AM, 4.5), z => [125, 66 + 62 * z * z], 2.6, 12, 0) + mueve(q(0, 0, 11, -1) + F(0, -14, 0, -38, AM, 4.5), z => [275, 154 - 62 * z * z], 2.6, 12, 0) + V(225, 116, 'E', '#9FD8FF', 18) + cota(394, 50, 394, 170, '') + pil(394, 110, 'd', '#fff', 14, 26);
    s += T(125, 214, 'la + va a favor', 13, GR) + T(290, 214, 'la − va en contra', 13, GR) + T(40, 47, '+', 20, RJ) + T(40, 183, '−', 20, AZ);
    return hoja(s, 230, 'Campo eléctrico uniforme entre dos placas');
  };

  LAM.equipot = function () {
    const X = 170, Y = 125, r = [36, 54, 108], v = ['900 V', '600 V', '300 V']; let s = panel(440, 250) + malla(440, 250, 20) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6 + .26, l = 118; return lin([.18, .45, .72, 1].map(z => [X + l * z * Math.cos(a), Y + l * z * Math.sin(a)]), 'rgba(255,95,162,.75)'); }).join('');
    s += r.map((z, i) => C(X, Y, z, 'none', st([RJ, NA, AM][i], 3, ' stroke-dasharray="8 5"'))).join('') + q(X, Y, 18, 1) + r.map((z, i) => { const y = [70, 125, 180][i], c = [RJ, NA, AM][i], a = [-.9, -.12, .5][i]; return D(`M${f1(X + z * Math.cos(a))} ${f1(Y + z * Math.sin(a))}L322 ${y}H336`, 0, c, 1.6) + pil(372, y, v[i], c, 15); }).join('');
    s += gira(C(X + 108, Y, 7, '#fff', st(OS, 2)), X, Y, 9) + T(372, 226, 'lejos: menos voltios', 11, GR);
    return hoja(s, 250, 'Superficies equipotenciales');
  };

  LAM.condensador = function (N) {
    const cx = [0, 1, 2, 3, 4, 5]; let s = panel(440, 330) + malla(440, 330, 20);
    s += D('M150 122H60V262H184M290 122H380V262H256', 0, OS, 9) + D('M150 122H60V262H184M290 122H380V262H256', 0, '#E08A4A', 5) + R(166, 54, 108, 136, 0, '#5C7FA8', ' opacity=".55"') + cx.map(i => { const y = 66 + i * 22; return G(`translate(220 ${y})`, E(0, 0, 22, 8, '#22306B', st('#9FB4E8', 1.4)) + T(-13, 5, '−', 13, '#7CC8FF') + T(13, 5, '+', 13, '#FF9A90')); }).join('');
    s += R(150, 48, 16, 148, 3, '#E8392D', st(OS, 2.4)) + R(274, 48, 16, 148, 3, '#1C7FD0', st(OS, 2.4)) + cx.map(i => `<g>${D(`M154 ${66 + i * 22}h8M158 ${62 + i * 22}v8`, 0, '#fff', 2.2)}${D(`M278 ${66 + i * 22}h8`, 0, '#fff', 2.2)}${varia('opacity', [0, 0, ...Array(6).fill(0).map((_, j) => j >= i ? 1 : .1), 1, 1], 6)}</g>`).join('');
    s += R(184, 238, 72, 48, 6, '#2B3352', st(OS, 2.4)) + R(184, 238, 22, 48, 6, '#E8392D', st(OS, 2.4)) + T(195, 268, '+', 18) + T(238, 268, '−', 18) + [0, 1, 2, 3].map(i => K.meFl('M150 122H60V262H180', q(0, 0, 6, -1), 4, i) + K.meFl('M258 262H380V122H294', q(0, 0, 6, -1), 4, i)).join('');
    s += L(N, 0, 88, 32, 156, 58) + L(N, 1, 354, 32, 284, 58) + L(N, 2, 220, 218, 220, 184) + L(N, 3, 220, 312, 220, 280);
    return hoja(s, 330, 'Un capacitor que se carga');
  };

  LAM.asociacond = function (N, _h, k) {
    const w = 200, h = 170, co = (x, y, c, n) => R(x - 12, y - 20, 24, 40, 0, '#141B3E') + D(`M${x - 6} ${y - 20}V${y + 20}M${x + 6} ${y - 20}V${y + 20}`, 0, c, 5) + (k ? M(x + 24, y - 10, n, 14, c) : M(x, y - 27, n, 14, c)), pi = (x, y) => R(x - 10, y - 18, 20, 36, 0, '#141B3E') + D(`M${x - 5} ${y - 17}V${y + 17}`, 0, '#fff', 3) + D(`M${x + 5} ${y - 9}V${y + 9}`, 0, '#fff', 6);
    let s = panel(w, h, ['#22306B', '#23492F'][k]) + malla(w, h, 20), d = k ? 'M24 46H176V146H24ZM24 98H176' : 'M24 62H176V128H24Z';
    s += D(d, 0, '#E08A4A', 4) + (k ? co(100, 46, VE, 'C_1') + co(100, 98, AM, 'C_2') : co(66, 62, VE, 'C_1') + co(134, 62, AM, 'C_2')) + pi(100, k ? 146 : 128);
    s += [0, 1.5].map(b => K.meFl(k ? 'M176 146V46H112' : 'M176 128V62H146', C(0, 0, 4, '#7CC8FF', st(OS, 1.2)), 3, b) + K.meFl(k ? 'M88 98H24V146H86' : 'M54 62H24V128H86', C(0, 0, 4, '#7CC8FF', st(OS, 1.2)), 3, b)).join('');
    return celda(s, w, h, N[k]);
  };
  LAM.asociacond.rejilla = 2;

  // ---- láminas y ejemplos nuevos
  const placas = (x, y, h, c) => D(`M${x - 6} ${y - h}V${y + h}M${x + 6} ${y - h}V${y + h}`, 0, c || VE, 6), hue = (x, y, a, b) => R(x - a, y - b, 2 * a, 2 * b, 0, '#141B3E', ' data-papel="#fff"');
  const cond = (x, y, c) => hue(x, y, 5, 14) + placas(x, y, 17, c), pila = (x, y) => hue(x, y, 6, 12) + D(`M${x - 6} ${y - 16}V${y + 16}`, 0, '#C9D3F5', 3) + D(`M${x + 6} ${y - 9}V${y + 9}`, 0, '#C9D3F5', 6), hilo = d => D(d, 0, '#E08A4A', 4);

  LAM.conductaisla = function (N, _h, k) {
    const w = 210, h = 130, X = 105, Y = 54; let s = pizarra(w, h) + suelo(50, 160, 120) + D(`M${X} 90V118`, 0, '#8E9ABF', 7) + C(X, Y, 36, k ? '#8A6A3A' : '#8E9ABF', st(OS, 2.4));
    s += k ? [[-26, -10], [-24, 4], [-15, -2], [-16, 14], [-28, 16]].map(p => late(q(X + p[0], Y + p[1], 6, -1), 2)).join('') : Array.from({ length: 10 }, (_, i) => mueve(q(0, 0, 6, -1), z => { const a = (i / 10 + z / 10) * 6.283; return [X + 29 * Math.cos(a), Y + 29 * Math.sin(a)]; }, 2.2, 8)).join('');
    return celda(s, w, h, N[k]);
  };
  LAM.conductaisla.rejilla = 2;

  LAM.tresfuerzas = function (N, _h, k) {
    const w = 160, h = 130; let s = pizarra(w, h);
    if (k === 0) s += raya('M16 66H144', GU, 1.5) + q(24, 66, 11, 1) + q(136, 66, 11, -1) + q(66, 66, 9, 1) + F(78, 58, 110, 58, RO, 5) + F(78, 74, 102, 74, AZ, 5) + V(96, 44, 'F_1', RO, 13) + V(92, 98, 'F_2', AZ, 13);
    if (k === 1) s += q(36, 104, 11, 1) + q(130, 104, 11, 1).replace(/.*/, '') + q(36, 30, 11, -1) + q(126, 104, 11, -1) + raya('M36 104V30M36 104H126', GU, 1.5) + F(36, 92, 36, 58, RO, 5) + F(48, 104, 88, 104, AZ, 5) + F(44, 96, 84, 62, AM, 5.6) + V(100, 58, 'F_R', AM, 13);
    if (k === 2) s += raya('M30 112H110L70 43Z', GU, 1.5) + q(30, 112, 10, 1) + q(110, 112, 10, 1) + q(70, 43, 10, 1) + F(75, 34, 92, 5, RO, 5) + F(65, 34, 48, 5, AZ, 5) + F(70, 32, 70, 2, AM, 5.4) + V(118, 26, 'F√3', AM, 13).replace(/<path[^>]*>$/, '');
    return celda(s, w, h, N[k]);
  };
  LAM.tresfuerzas.rejilla = 3;

  LAM.campoentre = function (N, _h, k) {
    const w = 210, h = 120; let s = pizarra(w, h) + raya('M20 62H190', GU, 1.5) + q(26, 62, 14, 1) + q(184, 62, 14, k ? 1 : -1) + C(105, 62, 4.5, AM, st(OS, 1.8)) + M(105, k ? 90 : 90, 'P', 14, AM);
    s += k ? F(110, 54, 146, 54, RO, 5) + F(100, 54, 64, 54, AZ, 5) + V(140, 38, 'E_1', RO, 14) + V(70, 38, 'E_2', AZ, 14) : F(110, 54, 150, 54, RO, 5) + F(110, 70, 150, 70, AZ, 5) + V(138, 38, 'E_1', RO, 14) + V(140, 98, 'E_2', AZ, 14);
    return celda(s, w, h, N[k]);
  };
  LAM.campoentre.rejilla = 2;

  LAM.trabajocarga = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h);
    if (k === 0) s += q(166, 66, 17, 1) + mueve(q(0, 0, 11, 1) + F(-42, 0, -14, 0, AM, 5.6) + F(0, -14, -26, -14, RO, 4.6), z => [56 + 60 * z, 66], 3.4, 12, .3) + tt(60, 104, 'tú empujas', 13, AM) + tt(60, 30, 'se repelen', 13, RO);
    else s += q(60, 65, 14, 1) + [28, 52].map(r => C(60, 65, r, 'none', st(NA, 2.2, ' stroke-dasharray="6 5"'))).join('') + gira(q(112, 65, 8, 1), 60, 65, 6) + tt(164, 60, 'mismo', 13, NA) + tt(164, 77, 'potencial', 13, NA);
    return celda(s, w, h, N[k]);
  };
  LAM.trabajocarga.rejilla = 2;

  LAM.capfactores = function (N, _h, k) {
    const w = 160, h = 130; let s = pizarra(w, h); const p = (x, d, y, l, m) => (m ? R(x + 5, y - l, d - 5, 2 * l, 0, '#5C7FA8') : '') + R(x, y - l, 5, 2 * l, 1, '#E8392D') + R(x + d, y - l, 5, 2 * l, 1, '#1C7FD0') + D(`M${x - 16} ${y}H${x}M${x + d + 5} ${y}H${x + d + 21}`, 0, '#E08A4A', 3);
    s += [p(26, 18, 60, 20), p(26, 34, 60, 34), p(26, 18, 60, 34)][k] + [p(104, 18, 60, 46), p(108, 10, 60, 34), p(104, 18, 60, 34, 1)][k] + tt(37 + (k === 1 ? 8 : 0), 122, 'menos', 12) + tt(115, 122, 'más', 13, VE);
    return celda(s, w, h, N[k]);
  };
  LAM.capfactores.rejilla = 3;

  ej('ejpierde', 'Cuerpo que pierde electrones', () => C(96, 96, 56, '#8E9ABF', st(OS, 2.6)) + [[70, 70], [112, 62], [90, 100], [124, 104], [72, 124], [104, 134]].map(p => q(p[0], p[1], 8, 1)).join('') + [[92, 74], [68, 98]].map(p => q(p[0], p[1], 8, -1)).join('') + [0, .33, .66].map(o => mueve(q(0, 0, 8, -1), z => [140 + 90 * ((z + o) % 1), 88 - 20 * ((z + o) % 1)], 2.6, 12)).join('') + tx(96, 182, 'al inicio, neutro', 13) + tx(206, 50, 'salen electrones', 13, AZ) +
    capa(1, pas(96, 24, 'queda positivo', '#FF9CC6')) + capa(2, pas(236, 124, 'n × 1,6 × 10⁻¹⁹', YA, 12)) + capa(3, pas(236, 160, '+0,8 μC', V2, 15)));

  const esf = (x, y, s, t) => C(x, y, 28, s > 0 ? '#C94A40' : '#2A78B8', st(OS, 2.4)) + E(x - 9, y - 13, 7, 4, '#fff', ' opacity=".5"') + tx(x, y + 6, t, 15, '#fff');
  ej('ejcontactoesf', 'Contacto de dos esferas', () => tx(40, 58, 'antes', 13) + esf(110, 54, 1, '+8') + esf(210, 54, -1, '−2') + raya('M10 100H310', GU, 1.4) +
    capa(1, esf(82, 154, 1, '').replace(/.*/, '') + pas(278, 86, 'total: +6', CE, 12)) + capa(2, tx(50, 128, 'se tocan', 13) + C(132, 150, 28, '#C94A40', st(OS, 2.4)) + C(188, 150, 28, '#C94A40', st(OS, 2.4)) + pas(160, 116, '6 ÷ 2', YA)) + capa(3, tx(132, 156, '+3', 15, '#fff') + tx(188, 156, '+3', 15, '#fff') + pas(270, 156, '+3 μC', V2, 14)));

  ej('ejcoulomb', 'Fuerza entre dos cargas', () => q(92, 82, 18, 1) + q(228, 82, 18, 1) + tx(92, 50, '2 μC', 14) + tx(228, 50, '3 μC', 14) + med(92, 228, 126, '30 cm', '#C9D3F5') +
    capa(1, pas(160, 24, '0,3 m', CE)) + capa(2, pas(160, 162, '0,054 ÷ 0,09', YA)) + capa(3, F(70, 82, 24, 82, V2, 6) + F(250, 82, 296, 82, V2, 6) + pas(160, 194, 'F = 0,6 N', V2, 14)));

  ej('ejtrescargas', 'Fuerza sobre la carga del medio', () => raya('M40 84H280', GU, 1.6) + q(44, 84, 17, 1) + q(160, 84, 13, 1) + q(276, 84, 17, -1) + tx(44, 54, '4 μC', 14) + tx(160, 54, '1 μC', 14) + tx(276, 54, '6 μC', 14) + med(44, 160, 124, '30 cm', '#C9D3F5') + med(160, 276, 124, '30 cm', '#C9D3F5') +
    capa(1, F(176, 76, 212, 76, CE, 5.8) + pas(80, 24, '0,4 N', CE)) + capa(2, F(176, 92, 226, 92, YA, 5.8) + pas(240, 24, '0,6 N', YA)) + capa(3, F(110, 172, 176, 172, V2, 6.4) + pas(222, 172, '1 N', V2, 15)));

  ej('ejequicarga', 'Carga en equilibrio entre otras dos', () => { const X = d => 40 + 8 * d; return raya(`M${X(0)} 84H${X(30)}`, GU, 1.6) + q(X(0), 84, 18, 1) + q(X(30), 84, 12, 1) + tx(X(0), 52, '+4Q', 15) + tx(X(30), 52, '+Q', 15) + q(X(20), 84, 8, 1) + med(X(0), X(30), 124, '30 cm', '#C9D3F5') +
    capa(1, F(X(20) + 12, 84, X(20) + 46, 84, CE, 5.6) + F(X(20) - 12, 84, X(20) - 46, 84, YA, 5.6) + pas(160, 24, 'fuerzas iguales', CE)) + capa(2, pas(76, 188, '2(30 − x) = x', YA)) + capa(3, mc(X(0), X(20), 156, 'x = 20 cm', V2)); });

  ej('ejcampofuerza', 'Campo y fuerza en un punto', () => q(48, 92, 20, 1) + tx(48, 56, '+4 μC', 14) + raya('M70 92H300', GU, 1.5) + C(190, 92, 5, AM, st(OS, 2)) + med(48, 190, 134, '2 m', '#C9D3F5') +
    capa(1, F(196, 92, 262, 92, CE, 6.2) + tx(276, 82, 'E', 15, CE) + pas(236, 40, '9000 N/C', CE)) + capa(2, q(190, 92, 11, -1) + tx(190, 70, '−5 μC', 13) + F(176, 92, 118, 92, YA, 6.2) + tx(122, 80, 'F', 15, YA) + pas(100, 180, '5 × 10⁻⁶ × 9000', YA, 12)) + capa(3, pas(246, 180, '0,045 N', V2, 14)));

  ej('ejcampoperp', 'Campos perpendiculares', () => { const X = 70, Y = 150, u = 5; return q(X - 40, Y, 0, 1).replace(/.*/, '') + raya(`M20 ${Y}H${X}V196`, GU, 1.5) + q(20, Y, 13, 1) + q(X, 194, 13, 1) + tx(22, Y - 22, '12 μC', 13) + tx(X + 40, 200, '16 μC', 13) + C(X, Y, 5, AM, st(OS, 2)) + tx(X + 14, Y + 20, 'P', 15, AM) +
    capa(1, F(X, Y, X + 12 * u, Y, CE, 6) + pas(X + 112, Y, '12 000', CE)) + capa(2, F(X, Y, X, Y - 16 * u, YA, 6) + pas(X - 12, Y - 98, '16 000', YA)) + capa(3, raya(`M${X} ${Y - 16 * u}H${X + 12 * u}V${Y}`, GU, 1.6) + F(X, Y, X + 12 * u, Y - 16 * u, V2, 6.4)) + capa(4, pas(220, 58, '20 000 N/C', V2, 14)); });

  ej('ejcampomedio', 'Campo en el punto medio', () => raya('M44 86H276', GU, 1.5) + q(44, 86, 18, 1) + q(276, 86, 18, -1) + tx(44, 54, '+5 μC', 14) + tx(276, 54, '−5 μC', 14) + C(160, 86, 5, AM, st(OS, 2)) + med(44, 160, 130, '30 cm', '#C9D3F5') + med(160, 276, 130, '30 cm', '#C9D3F5') +
    capa(1, F(166, 78, 216, 78, CE, 5.8) + F(166, 94, 216, 94, CE, 5.8) + pas(160, 28, 'van al mismo lado', CE)) + capa(2, pas(94, 176, 'cada uno: 5 × 10⁵', YA, 12)) + capa(3, pas(240, 176, '10⁶ N/C', V2, 15)));

  ej('ejpendulocampo', 'Esferita cargada en un campo', () => { const X = 80, Y = 26, l = 96, x = X + l * .6, y = Y + l * .8; return techo(40, 130, Y) + [66, 106, 146].map(v => F(20, v + 40, 60, v + 40, '#4A6AB8', 3)).join('') + tx(26, 86, 'E', 15, AZ) + raya(`M${X} ${Y}V136`, GU, 1.5) + D(`M${X} ${Y}L${x} ${y}`, 0, '#F0D9A8', 3) + q(x, y, 13, 1) + arco(X, Y, 40, -90, -53, AM, '37°', 16) + tx(248, 28, '40 g; 3 μC', 14, AM) +
    capa(1, F(x + 14, y, x + 44, y, CE, 5.8) + tx(x + 52, y - 8, 'qE', 14, CE) + F(x, y + 14, x, y + 54, V2, 5.8) + tx(x + 26, y + 50, 'mg', 14, V2)) + capa(2, pas(250, 66, 'qE = 0,3 N', YA)) + capa(3, pas(250, 166, '10⁵ N/C', V2, 15)); });

  ej('ejgota', 'Gotita en equilibrio entre dos placas', () => R(20, 24, 160, 12, 2, '#E8392D', st(OS, 2)) + R(20, 172, 160, 12, 2, '#1C7FD0', st(OS, 2)) + tx(196, 36, '+', 18, RJ) + tx(196, 184, '−', 18, AZ) + [44, 156].map(x => F(x, 44, x, 90, '#4A6AB8', 3)).join('') + tx(36, 112, 'E', 15, AZ) + mueve(q(0, 0, 12, -1), z => [100, 104 + 2 * Math.sin(z * 6.283)], 3, 10) +
    capa(1, F(100, 90, 100, 50, CE, 6) + tx(120, 62, 'qE', 14, CE) + F(100, 118, 100, 158, V2, 6) + tx(122, 152, 'mg', 14, V2)) + capa(2, pas(254, 80, 'n e E = m g', YA)) + capa(3, pas(254, 120, '1 electrón', V2, 14)));

  ej('ejpotencial', 'Potencial de dos cargas', () => q(40, 130, 18, 1) + q(282, 130, 18, -1) + tx(40, 170, '+4 μC', 14) + tx(282, 170, '−2 μC', 14) + raya('M56 122L136 70L266 122', GU, 1.8) + C(136, 70, 5.5, AM, st(OS, 2)) + tx(136, 56, 'P', 15, AM) + tx(82, 88, '2 m', 14) + tx(214, 90, '3 m', 14) +
    capa(1, pas(64, 24, '+18 000 V', '#FF9CC6')) + capa(2, pas(250, 24, '−6000 V', CE)) + capa(3, pas(160, 190, '12 000 V', V2, 15)));

  ej('ejcuadradopot', 'Potencial en el centro de un cuadrado', () => raya('M50 40H180V170H50ZM50 40L180 170M180 40L50 170', GU, 1.5) + q(50, 40, 14, 1) + q(180, 40, 14, -1) + q(180, 170, 14, 1) + tx(22, 34, '+2', 15) + tx(208, 34, '−5', 15) + tx(208, 184, '+7', 15) + C(50, 170, 14, 'none', st(AM, 2.4, ' stroke-dasharray="4 3"')) + tx(50, 175, 'Q', 14, AM) + C(115, 105, 5, AM, st(OS, 2)) +
    capa(1, pas(115, 80, 'igual distancia', CE, 11.5)) + capa(2, pas(258, 86, '4 + Q = 0', YA)) + capa(3, pas(258, 124, 'Q = −4 μC', V2, 14)));

  ej('ejvoltajeangulo', 'Diferencia de potencial con ángulo', () => { const X = 40, Y = 160, u = 26, x = X + 3 * u, y = Y - 4 * u; return [40, 90, 140, 190].map(v => F(16, v, 210, v, '#3F5AA0', 2.6)).join('') + tx(222, 44, 'E', 15, AZ) + D(`M${X} ${Y}L${x} ${y}`, 0, AM, 4) + C(X, Y, 5, '#fff', st(OS, 2)) + C(x, y, 5, '#fff', st(OS, 2)) + tx(X - 14, Y + 6, 'A', 15) + tx(x + 14, y, 'B', 15) + tx(X + 20, Y - 62, '5 m', 14, AM) + arco(X, Y, 30, 0, 53, AM, '53°', 18) +
    capa(1, raya(`M${x} ${y}V${Y}`, GU, 1.6) + mc(X, x, Y + 16, '3 m', CE)) + capa(2, pas(262, 96, '200 × 3', YA)) + capa(3, pas(262, 134, '600 V', V2, 15)); });

  ej('ejtrabajoq', 'Trabajo para mover una carga', () => raya('M70 24V150M230 24V150', NA, 2.6) + tx(70, 172, '100 V', 14, NA) + tx(230, 172, '600 V', 14, NA) + q(70, 86, 13, 1) + tx(44, 66, '2 μC', 14) + tray(z => [90 + 122 * z, 86 - 26 * Math.sin(z * 3.14)], GU, 2.2) + sombra(q(230, 86, 13, 1)) +
    capa(1, pas(150, 34, '+500 V', CE)) + capa(2, pas(150, 116, '2 × 10⁻⁶ × 500', YA, 12)) + capa(3, pas(150, 192, 'W = 1 mJ', V2, 14)));

  ej('ejacercar', 'Acercar dos cargas', () => q(40, 56, 15, 1) + q(220, 56, 15, 1) + tx(40, 30, '2 μC', 13) + tx(220, 30, '3 μC', 13) + med(40, 220, 88, '30 cm', '#C9D3F5') + q(40, 136, 15, 1) + q(100, 136, 15, 1) + sombra(q(220, 136, 15, 1)) + F(200, 136, 122, 136, AM, 5.6) + med(40, 100, 168, '10 cm', '#C9D3F5', 11) +
    capa(1, pas(278, 56, '0,18 J', CE)) + capa(2, pas(278, 136, '0,54 J', YA)) + capa(3, pas(210, 190, 'W = 0,36 J', V2, 14)));

  ej('ejcapacitor', 'Capacitor conectado a una fuente', () => hilo('M50 50H180V150H50Z') + cond(115, 50, VE) + pila(115, 150) + tx(115, 24, '5 μF', 15, VE) + tx(115, 188, '200 V', 15, AM) + K.meFl('M50 60V150H100', q(0, 0, 5, -1), 3, 0) + K.meFl('M130 150H180V60', q(0, 0, 5, -1), 3, 0) +
    capa(1, tx(96, 72, '+Q', 13, RJ) + tx(136, 72, '−Q', 13, AZ) + pas(252, 60, 'Q = 1 mC', CE)) + capa(2, pas(252, 98, '½ × 0,001 × 200', YA, 11.5)) + capa(3, pas(252, 138, '0,1 J', V2, 15)));

  ej('ejseriecap', 'Dos capacitores en serie', () => hilo('M30 54H200V154H30Z') + cond(80, 54, VE) + cond(150, 54, CE) + pila(115, 154) + tx(80, 28, '3 μF', 14, VE) + tx(150, 28, '6 μF', 14, CE) + tx(115, 190, '90 V', 15, AM) +
    capa(1, pas(262, 34, 'C = 2 μF', CE)) + capa(2, pas(262, 68, 'Q = 180 μC', YA)) + capa(3, pas(262, 102, '180/3 y 180/6', YA, 12)) + capa(4, pas(80, 92, '60 V', V2) + pas(150, 92, '30 V', V2)));

  ej('ejmixtocap', 'Capacitores en paralelo y en serie', () => hilo('M16 104H60M60 60V148M60 60H150M60 148H150M150 60V148M150 104H290') + cond(105, 60, VE) + cond(105, 148, VE) + cond(222, 104, CE) + tx(105, 34, '4 μF', 14, VE) + tx(105, 184, '2 μF', 14, VE) + tx(222, 78, '3 μF', 14, CE) +
    capa(1, R(50, 42, 110, 124, 10, 'none', st(YA, 2.4, ' stroke-dasharray="6 5"')) + pas(105, 104, '6 μF', YA)) + capa(2, pas(236, 150, '18 ÷ 9', YA)) + capa(3, pas(236, 184, '2 μF', V2, 15)));
});
