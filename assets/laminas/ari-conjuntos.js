/* Láminas de Aritmética · Teoría de conjuntos (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, R, D, AM, CE, VE, RS, MO, NA, GR, BL, OS, f1, st, M, t, cel, ficha } = K, { capa, late, fle } = EJ;
  const C = (...a) => `<g>${K.C(...a)}</g>`;   // en grupo: así el PDF oscurece la letra que va después
  const lin = (d, k, w, x) => D(d, 0, k || GR, w || 1.8, ' stroke-linecap="round" stroke-linejoin="round"' + (k === BL ? ' data-tinta="1"' : '') + (x || ''));
  const bien = (x, y, k) => lin(`M${x - 7} ${y}l5 5 10 -11`, k || VE, 2.6), mal = (x, y) => lin(`M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`, RS, 2.6);
  const chip = (x, y, w, s, k, h, z) => R(x, y, w, h || 28, 7, k, st('#0E1330', 1)) + t(x + w / 2, y + (h || 28) / 2 + 4.3, s, z || 12.5, OS);
  const bola = (x, y, s, k, r) => `<g>${C(x, y, r || 13, k)}</g>` + M(x, y + 6, s, 17, OS);
  const aro = (x, y, r, k) => C(x, y, r, 'none', st(k, 2.2));
  const uni = (x, y, w, h, s) => R(x, y, w, h, 6, 'none', st(GR, 1.6)) + (s === '' ? '' : M(x + 14, y + 19, s || 'U', 16, GR));
  const VN = k => `rgba(${{ v: '139,224,78', c: '92,200,255', a: '255,201,60', r: '255,143,190', m: '201,166,255' }[k]},.45)`;
  // Dos círculos: zonas pintadas z = { a, b, c, d } (solo A, común, solo B, afuera); d usa el marco q = [x, y, ancho, alto]
  const dos = (x, y, r, z, q, sin) => {
    const s = r * .56, h = Math.sqrt(r * r - s * s), T = `${f1(x)} ${f1(y - h)}`, B = `${f1(x)} ${f1(y + h)}`, A = `A${r} ${r} 0 `, p = (d, k, e) => k ? D(d, VN(k), 0, 0, e || '') : '';
    return (q ? uni(...q) : '') + (z.d ? p(`M${q[0]} ${q[1]}h${q[2]}v${q[3]}h${-q[2]}ZM${T}${A}1 0 ${B}${A}1 0 ${T}Z`, z.d, ' fill-rule="evenodd"') : '') +
      p(`M${T}${A}1 0 ${B}${A}0 1 ${T}Z`, z.a) + p(`M${T}${A}0 1 ${B}${A}0 1 ${T}Z`, z.b) + p(`M${T}${A}1 1 ${B}${A}0 0 ${T}Z`, z.c) +
      aro(x - s, y, r, CE) + aro(x + s, y, r, AM) + (sin ? '' : M(x - s - r * .72, y - r * .86, 'A', 18, CE) + M(x + s + r * .72, y - r * .86, 'B', 18, AM));
  };

  const fruta = {
    manz: (x, y) => D(`M${x} ${y - 7}q-13 -7 -13 6q1 13 9 13q4 0 4 -2q0 2 4 2q8 0 9 -13q0 -13 -13 -6Z`, RS, '#0E1330', 1) + lin(`M${x} ${y - 7}q0 -6 4 -9`, NA, 2) + D(`M${x + 3} ${y - 11}q7 -7 11 -2q-5 6 -11 2Z`, VE),
    plat: (x, y) => D(`M${x - 13} ${y - 8}q3 16 17 16q8 0 11 -7q-7 3 -13 0q-8 -3 -11 -10Z`, AM, '#0E1330', 1),
    uva: (x, y) => [[-7, -4], [1, -4], [9, -4], [-3, 3], [5, 3], [1, 10]].map(p => C(x + p[0], y + p[1], 4.6, MO, st('#0E1330', .8))).join('') + lin(`M${x + 1} ${y - 8}v-6`, VE, 2)
  };
  LAM.conbolsa = () => cel(D('M36 48Q22 96 34 146Q38 160 54 160H144Q160 160 164 146Q176 96 162 48Z', 'rgba(92,200,255,.12)', CE, 2) + lin('M66 48Q68 20 99 20Q130 20 132 48', CE, 2) + fruta.manz(72, 84) + fruta.plat(124, 88) + fruta.uva(96, 126) +
    fle(178, 100, 206, 100, GR, 2) + M(210, 72, 'A = { m; p; u }', 19, BL, 'start') + [['m', 'manzana', RS], ['p', 'plátano', AM], ['u', 'uva', MO]].map((f, i) => M(222, 102 + i * 20, f[0], 16, f[2]) + t(236, 101 + i * 20, f[1], 12, GR, 'start')).join('') + late(chip(206, 156, 120, 'n(A) = 3', VE, 26), 2.4) + t(99, 180, 'el conjunto A', 12.5, CE), 'Una bolsa con manzana, plátano y uva es el conjunto A, de tres elementos', 344, 194);

  LAM.conpertenece = () => {
    const caja = (x, y, w, h, k) => R(x, y, w, h, 7, 'none', st(k, 1.8) + ' stroke-dasharray="5 4"');
    return cel(R(14, 34, 206, 92, 14, 'rgba(92,200,255,.1)', st(CE, 2.2)) + M(28, 26, 'A', 18, CE) + bola(48, 80, '2', VE, 15) + caja(78, 58, 44, 44, AM) + bola(100, 80, '5', AM) + caja(134, 58, 74, 44, RS) + bola(154, 80, '7', RS) + bola(188, 80, '8', RS) +
      [[48, 'pieza 1', VE], [100, 'pieza 2', AM], [171, 'pieza 3', RS]].map(p => lin(`M${p[0]} 108V138`, p[2], 1.4) + t(p[0], 152, p[1], 12, p[2])).join('') +
      M(236, 58, '2 ∈ A', 18, VE, 'start') + M(236, 88, '{5} ∈ A', 18, AM, 'start') + M(236, 118, '5 ∉ A', 18, GR, 'start') + t(236, 134, 'está en otra caja', 11.5, GR, 'start') + late(chip(236, 146, 84, 'n(A) = 3', VE, 26), 2.4), 'El conjunto A tiene tres piezas: el dos suelto, la caja del cinco y la caja con siete y ocho', 342, 184);
  };

  LAM.condosformas = () => cel(t(16, 26, 'por extensión: los nombro', 12.5, CE, 'start') + ficha(14, 36, 306, 38, CE) + M(167, 62, 'A = { 2; 4; 6; 8 }', 20, BL) +
    lin('M150 84v14M150 84l-4 5M150 84l4 5M150 98l-4 -5M150 98l4 -5', GR, 1.6) + t(162, 95, 'es el mismo conjunto', 11.5, GR, 'start') +
    t(16, 118, 'por comprensión: doy la regla', 12.5, AM, 'start') + ficha(14, 128, 306, 38, AM) + M(24, 154, 'A = {', 19, BL, 'start') + M(82, 154, '2x', 19, VE) + M(116, 154, '/', 19, MO) + M(214, 154, 'x ∈ ℤ ∧ 1 ≤ x ≤ 4', 19, NA) + M(304, 154, '}', 19, BL) +
    [[74, 'forma', VE, 0], [118, 'tal que', MO, 0], [212, 'condición', NA, 0]].map(p => t(p[0], 184, p[1], 11.5, p[2])).join(''), 'El conjunto dos, cuatro, seis y ocho escrito por extensión y por comprensión', 334, 196);

  LAM.connumeros = () => {
    const c = (x, y, w, h, k, s, n, e) => R(x, y, w, h, 12, 'rgba(255,255,255,.03)', st(k, 2)) + M(x + 16, y + 22, s, 19, k) + t(x + 30, y + 20, n, 12, k, 'start') + (e || '');
    return cel(c(10, 10, 320, 184, RS, 'ℝ', 'reales') + c(22, 42, 222, 142, AM, 'ℚ', 'racionales') + c(34, 74, 148, 100, CE, 'ℤ', 'enteros') + c(46, 106, 92, 58, VE, 'ℕ', 'naturales') +
      M(92, 152, '0; 1; 2; …', 16, BL) + M(160, 142, '−1', 16, BL) + M(160, 164, '−7', 16, BL) + M(213, 112, '0,5', 16, BL) + M(213, 146, '3/4', 16, BL) + M(288, 92, '√2', 17, BL) + M(288, 130, 'π', 19, BL) + t(288, 166, 'irracionales', 11.5, GR), 'Los naturales están dentro de los enteros, estos dentro de los racionales y estos dentro de los reales', 340, 204);
  };

  LAM.conincluido = () => cel(uni(12, 14, 192, 156) + C(112, 94, 66, 'rgba(255,201,60,.12)', st(AM, 2.2)) + M(66, 38, 'B', 19, AM) + C(98, 102, 36, 'rgba(92,200,255,.2)', st(CE, 2.2)) + M(98, 60, 'A', 18, CE) + M(84, 100, '1', 17, BL) + M(110, 100, '2', 17, BL) + M(97, 122, '3', 17, BL) + M(152, 86, '4', 17, BL) + M(156, 116, '5', 17, BL) +
    M(270, 54, 'A ⊂ B', 23, VE) + t(270, 76, 'todo lo de A está en B', 11.8, VE) + D('M216 92H326', 0, GR, 1, ' stroke-dasharray="4 4"') + M(270, 122, 'B ⊄ A', 23, RS) + t(270, 144, 'el 4 no está en A', 11.8, RS), 'A está incluido en B porque sus tres elementos están en B; B no está incluido en A', 344, 184);

  LAM.concasos = () => {
    const g = (x, s, n, m) => s + t(x, 122, n, 12.5, BL) + M(x, 146, m, 15.5, GR);
    return cel(g(60, C(60, 66, 42, 'rgba(255,201,60,.12)', st(AM, 2)) + C(52, 74, 22, 'rgba(92,200,255,.2)', st(CE, 2)) + M(52, 80, 'A', 16, CE) + M(76, 48, 'B', 16, AM), 'comparables', 'A ⊂ B') +
      g(176, dos(176, 66, 30, { b: 'v' }, 0, 1) + M(148, 72, 'A', 16, CE) + M(204, 72, 'B', 16, AM), 'secantes', 'A ∩ B ≠ ∅') +
      g(296, C(270, 66, 23, 'rgba(92,200,255,.16)', st(CE, 2)) + C(322, 66, 23, 'rgba(255,201,60,.12)', st(AM, 2)) + M(270, 72, 'A', 16, CE) + M(322, 72, 'B', 16, AM), 'disjuntos', 'A ∩ B = ∅') + D('M116 20V150M236 20V150', 0, GR, 1, ' stroke-dasharray="4 4"'), 'Un conjunto dentro de otro, dos que se cruzan y dos separados', 352, 162);
  };

  LAM.conclases = () => {
    const g = (i, k, n, s, e) => { const x = 10 + (i % 2) * 164, y = 10 + (i > 1 ? 92 : 0); return R(x, y, 156, 84, 10, 'rgba(255,255,255,.03)', st(k, 1.6)) + t(x + 78, y + 18, n, 12.5, k) + s(x, y) + t(x + 78, y + 76, e, 11.5, GR); };
    const cj = (x, y, w, k) => R(x, y, w, 30, 15, 'rgba(255,255,255,.05)', st(k, 1.8));
    return cel(g(0, RS, 'vacío', (x, y) => cj(x + 48, y + 28, 60, RS), 'gatos con alas') + g(1, AM, 'unitario', (x, y) => cj(x + 48, y + 28, 60, AM) + D(`M${x + 78} ${y + 32}l3 7.5 8 .5 -6 5 2 8 -7 -4.5 -7 4.5 2 -8 -6 -5 8 -.5Z`, AM), 'satélites naturales: Luna') +
      g(2, CE, 'finito', (x, y) => cj(x + 18, y + 28, 120, CE) + [0, 1, 2, 3, 4].map(i => M(x + 34 + i * 22, y + 48, 'aeiou'[i], 17, CE)).join(''), 'las vocales') + g(3, VE, 'infinito', (x, y) => cj(x + 10, y + 28, 136, VE) + [0, 1, 2, 3, 4].map(i => M(x + 26 + i * 20, y + 49, '' + i, 17, VE)).join('') + late(M(x + 128, y + 47, '…', 18, VE), 2), 'los naturales'), 'Conjunto vacío, unitario, finito e infinito con un ejemplo cada uno', 340, 196);
  };

  const cara = (x, y, k, f) => `<g>${C(x, y, 11, k)}</g>` + `<g>${C(x - 3.6, y - 2, 1.5, OS)}${C(x + 3.6, y - 2, 1.5, OS)}</g>` + lin(`M${x - 4} ${y + 3}q4 4 8 0`, OS, 1.4) + (f || '');
  LAM.conuniversal = () => cel(uni(12, 14, 214, 158) + t(38, 32, 'todos los alumnos del aula', 11.8, GR, 'start') + C(80, 104, 46, 'rgba(92,200,255,.14)', st(CE, 2)) + M(80, 54, 'A', 17, CE) + cara(62, 92, CE) + cara(98, 92, CE) + cara(80, 122, CE) + cara(150, 72, GR) + cara(192, 96, GR) + cara(158, 122, GR) + cara(202, 140, GR) +
    M(242, 60, 'U', 19, GR, 'start') + t(262, 58, '7 alumnos', 12.5, BL, 'start') + M(242, 96, 'A', 19, CE, 'start') + t(262, 94, '3 llevan Arte', 12.5, CE, 'start') + t(242, 128, 'fuera de A:', 12, GR, 'start') + t(242, 146, 'los otros 4', 12, GR, 'start'), 'El universal es el aula completa y A son los alumnos que llevan Arte', 344, 186);

  LAM.conpotencia = () => {
    const n1 = [[84, 88, '{a}'], [252, 88, '∅']], n2 = [[46, 148, '{a; b}'], [122, 148, '{a}'], [214, 148, '{b}'], [290, 148, '∅']], r = (a, b, c, d, k) => lin(`M${a} ${b}L${c} ${d}`, k, 1.8);
    return cel(M(168, 28, 'A = { a; b }', 19, BL) + r(168, 38, 84, 68, VE) + r(168, 38, 252, 68, RS) + t(100, 46, 'a entra', 11.8, VE) + t(238, 46, 'a no entra', 11.8, RS) + n1.map(p => M(p[0], p[1], p[2], 18, BL)).join('') + [[84, 46, 122], [252, 214, 290]].map(p => r(p[0], 96, p[1], 128, VE) + r(p[0], 96, p[2], 128, RS)).join('') +
      t(30, 114, 'b entra', 11.5, VE) + t(143, 114, 'no entra', 11.5, RS) + n2.map((p, i) => late(ficha(p[0] - 33, 130, 66, 28, AM), 2 + i * .2) + M(p[0], 150, p[2], 17, BL)).join('') + M(92, 186, '2 · 2 = 2^{2} = 4', 18, AM) + t(170, 184, 'subconjuntos', 12.5, AM, 'start'), 'Cada elemento entra o no entra: con dos elementos salen cuatro subconjuntos', 336, 200);
  };

  const oper = (z, sig, tex, nums, sub) => () => cel(dos(112, 92, 56, z) + nums.map(n => M(n[0], n[1], n[2], 18, BL)).join('') + M(270, 62, sig, 25, BL) + tex.map((s, i) => t(270, 88 + i * 17, s, 12.5, i ? GR : VE)).join('') + late(chip(222, 124, 96, '', VE, 28), 2.4) + M(270, 144, sub, sub.length > 12 ? 14.5 : 17, OS), `${sig}: ${tex.join(' ')}`, 336, 170);
  const NU = [[52, 84, '1'], [66, 116, '2'], [112, 80, '3'], [112, 116, '4'], [166, 100, '5']];
  LAM.conunion = oper({ a: 'v', b: 'v', c: 'v' }, 'A ∪ B', ['en A o en B', 'todo se junta'], NU, '{1; 2; 3; 4; 5}');
  LAM.coninter = oper({ b: 'v' }, 'A ∩ B', ['en A y en B', 'solo lo común'], NU, '{3; 4}');
  LAM.condif = () => {
    const g = (X, z, s, k, r) => dos(X, 78, 44, z) + [[-48, 70, '1'], [-38, 98, '2'], [0, 68, '3'], [0, 98, '4'], [42, 86, '5']].map(n => M(X + n[0], n[1], n[2], 16, BL)).join('') + M(X, 150, `${s} = ${r}`, 18, k);
    return cel(g(88, { a: 'v' }, 'A − B', VE, '{1; 2}') + g(258, { c: 'r' }, 'B − A', RS, '{5}') + D('M173 18V156', 0, GR, 1, ' stroke-dasharray="4 4"'), 'A menos B es uno y dos; B menos A es cinco', 346, 166);
  };

  LAM.concomple = () => cel(uni(12, 14, 196, 150, '') + D('M12 14h196v150h-196ZM56 92a52 52 0 1 0 104 0a52 52 0 1 0 -104 0Z', VN('v'), 0, 0, ' fill-rule="evenodd"') + M(30, 34, 'U', 17, BL) + aro(108, 92, 52, CE) + M(108, 72, 'A', 19, CE) + M(92, 104, '1', 17, BL) + M(122, 104, '3', 17, BL) + M(36, 82, '2', 17, BL) + M(184, 56, '4', 17, BL) + M(184, 148, '5', 17, BL) +
    M(274, 66, "A' = U − A", 21, VE) + t(274, 90, 'lo que no está en A', 12.5, GR) + late(chip(224, 106, 100, '', VE, 28), 2.4) + M(274, 126, '{2; 4; 5}', 17, OS), 'El complemento de A es lo que está en el universal pero fuera de A', 340, 178);

  LAM.consime = () => cel(dos(112, 92, 56, { a: 'v', c: 'v' }) + NU.map(n => M(n[0], n[1], n[2], 18, n[0] === 112 ? GR : BL)).join('') + M(270, 58, 'A Δ B', 25, BL) + t(270, 82, 'solo A o solo B', 12.5, VE) + t(270, 99, 'sin lo común', 12.5, GR) + late(chip(222, 116, 96, '', VE, 28), 2.4) + M(270, 136, '{1; 2; 5}', 17, OS), 'La diferencia simétrica junta lo que es solo de A y solo de B', 336, 170);

  LAM.conpuente = () => cel(t(74, 24, 'lógica', 13, CE) + t(262, 24, 'conjuntos', 13, AM) + [['p ∨ q', 'A ∪ B', 'o'], ['p ∧ q', 'A ∩ B', 'y'], ['∼p', "A'", 'no'], ['V', 'U', 'todo'], ['F', '∅', 'nada']].map((f, i) => { const y = 34 + i * 32; return ficha(18, y, 112, 26, CE) + M(74, y + 19, f[0], 18, BL) + ficha(206, y, 112, 26, AM) + M(262, y + 19, f[1], 18, BL) + fle(134, y + 13, 148, y + 13, GR, 1.6) + t(168, y + 17, f[2], 12.5, VE) + fle(188, y + 13, 202, y + 13, GR, 1.6); }).join(''), 'Cada conectivo de la lógica tiene su pareja en los conjuntos', 336, 204);

  LAM.conmorgan = () => {
    const f = (x, y, z, s) => dos(x, y, 24, z, [x - 42, y - 32, 84, 64, ''], 1) + M(x, y + 52, s, 17, BL);
    return cel(f(62, 44, { d: 'v' }, "(A ∪ B)'") + f(174, 44, { d: 'c', c: 'c' }, "A'") + f(286, 44, { d: 'a', a: 'a' }, "B'") + M(118, 50, '=', 20, GR) + M(230, 50, '∩', 20, GR) + t(174, 122, 'lo pintado en los dos a la vez es lo de afuera', 12.5, VE), "El complemento de la unión es la intersección de los complementos", 348, 136);
  };

  const p1 = (x, y, s, k) => `<g>${C(x, y, 12, k)}</g>` + M(x, y + 6, s, 17, OS);
  LAM.conregiones = () => cel(dos(112, 98, 54, { a: 'c', b: 'v', c: 'a' }, [10, 12, 204, 160]) + p1(58, 98, 'a', CE) + late(p1(112, 98, 'b', VE), 2.2) + p1(166, 98, 'c', AM) + p1(192, 152, 'd', GR) +
    [['a', 'solo A', CE], ['b', 'los dos', VE], ['c', 'solo B', AM], ['d', 'ninguno', GR]].map((f, i) => p1(238, 34 + i * 30, f[0], f[2]) + t(258, 38 + i * 30, f[1], 12.5, f[2], 'start')).join('') + M(278, 164, 'a + b + c + d = U', 14, BL), 'Dos conjuntos forman cuatro zonas: solo A, los dos, solo B y ninguno', 340, 184);

  // Tabla de Carroll: c = columnas, f = filas, v = 9 valores (null = se pone luego)
  const carr = (X, Y, w, h, c, f, v, z) => { const x = i => X + w * (i + 1.5), y = j => Y + h * (j + 1.5); return R(X + w, Y + h, w * 2, h * 2, 0, 'rgba(92,200,255,.13)') + R(X + w * 3, Y + h, w, h * 2, 0, 'rgba(255,201,60,.13)') + R(X + w, Y + h * 3, w * 2, h, 0, 'rgba(255,201,60,.13)') + R(X + w * 3, Y + h * 3, w, h, 0, 'rgba(139,224,78,.2)') + [0, 1, 2, 3, 4].map(i => `M${X + w * i} ${i ? Y : Y + h}V${Y + h * 4}M${i ? X : X + w} ${Y + h * i}H${X + w * 4}`).map(d => D(d, 0, GR, 1.2)).join('') + [...c, 'total'].map((s, i) => t(x(i), Y + h / 2 + 4.5, s, 12.5, i > 1 ? AM : CE)).join('') + [...f, 'total'].map((s, i) => t(X + w / 2, y(i) + 4.5, s, 12.5, i > 1 ? AM : CE)).join('') + v.map((n, i) => n == null ? '' : z ? z(x(i % 3), y((i / 3) | 0) + 6, n) : M(x(i % 3), y((i / 3) | 0) + 6, '' + n, 18, BL)).join(''); };
  LAM.concarroll = () => cel(carr(12, 16, 78, 34, ['hombres', 'mujeres'], ['trabaja', 'no trabaja'], [12, 18, 30, 8, 2, 10, 20, 20, 40]) + t(168, 172, 'azul: dos datos a la vez · amarillo: uno solo', 11.8, GR), 'Tabla de cuarenta personas: hombres y mujeres en columnas, trabaja y no trabaja en filas', 336, 186);

  // Tres círculos con los números de las siete zonas
  const CT = { p: [66, 62], a: [112, 54], q: [158, 62], x: [112, 88], c: [84, 108], b: [140, 108], r: [112, 142] };
  const tres = () => C(88, 72, 50, 'rgba(92,200,255,.14)', st(CE, 2.2)) + C(136, 72, 50, 'rgba(255,201,60,.12)', st(AM, 2.2)) + C(112, 114, 50, 'rgba(255,143,190,.12)', st(RS, 2.2));
  LAM.contres = () => cel(uni(8, 8, 208, 170, '') + tres() + M(34, 38, 'A', 17, CE) + M(192, 38, 'B', 17, AM) + M(170, 150, 'C', 17, RS) + ['p', 'q', 'r'].map(s => M(...CT[s], s, 18, BL)).join('') + ['a', 'b', 'c'].map(s => M(CT[s][0], CT[s][1] + 2, s, 18, VE)).join('') + late(p1(112, 86, 'x', AM), 2.2) +
    p1(240, 44, 'x', AM) + t(260, 48, 'primero: los tres', 12, AM, 'start') + ['a', 'b', 'c'].map((s, i) => M(232 + i * 12, 86, s, 17, VE)).join('') + t(268, 84, 'luego: de a dos', 12, VE, 'start') + ['p', 'q', 'r'].map((s, i) => M(232 + i * 12, 122, s, 17, BL)).join('') + t(268, 120, 'al final: solo uno', 12, BL, 'start') + t(230, 158, 'afuera: ninguno', 12, GR, 'start'), 'Tres conjuntos forman siete zonas: el centro, tres de a dos y tres de uno solo', 372, 188);

  /* Ejemplos por pasos */
  LAM.ejconrecta = () => {
    const X = v => 20 + v * 28, seg = (y, a, b, k, i, d) => lin(`M${X(a)} ${y}H${X(b)}`, k, 5) + [[a, i], [b, d]].map(p => `<g>${C(X(p[0]), y, 5.5, p[1] ? k : K.NOCHE, st(k, 2.2) + (p[1] ? '' : ' data-papel="#FFFFFF"'))}</g>`).join('');
    return cel(lin('M14 96H318', GR, 1.8) + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => lin(`M${X(v)} 92v8`, GR, 1.5) + M(X(v), 117, '' + v, 15, GR)).join('') + seg(38, 1, 6, CE, 1, 0) + M(X(1) - 18, 44, 'A', 17, CE) + seg(68, 3, 9, AM, 0, 1) + M(X(9) + 18, 74, 'B', 17, AM) +
      capa(1, R(X(3), 26, X(6) - X(3), 66, 0, VN('v')) + seg(138, 3, 6, VE, 0, 0) + M(314, 144, 'A∩B', 15, VE, 'end')) + capa(2, seg(162, 1, 9, MO, 1, 1) + M(322, 168, 'A∪B', 15, MO, 'end')) + capa(3, seg(186, 1, 3, RS, 1, 1) + M(314, 192, 'A−B', 15, RS, 'end')) + capa(4, t(168, 212, '3 queda en A − B: B no lo tiene', 12.5, BL)), 'Intervalos A y B sobre la recta, con su intersección, unión y diferencia', 332, 224);
  };
  const cj = (x, y, s, k) => M(x, y, s, 21, k || BL);
  LAM.ejcondos = () => cel(uni(12, 14, 296, 160, '') + dos(160, 100, 60, {}, 0, 1) + t(66, 36, 'Física 45', 12.5, CE) + t(262, 36, 'Química 38', 12.5, AM) + capa(1, dos(160, 100, 60, { b: 'v' }, 0, 1)) + capa(1, cj(160, 107, '15')) + capa(2, dos(160, 100, 60, { a: 'c' }, 0, 1)) + capa(2, cj(98, 107, '30')) + capa(3, dos(160, 100, 60, { c: 'a' }, 0, 1)) + capa(3, cj(222, 107, '23')) + capa(4, t(160, 192, '30 + 15 + 23 = 68', 13, VE)) + capa(5, cj(286, 162, '12', RS)) + capa(6, chip(100, 200, 120, '12 sin ninguna', VE, 24)), 'Diagrama de Física y Química: quince en el centro, treinta y veintitrés a los lados y doce afuera', 320, 232);
  LAM.ejconcarroll = () => { const s = (n, i, j, v, k) => capa(n, M(12 + 78 * (i + 1.5), 16 + 34 * (j + 1.5) + 6, v, 19, k || VE)); return cel(carr(12, 16, 78, 34, ['hombres', 'mujeres'], ['compra', 'no compra'], [null, null, 45, 15, null, null, null, 60, 100]) + s(1, 0, 2, '40') + s(2, 0, 0, '25') + s(3, 1, 0, '20') + s(4, 1, 1, '40', AM) + capa(5, chip(88, 164, 160, '40 mujeres no compran', VE, 26)), 'La tabla se completa restando: cuarenta hombres, veinticinco compran, veinte mujeres compran y cuarenta no', 336, 200); };
  LAM.ejcontres = () => {
    const n = (s, v, k) => M(CT[s][0], CT[s][1] + 4, v, 18, k || BL);
    return cel(uni(8, 8, 208, 172, '') + tres() + t(48, 26, 'Arte', 12, CE) + t(180, 26, 'Baile', 12, AM) + t(186, 156, 'Canto', 12, RS) + capa(1, n('x', '8', AM)) + capa(2, n('a', '12', VE) + n('b', '10', VE) + n('c', '8', VE)) + capa(3, n('p', '20')) + capa(4, n('q', '15') + n('r', '14')) + capa(6, M(26, 170, '13', 18, RS)) +
      capa(1, t(230, 44, 'los tres: 8', 12.5, AM, 'start')) + capa(2, t(230, 68, 'de a dos: 30', 12.5, VE, 'start')) + capa(4, t(230, 92, 'solo uno: 49', 12.5, BL, 'start')) + capa(5, lin('M230 102H318', GR, 1.4) + t(230, 120, 'suman 87', 12.5, BL, 'start')) + capa(6, t(230, 144, 'afuera: 13', 12.5, RS, 'start')) + capa(7, chip(226, 156, 100, '13 ninguno', VE, 24)), 'Las siete zonas de Arte, Baile y Canto suman ochenta y siete y quedan trece afuera', 336, 190);
  };
});
