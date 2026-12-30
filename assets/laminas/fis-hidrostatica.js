/* Láminas de Física · Hidrostática (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, panel, malla, suelo, pasto, bola, bloque, gente, auto, mueve, gira, varia, hoja, celda, f1 } = K.fina;
  const AG = '#2E8FD0', AG2 = '#1B5C94', AC = '#F2B61E', AU = 'rgba(159,216,255,.9)';
  const vaso = d => D(d, 0, '#DCEBFF', 4) + D(d, 0, '#fff', 1.4);
  const burb = (x, y, h, t, b) => mueve(C(0, 0, 2.6, 'none', st('#DCF3FF', 1.4)), q => [x + 3 * Math.sin(q * 12), y - h * q], t || 3, 12, .5, b);
  // olas: franja de agua cuya superficie se mece
  const mar = (w, y, h, c) => `<path d="M-60 ${y}q15 -6 30 0t30 0${'t30 0'.repeat(Math.ceil(w / 30) + 2)}V${h}H-60Z" fill="${c || AG}"><animateTransform attributeName="transform" type="translate" values="0 0;-30 0;0 0" dur="5s" repeatCount="indefinite"/></path>`;

  LAM.densidades = function (N) {
    const x = 150, w = 130, cp = [[62, 58, '#FFE066', '800'], [120, 62, '#5CC1F5', '1000'], [182, 62, '#C97A1E', '1400'], [244, 62, '#B9C3D6', '13 600']]; let s = panel(440, 340) + malla(440, 340, 20);
    s += cp.map(q => R(x, q[0], w, q[1], 0, q[2]) + D(`M${x} ${q[0]}H${x + w}`, 0, '#fff', 1.6, ' opacity=".7"') + T(x + w / 2, q[0] + q[1] - 9, q[3], 14, OS)).join('') + D(`M${x + 12} 70V296`, 0, '#fff', 5, ' opacity=".3"') + vaso(`M${x} 34V296Q${x} 308 ${x + 12} 308H${x + w - 12}Q${x + w} 308 ${x + w} 296V34`);
    s += mueve(G('translate(196 62)', R(-13, -9, 26, 15, 4, '#B5793E', st('#5A3310', 2)) + T(0, 3, 'corcho', 6.6, '#fff')), q => [0, 2 * Math.sin(q * 2 * Math.PI)], 3, 12) + mueve(G('translate(258 122)', bloque(-11, 9, 20, 17, 'ma')), q => [0, 2 * Math.cos(q * 2 * Math.PI)], 3.4, 12) + mueve(bola(176, 246, 12, 'gr'), q => [0, 1.6 * Math.sin(q * 2 * Math.PI)], 3.8, 12) + T(212, 262, 'hierro', 11, OS);
    s += T(216, 28, 'densidad en kg/m³', 13, GR);
    s += L(N, 0, 76, 84, 168, 88) + L(N, 1, 360, 146, 264, 144) + L(N, 2, 76, 206, 168, 208) + L(N, 3, 356, 280, 262, 282);
    return hoja(s, 340, 'Líquidos de distinta densidad');
  };

  LAM.ladrillos = function () {
    const esp = (x, w, hu) => { let d = `M${x - 80} 150H${x - w / 2}q2 ${hu} 8 ${hu}H${x + w / 2 - 8}q6 0 8 -${hu}H${x + 80}V210H${x - 80}Z`; return D(d, '#F2C94C', '#8A5A00', 2) + Array.from({ length: 14 }, (_, i) => C(x - 70 + i * 11, 184 + i % 3 * 8, 2, '#C99A1E')).join(''); };
    let s = panel(440, 240) + malla(440, 240, 20) + esp(116, 118, 8) + esp(324, 46, 26);
    s += mueve(bloque(57, 157, 118, 40, 'rj', '20 N', 16), q => [0, -6 * Math.max(0, 1 - q * 4)], 4, 16, 1) + mueve(bloque(301, 175, 46, 106, 'rj', '20 N', 15), q => [0, -20 * Math.max(0, 1 - q * 4)], 4, 16, 1);
    s += pil(116, 226, 'más área: menos presión', VE, 12) + pil(324, 226, 'menos área: más presión', RJ, 12) + T(116, 92, 'mismo peso', 13, GR);
    return hoja(s, 240, 'La misma fuerza en distinta área');
  };

  LAM.chorros = function (N) {
    let s = panel(440, 380) + malla(440, 380, 20) + R(36, 34, 112, 146, 0, AG) + mar(1, -500, -500) + D('M36 34H148', 0, '#DCF3FF', 3) + vaso('M36 20V182H148V20') + suelo(20, 420, 184);
    // alcance de un chorro: x = 2√(h·(H−h)); se dibuja con la caída real
    const ch = (y, c) => { const h = y - 34, H = 182 - y, al = 2 * Math.sqrt(h * H), f = q => [150 + al * q, y + H * q * q], d = 'M' + Array.from({ length: 13 }, (_, i) => f(i / 12).map(f1).join(' ')).join('L'); return D(d, 0, '#9FD8FF', 6) + D(d, 0, AG, 3) + [0, .33, .66].map(b => mueve(C(0, 0, 2.6, '#fff'), f, 1.2 - h / 260, 12, .4, b)).join('') + F(150, y, 150 + h * .42, y, RO, 4) + C(149, y, 4, OS); };
    s += ch(66) + ch(122) + cota(24, 34, 24, 122, '') + M(12, 82, 'h', 15);
    const nv = 236, vs = 'M60 222V320H380V222H350V300H300V222H240V300H214L232 222H168L186 300H92V222Z';
    s += D('M62 236V318H378V236H352V302H298V236H242V302H211L228 236H171L188 302H90V236Z', AG) + D(`M62 ${nv}H90M171 ${nv}H228M242 ${nv}H298M352 ${nv}H378`, 0, '#DCF3FF', 3) + vaso('M60 218V320H380V218M92 218V300H186L166 218M234 218L214 300H240V218M300 218V300H350V218') + raya(`M40 ${nv}H404`, VE, 2) + raya('M40 310H404', AM, 2);
    s += [76, 200, 270, 366].map(x => C(x, 310, 5, AM, st(OS, 1.6))).join('');
    s += L(N, 0, 300, 56, 178, 72) + L(N, 1, 322, 116, 236, 140) + L(N, 2, 252, 206, 270, 238) + L(N, 3, 226, 356, 200, 312);
    return hoja(s, 380, 'Presión en un líquido');
  };

  LAM.tubou = function (N) {
    let s = panel(440, 320) + malla(440, 320, 20);
    s += D('M110 90V200A110 100 0 0 0 330 200V98H280V200A60 50 0 0 1 160 200V90Z', AG) + R(110, 78, 50, 100, 0, '#FFE066') + D('M280 98H330', 0, '#DCF3FF', 3) + D('M110 78H160', 0, '#fff', 3) + D('M110 178H160', 0, OS, 2);
    s += vaso('M108 50V200A112 102 0 0 0 332 200V50M162 50V200A58 48 0 0 0 278 200V50') + raya('M86 178H372', RO, 2.6) + C(135, 178, 6, RO, st('#fff', 2)) + C(305, 178, 6, RO, st('#fff', 2));
    s += cota(92, 80, 92, 176, '') + M(66, 134, '10 cm', 14) + cota(350, 100, 350, 176, '') + M(378, 142, '8 cm', 14) + raya('M330 98H358', '#fff', 1.4);
    s += L(N, 0, 208, 36, 140, 100) + L(N, 1, 220, 140, 296, 150) + L(N, 2, 300, 300, 220, 178);
    return hoja(s, 320, 'Tubo en U');
  };

  LAM.prensa = function (N) {
    const t = 4, sv = f => Array.from({ length: 13 }, (_, i) => f(i / 12)), u = q => Math.sin(q * Math.PI) ** 2, y1 = q => 120 + 48 * u(q), y2 = q => 160 - 8 * u(q);
    const liq = q => `M70 ${f1(y1(q))}H110V236H220V${f1(y2(q))}H380V280H70Z`; let s = panel(440, 340) + malla(440, 340, 20);
    s += `<path d="${liq(0)}" fill="${AG}"><animate attributeName="d" values="${sv(liq).join(';')}" dur="${t}s" repeatCount="indefinite"/></path>` + D('M66 80V284H384V120M114 80V232H216V120', 0, '#DCEBFF', 5);
    s += mueve(R(71, -9, 38, 14, 2, '#C9D3F5', st(OS, 2)) + R(84, -40, 12, 32, 2, '#94A2C4', st(OS, 2)) + F(90, -82, 90, -44, RO, 6), q => [0, y1(q)], t, 12) + mueve(R(221, -10, 158, 15, 2, '#C9D3F5', st(OS, 2)) + auto(300, -11, 1.35, 'rj'), q => [0, y2(q)], t, 12);
    s += [[150, 258], [250, 258], [330, 230], [92, 252]].map((q, i) => C(q[0], q[1], 13, 'none', st('#DCF3FF', 1.6)) + [0, 90, 180, 270].map(a => G(`translate(${q[0]} ${q[1]}) rotate(${a})`, D('M13 0h7m-3 -3l3 3l-3 3', 0, '#DCF3FF', 1.8))).join('')).join('');
    s += M(132, 60, 'F_1', 17, RO) + M(90, 306, 'A_1', 15, GR) + M(300, 306, 'A_2', 15, GR) + F(404, 200, 404, 138, RO, 9) + M(418, 128, 'F_2', 17, RO);
    s += L(N, 0, 200, 88, 104, 118) + L(N, 1, 200, 318, 170, 268) + L(N, 2, 300, 192, 262, 158) + L(N, 3, 88, 22, 90, 60);
    return hoja(s, 340, 'Prensa hidráulica');
  };

  LAM.flota = function (N, _h, k) {
    const w = 160, h = 140, c = ['ma', 'az', 'gr'][k]; let s = panel(w, h, '#8CCBF2', '#4B9BD6') + mar(w, 52, h) + R(0, 60, w, 80, 0, AG) + D('M0 128Q40 120 80 128T160 128V140H0Z', '#C9A46A');
    const Y = [62, 92, 112][k], P = [28, 28, 34][k], Em = [28, 28, 18][k];
    s += mueve(bloque(-19, 16, 36, 32, c) + F(-4, 4, -4, 4 + P, VE, 5) + F(10, -6, 10, -6 - Em, RO, 5), q => [80, Y + (k === 2 ? -30 * Math.max(0, 1 - q * 1.6) : 2.4 * Math.sin(q * 2 * Math.PI))], 3.4, 16, k === 2 ? 1 : 0);
    s += V(k === 2 ? 48 : 58, k === 2 ? 112 : Y + 30, 'P', VE, 14) + V(116, Y - (k ? 14 : 18), 'E', RO, 14) + pil(36, 20, ['E = P', 'E = P', 'E < P'][k], [VE, VE, RJ][k], 12) + burb(24, 124, 60, 3) + burb(140, 124, 60, 3.6, 1);
    return celda(s, w, h, N[k]);
  };
  LAM.flota.rejilla = 3;

  LAM.iceberg = function () {
    let s = panel(440, 250, '#8CCBF2', '#DCEBFF') + mar(440, 74, 250, '#1B6FB0') + R(0, 90, 440, 160, 0, '#154F82');
    s += mueve(D('M176 76L196 46L214 54L232 32L252 58L270 76Z', '#fff', '#9FC8E8', 2.4) + D('M150 78H296L312 118L284 176L236 218L190 196L148 150L138 112Z', '#9FD8FF', '#DCF3FF', 2.4, ' fill-opacity=".85"') + D('M196 84L186 150L236 210M250 84L262 140L236 210', 0, '#DCF3FF', 1.8, ' opacity=".7"') + D('M232 34L238 58L252 76', 0, '#9FC8E8', 1.8), q => [0, 2 * Math.sin(q * 2 * Math.PI)], 4, 12);
    s += D('M330 34V74M326 34h8M326 74h8M330 80V218M326 80h8M326 218h8', 0, '#fff', 2.4) + pil(378, 56, '8 % afuera', AZ, 13) + pil(380, 150, '92 % adentro', AM, 13) + pil(70, 150, 'ρ = 920 kg/m³', '#fff', 12);
    return hoja(s, 250, 'Un iceberg flota casi todo sumergido');
  };

  LAM.continuidad = function () {
    const pared = 'M10 60H150C190 60 190 92 230 92H430M10 170H150C190 170 190 138 230 138H430'; let s = panel(440, 220) + malla(440, 220, 20) + D('M10 60H150C190 60 190 92 230 92H430V138H230C190 138 190 170 150 170H10Z', AG) + D(pared, 0, '#DCEBFF', 6);
    // cada gota conserva el caudal: en la zona angosta va 2,4 veces más rápido
    const X = q => q < .6 ? 14 + 140 * q / .6 * 1 : 154 + 270 * (q - .6) / .4, Y = (x, o) => 115 + o * (x < 150 ? 1 : x > 230 ? .42 : 1 - .58 * (x - 150) / 80);
    s += [-40, -14, 14, 40].map((o, j) => [0, 1, 2, 3].map(i => mueve(C(0, 0, 4, '#DCF3FF'), q => { const x = X((q + i / 4 + j * .06) % 1); return [x, Y(x, o)]; }, 5, 40, .1)).join('')).join('');
    s += F(56, 115, 92, 115, RO, 6) + F(300, 115, 384, 115, RO, 6) + M(74, 44, 'A_1', 17) + M(330, 78, 'A_2', 17) + pil(74, 194, 'ancho: lento', AZ, 13) + pil(330, 166, 'angosto: rápido', RO, 13) + pil(220, 24, 'A_1 v_1 = A_2 v_2', AM, 14, 128);
    return hoja(s, 220, 'Ecuación de continuidad');
  };
});
