/* Láminas de Álgebra · División de Polinomios y Cocientes Notables (usa las piezas de assets/laminas/mat-kit.js) */
(window.MCMatCola = window.MCMatCola || []).push(function (K) {
  const { EJ, LAM, C, R, D, AM, CE, VE, RS, MO, NA, GR, BL, OS, f1, st, M, t, cel, ficha } = K, { capa, late, pas, fle } = EJ, NO = '#0E1330';
  const num = v => String(v).replace('-', '−'), nada = (n, s) => s;
  // Bolita que recorre el camino d en s segundos
  const bola = (d, s) => `<circle class="mv" r="5" fill="${AM}"><animateMotion path="${d}" dur="${s}s" repeatCount="indefinite"/></circle>`;

  // Cuadro de Ruffini calculado solo. co = coeficientes, r = valor; cp(n, svg) reparte por pasos; e = etiqueta de r
  const ruf = (co, r, X, Y, w, cp, e) => {
    const b = [co[0]], p = [null];
    for (let i = 1; i < co.length; i++) { p[i] = b[i - 1] * r; b[i] = co[i] + p[i]; }
    const x = i => X + w * (i + .5), n = co.length - 1, fin = X + w * (n + 1);
    const arriba = co.map((c, i) => M(x(i), Y, num(c), 20, BL)).join('') + M(X - 24, Y + 34, e || num(r), 20, AM) + D(`M${X - 4} ${Y - 18}V${Y + 44}H${fin}`, 0, GR, 1.6);
    const abajo = b.map((v, i) => (i ? M(x(i), Y + 34, num(p[i]), 18, CE) : '') + (i < n ? M(x(i), Y + 68, num(v), 21, VE) : '')).join('') + ficha(x(n) - 17, Y + 50, 34, 26, RS, 6) + M(x(n), Y + 69, num(b[n]), 20, RS);
    let d = `M${x(0)} ${Y + 6}V${Y + 48}`;
    for (let i = 1; i <= n; i++) d += `L${x(i) - 14} ${Y + 28}L${x(i)} ${Y + 48}`;
    return { b, x, n, fin, camino: d, svg: cp(1, arriba) + cp(2, abajo) };
  };

  // Cuadro de Horner calculado solo. co = dividendo, d = divisor; cp(n, svg) reparte por pasos
  const hor = (co, d, X, Y, w, h, cp) => {
    const m = d.length - 1, n = co.length, q = n - m, x = i => X + w * (i + .5), y = i => Y + h * i, yf = y(q + 1) + 6, su = co.slice(), qo = [];
    let fil = '';
    for (let i = 0; i < q; i++) {
      qo[i] = su[i] / d[0];
      for (let j = 1; j <= m; j++) { const v = -d[j] * qo[i]; su[i + j] += v; fil += M(x(i + j), y(i + 1), num(v), 17, CE); }
    }
    const xs = X + w * q, der = X + w * n;
    const base = D(`M${X - 4} ${Y - 18}V${yf + 8}M${X - 40} ${yf - 18}H${der}`, 0, GR, 1.6) + D(`M${xs} ${Y - 18}V${yf + 8}`, 0, NA, 1.6, ' stroke-dasharray="4 4"') +
      M(X - 22, Y, num(d[0]), 19, BL) + d.slice(1).map((v, j) => M(X - 22, y(j + 1), num(-v), 19, AM)).join('') + co.map((c, i) => M(x(i), Y, num(c), 19, BL)).join('');
    return { x, y, yf, xs, der, q: qo, r: su.slice(q), svg: cp(1, base) + cp(2, fil + qo.map((v, i) => M(x(i), yf + 2, num(v), 20, VE)).join('')) + cp(3, su.slice(q).map((v, i) => M(x(q + i), yf + 2, num(v), 20, RS)).join('')) };
  };

  // 17 = 5·3 + 2 en una barra, y lo mismo con polinomios
  LAM.divbarra = () => {
    const u = 16, X = 26;
    return cel([0, 1, 2].map(i => R(X + i * u * 5, 44, u * 5, 34, 0, CE, st(NO, 1.8)) + M(X + i * u * 5 + u * 2.5, 68, '5', 20, OS)).join('') + late(R(X + u * 15, 44, u * 2, 34, 0, RS, st(NO, 1.8)) + M(X + u * 16, 68, '2', 20, OS), 2.4) +
      D(`M${X} 36V30H${X + u * 17}V36`, 0, GR, 1.6) + M(X + u * 8.5, 24, '17', 19, BL) + t(X + u * 7.5, 96, 'caben 3 veces', 12.5, CE) + t(X + u * 16, 96, 'sobra', 12.5, RS) +
      [['17', 40, BL], ['=', 82], ['5', 122, CE], ['·', 162], ['3', 202, VE], ['+', 242], ['2', 280, RS]].map(p => M(p[1], 134, p[0], 21, p[2] || GR)).join('') +
      [['D(x)', 40, BL], ['=', 82], ['d(x)', 122, CE], ['·', 162], ['q(x)', 202, VE], ['+', 242], ['R(x)', 280, RS]].map(p => M(p[1], 168, p[0], 20, p[2] || GR)).join(''),
      'Diecisiete es cinco por tres más dos; el dividendo es el divisor por el cociente más el residuo', 324, 184);
  };

  // División larga por pasos: (2x² + 7x + 9) ÷ (x + 2)
  LAM.ejdivlarga = () => {
    const A = 62, B = 118, F = 170, y = i => 40 + i * 29;
    const f = (i, a, b, c, k) => (a ? M(A, y(i), a, 19, k) : '') + (b ? M(B, y(i), b, 19, k) : '') + (c ? M(F, y(i), c, 19, k) : '');
    return cel(f(0, '2x^{2}', '+ 7x', '+ 9', BL) + D('M200 22V58H300', 0, GR, 1.8) + M(246, y(0), 'x + 2', 19, AM) +
      capa(1, M(226, 82, '2x', 20, VE)) + capa(2, f(1, '−2x^{2}', '− 4x', '', CE) + D('M36 78H146', 0, GR, 1.4) + f(2, '', '3x', '+ 9', BL)) +
      capa(3, M(264, 82, '+ 3', 20, VE)) + capa(4, f(3, '', '−3x', '− 6', CE) + D('M92 136H194', 0, GR, 1.4) + M(F, y(4), '3', 20, RS)) +
      capa(5, t(246, 104, 'cociente', 12.5, VE) + t(F + 14, y(4) - 1, 'residuo', 12.5, RS, 'start')),
      'División larga de dos equis al cuadrado más siete equis más nueve entre equis más dos: cociente dos equis más tres y residuo tres', 320, 176);
  };

  // Partes del cuadro de Horner: 6x⁴ + x³ − x² + 4x + 4 entre 2x² − x + 1
  LAM.horpartes = () => {
    const H = hor([6, 1, -1, 4, 4], [2, -1, 1], 104, 48, 42, 26, nada);
    return cel(H.svg + t((104 + H.der) / 2, 22, 'dividendo', 12.5, BL) + t(34, 52, 'igual', 12, BL) + late(t(34, 80, 'cambian', 12, AM) + t(34, 96, 'de signo', 12, AM), 2.4) +
      t((104 + H.xs) / 2, H.yf + 24, 'cociente', 12.5, VE) + t((H.xs + H.der) / 2, H.yf + 24, 'residuo', 12.5, RS) + M(98, H.yf + 52, 'q = 3x^{2} + 2x − 1', 18, VE) + M(254, H.yf + 52, 'R = x + 5', 18, RS),
      'Cuadro de Horner con el dividendo arriba, el divisor a la izquierda, el cociente y el residuo abajo', 330, 254);
  };
  // Horner por pasos: 6x⁴ − 5x³ − 5x² + 7x + 2 entre 3x² + 2x − 1
  LAM.ejhorner = () => {
    const H = hor([6, -5, -5, 7, 2], [3, 2, -1], 66, 34, 44, 27, capa);
    return cel(H.svg + capa(4, t((66 + H.xs) / 2, H.yf + 24, 'cociente', 12.5, VE) + t((H.xs + H.der) / 2, H.yf + 24, 'residuo', 12.5, RS)),
      'Cuadro de Horner: cociente dos, menos tres y uno; residuo dos y tres', 304, 190);
  };

  // Camino de Ruffini: x³ − 4x² + x + 9 entre x − 3
  LAM.rufcamino = () => {
    const F = ruf([1, -4, 1, 9], 3, 70, 44, 48, nada);
    return cel(F.svg + bola(F.camino, 7) + t((70 + F.fin) / 2, 18, 'baja, multiplica por 3 y suma', 12.5, BL) + t(118 + 24, 142, 'cociente', 12.5, VE) + t(F.x(3), 142, 'residuo', 12.5, RS) + M(166, 172, 'q = x^{2} − x − 2', 19, VE),
      'Cuadro de Ruffini: se baja el uno, se multiplica por tres y se suma en cada columna; cociente uno, menos uno, menos dos y residuo tres', 304, 188);
  };
  LAM.ejruffini = () => {
    const F = ruf([2, 0, -7, 3, 5], -2, 66, 52, 44, capa);
    return cel(F.svg + capa(2, bola(F.camino, 8)) + capa(3, t(F.x(4), 150, 'residuo', 12.5, RS)) + capa(4, t(F.x(1) + 22, 150, 'cociente', 12.5, VE)), 'Ruffini con menos dos: cociente dos, menos cuatro, uno, uno y residuo tres', 304, 180);
  };
  LAM.ejruffinidos = () => {
    const F = ruf([6, 1, -10, 7], 1 / 2, 70, 40, 48, capa, '1/2');
    return cel(F.svg + capa(2, bola(F.camino, 7)) + capa(3, F.b.slice(0, 3).map((v, i) => M(F.x(i), 146, num(v / 2), 21, AM)).join('') + M(40, 146, '÷ 2', 18, AM)) + capa(4, t(F.x(1), 168, 'cociente', 12.5, AM) + t(F.x(3), 146, 'residuo', 12.5, RS)),
      'Ruffini con un medio: seis, cuatro, menos ocho y residuo tres; el cociente se divide entre dos', 304, 180);
  };

  // Del divisor al resto sin dividir
  LAM.restoruta = () => {
    const F = [['divisor', 'x − 2', AM], ['igualo a cero', 'x = 2', NA], ['reemplazo', 'P(2)', CE], ['sale el resto', 'R', VE]];
    return cel(F.map((f, i) => { const x = i === 1 || i === 2 ? 180 : 20, y = i < 2 ? 32 : 104; return t(x + 54, i < 2 ? y - 9 : y + 58, f[0], 12.5, f[2]) + ficha(x, y, 108, 40, f[2]) + M(x + 54, y + 27, f[1], 21, BL); }).join('') +
      fle(132, 52, 174, 52, GR, 2) + fle(234, 75, 234, 98, GR, 2) + fle(176, 124, 134, 124, GR, 2),
      'Del divisor equis menos dos sale equis igual a dos; se reemplaza en P y sale el resto', 308, 178);
  };

  // Cuatro formas de decir lo mismo
  LAM.factoranillo = () => {
    const F = [[82, 42, 'P(a) = 0', AM], [238, 42, 'x − a es factor', CE], [238, 134, 'el resto es 0', RS], [82, 134, 'P = (x − a) · q', VE]];
    return cel(F.map((f, i) => ficha(f[0] - 66, f[1] - 21, 132, 42, f[3]) + (i === 1 || i === 2 ? (i === 1 ? M(f[0] - 60, f[1] + 6, 'x − a', 18, BL, 'start') + t(f[0] - 6, f[1] + 5, 'es factor', 12.5, BL, 'start') : t(f[0], f[1] + 5, f[2], 13, BL)) : M(f[0], f[1] + 6, f[2], 18, BL))).join('') +
      [[150, 42, 170, 42], [238, 66, 238, 110], [170, 134, 150, 134], [82, 110, 82, 66]].map(p => fle(p[0], p[1], p[2], p[3], GR, 2)).join('') + t(160, 92, 'si una se cumple,', 12.5, GR) + t(160, 108, 'todas se cumplen', 12.5, GR),
      'P de a igual a cero, equis menos a es factor, el resto es cero y P es equis menos a por q: las cuatro dicen lo mismo', 320, 176);
  };

  // Exponentes de x⁵ − y⁵ entre x − y: x baja, y sube
  LAM.cnescalera = () => cel([0, 1, 2, 3, 4].map(i => {
    const x = 26 + i * 58, a = 4 - i, h = 18;
    let s = '';
    for (let k = 0; k < 4; k++) s += R(x, 116 - k * (h + 2), 40, h, 3, k < i ? AM : CE, st(NO, 1.2));
    return s + M(x + 20, 156, a === 4 ? 'x^{4}' : a === 0 ? 'y^{4}' : `x${a > 1 ? `^{${a}}` : ''}y${i > 1 ? `^{${i}}` : ''}`, 19, BL) + (i ? M(x - 9, 156, '+', 16, GR) : '');
  }).join('') + t(26, 26, 'x baja', 13, CE, 'start') + t(304, 26, 'y sube', 13, AM, 'end') + fle(76, 22, 112, 22, CE, 1.8) + fle(216, 22, 252, 22, AM, 1.8) + late(t(165, 44, 'siempre suman 4', 12.5, VE), 2.4) + t(165, 178, '5 términos', 12.5, GR),
    'En cada término el exponente de equis baja y el de ye sube; siempre suman cuatro', 330, 190);

  // Condición: dos divisiones, un mismo resultado
  LAM.cnregla = () => {
    const caja = (y, k, l, a, b, c, d) => ficha(14, y, 318, 64, k) + M(28, y + 26, a, 18, CE, 'start') + M(28, y + 52, b, 18, AM, 'start') + fle(152, y + 20, 172, y + 20, CE, 1.6) + fle(152, y + 46, 172, y + 46, AM, 1.6) + M(188, y + 27, c, 21, CE) + M(188, y + 53, d, 21, AM) + pas(264, y + 32, l, k, 12);
    return cel(caja(24, VE, 'sí es notable', 'x:  12 ÷ 3', 'y:  8 ÷ 2', '4', '4') + caja(104, RS, 'no es notable', 'x:  12 ÷ 3', 'y:  8 ÷ 4', '4', '2'),
      'Doce entre tres y ocho entre dos dan cuatro: sí es notable; doce entre tres y ocho entre cuatro dan distinto: no es notable', 346, 192);
  };

  // Lugares, signos y término central con n = 7
  LAM.cnlugares = () => cel([1, 2, 3, 4, 5, 6, 7].map(k => {
    const x = 18 + (k - 1) * 43, par = k % 2 === 0, c = k === 4, s = R(x, 56, 38, 48, 6, c ? AM : par ? RS : CE) + M(x + 19, 89, par ? '−' : '+', 26, OS);
    return (c ? late(s, 2.4) : s) + M(x + 19, 126, String(k), 17, c ? AM : BL) + M(x + 19, 176, String(8 - k), 17, c ? AM : GR);
  }).join('') + t(18, 44, 'desde la izquierda', 12.5, BL, 'start') + fle(140, 40, 172, 40, BL, 1.6) + t(317, 152, 'desde la derecha', 12.5, GR, 'end') + fle(204, 148, 172, 148, GR, 1.6) + t(168, 22, 'con 7 términos, el central es el 4', 12.5, AM),
    'Siete lugares con signos alternados; el cuarto es el central, contando desde cualquier lado', 336, 190);
});
