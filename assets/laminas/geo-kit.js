/* Piezas y texturas para los dibujos de Geografía: las usan todos los assets/laminas/geo-*.js.
   Cada archivo de tema hace (window.MCGeoCola = window.MCGeoCola || []).push(function (K) { … }): no importa cuál baje primero.
   K.detalla(['nombre', …]) pone textura (pasto, tierra, arena, roca, nieve, agua) y volumen a las superficies grandes según su color;
   en un trazo, data-tx="agua" elige otra textura y data-liso="1" lo deja plano. */
(function () {
  const { LAM, C, E, R, D, G } = window.MCLamKit;
  const OS = '#1B1426', st = (c, w) => ` stroke="${c || OS}" stroke-width="${w || 1.8}"`;
  const P = (x, y, k, h, g) => G(`translate(${x} ${y}) scale(${Array.isArray(k) ? k.join(' ') : k})${g ? ` rotate(${g})` : ''}`, h);
  const hu = (x, y, w, h, c, s) => D(`M${x} ${y}h${w}v${h}h${-w}Z`, c, 0, 0, s || '');
  const op = v => ` fill-opacity="${v}"`;

  // ---- texturas: baldosas que se repiten; el color base es el del dibujo
  const raya = (d, c, w, o) => D(d, 0, c, w, ` stroke-opacity="${o}"`);
  const flor = (x, y, c) => [[-2, 0], [2, 0], [0, -2], [0, 2]].map(q => C(x + q[0], y + q[1], 1.4, c)).join('') + C(x, y, 1.1, '#FFB52A');
  const TEX = {
    pasto: [74, 52, raya('M8 14q-1 -5 -4 -7M8 14v-8M8 14q1 -5 4 -7M44 9q-1 -4 -3 -6M44 9v-7M44 9q1 -4 3 -6M27 38q-1 -5 -4 -7M27 38v-8M27 38q1 -5 4 -7M62 34q-1 -4 -3 -6M62 34v-7M62 34q1 -4 3 -6M50 50q-1 -3 -3 -5M50 50v-6', '#14441C', 1.5, .5) + raya('M18 24q-1 -4 -3 -5M18 24v-6M70 14q-1 -4 -3 -5M70 14v-6M10 46q-1 -4 -3 -5M10 46v-6', '#F4FFC8', 1.3, .42) + flor(36, 22, '#fff') + flor(56, 20, '#FFE27A')],
    tierra: [84, 60, raya('M6 12l9 4l4 -3M40 8l7 5l10 -2M20 40l8 -4l9 5M62 34l6 5l9 -3M48 54l8 -3', '#1B0E06', 1.4, .34) + [[30, 18, 3.4, 2.2], [70, 16, 2.6, 1.8], [10, 32, 2.8, 2], [52, 28, 3.8, 2.4], [34, 52, 2.8, 1.8], [76, 50, 3.4, 2.2]].map(q => E(q[0], q[1] + .8, q[2], q[3], '#1B0E06', op(.28)) + E(q[0], q[1], q[2], q[3], '#FFE8C8', op(.34))).join('')],
    arena: [70, 46, raya('M4 12q9 -5 18 0t18 0M36 34q8 -4 16 0t14 0', '#7A4E12', 1.3, .32) + [[10, 24], [26, 20], [48, 8], [60, 20], [18, 38], [44, 24], [64, 42], [6, 42], [30, 30]].map((q, i) => C(q[0], q[1], i % 3 ? 1 : 1.5, i % 2 ? '#7A4E12' : '#fff', op(.45))).join('')],
    roca: [78, 58, raya('M8 10l10 8l-3 9M42 6l8 9l12 -2M26 36l9 7l-2 8M58 34l10 6l4 -5', '#0E0A18', 1.5, .3) + raya('M10 8l10 8M44 4l8 9M28 34l9 7M60 32l10 6', '#fff', 1.2, .3) + [[36, 24], [70, 22], [12, 46], [52, 50]].map(q => D(`M${q[0]} ${q[1]}l5 -3l4 3l-3 3Z`, '#0E0A18', 0, 0, op(.16))).join('')],
    nieve: [64, 48, raya('M6 12q7 5 15 2M36 8q6 4 12 1M20 34q8 5 16 1M50 36q5 3 10 0', '#6FA8D8', 1.4, .5) + [[28, 20], [54, 22], [10, 40]].map(q => C(q[0], q[1], 1.3, '#8FBFE8', op(.7))).join('')],
    agua: [92, 56, raya('M6 14q6 -5 12 0t12 0M52 34q6 -5 12 0t12 0M20 46q5 -4 10 0', '#fff', 1.6, .34) + raya('M56 10q6 -4 12 0t12 0M8 30q6 -4 12 0t12 0M68 50q5 -4 10 0', '#04304E', 1.6, .24) + C(40, 22, 1.2, '#fff', op(.5)) + C(84, 24, 1.2, '#fff', op(.5))]
  };
  function clase(hex) {   // qué superficie es, según su color
    if (hex.length === 4) hex = '#' + hex.slice(1).replace(/./g, '$&$&');
    const v = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16) / 255), a = Math.max(...v), b = Math.min(...v), l = (a + b) / 2, d = a - b;
    if (l > .9) return v[2] >= v[0] ? 'nieve' : '';
    if (l < .14) return '';
    const s = d / (1 - Math.abs(2 * l - 1)), h = d ? 60 * (a === v[0] ? ((v[1] - v[2]) / d + 6) % 6 : a === v[1] ? (v[2] - v[0]) / d + 2 : (v[0] - v[1]) / d + 4) : 0;
    if (s < .2) return l > .78 ? '' : 'roca';
    if (h >= 62 && h < 165) return 'pasto';
    if (h >= 175 && h < 225) return l > .8 ? '' : s > .35 ? 'agua' : l > .64 ? '' : 'roca';   // gris claro azulado: nube
    if (h >= 8 && h < 62) return l > .6 && h > 26 ? 'arena' : s > .85 && l > .45 ? '' : 'tierra';
    return h >= 225 && h < 300 && s < .4 ? 'roca' : '';
  }
  function caja(d) {   // ancho, alto y punto alto de un trazo, sin medirlo en la página
    const t = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], n = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 };
    let x = 0, y = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, i = 0, c = 'M';
    while (i < t.length) {
      if (/[a-zA-Z]/.test(t[i])) c = t[i++];
      const u = c.toUpperCase(), r = c !== u, k = n[u];
      if (!k) { if (i < t.length && !/[a-zA-Z]/.test(t[i])) i++; continue; }
      const q = t.slice(i, i + k).map(Number); i += k;
      if (u === 'H') x = r ? x + q[0] : q[0]; else if (u === 'V') y = r ? y + q[0] : q[0];
      else { x = r ? x + q[k - 2] : q[k - 2]; y = r ? y + q[k - 1] : q[k - 1]; }
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      if (c === 'M') c = 'L'; else if (c === 'm') c = 'l';
    }
    return [x1 - x0, y1 - y0];
  }
  let serie = 0;
  function textura(h) {
    const mapa1 = (h.match(/<path d="[^"]{420,}" fill="#/g) || []).length > 0 && !/data-tx/.test(h);   // en un mapa solo se adorna el mar
    return h.replace(/<svg [\s\S]*?<\/svg>/g, s => {
      const id = 'gx' + (++serie), usa = {};
      s = s.replace(/<path d="([^"]+)" fill="(#[0-9a-fA-F]{3,6})"([^>]*)\/>/g, (todo, d, f, resto) => {
        if (/fill-opacity|data-liso/.test(resto) || d.length > 1500) return todo;
        const [w, a] = caja(d);
        if (mapa1 && clase(f) !== 'agua') return todo;
        if (w < 26 || a < 12 || w * a < 1500) return todo;
        const k = (/data-tx="(\w+)"/.exec(resto) || [])[1] || clase(f), mapa = d.length > 420; let o = '';
        if (k && w * a > 5200 && !(mapa && k !== 'agua')) { usa[k] = 1; o += `<path d="${d}" fill="url(#${id}${k})"/>`; }
        if (!mapa) { usa.luz = 1; o += `<path d="${d}" fill="url(#${id}luz)"/>`; }
        return todo + o;
      });
      const defs = Object.keys(usa).map(k => k === 'luz'
        ? `<linearGradient id="${id}luz" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#12081E" stop-opacity=".24"/></linearGradient>`
        : `<pattern id="${id}${k}" width="${TEX[k][0]}" height="${TEX[k][1]}" patternUnits="userSpaceOnUse">${TEX[k][2]}</pattern>`).join('');
      return defs ? s.replace('<defs>', '<defs>' + defs) : s;
    });
  }
  // m = [detrás de todo, delante pero bajo los rótulos]
  const agrega = (h, m) => !m ? h : h.replace(/(<\/defs>|<\/linearGradient>)(<rect [^>]*url\(#[^>]*\/>)/, (t, a, b) => a + b + (m[0] || '')).replace(/<g class="lp-s"|<\/svg>/, t => (m[1] || '') + t);
  function detalla(ns, mas) {   // mas = { lámina: [fondo, frente], tira: { 0: [fondo, frente], … } }
    ns.forEach(n => {
      const f = LAM[n], m = (mas || {})[n]; if (!f) return;
      const T = f.tira && (() => f.tira().map((h, i) => textura(agrega(h, m && m[i]))));
      const g = T ? () => T().join('') : (...a) => textura(agrega(f(...a), m));
      Object.assign(g, f);
      if (T) g.tira = T;
      LAM[n] = g;
    });
  }

  // ---- piezas con más detalle que las de otros cursos (mismo nombre y mismas medidas)
  const arbol = (x, y, k) => P(x, y, k, E(0, 1, 11, 2.4, '#0E2A12', op(.28)) + D('M-2.4 1Q-1 -6 -1.6 -12H1.6Q1 -6 2.6 1Z', '#7A4E26', '#3E2410', .8) + D('M0 -8L5 -13M0 -6L-5 -11', 0, '#5E3A18', 1.4) +
    D('M-13 -13Q-15 -20 -8 -22Q-6 -30 2 -29Q10 -29 10 -22Q15 -19 12 -12Q8 -7 1 -9Q-7 -6 -13 -13Z', '#3E8A44', '#1A5224', 1) + D('M-8 -21Q-5 -28 2 -28Q8 -27 8 -22Q3 -25 -1 -22Q-5 -19 -8 -21Z', '#6CBB5A') + D('M-10 -13q2 2 4 0M-2 -12q2 2 4 0M6 -14q2 2 4 0M-6 -17q2 2 4 0M2 -18q2 2 4 0', 0, '#1F5E2A', 1) + D('M-4 -24q1.500 -1.500 3 0M3 -25q1.500 -1.500 3 0', 0, '#B4E89A', .9));
  const cerW = (x, b, w, h, c, n) => { const p = (a, q) => `${(x + w * a).toFixed(1)} ${(b - h * q).toFixed(1)}`; return D(`M${p(-1, 0)}L${p(-.78, .2)}L${p(-.64, .3)}L${p(-.42, .56)}L${p(-.26, .52)}L${p(-.12, .8)}L${p(0, 1)}L${p(.12, .76)}L${p(.3, .5)}L${p(.46, .56)}L${p(.66, .3)}L${p(.8, .22)}L${p(1, 0)}Z`, c || '#A8725A', '#5E3A2A', 1.8) +
    D(`M${p(0, 1)}L${p(.12, .76)}L${p(.3, .5)}L${p(.46, .56)}L${p(.66, .3)}L${p(.8, .22)}L${p(1, 0)}L${p(.16, 0)}L${p(.22, .2)}L${p(.08, .34)}L${p(.1, .56)}L${p(-.02, .7)}Z`, OS, 0, 0, op(.2)) + D(`M${p(-.42, .56)}L${p(-.36, .34)}L${p(-.48, .2)}L${p(-.42, 0)}M${p(-.2, .5)}L${p(-.24, .3)}L${p(-.12, .16)}M${p(.46, .56)}L${p(.44, .36)}L${p(.56, .16)}M${p(-.7, .18)}L${p(-.64, .08)}M${p(.3, .3)}L${p(.36, .12)}`, 0, OS, 1.3, ' stroke-opacity=".4"') + D(`M${p(-.4, .5)}L${p(-.52, .32)}M${p(-.14, .7)}L${p(-.22, .44)}M${p(-.3, .28)}L${p(-.36, .12)}`, 0, '#fff', 1.4, ' stroke-opacity=".34"') +
    (n === 0 ? '' : D(`M${p(0, 1)}L${p(.12, .76)}L${p(.2, .64)}L${p(.14, .66)}L${p(.08, .56)}L${p(.02, .68)}L${p(-.05, .54)}L${p(-.1, .68)}L${p(-.17, .66)}L${p(-.12, .8)}Z`, '#fff', '#A8C4DC', 1.2) + D(`M${p(0, 1)}L${p(.12, .76)}L${p(.2, .64)}L${p(.14, .66)}L${p(.08, .56)}L${p(.03, .74)}Z`, '#A8CCEC', 0, 0, op(.7))); };
  const casW = (x, y, k, c, t) => P(x, y, k, E(0, 1, 21, 3, '#12081E', op(.25)) + hu(8, -34, 5, 11, '#A8584A', st(OS, 1.1)) + hu(-14, -20, 28, 20, c || '#F2E0B8', st(OS, 1.6)) + hu(-14, -3, 28, 3, '#A89078') + D('M-12 -5h5M7 -5h5', 0, '#C9A878', 1) + D('M-18 -20L0 -35L18 -20Z', t || '#C9502C', OS, 1.6) + D('M-12 -23H12M-7 -27H7M-3 -31H3M-8 -23v3M0 -23v3M8 -23v3M-4 -27v4M4 -27v4', 0, OS, .8, ' stroke-opacity=".5"') + hu(-4, -12, 8, 12, '#6E3E1E', st(OS, 1.1)) + C(2, -6, .8, '#FFD21A') +
    [-12, 6].map(a => hu(a, -15, 6, 6, '#BFE4FA', st(OS, 1)) + D(`M${a + 3} -15v6M${a} -12h6`, 0, OS, .7) + hu(a - 1, -9, 8, 1.6, '#8A5A34')).join('') + D('M-13 -7.500q1.500 -2 3 0M8 -7.500q1.500 -2 3 0', 0, '#3E8A44', 1.4));
  const edif = (x, y, w, h, c, n) => { const F = Math.max(1, Math.floor((h - 18) / 15)), N = Math.floor((w - 4) / 13); let s = hu(x, y - h, w, h, c, st('#4A3626', 1.8)) + hu(x + w * .8, y - h, w * .2, h, OS, op(.14)) + hu(x - 3, y - h - 3, w + 6, 5, '#7A624A', st('#3E2C1C', 1));
    if (w > 28) s += hu(x + w * .62, y - h - 13, 11, 10, '#4A8AC8', st(OS, 1)) + D(`M${x + 6} ${y - h - 3}v-13M${x + 2} ${y - h - 13}h8M${x + 3} ${y - h - 9}h6`, 0, '#3E3448', 1.2);
    for (let r = 0; r < F; r++) for (let i = 0; i < N; i++) { const a = x + 6 + i * 13, b = y - h + 7 + r * 15; s += hu(a, b, 7, 9, n || ((r * 3 + i) % 4 ? '#A8D8F4' : '#FFE08A'), st('#4A3626', 1)) + D(`M${a + 3.5} ${b}v9`, 0, '#4A3626', .7) + D(`M${a - 1} ${b + 10.5}h9`, 0, '#fff', 1.2, ' stroke-opacity=".6"'); }
    return s + hu(x + w / 2 - 5, y - 13, 10, 13, '#5E3214', st(OS, 1.2)) + D(`M${x + w / 2 - 8} ${y - 14}h16`, 0, '#C9402C', 2.6) + C(x + w / 2 + 2.6, y - 6, .8, '#FFD21A'); };
  const palma = (x, y, k) => P(x, y, k, E(0, 1, 10, 2.4, '#0E2A12', op(.28)) + D('M0 0Q6 -24 0 -44', 0, '#5E3214', 7) + D('M0 0Q6 -24 0 -44', 0, '#B8834A', 4.4) + D('M1 -6h4M2 -13h4M2 -20h4M1 -27h4M0 -34h4', 0, '#5E3214', 1) + ['M0 -44Q-18 -56 -32 -36L-25 -39L-22 -36L-18 -42L-14 -40L-11 -45Z', 'M0 -44Q18 -56 32 -36L25 -39L22 -36L18 -42L14 -40L11 -45Z', 'M0 -44Q-22 -46 -25 -22L-19 -28L-17 -26L-13 -35L-9 -34Z', 'M0 -44Q22 -46 25 -22L19 -28L17 -26L13 -35L9 -34Z', 'M0 -44Q-8 -62 6 -68L4 -61L9 -58L4 -53Z'].map((d, i) => D(d, i % 2 ? '#2F8A3E' : '#4AAE52', '#154A20', 1.1)).join('') + D('M0 -44Q-16 -51 -27 -39M0 -44Q16 -51 27 -39M0 -44Q-16 -42 -21 -28M0 -44Q16 -42 21 -28', 0, '#B4E89A', .8) + C(-2, -41, 2.6, '#7A4A1E', st(OS, .8)) + C(3, -40, 2.6, '#8A5626', st(OS, .8)));
  const nubW = (x, y, k) => P(x, y, k, D('M-34 10Q-46 8 -42 -4Q-38 -14 -26 -10Q-20 -26 -4 -22Q8 -30 20 -16Q38 -18 38 -2Q44 10 30 12Z', '#A8B4C8', '#5E6A80', 2) + D('M-34 10Q-44 8 -41 2Q-28 8 -14 3Q4 9 18 2Q30 6 39 0Q42 10 30 12Z', '#5E6A80', 0, 0, op(.42)) + D('M-24 -8Q-18 -20 -6 -18M4 -20Q12 -23 18 -13', 0, '#E4ECF6', 2.4));
  const nubeE = (x, y, k, c) => P(x, y, k, D('M-26 11Q-34 8 -29 0Q-24 -7 -16 -4Q-13 -16 0 -15Q10 -20 17 -9Q30 -10 28 2Q34 11 23 12Z', c || '#fff', '#B4CCE0', 1.1) + D('M-26 11Q-32 9 -30 4Q-18 9 -8 4Q6 10 16 3Q24 7 30 4Q32 11 23 12Z', '#8FB4D4', 0, 0, op(.34)) + D('M-12 -4Q-9 -11 -2 -11', 0, '#D4E6F4', 1.6));
  const solV = (x, y, r) => C(x, y, r * 2, '#FFE27A', op(.2)) + C(x, y, r * 1.5, '#FFD21A', op(.24)) + Array.from({ length: 12 }, (_, i) => P(x, y, r, D(i % 2 ? 'M-.13 -1.180L0 -1.520L.13 -1.180Z' : 'M-.17 -1.180L0 -1.780L.17 -1.180Z', '#FFB52A'), i * 30)).join('') + C(x, y, r, '#FFD21A', st('#C98A1A', 1.8)) + D(`M${x - r * .7} ${y - r * .3}Q${x - r * .4} ${y - r * .8} ${x + r * .1} ${y - r * .8}`, 0, '#FFF4B8', r * .16) + C(x - r * .35, y - r * .1, r * .12, '#6E3400') + C(x + r * .35, y - r * .1, r * .12, '#6E3400') + C(x - r * .58, y + r * .22, r * .15, '#FF8A4A', op(.6)) + C(x + r * .58, y + r * .22, r * .15, '#FF8A4A', op(.6)) + D(`M${x - r * .34} ${y + r * .26}Q${x} ${y + r * .62} ${x + r * .34} ${y + r * .26}`, 0, '#6E3400', Math.max(1.2, r * .13));
  const mata = (x, y, k, h) => P(x, y, k, E(0, 1, 11, 2.4, '#0E2A12', op(.26)) + D('M0 0C-2 -12 0 -22 0 -30M0 -8Q-12 -10 -15 -20Q-3 -20 0 -8M0 -14Q12 -16 15 -26Q3 -26 0 -14M0 -22Q-9 -24 -11 -32Q-1 -32 0 -22M0 -3Q9 -4 12 -11Q3 -12 0 -3', '#5CB84A', '#1D5A2A', 1.5) + D('M0 -8Q-7 -12 -12 -18M0 -14Q7 -18 12 -24M0 -22Q-5 -26 -9 -30', 0, '#C4F0A8', .9) + (h || ''));
  const barcW = (x, y, k, c) => P(x, y, k, D('M-40 9q8 5 16 0t16 0t16 0t16 0t14 0', 0, '#fff', 2.4, ' stroke-opacity=".8"') + D('M-34 -10H34L24 8H-24Z', c || '#C9202C', OS, 2) + D('M-28 1H28L24 8H-24Z', OS, 0, 0, op(.25)) + D('M-34 -10H34L31 -4H-31Z', '#fff', OS, 1.4) + [-18, -8, 2].map(a => C(a, 0, 1.8, '#BFE4FA', st(OS, .9))).join('') + hu(-16, -26, 24, 16, '#F2E0B8', st(OS, 1.8)) + hu(-19, -29, 30, 4, '#2F6FD4', st(OS, 1.2)) + hu(-12, -22, 7, 6, '#BFE4FA', st(OS, 1)) + hu(-2, -22, 7, 6, '#BFE4FA', st(OS, 1)) + D('M16 -10V-46M16 -42L32 -12M16 -42L-6 -29', 0, OS, 1.8) + D('M16 -46l9 3l-9 3Z', '#E3222E', OS, .8) + D('M18 -34L30 -12H18ZM20 -28h4M20 -22h7M22 -16h6', 0, '#E8E0C8', .9));
  const pezW = (x, y, k, c, g) => P(x, y, k, D('M-14 0Q-4 -10 10 -3L18 -9L15 0L18 9L10 3Q-4 10 -14 0Z', c || '#C9D8E8', OS, 1.6) + D('M-13 1Q-4 8 10 2.500Q-2 4 -13 1Z', '#fff', 0, 0, op(.6)) + D('M-4 -6L2 -10L5 -5M-6 -3q2 3 0 6M-1 -3q2 3 0 6M4 -2q2 2 0 4', 0, OS, .9, ' stroke-opacity=".6"') + C(-8.5, -1.5, 1.8, '#fff') + C(-8.5, -1.5, 1, OS), g || 0);
  const volW = (x, b, w, h) => D(`M${x - w} ${b}Q${x - w * .36} ${b - h * .3} ${x - w * .2} ${b - h}H${x + w * .2}Q${x + w * .36} ${b - h * .3} ${x + w} ${b}Z`, '#8A5A4E', '#3E2420', 2) + D(`M${x + w * .2} ${b - h}Q${x + w * .36} ${b - h * .3} ${x + w} ${b}H${x + w * .3}Q${x + w * .16} ${b - h * .4} ${x + w * .1} ${b - h}Z`, OS, 0, 0, op(.22)) + D(`M${x - w * .3} ${b - h * .5}q${-w * .1} ${h * .2} ${-w * .28} ${h * .34}M${x - w * .1} ${b - h * .5}q${-w * .02} ${h * .2} ${-w * .12} ${h * .36}M${x + w * .3} ${b - h * .4}q${w * .1} ${h * .16} ${w * .24} ${h * .26}`, 0, '#3E2420', 1.4, ' stroke-opacity=".6"') + D(`M${x - w * .2} ${b - h}q${w * .2} ${h * .1} ${w * .4} 0l${w * .06} ${h * .3}l${-w * .1} ${-h * .08}l${-w * .06} ${h * .3}l${-w * .12} ${-h * .28}l${-w * .14} ${h * .14}Z`, '#FF7A1A', '#A8320A', 1.4) + D(`M${x - w * .08} ${b - h * .92}l${w * .03} ${h * .22}M${x + w * .08} ${b - h * .92}l${w * .02} ${h * .3}`, 0, '#FFE27A', 2) + [[-7, -14], [8, -18], [1, -24]].map(q => C(x + q[0], b - h + q[1] * .5, 2, '#FFB52A')).join('') + C(x, b - h - 12, 9, '#6E6672') + C(x + 9, b - h - 24, 12, '#857C8A') + C(x - 5, b - h - 36, 11, '#A49CA8') + C(x - 3, b - h - 14, 5, '#8E8694') + C(x + 6, b - h - 28, 6, '#A29AA8') + C(x - 8, b - h - 39, 6, '#C2BAC6');
  const ichu = (x, y, k) => P(x, y, k || 1, E(0, 1, 9, 2, '#5E4412', op(.25)) + D('M0 0Q-3 -8 -10 -11M0 0Q-2 -9 -6 -14M0 0Q-1 -10 -2 -17M0 0Q1 -10 3 -17M0 0Q3 -9 7 -14M0 0Q4 -8 11 -10', 0, '#B8902A', 1.8) + D('M0 0Q-2 -8 -8 -13M0 0Q0 -9 1 -15M0 0Q3 -8 9 -12', 0, '#F0D27A', 1.1));

  // ---- fondos: aves, pasto suelto, piedras y flores para llenar huecos sin tapar nada
  const avesG = (x, y, n, k) => P(x, y, k || 1, Array.from({ length: n || 3 }, (_, i) => D(`M${i * 17} ${(i * 7) % 11}q4 -5 7 0q3 -5 7 0`, 0, '#2A3448', 1.6)).join(''));
  const pieG = (x, y, k, c) => P(x, y, k || 1, E(0, 3, 13, 3, '#12081E', op(.25)) + D('M-12 3L-9 -5L-1 -8L8 -5L12 3Z', c || '#A8A0A0', OS, 1.4) + D('M-9 -5L-1 -8L8 -5L-1 -2Z', '#fff', 0, 0, op(.4)) + D('M9 4L11 0L16 -1L19 4Z', c || '#A8A0A0', OS, 1.2));
  const floG = (x, y, k, c) => P(x, y, k || 1, D('M-7 0V-9M0 0V-13M7 0V-8M0 -4q4 -1 5 -4M-7 -3q-4 -1 -4 -4', 0, '#2F7A34', 1.5) + [[-7, -10], [0, -14], [7, -9]].map(q => [0, 72, 144, 216, 288].map(a => P(q[0], q[1], 1, E(0, -2.6, 1.7, 2.5, c || '#FF7AB0'), a)).join('') + C(q[0], q[1], 1.5, '#FFD21A')).join(''));

  const pingG = (x, y, k) => P(x, y, k || 1, E(0, 1, 9, 2.4, '#12081E', op(.25)) + E(0, -13, 8, 13, '#1B1426') + E(0, -11, 5, 10, '#fff') + D('M-7 -18Q-12 -10 -9 -5M7 -18Q12 -10 9 -5', 0, '#1B1426', 3) + C(0, -26, 6, '#1B1426') + C(-2, -27, 1.5, '#fff') + C(2, -27, 1.5, '#fff') + D('M-2 -25H2L0 -21ZM-6 1h5M1 1h5', '#FFB52A', '#C97A0A', 1));
  const cityG = (x, y, k, n) => P(x, y, k || 1, Array.from({ length: n || 9 }, (_, i) => { const h = 22 + (i * 17) % 34; return edif(i * 27, 0, 24, h, ['#D8C8A8', '#C99A8A', '#A8B8CC', '#D9B45A'][i % 4]); }).join(''));

  const K = { OS, st, P, hu, detalla, textura, arbol, cerW, casW, edif, palma, nubW, nubeE, solV, mata, barcW, pezW, volW, ichu, avesG, pieG, floG, pingG, cityG };
  const cola = window.MCGeoCola || [];
  window.MCGeoCola = { push: f => f(K) };
  cola.forEach(f => f(K));
})();
