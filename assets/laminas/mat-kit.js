/* Piezas para los dibujos de Matemática (Álgebra, Aritmética, Geometría, Trigonometría y Estadística).
   Cada archivo de tema hace (window.MCMatCola = window.MCMatCola || []).push(function (K) { … }): no importa cuál baje primero. */
(function () {
  const B = window.MCLamKit, { T, C, E, R, D, G, L, svg, recorta, meCel } = B, EJ = B.EJ;
  const NOCHE = '#141B3E', AM = '#FFC93C', CE = '#5CC8FF', VE = '#8BE04E', RS = '#FF8FBE', MO = '#C9A6FF', NA = '#FF9F5A', GR = '#AEB9D6', BL = '#FFFFFF', OS = '#10142A';
  const f1 = n => +(+n).toFixed(1);
  const st = (c, w, x) => ` stroke="${c || GR}" stroke-width="${w || 1.6}"${x || ''}`;
  // Texto de fórmula con la misma letra de las ecuaciones: M(x, y, 'x^{3} = 27', tamaño, color, ancla). Letras en cursiva; ^{…} exponente y _{…} subíndice (un nivel)
  const let1 = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/ /g, '\u00A0').replace(/[A-Za-z]+/g, w => /^(sen|cos|tan|log|ln)$/.test(w) ? w : `<tspan font-family="KaTeX_Math,'Times New Roman',serif" font-style="italic">${w}</tspan>`);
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
  const K = { B, EJ, LAM: B.LAM, T, C, E, R, D, G, L, NOCHE, AM, CE, VE, RS, MO, NA, GR, BL, OS, f1, st, M, t, malla, fondo, cel, lam, raiz, cubo, ficha };
  window.MCMat = K;
  const cola = window.MCMatCola || [];
  window.MCMatCola = { push: f => f(K) };
  cola.forEach(f => f(K));
})();
