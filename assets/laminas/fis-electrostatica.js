/* Láminas de Física · Electrostática (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, arco, panel, malla, suelo, techo, gente, mueve, gira, varia, ejes, hoja, celda, f1 } = K.fina;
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
    const p = d => [d / 3.4, f(d) * .9]; s += g.lin(P.map(p), RO, 5) + [1, 2, 3].map((d, i) => { const z = g.p(...p(d)); return raya(`M${z[0]} ${z[1]}V196`, 'rgba(255,255,255,.4)', 1.4) + C(z[0], z[1], 5.5, AM, st(OS, 2)) + M(z[0], 214, ['d', '2d', '3d'][i], 13); }).join('') + g.pto(z => p(1 + 2.2 * z), 4) + T(394, 232, 'distancia', 12, GR);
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
    const f = (y, sg) => q(70, y, 22, sg) + raya(`M94 ${y}H380`, 'rgba(255,255,255,.45)', 1.6) + (sg > 0 ? F(270, y, 350, y, RO, 7) : F(270, y, 190, y, AZ, 7)) + C(270, y, 6.5, AM, st(OS, 2)) + M(270, y - 16, 'P', 16, AM) + V(sg > 0 ? 340 : 200, y - 16, 'E', sg > 0 ? RO : AZ, 17);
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
    const w = 200, h = 170, co = (x, y, c, n) => R(x - 12, y - 20, 24, 40, 0, k ? '#1E3B2C' : '#1D2A5C') + D(`M${x - 6} ${y - 20}V${y + 20}M${x + 6} ${y - 20}V${y + 20}`, 0, c, 5) + M(x, y - 27, n, 14, c), pi = (x, y) => R(x - 10, y - 18, 20, 36, 0, k ? '#1E3B2C' : '#1D2A5C') + D(`M${x - 5} ${y - 17}V${y + 17}`, 0, '#fff', 3) + D(`M${x + 5} ${y - 9}V${y + 9}`, 0, '#fff', 6);
    let s = panel(w, h, ['#22306B', '#23492F'][k]) + malla(w, h, 20), d = k ? 'M24 46H176V146H24ZM24 98H176' : 'M24 62H176V128H24Z';
    s += D(d, 0, '#E08A4A', 4) + (k ? co(100, 46, VE, 'C_1') + co(100, 98, AM, 'C_2') : co(66, 62, VE, 'C_1') + co(134, 62, AM, 'C_2')) + pi(100, k ? 146 : 128);
    s += [0, 1.5].map(b => K.meFl(k ? 'M176 146V46H112' : 'M176 128V62H146', C(0, 0, 4, '#7CC8FF', st(OS, 1.2)), 3, b) + K.meFl(k ? 'M88 98H24V146H86' : 'M54 62H24V128H86', C(0, 0, 4, '#7CC8FF', st(OS, 1.2)), 3, b)).join('');
    return celda(s, w, h, N[k]);
  };
  LAM.asociacond.rejilla = 2;
});
