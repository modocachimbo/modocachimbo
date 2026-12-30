/* Láminas de Física · Hidrostática (piezas en assets/laminas/fis-kit.js) */
(window.MCFisCola = window.MCFisCola || []).push(function (K) {
  const { LAM, L, T, C, D, G, R, E, OS, AZ, RO, AM, VE, NA, MO, RJ, GR, st, M, V, pil, F, cota, raya, panel, malla, suelo, pasto, bola, bloque, gente, auto, mueve, gira, varia, hoja, celda, f1, pizarra, late, GU, tt, sombra, med, medv, tray, reloj, agua, plano: EJP, ej, mc, mcv, capa, pas, tx, CE, YA, V2, muelle, polea, techo, arco } = K.fina;
  const cs = a => Math.cos(a * Math.PI / 180), sn = a => Math.sin(a * Math.PI / 180);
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

  // ---- láminas y ejemplos nuevos
  const tq = (x, y, w, h, n, c) => agua(`M${x} ${y + (n || 0)}H${x + w}V${y + h}H${x}Z`, c) + D(`M${x} ${y}V${y + h}H${x + w}V${y}`, 0, '#C9D3F5', 4) + (n == null ? '' : D(`M${x + 2} ${y + n}H${x + w - 2}`, 0, '#9FD8FF', 2));

  LAM.mezclas = function (N, _h, k) {
    const w = 210, h = 130; let s = pizarra(w, h); const v = (x, l, c, t) => tq(x, 36, 40, 66, 66 - l, c) + tt(x + 20, 120, t, 12);
    s += k ? v(14, 52, AC, 'm') + v(78, 34, '#2374B8', 'm') : v(14, 42, AC, 'V') + v(78, 42, '#2374B8', 'V');
    s += tt(66, 78, '+', 18) + F(124, 72, 148, 72, GU, 5) + tq(156, 20, 42, 82, k ? 0 : 0, '#6E7F66') + tt(177, 120, k ? '2m' : '2V', 12);
    return celda(s, w, h, N[k]);
  };
  LAM.mezclas.rejilla = 2;

  LAM.atmosfera = function () {
    let s = pizarra(440, 230) + D('M0 206H120L214 92L246 122L286 58L372 164L440 184V230H0Z', '#26305F', '#8FA0D0', 2.6, ' data-papel="#E3E9F7"') + D('M286 58L266 88L280 84L290 96L300 82L310 88Z', '#EAF2FF', '#9FC8E8', 1.6) + agua('M0 206H112Q104 218 116 230H0Z');
    const col = (x, y, n, c) => R(x - 15, 14, 30, y - 14, 3, c, ' opacity=".16"') + Array.from({ length: n }, (_, i) => mueve(C(x - 8 + i * 7 % 17, 20 + (y - 34) * ((i * i + i) / (n * n + n)), 2.4, '#CFE4FF'), q => [2 * Math.sin(6.28 * (q + i / 5)), 0], 3, 8)).join('') + F(x, y - 26, x, y - 3, c, 5.4);
    s += col(66, 204, 26, AZ) + col(286, 56, 6, RO) + tt(140, 150, 'Huacho', 14, AZ, 'end') + tt(140, 168, '760 mmHg', 13, '#fff', 'end').replace('140', '144') + tt(362, 40, 'Cerro de Pasco', 14, RO) + tt(362, 58, 'unos 460 mmHg', 13) + tt(362, 76, '4338 m de altitud', 11.5);
    return hoja(s, 230, 'A más altitud, menos aire encima y menos presión');
  };

  LAM.barometro = function () {
    let s = pizarra(440, 230); const hg = '#B9C3D6';
    s += D('M120 160H280V206H120Z', hg, 0, 0) + D('M118 140V208H282V140', 0, '#C9D3F5', 5) + D('M188 184V24Q200 12 212 24V184', '#0E1330', '#C9D3F5', 3, ' data-papel="#fff"') + R(190, 62, 20, 124, 0, hg) + late(D('M190 62H210', 0, AM, 3));
    s += [142, 160, 236, 258].map(x => F(x, 116, x, 154, AZ, 5.4)).join('') + tt(150, 104, 'el aire empuja', 13, AZ, 'middle').replace('150', '146') + raya('M212 62H330M284 160H330', GU, 1.6) + cota(320, 62, 320, 160, '', 0, 0, AM) + tt(332, 116, '760 mm', 16, AM, 'start') + tt(222, 40, 'vacío', 13, GR, 'start') + tt(200, 222, 'mercurio', 12.5);
    return hoja(s, 230, 'Barómetro de Torricelli');
  };

  LAM.fondopresion = function (N, _h, k) {
    const w = 210, h = 140; let s = pizarra(w, h);
    if (k === 0) { s += agua('M16 40H56V112H16ZM78 40H132L118 112H92ZM166 40H176L198 112H146Z') + D('M16 26V112H56V26M75 26L92 112H118L135 26M166 26V40L146 112H198L176 40V26', 0, '#C9D3F5', 3.6) + raya('M6 40H206', AM, 1.8) + [36, 105, 172].map(x => F(x, 90, x, 109, RO, 5) + C(x, 112, 3, RO)).join('') + tt(105, 131, 'igual presión en el fondo', 12, RO); }
    else s += agua('M60 34H140V66H60Z', AC) + agua('M60 66H140V112H60Z') + D('M60 20V112H140V20', 0, '#C9D3F5', 4) + cota(48, 34, 48, 66, '') + cota(48, 66, 48, 112, '') + M(30, 54, 'h_1', 14) + M(30, 94, 'h_2', 14) + M(100, 55, '\u03c1_1', 14, OS) + M(100, 94, '\u03c1_2', 14, '#fff') + C(100, 112, 4, RO) + F(156, 50, 156, 108, RO, 5) + tt(180, 84, 'se suma', 12, RO);
    return celda(s, w, h, N[k]);
  };
  LAM.fondopresion.rejilla = 2;

  LAM.empujefig = function () {
    let s = pizarra(440, 230) + tq(40, 24, 230, 186, 26) + R(120, 88, 70, 70, 3, '#B5793E', st('#5A3310', 2.4));
    s += [132, 155, 178].map(x => F(x, 66, x, 85, AZ, 4.6)).join('') + [132, 155, 178].map(x => F(x, 200, x, 162, AZ, 5.4)).join('') + [104, 138].map((y, i) => F(98 - i * 8, y, 117, y, GU, 4) + F(212 + i * 8, y, 193, y, GU, 4)).join('');
    s += tt(226, 72, 'poca presión', 12.5, '#fff').replace('226', '232') + tt(232, 192, 'más presión', 12.5, '#fff') + F(340, 160, 340, 84, RO, 7) + V(362, 124, 'E', RO, 20) + tt(340, 182, 'la diferencia', 13) + tt(340, 199, 'es el empuje', 13);
    return hoja(s, 230, 'El empuje sale de la diferencia de presiones');
  };

  LAM.atados = function (N, _h, k) {
    const w = 160, h = 150, y = [92, 84, 92][k]; let s = pizarra(w, h) + tq(20, 22, 120, 120, 18);
    if (k === 0) s += techo(50, 110, 12) + D(`M80 12V${y - 16}`, 0, '#F0D9A8', 3) + bola(80, y, 16, 'gr') + F(80, y - 16, 80, y - 48, NA, 5) + V(62, y - 28, 'T', NA, 14) + F(92, y, 92, y - 28, RO, 5) + V(110, y - 14, 'E', RO, 14) + F(80, y + 4, 80, y + 44, VE, 5) + V(62, y + 38, 'P', VE, 14);
    if (k === 1) s += D(`M80 ${y + 16}V140`, 0, '#F0D9A8', 3) + bola(80, y, 16, 'na') + F(80, y - 8, 80, y - 42, RO, 5) + V(62, y - 28, 'E', RO, 14) + F(80, y + 16, 80, y + 42, NA, 5) + V(98, y + 44, 'T', NA, 14) + F(68, y + 2, 68, y + 26, VE, 5) + V(48, y + 28, 'P', VE, 14);
    if (k === 2) s += mueve(bola(54, 0, 13, 'na') + F(54, -12, 54, -32, RO, 5), q => [0, 122 - 58 * q * q], 2.6, 14, .6) + mueve(bola(106, 0, 13, 'gr') + F(106, 12, 106, 32, VE, 5), q => [0, 58 + 48 * q * q], 2.6, 14, .5);
    return celda(s, w, h, N[k]);
  };
  LAM.atados.rejilla = 3;

  LAM.bernoulli = function () {
    let s = pizarra(440, 230) + agua('M10 110H140Q170 110 180 126H270Q280 110 300 110H430V190H300Q280 190 270 174H180Q170 190 140 190H10Z') + agua('M66 44H82V112H66ZM217 96H233V128H217ZM366 52H382V112H366Z');
    s += D('M10 110H64V30M84 30V110H140Q170 110 180 126H215V30M235 30V126H270Q280 110 300 110H364V30M384 30V110H430M10 190H140Q170 190 180 174H270Q280 190 300 190H430', 0, '#C9D3F5', 4);
    s += [132, 150, 168].map((y, j) => [0, .33, .66].map(o => mueve(C(0, 0, 3, '#DCF3FF'), q => { const u = (q + o + j * .1) % 1, x = u < .4 ? 14 + u * 380 : u < .6 ? 166 + (u - .4) * 600 : 286 + (u - .6) * 360; return [x, x > 176 && x < 274 ? 150 + (y - 150) * .7 : y]; }, 5, 40, .1)).join('')).join('');
    s += F(24, 150, 56, 150, RO, 5.6) + F(196, 150, 262, 150, RO, 5.6) + tt(74, 212, 'lento: más presión', 13, AZ) + tt(225, 212, 'rápido: menos presión', 13, RO) + tt(150, 60, 'el agua sube menos', 12.5).replace('150', '150') + F(168, 72, 208, 92, GU, 4);
    return hoja(s, 230, 'Donde el fluido va más rápido hay menos presión');
  };

  LAM.torricelli = function (N, _h, k) {
    const w = 210, h = 140, f = q => [92 + 96 * q, 76 + 46 * q * q]; let s = pizarra(w, h) + suelo(4, 206, 124) + tq(24, 12, 66, 110, 14) + tray(f, '#5CC1F5', 5, '1 0') + [0, .33, .66].map(o => mueve(C(0, 0, 2.6, '#fff'), q => f((q + o) % 1), 1.6, 24, .1)).join('');
    if (k === 0) s += cota(56, 27, 56, 76, '', 0, 0, AM) + M(42, 56, 'h', 15, AM) + F(92, 76, 134, 76, RO, 5.4) + V(148, 72, 'v', RO, 16) + raya('M118 26V74', GU, 1.6) + mueve(bola(0, 0, 6, 'na'), q => [118, 28 + 44 * q * q], 1.6, 12);
    else s += F(92, 76, 126, 76, RO, 5.4) + V(140, 66, 'v', RO, 15) + cota(92, 134, 188, 134, '', 0, 0, AM) + M(140, 130, 'x', 15, AM).replace(/y="130"/, 'y="120"') + cota(198, 76, 198, 122, '').replace(/.*/, '') + tt(166, 44, 'tiro horizontal', 12);
    return celda(s, w, h, N[k]);
  };
  LAM.torricelli.rejilla = 2;

  ej('ejcubodens', 'Densidad de un cubo', () => bloque(50, 160, 96, 96, 'gr', '2,7 kg', 18) + mc(50, 146, 184, '10 cm', '#C9D3F5') +
    capa(1, pas(240, 66, 'V = 0,001 m³', CE)) + capa(2, pas(240, 102, '2,7 ÷ 0,001', YA)) + capa(3, pas(240, 142, '2700 kg/m³', V2, 14)));

  ej('ejmezclaliq', 'Mezcla de dos líquidos', () => tq(20, 50, 60, 110, 20, AC) + tx(50, 182, '3 L; 1200', 13) + tq(100, 50, 44, 110, 70) + tx(124, 182, '1 L; 800', 13) + tx(90, 116, '+', 18) +
    capa(1, pas(50, 116, '3,6 kg', CE) + pas(122, 100, '0,8 kg', CE)) + capa(2, F(156, 108, 186, 108, YA, 5.5) + tq(200, 34, 76, 126, 14, '#6E7F66') + pas(238, 80, '4,4 kg', YA) + pas(238, 108, '4 L', YA)) + capa(3, pas(250, 184, '1100 kg/m³', V2, 14)));

  ej('ejtacon', 'Presión de un tacón', () => suelo(0, 320, 178) + D('M54 40Q50 96 62 118Q100 128 128 160Q136 172 124 176H100Q74 168 66 140L62 176H52L46 130Q38 90 40 40Z', '#D23B5E', '#7A1230', 2.4) + C(57, 176, 14, 'none', st(AM, 3)) + F(86, 40, 86, 86, VE, 6) + tx(118, 66, '600 N', 14, VE) + tx(60, 200, '1 cm²', 13, AM) +
    capa(1, pas(236, 62, 'A = 0,0001 m²', CE)) + capa(2, pas(236, 98, '600 ÷ 0,0001', YA)) + capa(3, pas(236, 136, '6 000 000 Pa', V2, 14)));

  ej('ejpresionplano', 'Presión sobre un plano inclinado', () => D('M16 184H180V60Z', '#26305F', '#8FA0D0', 2.6, ' data-papel="#E3E9F7"') + G('translate(16 184) rotate(-37)', bloque(90, 0, 50, 34, 'az') + D('M90 0H140', 0, AM, 5)) + arco(16, 184, 34, 0, 37, AM, '37°', 16) + F(98, 100, 98, 152, VE, 5.6) + tx(72, 146, '40 N', 13, VE) + tx(64, 66, '4 kg', 14) + tx(238, 34, 'base: 0,02 m²', 14, AM) +
    capa(1, F(98, 100, 124, 134, CE, 5.6) + pas(150, 158, '32 N', CE)) + capa(2, pas(250, 84, '32 ÷ 0,02', YA)) + capa(3, pas(250, 120, '1600 Pa', V2, 14)));

  ej('ejbuzo', 'Buzo a 30 metros', () => agua('M0 48H320V210H0Z') + D('M0 48H320', 0, '#9FD8FF', 3) + tx(70, 34, 'aire: 1 atm', 13) + G('translate(150 170)', E(0, 0, 34, 10, '#1B2A55', st(OS, 2)) + C(38, -4, 9, '#E8B48A', st(OS, 1.6)) + R(-14, -20, 30, 11, 5, AM, st(OS, 1.6)) + D('M-32 -2L-58 -10M-32 4L-58 12', 0, '#1B2A55', 6) + D('M-54 -14l-12 0l6 10ZM-54 8l-12 8l12 4Z', '#2E9BDC', OS, 1.4)) + [0, .5].map(o => mueve(C(0, 0, 3, 'none', st('#DCF3FF', 1.6)), q => [196 + 3 * Math.sin(q * 12), 156 - 100 * ((q + o) % 1)], 4, 24)).join('') + medv(40, 48, 170, '30 m', '#C9D3F5') +
    capa(1, pas(258, 84, 'agua: 3 atm', CE)) + capa(2, pas(258, 116, '3 + 1', YA)) + capa(3, pas(258, 152, '4 atm', V2, 15)));

  ej('ejdoscapas', 'Presión de dos capas', () => agua('M62 40H162V96H62Z', AC) + agua('M62 96H162V180H62Z') + D('M62 24V180H162V24', 0, '#C9D3F5', 4.4) + tx(112, 74, 'aceite', 14, OS) + tx(112, 146, 'agua', 14, '#fff') + medv(34, 40, 96, '2 m', '#C9D3F5') + medv(34, 96, 180, '3 m', '#C9D3F5') + C(112, 180, 5, RO) +
    capa(1, pas(242, 70, '16 000 Pa', CE)) + capa(2, pas(242, 134, '30 000 Pa', YA)) + capa(3, pas(242, 176, '46 kPa', V2, 15)));

  const enU = (yL, yR, sep, ca, izq) => agua(`M50 ${izq}V150A60 44 0 0 0 170 150V${yR}H138V150A28 18 0 0 1 82 150V${izq}Z`, ca) + (sep == null ? '' : agua(`M50 ${yL}H82V${izq}H50Z`, sep)) + D('M50 20V150A60 44 0 0 0 170 150V20M82 20V150A28 18 0 0 0 138 150V20', 0, '#C9D3F5', 3.6);
  ej('ejtubou', 'Desnivel en un tubo en U', () => enU(40, 60, AC, '#2374B8', 140) + tx(66, 100, 'aceite', 10, OS) + medv(28, 40, 140, '20 cm', '#C9D3F5') +
    capa(1, raya('M16 140H206', CE, 2.4) + pas(248, 140, 'igual presión', CE, 12)) + capa(2, mcv(196, 60, 138, '16 cm', YA)) + capa(3, raya('M84 40H262M172 60H262', GU, 1.6) + K.fina.cota(236, 40, 236, 60, '', 0, 0, V2) + pas(282, 50, '4 cm', V2, 14)));

  ej('ejmanometro', 'Manómetro de mercurio', () => { const hg = '#B9C3D6'; return enU(0, 60, null, hg, 130) + R(6, 12, 66, 30, 8, '#26305F', st('#8FA0D0', 2.4)).replace(/.*/, '') + D('M50 22H82V44H50Z', '#141B3E').replace(/.*/, '') + C(66, 22, 21, '#26305F', st('#8FA0D0', 2.6), ) + tx(66, 27, 'gas', 13, AM) + tx(154, 14, 'aire', 13) + raya('M172 60H222', GU, 1.6) + med(0, 0, 0, '').replace(/.*/, '') + medv(212, 60, 130, '25 cm', '#C9D3F5') +
    capa(1, raya('M20 130H200', CE, 2.4) + C(66, 130, 5, CE) + C(154, 130, 5, CE)) + capa(2, pas(272, 95, '34 kPa', YA)) + capa(3, pas(262, 160, '134 kPa', V2, 15)); });

  ej('ejprensa', 'Prensa hidráulica', () => agua('M40 84H66V160H150V106H270V186H40Z') + D('M38 50V188H272V72M68 50V158H148V72', 0, '#C9D3F5', 4) + R(41, 76, 24, 9, 2, '#C9D3F5', st(OS, 1.6)) + R(151, 97, 118, 10, 2, '#C9D3F5', st(OS, 1.6)) + auto(210, 96, 1.05, 'rj') + tx(96, 92, '10 cm²', 12) + tx(210, 128, '200 cm²', 12, '#fff') + F(210, 28, 210, 56, VE, 5.5) + tx(262, 44, '10 000 N', 13, VE) +
    capa(1, pas(210, 158, '20 veces más área', CE, 12)) + capa(2, F(53, 30, 53, 72, YA, 6) + pas(92, 28, '500 N', YA)) + capa(3, mcv(26, 84, 160, '40 cm', V2, 11.5) + pas(296, 92, '2 cm', V2, 11.5)));

  ej('ejcorona', 'La corona de Arquímedes', () => { const cor = y => D(`M-20 ${y}L-24 ${y - 24}L-11 ${y - 12}L0 ${y - 30}L11 ${y - 12}L24 ${y - 24}L20 ${y}Z`, '#F2C230', '#8A5A00', 2.4), din = (x, l, t) => D(`M${x} 14V28M${x} 68V${l}`, 0, '#C9D3F5', 3) + R(x - 17, 28, 34, 40, 5, '#0E1330', st(AM, 2.4), ' data-papel="#fff"') + tx(x, 53, t, 13, AM); return techo(20, 190, 14) + din(54, 110, '25 N') + G('translate(54 140)', cor(0)) + din(146, 122, '23 N') + tq(108, 96, 76, 90, 14) + G('translate(146 152)', cor(0)) +
    capa(1, pas(254, 44, 'E = 2 N', CE) + F(172, 158, 172, 124, CE, 5.5)) + capa(2, pas(254, 78, 'V = 0,0002 m³', YA, 12)) + capa(3, pas(254, 112, '12 500 kg/m³', YA, 12)) + capa(4, pas(254, 150, 'no es oro puro', V2)); });

  ej('ejdosliquidos', 'El mismo bloque en dos líquidos', () => tq(20, 40, 120, 130, 40) + R(50, 65, 60, 60, 3, '#B5793E', st('#5A3310', 2.4)) + raya('M50 80H110', '#9FD8FF', 2) + tx(80, 192, 'agua', 14) + tx(80, 108, '3/4', 16, '#fff') + tq(176, 40, 120, 130, 40, AC) + R(206, 74, 60, 60, 3, '#B5793E', st('#5A3310', 2.4)) + raya('M206 80H266', '#FFE48A', 2) + tx(236, 192, 'aceite', 14) + tx(236, 112, '9/10', 16, '#fff') +
    capa(1, pas(80, 148, '750 kg/m³', CE)) + capa(2, pas(160, 20, '750 = 0,9 ρ', YA)) + capa(3, pas(236, 154, '833 kg/m³', V2)));

  ej('ejcubocapas', 'Cubo entre aceite y agua', () => agua('M30 40H190V122H30Z', AC) + agua('M30 122H190V186H30Z') + D('M30 24V186H190V24', 0, '#C9D3F5', 4) + R(78, 62, 80, 80, 3, '#B5793E', st('#5A3310', 2.4)) + tx(118, 100, '850', 15, '#fff') + tx(54, 84, 'aceite', 11.5, OS) + tx(54, 160, 'agua', 12, '#fff') + raya('M78 122H158', '#fff', 1.6) + medv(172, 62, 142, '10', '#C9D3F5') +
    capa(1, F(104, 176, 104, 146, CE, 5.5) + F(132, 176, 132, 146, CE, 5.5) + pas(256, 56, 'E₁ + E₂ = P', CE)) + capa(2, pas(256, 92, '200h = 500', YA)) + capa(3, raya('M158 122H210M158 142H210', GU, 1.6) + pas(256, 132, 'h = 2,5 cm', V2, 14)));

  ej('ejboya', 'Boya atada al fondo', () => tq(24, 20, 146, 170, 20) + D('M97 118V188', 0, '#F0D9A8', 3.4) + bola(97, 94, 24, 'na') + tx(97, 99, '4 L', 14, OS) +
    capa(1, F(97, 72, 97, 28, CE, 6) + pas(236, 40, 'E = 40 N', CE)) + capa(2, F(76, 106, 76, 134, YA, 5.5) + pas(236, 74, 'P = 16 N', YA)) + capa(3, F(97, 118, 97, 158, RO, 5.6) + pas(236, 108, '40 = 16 + T', '#FF9CC6')) + capa(4, pas(236, 146, 'T = 24 N', V2, 15)));

  ej('ejresorteagua', 'Resorte y bloque sumergido', () => techo(60, 140, 14) + muelle(100, 14, 100, 92, 8, 11, AZ) + tq(30, 74, 140, 116, 12) + bloque(74, 142, 52, 46, 'gr', '', 13) + D('M100 80V96', 0, AZ, 2.6) + F(100, 126, 100, 180, VE, 5.8) + tx(68, 176, '140 N', 13, '#fff') +
    capa(1, F(140, 132, 140, 104, CE, 5.6) + pas(236, 56, 'E = 70 N', CE)) + capa(2, pas(236, 90, '700x = 70', YA)) + capa(3, pas(236, 128, 'x = 10 cm', V2, 15)));

  ej('ejbalde12', 'Caño que llena un balde', () => D('M10 40H84Q104 40 104 58V68H84V60H10Z', '#8E9ABF', '#2B3352', 2.4) + D('M40 40V26M26 26H54', 0, '#C9D3F5', 5) + late(D('M94 68V108', 0, '#5CC1F5', 11), .9) + D('M56 104H132L122 184H66Z', '#26305F', '#8FA0D0', 2.6, ' data-papel="#E3E9F7"') + agua('M59 128H129L122 182H66Z') + tx(94, 162, '12 L', 16, '#fff') + tx(138, 62, '2 cm²', 13, AM) + reloj(222, 44, 20, 6) + tx(272, 50, '1 min', 14, AM) +
    capa(1, pas(236, 96, 'Q = 200 cm³/s', CE)) + capa(2, pas(236, 130, '200 ÷ 2', YA)) + capa(3, F(114, 74, 114, 100, V2, 5.5) + pas(236, 168, '1 m/s', V2, 15)));

  ej('ejagujero', 'Chorro que sale de un tanque', () => { const f = q => [98 + 160 * q, 144 + 40 * q * q]; return suelo(0, 320, 186) + tq(20, 14, 76, 170, 16) + tray(f, '#5CC1F5', 6, '1 0') + [0, .33, .66].map(o => mueve(C(0, 0, 2.6, '#fff'), q => f((q + o) % 1), 1.5, 24, .1)).join('') + medv(58, 30, 144, '5 m', '#C9D3F5') + medv(122, 144, 185, '1,25 m', '#C9D3F5').replace(/x="[\d.]+" y="[\d.]+"/, m => m) +
    capa(1, F(98, 144, 150, 144, CE, 6) + pas(186, 126, '10 m/s', CE)) + capa(2, pas(248, 60, 't = 0,5 s', YA)) + capa(3, pas(248, 94, '10 × 0,5 = 5 m', V2))   ; });

  ej('ejventuri', 'Presión en un tubo que se angosta', () => agua('M10 70H130Q150 70 162 88H310V122H162Q150 140 130 140H10Z') + D('M10 70H130Q150 70 162 88H310M10 140H130Q150 140 162 122H310', 0, '#C9D3F5', 4) + F(30, 105, 62, 105, RO, 5.6) + tx(90, 110, '2 m/s', 14, '#fff') + F(180, 105, 236, 105, RO, 5.6) + tx(266, 110, '6 m/s', 14, '#fff') + tx(70, 56, '50 kPa', 14, AM) + tx(236, 74, 'P₂ = ?', 14, AM) +
    capa(1, pas(160, 24, 'misma altura', CE)) + capa(2, pas(110, 176, '50 + 2 = P₂ + 18', YA)) + capa(3, pas(260, 176, '34 kPa', V2, 15)));
});
