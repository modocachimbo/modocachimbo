/* Láminas de Aritmética · Lógica proposicional (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, AM, CE, VE, RS, MO, GR, BL, NOCHE, OS, f1, st, M, t, cel, ficha } = K, { capa, late, fle } = EJ;
  const N = '∼', col = v => v === 'V' ? VE : RS;
  const NEG = ' data-papel="#1B2340"';   // lo blanco sale oscuro en el papel
  const vf = (x, y, v, z) => t(x, y, v, z || 15, col(v));
  const bola = (x, y, s, k, r, z) => `<g>${C(x, y, r || 14, k)}</g>` + M(x, y + (z || 18) * .34, s, z || 18, OS);
  const val = (x, y, v) => `<g>${C(x, y, 9.5, col(v))}</g>` + t(x, y + 4.4, v, 12.5, OS);
  const chip = (x, y, w, s, k, h, z) => R(x, y, w, h || 28, 7, k, st('#0E1330', 1)) + t(x + w / 2, y + (h || 28) / 2 + 4.3, s, z || 12.5, OS);
  const bien = (x, y, k) => D(`M${x - 7} ${y}l5 5 10 -11`, 0, k || VE, 2.6, ' stroke-linecap="round" stroke-linejoin="round"'), mal = (x, y) => D(`M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`, 0, RS, 2.6, ' stroke-linecap="round"');
  const lin = (d, k, w) => D(d, 0, k || GR, w || 1.8, ' stroke-linecap="round" stroke-linejoin="round"' + (k === BL ? ' data-tinta="1"' : ''));

  // Tabla de verdad: cs = [[ancho, título, 'VFVV', color], …]; cp(i, svg) reparte las columnas por pasos
  const tabla = (X, Y, cs, cp, h) => {
    h = h || 22; const n = cs[0][2].length, w = cs.reduce((s, c) => s + c[0], 0); let x = X, s = '';
    cs.forEach((c, i) => { const m = x + c[0] / 2, q = M(m, Y + 17, c[1], 16, c[3] || BL) + c[2].split('').map((v, j) => vf(m, Y + 28 + h * (j + .5) + 5, v)).join(''); s += (cp ? cp(i, q) : q); x += c[0]; });
    return D(`M${X} ${Y + 26}H${X + w}`, 0, GR, 1.5) + D(`M${X + cs[0][0] + cs[1][0]} ${Y + 2}V${Y + 30 + n * h}`, 0, GR, 1.2) + s;
  };

  LAM.logjuez = () => {
    const F = [['El Misti es un volcán.', 'V'], ['El 7 es un número par.', 'F'], ['¿Quién ganó ayer?', 0], ['¡Qué bonito día!', 0]];
    return cel(F.map((f, i) => { const y = 14 + i * 40 + (i > 1 ? 12 : 0), k = f[1] ? CE : GR; return ficha(12, y, 178, 30, k) + t(101, y + 19.5, f[0], 12.5, k === GR ? GR : BL) + fle(196, y + 15, 224, y + 15, k, 1.8) + (f[1] ? late(val(240, y + 15, f[1]), 2 + i * .3) + t(256, y + 19.5, f[1] === 'V' ? 'verdadera' : 'falsa', 12.5, col(f[1]), 'start') : mal(240, y + 15) + t(256, y + 19.5, 'no es V ni F', 12.5, GR, 'start')); }).join('') + D('M12 96H322', 0, GR, 1, ' stroke-dasharray="4 4"'),
      'Dos enunciados son verdadero o falso y sí son proposiciones; la pregunta y la exclamación no lo son', 336, 186);
  };

  LAM.logsimple = () => cel(t(16, 30, 'simple', 12.5, CE, 'start') + chip(92, 14, 106, 'Hoy es lunes', CE) + fle(206, 28, 238, 28, GR, 1.8) + M(262, 34, 'p', 21, CE) +
    D('M14 58H318', 0, GR, 1, ' stroke-dasharray="4 4"') + t(16, 82, 'compuesta', 12.5, AM, 'start') + chip(16, 94, 106, 'Hoy es lunes', CE) + chip(130, 94, 30, 'y', AM) + chip(168, 94, 106, 'hay clase', VE) + [69, 145, 221].map((x, i) => fle(x, 128, x, 146, [CE, AM, VE][i], 1.8)).join('') + M(69, 168, 'p', 21, CE) + late(M(145, 168, '∧', 21, AM), 2.4) + M(221, 168, 'q', 21, VE),
    'Hoy es lunes es una proposición simple; hoy es lunes y hay clase une dos con el conectivo y', 332, 182);

  LAM.lognega = () => {
    const f = (y, a, b) => val(48, y, a) + fle(64, y, 112, y, col(a), 2.2) + ficha(116, y - 20, 84, 40, AM, 10) + M(158, y + 7, N, 24, AM) + fle(204, y, 250, y, col(b), 2.2) + late(val(268, y, b), 2.4);
    return cel(t(48, 24, 'entra p', 12.5, BL) + t(268, 24, `sale`, 12.5, BL) + t(158, 24, 'negación', 12.5, AM) + f(58, 'V', 'F') + f(116, 'F', 'V') + t(158, 160, 'dos negaciones seguidas te devuelven al inicio', 12, GR), 'La negación convierte verdadero en falso y falso en verdadero', 316, 174);
  };

  LAM.logtres = () => {
    const g = (X, s, k, r, nom, y) => R(X, y, 98, 21, 5, k, ' opacity=".28"') + tabla(X, 34, [[28, 'p', 'VVFF'], [28, 'q', 'VFVF'], [42, s, r, k]]) + t(X + 49, 24, nom, 12.5, k);
    return cel(g(12, '∧', CE, 'VFFF', 'conjunción', 62.5) + g(124, '∨', AM, 'VVVF', 'débil', 128.5) + g(236, 'Δ', MO, 'FVVF', 'fuerte', 62.5) + t(61, 172, 'V solo aquí', 11.5, CE) + t(173, 172, 'F solo aquí', 11.5, AM) + t(285, 172, 'iguales: F', 11.5, MO), 'Tablas de la conjunción, la disyunción débil y la disyunción fuerte', 346, 184);
  };

  const bici = (x, y, k) => C(x - 11, y, 7, 'none', st(k, 1.8)) + C(x + 11, y, 7, 'none', st(k, 1.8)) + lin(`M${x - 11} ${y}L${x - 5} ${y - 11}H${x + 6}L${x + 11} ${y}M${x - 5} ${y - 11}L${x + 1} ${y}H${x - 11}M${x + 1} ${y}L${x + 6} ${y - 11}L${x + 4} ${y - 16}H${x + 9}M${x - 8} ${y - 14}H${x - 2}L${x - 5} ${y - 11}`, k, 1.8);
  LAM.logpromesa = () => {
    const F = [[1, 1, 'V', 'cumplió'], [1, 0, 'F', 'promesa rota'], [0, 1, 'V', 'no la rompió'], [0, 0, 'V', 'no la rompió']];
    return cel(M(164, 24, 'p → q', 20, BL) + t(164, 44, '«Si ingresas, te regalo una bicicleta»', 12.5, AM) + t(60, 66, '¿ingresó?', 12, CE) + t(146, 66, '¿se la dio?', 12, CE) +
      F.map((f, i) => { const y = 88 + i * 31; return (f[2] === 'F' ? R(14, y - 15, 302, 30, 7, RS, ' opacity=".22"') : '') + val(40, y, f[0] ? 'V' : 'F') + (f[0] ? bien : mal)(72, y) + val(122, y, f[1] ? 'V' : 'F') + (f[1] ? bici(160, y + 5, VE) : mal(160, y)) + fle(186, y, 206, y, GR, 1.6) + (f[2] === 'F' ? late(val(222, y, 'F'), 2) : val(222, y, 'V')) + t(237, y + 4.5, f[3], 11.5, col(f[2]), 'start'); }).join(''),
      'La promesa solo se rompe cuando ingresó y no le dieron la bicicleta', 330, 204);
  };

  LAM.logvuelta = () => {
    const c = (x, v, k) => R(x, 40, 62, 62, 14, '#1D2656', st(k, 2) + ' data-papel="#EEF3FF"') + M(x + 31, 80, v, 26, k);
    return cel(c(30, 'p', CE) + c(228, 'q', AM) + fle(100, 58, 220, 58, VE, 2.4) + fle(220, 86, 100, 86, VE, 2.4) + M(160, 48, 'p → q', 18, VE) + M(160, 108, 'q → p', 18, VE) + t(160, 24, 'ida y vuelta', 12.5, GR) +
      [['V', 'V'], ['F', 'F']].map((p, i) => val(34 + i * 74, 146, p[0]) + val(58 + i * 74, 146, p[1])).join('') + t(83, 176, 'iguales: verdadera', 12, VE) + [['V', 'F'], ['F', 'V']].map((p, i) => val(188 + i * 74, 146, p[0]) + val(212 + i * 74, 146, p[1])).join('') + t(237, 176, 'distintas: falsa', 12, RS), 'La bicondicional va de p a q y de q a p; es verdadera si las dos son iguales', 320, 190);
  };

  LAM.logtraduce = () => {
    const P = [[28, 'Si', AM], [54, 'llueve,', CE], [66, 'entonces', AM], [66, 'me quedo', VE], [22, 'y', RS], [34, 'leo', MO]]; let x = 14;
    const X = P.map(p => { const m = x; x += p[0] + 7; return [m, m + p[0] / 2]; });
    const S = [[X[1][1], 'p', CE], [X[2][1], '→', AM], [X[3][1], 'q', VE], [X[4][1], '∧', RS], [X[5][1], 'r', MO]];
    return cel(t(166, 26, 'cada palabra de enlace tiene su símbolo', 12, GR) + P.map((p, i) => chip(X[i][0], 42, p[0], p[1], p[2])).join('') + S.map((s, i) => fle(s[0], 76, s[0], 106, s[2], 1.8) + late(M(s[0], 134, s[1], 25, s[2]), 2 + i * .25)).join('') + M(X[3][1] - 16, 134, '(', 25, BL) + M(X[5][1] + 13, 134, ')', 25, BL) + t(X[1][1], 160, 'causa', 12, CE) + t((X[3][1] + X[5][1]) / 2, 160, 'consecuencia', 12, VE), 'Si llueve, entonces me quedo y leo: p implica el bloque q y r', x + 7, 176);
  };

  LAM.logarbol = () => {
    const r = (a, b, c, d) => lin(`M${a} ${b}L${c} ${d}`);
    return cel(M(164, 28, `[(p → q) ∧ ${N}q] → r`, 20, BL) + r(196, 62, 112, 104) + r(196, 62, 270, 104) + r(112, 104, 66, 146) + r(112, 104, 160, 146) + r(66, 146, 44, 180) + r(66, 146, 92, 180) + r(160, 146, 160, 180) +
      late(bola(196, 62, '→', AM, 17, 22), 2.2) + t(222, 58, 'principal', 13, AM, 'start') + bola(112, 104, '∧', CE) + bola(270, 104, 'r', VE) + bola(66, 146, '→', CE) + bola(160, 146, N, CE) + bola(44, 184, 'p', VE, 13) + bola(92, 184, 'q', VE, 13) + bola(160, 184, 'q', VE, 13), 'Árbol del esquema: la última flecha es el conectivo principal y las letras quedan al final', 330, 204);
  };

  LAM.logfilas = () => {
    const X = [36, 108, 186, 256], L = (a, b, c, d) => lin(`M${a + 11} ${b}L${c - 11} ${d}`, GR, 1.5); let s = '';
    const y2 = i => 46 + i * 21, p = [0, 1].map(i => (y2(i * 4) + y2(i * 4 + 3)) / 2), q = [0, 1, 2, 3].map(i => (y2(i * 2) + y2(i * 2 + 1)) / 2);
    p.forEach((y, i) => { s += L(X[0] - 14, 119.5, X[1] - 26, y); });
    q.forEach((y, i) => { s += L(X[1] - 26, p[i >> 1], X[2] - 26, y); });
    for (let i = 0; i < 8; i++) s += L(X[2] - 26, q[i >> 1], X[3], y2(i)) + val(X[3], y2(i), i % 2 ? 'F' : 'V');
    s += p.map((y, i) => val(X[1] - 26, y, i ? 'F' : 'V')).join('') + q.map((y, i) => val(X[2] - 26, y, i % 2 ? 'F' : 'V')).join('');
    return cel(s + M(X[1] - 26, 24, 'p', 19, CE) + M(X[2] - 26, 24, 'q', 19, CE) + M(X[3], 24, 'r', 19, CE) + `<g>${C(22, 119.5, 3.5, GR)}</g>` + [['2', 'casos'], ['4', 'casos'], ['8', 'filas']].map((n, i) => t([X[1] - 26, X[2] - 26, X[3]][i], 220, n[0] + ' ' + n[1], 12.5, i < 2 ? BL : AM)).join(''), 'Con p hay dos casos, con q cuatro y con r ocho', 300, 232);
  };

  LAM.logtipos = () => {
    const g = (x, m, n, k, d) => ficha(x, 34, 92, 122, k, 10) + m.split('').map((v, i) => val(x + 46, 54 + i * 27, v)).join('') + t(x + 46, 24, n, 12.5, k) + t(x + 46, 174, d, 11.5, GR);
    return cel(g(14, 'VVVV', 'tautología', VE, 'todo V') + g(120, 'FFFF', 'contradicción', RS, 'todo F') + g(226, 'VFVV', 'contingencia', AM, 'mezcla'), 'Tautología: todo verdadero; contradicción: todo falso; contingencia: mezcla', 332, 188);
  };

  LAM.logbaja = () => cel(M(150, 26, '(p ∧ q) → r', 20, BL) + t(228, 26, 'es falsa', 12.5, RS, 'start') + lin('M169 56L86 114L44 170M86 114L130 170M169 56L254 114') +
    bola(169, 56, '→', AM, 15, 20) + val(194, 48, 'F') + bola(86, 114, '∧', CE) + late(val(110, 106, 'V'), 2.2) + bola(254, 114, 'r', BL) + late(val(278, 106, 'F'), 2.2) + bola(44, 170, 'p', BL) + late(val(68, 164, 'V'), 2.6) + bola(130, 170, 'q', BL) + late(val(154, 164, 'V'), 2.6) + t(242, 160, 'V → F es el único', 12, GR) + t(242, 176, 'caso falso', 12, GR), 'La condicional es falsa: el antecedente p y q es verdadero y r es falso; entonces p y q son verdaderas', 318, 194);

  LAM.logmorgan = () => {
    const y = 58, X = [66, 84, 116, 158, 200, 230];
    return cel([N, '(', 'p', '∧', 'q', ')'].map((s, i) => M(X[i], y, s, 28, [RS, BL, CE, AM, CE, BL][i])).join('') + D(`M66 34Q90 8 114 32`, 0, RS, 1.8) + D('M66 34Q132 -14 198 32', 0, RS, 1.8) + fle(112, 29, 116, 35, RS, 1.8) + fle(196, 29, 200, 35, RS, 1.8) +
      fle(108, 74, 100, 116, CE, 1.8) + late(fle(158, 74, 158, 116, AM, 2.2), 2) + fle(208, 74, 216, 116, CE, 1.8) + M(98, 146, `${N}p`, 28, CE) + late(M(158, 146, '∨', 28, AM), 2) + M(218, 146, `${N}q`, 28, CE) + t(158, 172, 'niega cada parte y voltea el conectivo', 12, GR), 'La negación entra a p y a q, y la conjunción se convierte en disyunción', 316, 186);
  };

  LAM.logflecha = () => cel(M(92, 50, 'p', 30, CE) + M(158, 50, '→', 30, AM) + M(224, 50, 'q', 30, VE) + fle(92, 64, 92, 102, CE, 1.8) + fle(158, 64, 158, 102, AM, 1.8) + fle(224, 64, 224, 102, VE, 1.8) + late(M(92, 134, `${N}p`, 30, CE), 2.2) + late(M(158, 134, '∨', 30, AM), 2.6) + M(224, 134, 'q', 30, VE) + t(82, 88, 'se niega', 12, CE, 'end') + t(234, 88, 'queda igual', 12, VE, 'start') + t(158, 164, 'misma matriz: VFVV', 12, GR), 'P implica q equivale a no p o q', 316, 178);

  LAM.logabsorbe = () => cel(C(112, 96, 62, CE, st(CE, 2) + ' opacity=".55"') + C(186, 96, 62, 'none', st(AM, 2)) + late(D('M149 46.300A62 62 0 0 1 149 145.700A62 62 0 0 1 149 46.300Z', AM), 2.4) + M(82, 103, 'p', 24, BL) + M(212, 103, 'q', 24, AM) + M(149, 102, 'p ∧ q', 15, OS) + t(262, 82, 'lo de adentro', 12, BL, 'start') + t(262, 98, 'ya es parte', 12, BL, 'start') + t(262, 114, 'de p', 12, BL, 'start') + M(170, 184, 'p ∨ (p ∧ q) ≡ p', 19, VE), 'La región p y q está dentro de p: unirla no agrega nada', 344, 198);

  /* Circuitos: hilo, llave (interruptor) y foco */
  const llave = (x, y, s, ce, k, w) => { w = w || 34; k = k || (ce ? VE : RS); return R(x, y - 3, w, 6, 0, NOCHE, ' data-papel="#FFFFFF"') + `<g>${C(x, y, 3, k, k === BL ? NEG : '')}${C(x + w, y, 3, k, k === BL ? NEG : '')}</g>` + lin(ce ? `M${x} ${y}H${x + w}` : `M${x} ${y}L${x + w - 5} ${y - 13}`, k, 2.6) + M(x + w / 2, y - (ce ? 9 : 17), s, 17, k); };
  const foco = (x, y, on) => (on ? late(`<g>${C(x, y, 19, AM, ' opacity=".3"')}</g>`, 1.8) : '') + `<g>${C(x, y, 11, on ? AM : '#2A3568', st(on ? '#FFF3C4' : GR, 1.6) + (on ? '' : ' data-papel="#DDE3F5"'))}</g>` + lin(`M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12`, on ? OS : GR, 1.4);
  const pila = (x, y) => R(x - 5, y - 3, 10, 6, 0, NOCHE, ' data-papel="#FFFFFF"') + lin(`M${x - 5} ${y - 11}v22M${x + 5} ${y - 6}v12`, BL, 2.4);
  const corre = (d, n) => [...Array(n || 3)].map((_, i) => `<g>${C(0, 0, 3, AM)}<animateMotion dur="4s" begin="${f1(-i * 4 / (n || 3))}s" repeatCount="indefinite" path="${d}"/></g>`).join('');

  LAM.logserie = () => {
    const g = (X, b) => { const c = `M${X} 60H${X + 140}V140H${X}Z`; return lin(c, b ? VE : GR, 2) + llave(X + 18, 60, 'p', 1) + llave(X + 84, 60, 'q', b) + foco(X + 140, 100, b) + pila(X + 66, 140) + (b ? corre(c) : ''); };
    return cel(g(18, 1) + g(196, 0) + t(88, 26, 'los dos cerrados', 12.5, VE) + t(266, 26, 'uno abierto', 12.5, RS) + t(88, 172, 'pasa: prende', 12.5, VE) + t(266, 172, 'no pasa', 12.5, RS), 'En serie el foco prende solo con los dos interruptores cerrados', 366, 186);
  };
  LAM.logparalelo = () => {
    const g = (X, b) => { const c = `M${X + 18} 86H${X + 100}V64H${X + 140}V150H${X}V64H${X + 18}Z`, d = `M${X} 64H${X + 18}V86H${X + 100}V64H${X + 140}V150H${X}Z`; return lin(d + `M${X + 18} 64V44H${X + 100}V64`, GR, 2) + (b ? lin(d, VE, 2) : '') + llave(X + 42, 44, 'p', 0) + llave(X + 42, 86, 'q', b) + foco(X + 140, 108, b) + pila(X + 66, 150) + (b ? corre(d) : ''); };
    return cel(g(18, 1) + g(196, 0) + t(88, 182, 'basta uno: prende', 12.5, VE) + t(266, 182, 'los dos abiertos', 12.5, RS), 'En paralelo el foco prende si al menos un interruptor está cerrado', 366, 196);
  };

  LAM.logdomino = () => {
    const g = (y, k, s, x) => ficha(14, y, 142, 34, k) + M(38, y + 23, s, 17, k) + t(104, y + 21.5, x, 12, BL);
    return cel(t(85, 24, 'premisas', 12.5, CE) + ficha(14, 34, 162, 34, CE) + M(44, 57, 'p → q', 17, CE) + t(121, 55.5, 'Si llueve, me mojo.', 10.8, BL) + ficha(14, 80, 162, 34, CE) + M(44, 103, 'p', 17, CE) + t(121, 101.500, 'Llueve.', 12, BL) + lin('M184 38Q194 38 194 52V64Q194 74 202 74Q194 74 194 84V98Q194 110 184 110', AM, 2) + fle(204, 74, 226, 74, AM, 2.2) +
      t(278, 40, 'conclusión', 12.5, VE) + late(ficha(230, 52, 96, 44, VE), 2.4) + M(246, 80, 'q', 18, VE) + t(290, 78.5, 'Me mojo.', 12, BL) + [0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(${30 + i * 25} 168) rotate(${[66, 54, 40, 24, 9, 0][i]})">${R(-4, -34, 8, 34, 2, i < 1 ? CE : i > 4 ? VE : GR, st('#0E1330', 1))}</g>`).join('') + D('M14 169H200', 0, GR, 1.6) + t(212, 146, 'cae la primera:', 12, GR, 'start') + t(212, 162, 'caen las demás', 12, GR, 'start'), 'De si llueve me mojo y llueve se concluye me mojo, como fichas que caen una tras otra', 340, 184);
  };

  LAM.logtodos = () => {
    const car = (x, y, b) => `<g>${C(x, y, 12, b ? VE : RS)}</g><g>${C(x - 4, y - 3, 1.6, OS)}${C(x + 4, y - 3, 1.6, OS)}</g>` + lin(b ? `M${x - 5} ${y + 3}q5 5 10 0` : `M${x - 5} ${y + 6}q5 -5 10 0`, OS, 1.6), f = (y, s, k, m, a, b) => M(26, y + 9, s, 25, k) + m.map((v, i) => car(64 + i * 30, y, v)).join('') + t(208, y - 3, a, 12.5, k, 'start') + t(208, y + 13, b, 11.5, GR, 'start');
    return cel(f(34, '∀', VE, [1, 1, 1, 1, 1], 'para todo: V', 'cumplen todos') + f(86, '∀', RS, [1, 1, 0, 1, 1], 'para todo: F', 'uno falló') + f(138, '∃', AM, [0, 0, 1, 0, 0], 'existe: V', 'basta uno') + D('M12 60H318M12 112H318', 0, GR, 1, ' stroke-dasharray="4 4"') + t(165, 172, 'verde: cumple · rosa: no cumple', 11.5, GR), 'Para todo exige que cumplan los cinco; existe se conforma con uno', 330, 186);
  };

  /* Ejemplos por pasos */
  const ejT = (f, a, b, res, msj, desc) => () => cel(M(152, 30, f, 19, BL) + tabla(16, 46, [[40, 'p', 'VVFF'], [40, 'q', 'VFVF'], [66, a[0], a[1], CE], [62, b[0], b[1], CE], [64, 'final', res, AM]], (i, h) => i < 2 ? h : capa(i - 1, (i === 4 ? R(230, 74, 52, 88, 8, 'rgba(255,201,60,.16)', st(AM, 1.4)) : '') + h)) + capa(4, chip(66, 174, 172, msj, VE, 26)), desc, 304, 212);
  LAM.ejlogtablauno = ejT(`(p → q) ∧ ${N}q`, ['p → q', 'VFVV'], [`${N}q`, 'FVFV'], 'FFFV', 'FFFV: contingencia', 'Tabla de verdad paso a paso: la matriz principal es falso, falso, falso, verdadero');
  LAM.ejlogtablados = ejT('(p ∧ q) → (p ∨ q)', ['p ∧ q', 'VFFF'], ['p ∨ q', 'VVVF'], 'VVVV', 'VVVV: tautología', 'Tabla de verdad paso a paso: la matriz principal es toda verdadera');

  LAM.ejlogbaja = () => {
    const r = (a, b, c, d) => lin(`M${a} ${b}L${c} ${d}`), v = (x, y, s) => val(x + 20, y - 9, s);
    return cel(r(160, 34, 84, 80) + r(160, 34, 236, 80) + r(84, 80, 44, 126) + r(84, 80, 122, 126) + r(122, 126, 122, 168) + r(236, 80, 198, 126) + r(236, 80, 276, 126) + r(198, 126, 198, 168) + bola(160, 34, '∨', AM, 15, 20) + v(162, 34, 'F') + bola(84, 80, '→', CE) + bola(236, 80, '→', CE) + bola(44, 126, 'p', BL) + bola(122, 126, N, CE) + bola(122, 168, 'q', BL) + bola(198, 126, N, CE) + bola(198, 168, 'r', BL) + bola(276, 126, 's', BL) +
      capa(1, v(84, 80, 'F') + v(236, 80, 'F')) + capa(2, v(44, 126, 'V') + v(122, 126, 'F')) + capa(3, v(122, 168, 'V')) + capa(4, v(198, 126, 'V') + v(276, 126, 'F')) + capa(5, v(198, 168, 'F')) + capa(6, chip(66, 192, 188, 'p, q, r, s: V, V, F, F', VE, 26)), 'Árbol del esquema: el valor falso baja desde la disyunción hasta cada letra', 320, 228);
  };

  const punta = (x, y) => `<g>${C(x, y, 3.6, BL, NEG)}</g>`, marco = (x, y, w, h, k) => R(x, y, w, h, 8, 'none', st(k, 1.6) + ' stroke-dasharray="5 4"');
  LAM.ejlogciruno = () => cel(lin('M20 66H140M140 66V40H262V66M140 66V92H262V66H296', GR, 2) + llave(62, 66, 'p', 1, BL) + llave(184, 40, 'q', 1, BL) + llave(184, 92, `${N}p`, 1, BL) + punta(20, 66) + punta(296, 66) +
    capa(1, marco(130, 12, 142, 92, CE) + M(201, 126, `q ∨ ${N}p`, 18, CE)) + capa(2, marco(44, 36, 72, 44, AM) + M(79, 126, 'p ∧', 18, AM)) + capa(3, M(158, 154, 'p ∧ q', 20, VE)) + capa(4, lin('M60 192H256', VE, 2) + llave(92, 192, 'p', 1, VE) + llave(186, 192, 'q', 1, VE) + punta(60, 192) + punta(256, 192)), 'Circuito con p en serie con el paralelo de q y no p; se reduce a p y q en serie', 316, 210);
  LAM.ejlogcirdos = () => cel(lin('M20 66H52M52 66V40H264V66M52 66V92H264V66H296', GR, 2) + llave(90, 40, 'p', 1, BL) + llave(186, 40, 'q', 1, BL) + llave(90, 92, 'p', 1, BL) + llave(186, 92, `${N}q`, 1, BL) + punta(20, 66) + punta(296, 66) +
    capa(1, marco(68, 12, 172, 40, CE) + M(86, 126, 'p ∧ q', 18, CE)) + capa(2, marco(68, 64, 172, 40, AM) + M(222, 126, `p ∧ ${N}q`, 18, AM)) + capa(3, M(152, 126, '∨', 18, BL)) + capa(4, M(158, 152, `p ∧ (q ∨ ${N}q)`, 18, MO)) + capa(5, lin('M50 188H170', VE, 2) + llave(92, 188, 'p', 1, VE) + punta(50, 188) + punta(170, 188)) + capa(6, chip(192, 174, 100, 'ahorra S/ 36', VE, 26)), 'Dos caminos en paralelo, p con q y p con no q, se reducen a un solo interruptor p', 316, 212);
});
