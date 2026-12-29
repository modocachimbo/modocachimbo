/* Láminas de Álgebra · Teoría de exponentes (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, G, L, AM, CE, VE, RS, MO, NA, GR, BL, OS, f1, st, M, t, cel, lam, raiz, cubo, ficha } = K, { capa, late, pas, fle } = EJ;
  // Bolita que baja a saltos: recorre los n arcos de `d` (todos iguales) y descansa en cada escalón; al final se apaga y vuelve a empezar
  const salta = (d, n) => {
    const T = 8, q = .5, h = .8, kt = [0], kp = [0], sp = [];
    for (let i = 0; i < n; i++) { const a = i * (q + h) + q; kt.push(f4(a / T), f4((a + h) / T)); kp.push(f4(i / n), f4((i + 1) / n)); sp.push('0 0 1 1', '.4 0 .6 1'); }
    kt.push(1); kp.push(1); sp.push('0 0 1 1');
    const c = ` dur="${T}s" repeatCount="indefinite"`;
    return `<circle class="mv" r="5" fill="${AM}"><animateMotion path="${d}" calcMode="spline" keyTimes="${kt.join(';')}" keyPoints="${kp.join(';')}" keySplines="${sp.join(';')}"${c}/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.03;.93;.97;1"${c}/></circle>`;
  };
  const f4 = v => +v.toFixed(4);
  // Gira alrededor de (x, y); con signo -1 deja derecho lo que cuelga de algo que gira
  const mece = (x, y, k) => `<animateTransform attributeName="transform" type="rotate" values="${[0, 2.5, 0, -2.5, 0].map(a => `${a * k} ${x} ${y}`).join(';')}" dur="6s" repeatCount="indefinite"/>`;

  // Partes de una potencia: 3⁴ = 3·3·3·3 = 81
  LAM.algpartes = N => lam(
    M(92, 150, '3', 92, CE) + M(134, 98, '4', 50, AM) + M(188, 145, '=', 44, GR) + M(268, 150, '81', 84, VE) +
    R(338, 82, 88, 74, 12, '#1D2656', st('#4A568F', 1.4) + ' data-papel="#EEF3FF"') + t(382, 104, 'es decir', 12.5) + M(382, 134, '3·3·3·3', 21, BL) +
    L(N, 0, 70, 206, 90, 156) + L(N, 1, 168, 34, 140, 56) + L(N, 2, 268, 206, 268, 158),
    230, 'La potencia tres a la cuatro igual a ochenta y uno, con su base, exponente y resultado');

  // Partes de una raíz: ∛8 = 2
  LAM.algraizpartes = N => lam(
    raiz(150, 158, 104, 74, MO, 5) + M(112, 104, '3', 36, AM) + M(214, 148, '8', 82, CE) + M(292, 145, '=', 44, GR) + M(352, 150, '2', 84, VE) +
    L(N, 0, 58, 40, 101, 92) + L(N, 1, 214, 210, 214, 156) + L(N, 2, 262, 26, 222, 54) + L(N, 3, 362, 210, 352, 158),
    234, 'La raíz cúbica de ocho igual a dos, con su índice, radicando, signo radical y resultado');

  // Al bajar el exponente en 1, se divide entre 2: así salen el exponente cero y el negativo
  LAM.algescalera = () => {
    const P = [['2^{3}', '8', CE], ['2^{2}', '4', CE], ['2^{1}', '2', CE], ['2^{0}', '1', AM], ['2^{-1}', '1/2', RS], ['2^{-2}', '1/4', RS]];
    const X = i => 36.5 + i * 49, Y = i => 34 + i * 19, n = P.length - 1;   // centro de cada escalón, donde se apoya la bolita
    return cel(P.map((p, i) => { const x = 14 + i * 49, y = 40 + i * 19; return R(x, y, 45, 200 - y, 5, '#1D2656', st(p[2], 1.6) + ' data-papel="#EEF3FF"') + M(X(i), y + 24, p[0], 18, p[2]) + M(X(i), 191, p[1], 18, BL); }).join('') +
      P.slice(1).map((p, i) => D(`M${X(i)} ${Y(i)}q30 -26 49 19`, 0, GR, 1.5, ' stroke-dasharray="3 3"') + t(X(i) + 36, Y(i) - 10, '÷ 2', 11.5, BL, 'start')).join('') +
      salta(`M${X(0)} ${Y(0)}` + 'q30 -26 49 19'.repeat(n), n),
      'Escalera de potencias de dos: 8, 4, 2, 1, un medio y un cuarto; en cada escalón se divide entre dos', 316, 208);
  };

  // Torre de exponentes: se resuelve desde arriba
  LAM.algcadena = () => cel(
    M(56, 160, '2', 62, BL) + M(88, 118, '3', 42, BL) + M(113, 88, '2', 30, AM) + G('translate(148 0)', fle(0, 62, 0, 158, AM, 2.4) + t(9, 74, 'empieza arriba', 12, AM, 'start') + M(9, 100, '3^{2} = 9', 19, BL, 'start') + t(9, 128, 'y sigue abajo', 12, GR, 'start') + M(9, 153, '2^{9} = 512', 19, VE, 'start')) +
    late(C(113, 78, 16, 'none', st(AM, 1.8)), 2),
    'Torre dos a la tres a la dos: primero tres al cuadrado, nueve; después dos a la nueve, quinientos doce', 280, 184);

  // Cubo de lado 3: volumen 27; la raíz cúbica regresa al lado
  LAM.algcubo = () => {
    let s = ''; const l = 26, p = l * .42, q = l * .3;
    for (let z = 2; z >= 0; z--) for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) if (z === 0 || y === 2 || x === 2) s += cubo(f1(26 + x * l + z * p), f1(158 - y * l - z * q), l, y === 2 ? CE : y === 1 ? '#3FA9E8' : '#2C86C9');
    return cel(s + D('M26 166H104M26 162v8M104 162v8', 0, AM, 1.6) + t(65, 182, 'lado = 3', 12.5, AM) + t(74, 34, '27 cubitos', 12.5, BL) +
      G('translate(166 0)', fle(0, 78, 118, 78, VE, 2.2) + M(58, 68, '3^{3} = 27', 19, BL) + fle(118, 126, 0, 126, RS, 2.2) + raiz(20, 157, 19, 22, BL, 1.6) + M(14, 145, '3', 11, BL) + M(35, 155, '27', 18, BL) + M(50, 155, '= 3', 19, BL, 'start')) + t(225, 98, 'elevar al cubo', 11.5, VE) + t(225, 116, 'sacar raíz cúbica', 11.5, RS),
      'Un cubo de lado tres tiene 27 cubitos; la raíz cúbica de 27 devuelve el lado, tres', 300, 194);
  };

  // 2ⁿ como bloque: 2ⁿ⁺² son cuatro bloques
  LAM.algbloques = () => {
    const b = (x, y, c, q) => R(x, y, 44, 30, 6, c, q || '') + M(x + 22, y + 21, '2^{n}', 17, OS), f = (y, n, c, e) => M(62, y + 22, e, 19, BL, 'end') + M(76, y + 21, '=', 17, GR) + Array.from({ length: n }, (_, i) => b(90 + i * 49, y, c)).join('');
    return cel(f(14, 4, CE, '2^{n+2}') + f(54, 2, AM, '2^{n+1}') + D('M16 96H288', 0, GR, 1.4) + t(16, 118, 'Resta:', 12.5, BL, 'start') + M(62, 118, '4 bloques − 2 bloques', 15, BL, 'start') + M(76, 151, '=', 17, GR) + b(90, 130, VE) + b(139, 130, VE) + M(196, 151, '= 2·2^{n}', 18, VE, 'start'),
      'Dos a la n más dos son cuatro bloques de dos a la n; menos dos bloques, quedan dos', 300, 174);
  };

  // Infinitos radicales: lo de adentro es igual a todo
  LAM.algdentro = () => cel(
    M(24, 88, 'x', 28, AM) + M(48, 88, '=', 22, GR) + raiz(84, 100, 62, 192, BL, 2.4) + M(101, 88, '6 +', 24, BL, 'start') + R(142, 47, 142, 54, 10, 'rgba(255,201,60,.14)', st(AM, 1.8, ' stroke-dasharray="5 4"')) + raiz(164, 93, 40, 102, BL, 2) + M(177, 87, '6 +', 20, BL, 'start') + raiz(226, 88, 28, 42, BL, 1.7) + M(236, 85, '6 + …', 14, BL, 'start') +
    fle(213, 104, 213, 126, AM, 2) + t(213, 144, 'esto también es x', 13, AM) + M(98, 176, 'x =', 20, BL, 'end') + raiz(112, 181, 24, 50, BL, 1.8) + M(121, 177, '6 + x', 19, BL, 'start') + fle(180, 171, 204, 171, VE, 2) + M(212, 177, 'x = 3', 21, VE, 'start'),
    'En la raíz infinita de seis, lo que está dentro del recuadro es igual a toda la expresión, x', 300, 192);

  // Balanza: si las bases son iguales, los exponentes también
  LAM.algbalanza = () => {
    const pl = (x, e, c) => D(`M${x} 62L${x - 34} 112M${x} 62L${x + 34} 112`, 0, GR, 1.4) + D(`M${x - 42} 112h84q-8 18 -42 18t-42 -18Z`, '#3A4A8C', '#7F8FCB', 1.6) + R(x - 26, 74, 52, 38, 7, c) + M(x, 101, e, 25, OS);
    return cel(D('M150 48V164', 0, '#7F8FCB', 5) + D('M112 170h76', 0, '#7F8FCB', 7, ' stroke-linecap="round"') + `<g>${D('M70 62H230', 0, '#C9D3F5', 4, ' stroke-linecap="round"')}<g>${pl(70, '2^{x}', CE)}${mece(70, 62, -1)}</g><g>${pl(230, '2^{5}', CE)}${mece(230, 62, -1)}</g>${mece(150, 62, 1)}</g>` + C(150, 62, 7, AM) + t(150, 28, 'igual base: compara los exponentes', 12.5, BL) + M(230, 164, 'x = 5', 21, VE),
      'Balanza en equilibrio con dos a la x y dos a la cinco: equis vale cinco', 300, 184);
  };

  // Analogía: la misma forma a los dos lados
  LAM.algespejo = () => {
    const c = (x, a, k) => ficha(x, 40, 104, 92, k, 12) + M(x + 40, 112, a, 52, BL) + M(x + 71, 78, a, 32, BL);
    return cel(c(22, 'x', CE) + M(150, 98, '=', 32, GR) + c(174, '3', AM) + D('M62 124Q62 162 134 162T214 128', 0, VE, 1.8, ' stroke-dasharray="4 4"') + t(148, 180, 'base con base, exponente con exponente', 11.5, VE) + M(74, 26, 'x^{x}', 17, CE) + M(226, 26, '27 = 3^{3}', 17, AM) +
      late(C(62, 98, 25, 'none', st(VE, 1.6)) + C(214, 95, 25, 'none', st(VE, 1.6)), 2.2), 'Equis a la equis y tres a la tres tienen la misma forma: equis vale tres', 300, 192);
  };

  // ---- Ejemplos con dibujo por pasos
  // 2 elevado a 3, elevado a 0, elevado a 5
  LAM.ejalgtorre = () => cel(
    M(50, 176, '2', 62, BL) + M(82, 134, '3', 44, BL) + M(108, 102, '0', 32, BL) + M(128, 78, '5', 24, BL) +
    capa(1, R(96, 54, 46, 54, 10, 'none', st(CE, 1.8)) + fle(148, 72, 172, 72, CE, 2) + M(180, 79, '0^{5} = 0', 21, CE, 'start')) +
    capa(2, D('M64 142V96M64 142H100', 0, AM, 1.8, ' stroke-dasharray="4 4"') + fle(148, 122, 172, 122, AM, 2) + M(180, 129, '3^{0} = 1', 21, AM, 'start')) +
    capa(3, fle(148, 170, 172, 170, VE, 2) + M(180, 177, '2^{1} = 2', 21, VE, 'start')) +
    capa(4, pas(212, 32, 'Respuesta: 2', VE, 14)),
    'Torre dos, tres, cero, cinco, que se resuelve de arriba hacia abajo', 300, 200);

  // Regla de multiplicar y sumar: ∛(x²·⁴√(x³·√x))
  LAM.ejalgradical = () => {
    const cj = (x, n, c, y) => R(x, y || 104, 36, 30, 8, c) + M(x + 18, (y || 104) + 21, n, 20, OS);
    return cel(
      raiz(26, 72, 50, 232, BL, 2.2) + M(12, 48, '3', 15, AM) + M(44, 60, 'x^{2}', 25, BL, 'start') + raiz(92, 68, 40, 164, BL, 2) + M(80, 48, '4', 14, AM) + M(106, 60, 'x^{3}', 25, BL, 'start') + raiz(154, 66, 32, 34, BL, 1.8) + M(145, 47, '2', 12, AM) + M(166, 60, 'x', 23, BL, 'start') +
      t(12, 124, 'arriba', 12, GR, 'start') + cj(58, '2', CE) + capa(1, t(118, 100, '× 4 + 3', 12, CE) + fle(98, 119, 136, 119, CE, 2) + cj(142, '11', CE)) + capa(2, t(202, 100, '× 2 + 1', 12, AM) + fle(182, 119, 220, 119, AM, 2) + cj(226, '23', AM)) +
      capa(3, t(12, 164, 'abajo', 12, GR, 'start') + M(58, 166, '3 · 4 · 2 =', 20, BL, 'start') + cj(154, '24', VE, 145)) + capa(4, R(206, 142, 82, 40, 10, VE) + M(247, 170, 'x^{23/24}', 22, OS)),
      'Radicales sucesivos: dos por cuatro más tres, once; por dos más uno, veintitrés; índice veinticuatro', 300, 194);
  };

  // Cultivo que se triplica cada hora: 5, 15, 45, 135, 405
  LAM.ejalgbacter = () => {
    const V = [5, 15, 45, 135, 405], x = i => 46 + i * 50, h = v => Math.max(3, v / 405 * 118);
    const barra = (i, c) => R(x(i), f1(158 - h(V[i])), 32, f1(h(V[i])), 3, c) + M(x(i) + 16, f1(152 - h(V[i])), V[i], 16, c);
    return cel(D('M34 22V158H296', 0, GR, 1.8) + [0, 1, 2, 3, 4].map(i => t(x(i) + 16, 174, i + ' h', 12, GR)).join('') + barra(0, CE) + t(40, 20, 'bacterias', 11.5, GR, 'start') +
      capa(1, barra(1, CE) + barra(2, CE) + t(x(0) + 41, 128, '× 3', 12, CE) + t(x(1) + 41, 118, '× 3', 12, CE)) + capa(2, D('M34 40H246', 0, AM, 1.5, ' stroke-dasharray="4 4"') + M(200, 35, '405', 16, AM)) + capa(3, barra(3, CE) + barra(4, AM)) + capa(4, pas(262, 190, '4 horas', VE, 13)),
      'Barras del cultivo: 5, 15, 45, 135 y 405 bacterias en cuatro horas', 306, 204);
  };
});
