/* Piezas para los dibujos de Física: las usan todos los assets/laminas/fis-*.js.
   Cada archivo de tema hace (window.MCFisCola = window.MCFisCola || []).push(function (K) { … }): no importa cuál baje primero. */
(function () {
  const B = window.MCLamKit, { T, C, E, R, D, G, svg, meF } = B;
  const OS = '#0A0D20', AZ = '#1CB0F6', RO = '#FF5FA2', AM = '#FFD21A', VE = '#7BE03A', NA = '#FF9F2E', MO = '#B98CFF', RJ = '#FF5A4F', BL = '#FFFFFF', GR = '#A9B4D6';
  const st = (c, w, x) => ` stroke="${c || OS}" stroke-width="${w || 2}"${x || ''}`;
  const f1 = n => +(+n).toFixed(1);
  // ---- letras de fórmula: M(x, y, 'v_0 = 20 m/s', tamaño, color, ancla); variables en cursiva, unidades y funciones derechas; _x _{xy} subíndice, ^x exponente
  const REC = /^(más|que|los|las|lt|amp|tu|sin|muy|al|se|va|su|dos|eje|ohm|sen|cos|tan|máx|mín|cm|km|kg|Pa|Hz|rad|cal|kcal|ohm|si|no|de|en|el|la|y|o|por|área|hacia|sin|con|un|una|uno|al|del|sale|entra|frío|calor|total|agua|aire|luz|gas|sólido|líquido|vapor)$/;
  function letras(t) {
    return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/[A-Za-zÁÉÍÓÚáéíóúñαβγδεθλμπρστφωΔΣΩ]+/g, (w, i, s) => {
      const uni = /\d[\s,]?$/.test(s.slice(0, i)) || /\d\s[A-Za-z°·/]+[/·]$/.test(s.slice(0, i));
      return uni || s[i - 1] === '(' && s[i + w.length] === ')' || REC.test(w) || w.length > 3 || /[ΩΔ]/.test(w) && w.length < 2 ? w : `<tspan font-style="italic">${w}</tspan>`;
    });
  }
  function mat(s, z) {
    s = String(s);
    let sal = '', baja = 0;
    s.split(/([_^](?:\{[^}]*\}|.))/).forEach(p => {
      if (!p) return;
      const m = p.match(/^([_^])(?:\{([^}]*)\}|(.))$/);
      if (m) { const d = m[1] === '_' ? z * .26 : -z * .36; sal += `<tspan font-size="${f1(z * .68)}" dy="${f1(d - baja)}">${letras(m[2] || m[3])}</tspan>`; baja = d; }
      else { sal += `<tspan dy="${f1(-baja)}">${letras(p)}</tspan>`; baja = 0; }
    });
    return sal;
  }
  const M = (x, y, s, z, c, a) => { z = z || 15; return `<text x="${x}" y="${y}" text-anchor="${a || 'middle'}" font-family="Nunito" font-weight="1000" font-size="${z}" fill="${c || BL}">${mat(s, z)}</text>`; };
  // letra con flechita de vector encima
  const V = (x, y, s, c, z) => { z = z || 17; c = c || BL; const w = z * .36; return M(x, y, s, z, c) + D(`M${f1(x - w - 1)} ${f1(y - z * .92)}H${f1(x + w)}m-3.4 -2.8l3.6 2.8l-3.6 2.8`, 0, c, 1.8); };
  // etiqueta con fondo para que se lea sobre el dibujo
  const pil = (x, y, s, c, z, w) => { z = z || 13; w = w || String(s).replace(/[_^{}]/g, '').length * z * .56 + 14; return R(f1(x - w / 2), f1(y - z * .92), f1(w), f1(z * 1.75), f1(z * .87), OS, st(c || BL, 1.6)) + M(x, f1(y + z * .32), s, z, c || BL); };
  // ---- flechas
  const F = (x, y, x2, y2, c, w) => meF(f1(x), f1(y), f1(x2), f1(y2), c, w || 4);
  // vector fino (grosor mediano, punta delgada, sin borde): el que usan los temas pulidos; w en la misma escala que F
  const Ff = (x, y, x2, y2, c, w) => { const g = Math.atan2(y2 - y, x2 - x), n = Math.max(2, (w || 4) * .46), l = 6 + n * 2, a = l * .38, u = Math.cos(g), v = Math.sin(g), bx = x2 - u * l, by = y2 - v * l; return D(`M${f1(x)} ${f1(y)}L${f1(bx + u)} ${f1(by + v)}`, 0, c || BL, +n.toFixed(2)) + D(`M${f1(x2)} ${f1(y2)}L${f1(bx - v * a)} ${f1(by + u * a)}L${f1(bx + v * a)} ${f1(by - u * a)}Z`, c || BL); };
  const cota = (x, y, x2, y2, s, dx, dy, c) => { const a = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI, p = (X, Y, g) => G(`translate(${f1(X)} ${f1(Y)}) rotate(${f1(g)})`, D('M6 -4L0 0L6 4', 0, c || GR, 1.8)); return D(`M${f1(x)} ${f1(y)}L${f1(x2)} ${f1(y2)}`, 0, c || GR, 1.8) + p(x, y, a) + p(x2, y2, a + 180) + (s ? M(f1((x + x2) / 2 + (dx || 0)), f1((y + y2) / 2 + (dy || 0)), s, 14, c || BL) : ''); };
  const raya = (d, c, w, g) => D(d, 0, c || GR, w || 1.8, ` stroke-dasharray="${g || '5 5'}"`);
  // arco de ángulo con centro (x, y), de a1 a a2 grados (antihorario, como en el cuaderno)
  const arco = (x, y, r, a1, a2, c, s, k) => { const p = a => [f1(x + r * Math.cos(a * Math.PI / 180)), f1(y - r * Math.sin(a * Math.PI / 180))], A = p(a1), Z = p(a2), m = (a1 + a2) / 2 * Math.PI / 180, q = r + (k || 13); return D(`M${A}A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${Z}`, 0, c || AM, 2.4) + (s ? M(f1(x + q * Math.cos(m)), f1(y - q * Math.sin(m) + 5), s, 14, c || AM) : ''); };
  // ---- escenario
  const panel = (w, h, a, b) => { const id = 'fk' + (a || '').slice(1) + (b || '').slice(1); return `<defs><linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="${a || '#22295C'}"/><stop offset="1" stop-color="${b || '#12142E'}"/></linearGradient></defs>` + R(0, 0, w, h, 0, `url(#${id})`); };
  const malla = (w, h, p, c) => { let d = ''; for (let x = p; x < w; x += p) d += `M${x} 0V${h}`; for (let y = p; y < h; y += p) d += `M0 ${y}H${w}`; return D(d, 0, c || '#FFFFFF', .7, ' opacity=".09"'); };
  // fondo igual al de Matemática (mat-kit): azul noche liso con cuadrícula suave; q = false lo deja sin cuadrícula
  const pizarra = (w, h, q) => { let d = ''; for (let x = 20; x < w; x += 20) d += `M${x} 0V${h}`; for (let y = 20; y < h; y += 20) d += `M0 ${y}H${w}`; return R(0, 0, w, h, 0, '#141B3E') + (q === false ? '' : D(d, 0, 'rgba(150,180,255,.12)', 1)); };
  const suelo = (x, x2, y, c) => { let d = ''; for (let k = x + 6; k < x2; k += 11) d += `M${k} ${y + 2}l-7 8`; return D(d, 0, c || '#7E8AB8', 1.6) + D(`M${x} ${y}H${x2}`, 0, c || '#C9D3F5', 3); };
  const pasto = (w, y, h) => D(`M0 ${y}H${w}V${h}H0Z`, '#2E7A34') + D(`M0 ${y}H${w}`, 0, '#7BE03A', 3) + D(Array.from({ length: Math.floor(w / 16) }, (_, i) => `M${8 + i * 16} ${y + 8 + i % 3 * 5}l3 -5l3 5`).join(''), 0, '#1C5A24', 1.6);
  const techo = (x, x2, y) => { let d = ''; for (let k = x + 4; k < x2; k += 11) d += `M${k} ${y - 2}l7 -8`; return D(d, 0, '#7E8AB8', 1.6) + D(`M${x} ${y}H${x2}`, 0, '#C9D3F5', 3); };
  // ---- cuerpos
  const tono = { am: ['#FFE48A', '#F2B61E', '#8A5A00'], az: ['#A8E2FF', '#2E9BDC', '#0E3F66'], ro: ['#FFC0DC', '#EE4F94', '#7A1245'], ve: ['#CFF7A8', '#5DB82A', '#22560C'], mo: ['#E0CCFF', '#8E5CE6', '#3B1A7A'], na: ['#FFD9A3', '#F08A1E', '#7A3A00'], gr: ['#E6ECF8', '#94A2C4', '#3A4668'], ma: ['#E9BE86', '#B5793E', '#5A3310'], rj: ['#FFB6AE', '#E23F35', '#6E120C'] };
  const defs = () => '<defs>' + Object.keys(tono).map(k => `<radialGradient id="fkb${k}" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="${tono[k][0]}"/><stop offset=".55" stop-color="${tono[k][1]}"/><stop offset="1" stop-color="${tono[k][2]}"/></radialGradient><linearGradient id="fkc${k}" x2="0" y2="1"><stop offset="0" stop-color="${tono[k][0]}"/><stop offset=".35" stop-color="${tono[k][1]}"/><stop offset="1" stop-color="${tono[k][1]}"/></linearGradient>`).join('') + '</defs>';
  const bola = (x, y, r, k, s) => C(x, y, r, `url(#fkb${k || 'na'})`, st(tono[k || 'na'][2], 2)) + E(f1(x - r * .35), f1(y - r * .42), f1(r * .26), f1(r * .15), '#fff', ' opacity=".7"') + (s ? M(x, f1(y + r * .36), s, f1(r * .95), OS) : '');
  // bloque con canto: (x, y) = esquina de abajo a la izquierda de la cara de frente
  const bloque = (x, y, w, h, k, s, z) => { const t = tono[k || 'ma'], p = Math.min(9, w * .18); return D(`M${x} ${y - h}l${p} ${-p}h${w}l${-p} ${p}Z`, t[0], t[2], 2) + D(`M${x + w} ${y - h}l${p} ${-p}v${h}l${-p} ${p}Z`, t[2], t[2], 2) + D(`M${x} ${y - h}h${w}v${h}h${-w}Z`, `url(#fkc${k || 'ma'})`, t[2], 2) + (s ? M(x + w / 2, y - h / 2 + (z || 15) * .36, s, z || 15, OS) : ''); };
  const llanta = (x, y, r, t) => C(x, y, r, '#1B1F33', st('#05070F', 1.6)) + `<g>${C(x, y, r * .55, '#D5DCEC', st('#6A7698', 1.4))}${D(`M${x - r * .5} ${y}H${x + r * .5}M${x} ${y - r * .5}V${y + r * .5}`, 0, '#6A7698', 1.6)}${t ? `<animateTransform attributeName="transform" type="rotate" from="0 ${x} ${y}" to="360 ${x} ${y}" dur="${t}s" repeatCount="indefinite"/>` : ''}</g>`;
  // auto: (x, y) = punto del piso bajo su centro, mira a la derecha
  const auto = (x, y, k, c, t) => { const q = tono[c || 'rj']; return G(`translate(${x} ${y}) scale(${k || 1})`, E(0, 0, 36, 3.5, '#000', ' opacity=".35"') + D('M-35 -9C-37 -20 -30 -22 -23 -23C-17 -34 -10 -37 2 -37C13 -37 18 -31 24 -23C33 -21 37 -18 36 -9Z', `url(#fkc${c || 'rj'})`, q[2], 2) + D('M-17 -23C-13 -31 -9 -33 -3 -33V-23Z', '#CDEFFF', q[2], 1.4) + D('M1 -33C10 -33 14 -29 18 -23H1Z', '#CDEFFF', q[2], 1.4) + D('M31 -18h4v4h-4Z', '#FFF2A8') + D('M-35 -18h3v5h-3Z', '#FF8A7A') + llanta(-20, -8, 8, t) + llanta(21, -8, 8, t)); };
  // persona de pie mirando a la derecha; (x, y) = pies. brazo: 'e' empuja, 'a' arriba, '' caídos
  const gente = (x, y, k, c, brazo) => G(`translate(${x} ${y}) scale(${k || 1})`, E(0, 0, 13, 3, '#000', ' opacity=".35"') + D('M-3 -26L-7 -2M4 -26L8 -2', 0, OS, 8.5) + D('M-3 -26L-7 -3M4 -26L8 -3', 0, '#3B4C8F', 5.6) + D('M-9 -1h7M6 -1h7', 0, '#E8ECF8', 4) + D('M-7 -48Q0 -53 7 -48L8 -24H-8Z', c || AZ, OS, 2) + (brazo === 'e' ? D('M2 -44L22 -40', 0, OS, 8) + D('M2 -44L22 -40', 0, '#E8B48A', 5) : brazo === 'a' ? D('M6 -46L15 -66M-6 -46L-13 -30', 0, OS, 8) + D('M6 -46L15 -66M-6 -46L-13 -30', 0, '#E8B48A', 5) : D('M7 -46L12 -28M-7 -46L-12 -28', 0, OS, 8) + D('M7 -46L12 -28M-7 -46L-12 -28', 0, '#E8B48A', 5)) + C(0, -60, 10, '#E8B48A', st(OS, 2)) + D('M-10 -61C-11 -74 11 -75 10 -61C6 -66 -4 -67 -10 -61Z', '#2A1A12') + C(5, -60, 1.5, OS) + D('M3 -55q3 2 5 0', 0, OS, 1.4));
  const muelle = (x, y, x2, y2, n, a, c) => { const l = Math.hypot(x2 - x, y2 - y), g = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI, m = l * .1, p = (l - 2 * m) / n; let d = `M0 0H${f1(m)}`; for (let i = 0; i < n; i++) d += `l${f1(p / 4)} ${-a}l${f1(p / 2)} ${2 * a}l${f1(p / 4)} ${-a}`; d += `H${f1(l)}`; return G(`translate(${f1(x)} ${f1(y)}) rotate(${f1(g)})`, D(d, 0, OS, 5.4) + D(d, 0, c || '#D5DCEC', 2.8)); };
  const polea = (x, y, r, t) => `<g>${C(x, y, r, '#8E9ABF', st('#2B3352', 2.4))}${C(x, y, r * .72, '#5B688F', st('#2B3352', 1.4))}${D(`M${x - r * .6} ${y}H${x + r * .6}M${x} ${y - r * .6}V${y + r * .6}`, 0, '#C9D3F5', 2)}${t ? `<animateTransform attributeName="transform" type="rotate" values="${t}" dur="4s" repeatCount="indefinite"/>` : ''}</g>` + C(x, y, r * .2, '#FFE48A', st('#2B3352', 1.4));
  const cuerda = d => D(d, 0, OS, 5) + D(d, 0, '#F0D9A8', 2.6);
  // ---- movimiento: f(s) da [x, y] con s de 0 a 1; se muestrea para que la física sea exacta. Quieto se ve en s0
  // un desfase b empieza «hacia atrás» (b − t): al abrir el dibujo todo ya está en marcha, sin piezas quietas esperando su turno
  const fase = (b, t) => +(b > 0 ? b % t - t : b || 0).toFixed(3);
  const mueve = (h, f, t, n, s0, b) => { n = n || 24; const v = Array.from({ length: n + 1 }, (_, i) => f(i / n).map(f1).join(' ')).join(';'); return `<g transform="translate(${f(s0 || 0).map(f1).join(' ')})">${h}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${t || 4}s" begin="${fase(b, t || 4)}s" repeatCount="indefinite"/></g>`; };
  const gira = (h, x, y, t, a, b) => `<g>${h}<animateTransform attributeName="transform" type="rotate" ${a ? `values="${a.map(q => `${f1(q)} ${x} ${y}`).join(';')}"` : `from="0 ${x} ${y}" to="${b || 360} ${x} ${y}"`} dur="${t || 4}s" repeatCount="indefinite"/></g>`;
  const varia = (at, vs, t, b) => `<animate attributeName="${at}" values="${vs.join(';')}" dur="${t || 4}s" begin="${fase(b, t || 4)}s" repeatCount="indefinite"/>`;
  const late = (h, t, b) => `<g>${h}${varia('opacity', [1, .25, 1], t || 1.6, b)}</g>`;
  // ---- gráficas: g = ejes(x0, y0, ancho, alto, 't (s)', 'v (m/s)'); g.p(fx, fy) da el punto con fracciones de 0 a 1
  function ejes(x, y, w, h, lx, ly, c) {
    const s = D(`M${x} ${y + 6}V${y - h - 8}M${x - 6} ${y}H${x + w + 10}`, 0, '#8FA3D9', 2.4) + D(`M${x - 4} ${y - h - 4}l4 -7l4 7ZM${x + w + 6} ${y - 4}l7 4l-7 4Z`, '#8FA3D9', '#8FA3D9', 1) + M(x + w + 4, y + 18, lx, 13, c || GR, 'end') + M(x + 9, y - h - 2, ly, 13, c || GR, 'start');
    const g = { s, x, y, w, h, p: (a, b) => [f1(x + a * w), f1(y - b * h)] };
    g.lin = (pts, col, an) => D('M' + pts.map(p => g.p(p[0], p[1]).join(' ')).join('L'), 0, col || AZ, an || 4);
    g.cur = (fn, a, b, col, an) => g.lin(Array.from({ length: 31 }, (_, i) => { const q = a + (b - a) * i / 30; return [q, fn(q)]; }), col, an);
    g.area = (pts, col) => D('M' + pts.map(p => g.p(p[0], p[1]).join(' ')).join('L') + 'Z', col || AZ, 0, 0, ' opacity=".32"');
    g.guia = (a, b, sx, sy) => { const p = g.p(a, b); return raya(`M${p[0]} ${y}V${p[1]}H${x}`) + (sx ? M(p[0], y + 17, sx, 13) : '') + (sy ? M(x - 6, p[1] + 5, sy, 13, 0, 'end') : ''); };
    g.pto = (fn, t, c2) => mueve(C(0, 0, 6, c2 || AM, st(OS, 2)), q => { const z = fn(q); return g.p(z[0], z[1]); }, t || 4, 24, 0);
    return g;
  }
  // ---- salidas: hoja(440 de ancho) para láminas enteras y celda(ancho libre) para rejillas
  const hoja = (h, alto, t) => B.recorta(svg(defs() + h, alto, t || ''));
  const celda = (h, w, alto, t) => B.meCel(defs() + h, w, alto, t);
  const K = Object.assign({}, B, { OS, AZ, RO, AM, VE, NA, MO, RJ, BL, GR, st, f1, M, V, pil, F, Ff, cota, raya, arco, panel, malla, pizarra, suelo, pasto, techo, tono, bola, bloque, llanta, auto, gente, muelle, polea, cuerda, mueve, gira, varia, late, ejes, hoja, celda });
  // ---- FINA: las mismas piezas con el estilo de los temas pulidos (fondo pizarra, trazos medianos, letras de peso 700).
  // Los temas 3 a 10 empiezan con `const { … } = K.fina`; `F` ya es el vector fino y las líneas blancas salen celestes para que se vean en el PDF
  const fina = (function () {
    const GU = '#A9B8E6', EJ = B.EJ || {};
    const fino = h => h.replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${+(n * .56).toFixed(2)}"`).replace(/font-weight="1000"/g, 'font-weight="700"'), fi = f => (...a) => fino(f(...a));
    const o = {};
    ['M', 'V', 'pil', 'arco', 'cota', 'auto', 'gente', 'suelo', 'techo', 'bola', 'bloque', 'llanta', 'muelle', 'polea', 'cuerda', 'L'].forEach(k => { if (K[k]) o[k] = fi(K[k]); });
    o.L = K.L;
    o.D = (d, f, c, w, x) => fino(D(d, f, c === '#fff' && !f ? GU : c, w, x));
    o.T = (...a) => fino(T(...a));
    o.raya = (d, c, w, g) => fino(raya(d, !c || c === '#fff' || /^rgba\(255/.test(c) ? GU : c, w, g));
    o.st = (c, w, x) => st(c, (w || 2) * .56, x);
    o.F = Ff;
    o.panel = (w, h) => pizarra(w, h);
    o.malla = () => '';
    o.pasto = (w, y) => o.suelo(0, w, y);
    o.ejes = (...a) => { const g = ejes(...a); return Object.assign({}, g, { s: fino(g.s), lin: fi(g.lin), cur: fi(g.cur), guia: fi(g.guia) }); };
    o.tt = (x, y, s, z, c, a) => fino(T(x, y, s, z || 13, c || GR, a));                  // texto derecho
    o.sombra = h => `<g opacity=".32">${h}</g>`;
    o.med = (x, x2, y, s, c, z) => o.cota(x, y, x2, y, '', 0, 0, c || GR) + o.pil((x + x2) / 2, y, s, c || BL, z || 12);     // cota echada con su medida
    o.medv = (x, y, y2, s, c, z) => o.cota(x, y, x, y2, '', 0, 0, c || GR) + o.pil(x, (y + y2) / 2, s, c || BL, z || 12);    // cota parada
    o.tray = (f, c, w, g, n) => o.raya('M' + Array.from({ length: (n || 32) + 1 }, (_, i) => f(i / (n || 32)).map(f1).join(' ')).join('L'), c || GU, w || 2.6, g || '6 5');   // camino punteado de una función f(q)
    o.reloj = (x, y, r, t) => C(x, y, r, '#0E1330', o.st(AM, 2.4, ' data-papel="#fff"')) + [0, 90, 180, 270].map(a => G(`rotate(${a} ${x} ${y})`, o.D(`M${x} ${y - r + 1.5}v${r * .2}`, 0, GR, 2))).join('') + gira(o.D(`M${x} ${y}V${y - r * .68}`, 0, GU, 2.8), x, y, t || 6) + C(x, y, 1.8, '#fff');
    o.agua = (d, c, x) => D(d, c || '#2374B8', 0, 0, ' data-papel="#CFE9FF"' + (x || ''));
    // ejemplos por pasos: ej(LAM, nombre, título, dibujo, alto) y una medida con el color del paso
    o.ej = (n, t, f, a) => { K.LAM[n] = () => { const h = a || 210; return celda(pizarra(320, h) + f(), 320, h, t); }; };
    o.mc = (x, x2, y, s, c, z) => o.cota(x, y, x2, y, '', 0, 0, c || EJ.CE) + EJ.pas((x + x2) / 2, y, s, c || EJ.CE, z || 12.5);
    o.mcv = (x, y, y2, s, c, z) => o.cota(x, y, x, y2, '', 0, 0, c || EJ.CE) + EJ.pas(x, (y + y2) / 2, s, c || EJ.CE, z || 12.5);
    o.plano = (x, y, w, h, nx, ny) => o.D(`M${x} ${y + 6}V${y - h}M${x - 6} ${y}H${x + w}`, 0, '#8FA3D9', 2.2) + o.D(`M${x - 4} ${y - h + 2}l4 -7l4 7ZM${x + w - 2} ${y - 4}l7 4l-7 4Z`, '#8FA3D9') + EJ.tx(x + 8, y - h + 4, ny, 12, GR, 'start') + EJ.tx(x + w + 4, y + 17, nx, 12, GR, 'end');
    return Object.assign({}, K, o, { GU, fino, fi, K, capa: EJ.capa, pas: EJ.pas, tx: EJ.tx, CE: EJ.CE, YA: EJ.YA, V2: EJ.VE });
  })();
  // corriente(d, pieza, t, b): lo mismo que meFl, con el desfase ya en marcha
  const corre = (d, h, t, b) => B.meFl(d, h, t, fase(b, t));
  K.meFl = fina.meFl = corre;
  K.fina = fina;
  window.MCFis = K;
  const cola = window.MCFisCola || [];
  window.MCFisCola = { push: f => f(K) };
  cola.forEach(f => f(K));
})();
