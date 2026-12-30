/* Piezas para los dibujos de Matemática (Álgebra, Aritmética, Geometría, Trigonometría y Estadística).
   Cada archivo de tema hace (window.MCMatCola = window.MCMatCola || []).push(function (K) { … }): no importa cuál baje primero. */
(function () {
  const B = window.MCLamKit, { T, C, E, R, D, G, L, svg, recorta, meCel } = B, EJ = B.EJ;
  const NOCHE = '#141B3E', AM = '#FFC93C', CE = '#5CC8FF', VE = '#8BE04E', RS = '#FF8FBE', MO = '#C9A6FF', NA = '#FF9F5A', GR = '#AEB9D6', BL = '#FFFFFF', OS = '#10142A';
  const f1 = n => +(+n).toFixed(1);
  const st = (c, w, x) => ` stroke="${c || GR}" stroke-width="${w || 1.6}"${x || ''}`;
  // Texto de fórmula con la misma letra de las ecuaciones: M(x, y, 'x^{3} = 27', tamaño, color, ancla). Letras en cursiva; ^{…} exponente y _{…} subíndice (un nivel)
  const let1 = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/ /g, '\u00A0').replace(/&\w+;|[A-Za-záéíóúñ]+/g, w => /^(&.*|sen|cos|tan|cot|sec|csc|área|altura|base|tramo|mínimo|máximo|abscisa|ordenada|faltan|arcsen|arccos|arctan|arccot|log|ln|cis|rad|cm|km)$/.test(w) ? w : `<tspan font-family="KaTeX_Math,'Times New Roman',serif" font-style="italic">${w}</tspan>`);
  function mat(s, z) {
    let sal = '', baja = 0;
    String(s).split(/([_^]\{[^}]*\})/).forEach(p => {
      if (!p) return;
      const m = p.match(/^([_^])\{([^}]*)\}$/);
      if (m) { const d = m[1] === '_' ? z * .22 : -z * .4; sal += `<tspan font-size="${f1(z * .68)}" dy="${f1(d - baja)}">${let1(m[2])}</tspan>`; baja = d; }
      else { sal += `<tspan dy="${f1(-baja)}">${let1(p)}</tspan>`; baja = 0; }
    });
    return sal;
  }
  const M = (x, y, s, z, c, a) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a || 'middle'}" font-family="KaTeX_Main,'Times New Roman',serif" font-weight="400" font-size="${z || 18}" fill="${c || BL}">${mat(s, z || 18)}</text>`;
  // Rótulo en Nunito, fino
  const t = (x, y, s, z, c, a) => T(x, y, s, z || 12.5, c || GR, a).replace('font-weight="1000"', 'font-weight="700"');
  // Papel cuadriculado suave
  const malla = (w, h, p) => { let d = ''; for (let x = p; x < w; x += p) d += `M${x} 0V${h}`; for (let y = p; y < h; y += p) d += `M0 ${y}H${w}`; return D(d, 0, 'rgba(150,180,255,.12)', 1); };
  const fondo = (w, h) => R(0, 0, w, h, 0, NOCHE) + malla(w, h, 20);
  const cel = (s, n, w, h) => meCel(fondo(w || 320, h || 200) + s, w || 320, h || 200, n);
  const lam = (s, h, n) => recorta(svg(fondo(440, h) + s, h, n));
  // Signo radical: (x, y) = punto de abajo del pico; a = alto; w = largo de la raya
  const raiz = (x, y, a, w, c, g) => D(`M${f1(x - a * .3)} ${f1(y - a * .36)}L${f1(x - a * .18)} ${f1(y - a * .44)}L${x} ${y}L${f1(x + a * .22)} ${f1(y - a)}H${f1(x + a * .22 + w)}`, 0, c || BL, g || 2, ' stroke-linejoin="round" stroke-linecap="round"' + (!c || c === BL ? ' data-tinta="1"' : ''));
  // Cubito con volumen; (x, y) = esquina de abajo a la izquierda de la cara de frente
  const cubo = (x, y, l, c) => { const p = l * .42, q = l * .3, b = st('#0E1330', 1.2); return R(x, y - l, l, l, 0, c, b) + D(`M${x} ${y - l}l${p} ${-q}h${l}l${-p} ${q}Z`, c, '#0E1330', 1.2) + D(`M${x} ${y - l}l${p} ${-q}h${l}l${-p} ${q}Z`, 'rgba(255,255,255,.35)') + D(`M${x + l} ${y - l}l${p} ${-q}v${l}l${-p} ${q}Z`, c, '#0E1330', 1.2) + D(`M${x + l} ${y - l}l${p} ${-q}v${l}l${-p} ${q}Z`, 'rgba(0,0,0,.28)'); };
  const ficha = (x, y, w, h, c, r) => R(x, y, w, h, r == null ? 8 : r, '#1D2656', st(c, 1.8) + ' data-papel="#EEF3FF"');
  const num1 = v => String(v).replace('-', '−');
  // Cuadro de Ruffini calculado solo. co = coeficientes, r = valor; cp(n, svg) reparte por pasos; e = etiqueta de r
  const ruf = (co, r, X, Y, w, cp, e) => {
    const b = [co[0]], p = [null];
    for (let i = 1; i < co.length; i++) { p[i] = b[i - 1] * r; b[i] = co[i] + p[i]; }
    const x = i => X + w * (i + .5), n = co.length - 1, fin = X + w * (n + 1);
    const arriba = co.map((c, i) => M(x(i), Y, num1(c), 20, BL)).join('') + M(X - 24, Y + 34, e || num1(r), 20, AM) + D(`M${X - 4} ${Y - 18}V${Y + 44}H${fin}`, 0, GR, 1.6);
    const abajo = b.map((v, i) => (i ? M(x(i), Y + 34, num1(p[i]), 18, CE) : '') + (i < n ? M(x(i), Y + 68, num1(v), 21, VE) : '')).join('') + ficha(x(n) - 17, Y + 50, 34, 26, RS, 6) + M(x(n), Y + 69, num1(b[n]), 20, RS);
    let d = `M${x(0)} ${Y + 6}V${Y + 48}`;
    for (let i = 1; i <= n; i++) d += `L${x(i) - 14} ${Y + 28}L${x(i)} ${Y + 48}`;
    return { b, x, n, fin, camino: d, svg: cp(1, arriba) + cp(2, abajo) };
  };
  const K = { B, EJ, LAM: B.LAM, T, C, E, R, D, G, L, NOCHE, AM, CE, VE, RS, MO, NA, GR, BL, OS, f1, st, M, t, malla, fondo, cel, lam, raiz, cubo, ficha, ruf };
  window.MCMat = K;
  const cola = window.MCMatCola || [];
  window.MCMatCola = { push: f => f(K) };
  cola.forEach(f => f(K));
})();
