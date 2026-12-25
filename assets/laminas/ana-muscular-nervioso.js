/* Láminas de Anatomía · Tejido muscular (funciones, tipos, organización, sarcómera, contracción) y nervioso (neurona, neuroglía, impulso, sinapsis) (ver MCLamKit en assets/teoria-laminas.js) */
(function () {
  const { LAM, T, C, E, R, D, G, L, svg, recorta, euDefs, meCel, meF, meQ, meFl, meLa, meBri, meATP } = window.MCLamKit;
  const OS = '#0A0D20', NOCHE = '#1C1740', AZ = '#1CB0F6', AM = '#FFD21A', VE = '#7BE03A', ME = '#A33C6C', NU = '#3A1570', W = 200, H = 150;
  const st = (c, w) => ` stroke="${c || OS}" stroke-width="${w || 1.2}"`, f1 = n => +n.toFixed(1), lis = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const P = (x, y, k, h, g) => G(`translate(${x} ${y}) scale(${k})${g ? ` rotate(${g})` : ''}`, h);
  const giros = (n, f) => lis(n, i => f(i * 360 / n, i));
  const mueve = (h, v, t, b) => `<g>${h}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${t || 3}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  const mece = (h, a, x, y, t) => `<g>${h}<animateTransform attributeName="transform" type="rotate" values="${-a} ${x} ${y};${a} ${x} ${y};${-a} ${x} ${y}" dur="${t || 2}s" repeatCount="indefinite"/></g>`;
  // degradados propios
  const lin = (id, a, b, c) => `<linearGradient id="mn${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const rad = (id, a, b, c) => `<radialGradient id="mn${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const DF = '<defs>' + lin('mu', '#FF9C94', '#EE5A5A', '#A82436') + lin('mc', '#FF8E86', '#DC4650', '#961E32') + lin('ml', '#FFC4B4', '#F48C80', '#C9525A') + lin('ne', '#FFE79A', '#FFC94A', '#D9922A') + rad('nr', '#FFF0B8', '#FFD25C', '#DE9A2E') + lin('my', '#FFFFFF', '#E3ECFF', '#A9BCE8') + rad('as', '#C8F7D8', '#5FD08E', '#1F8A58') + rad('ol', '#D6EEFF', '#7CC2F7', '#2F78BE') + rad('mg', '#FFD9C2', '#FF9A6A', '#C9501E') + lin('ag', '#D8F1FF', '#9FD8F7', '#5CA9DC') + lin('ce', '#FFDDE8', '#FFBDD2', '#F491B4') + lin('ce2', '#FFD3B0', '#FFB98E', '#EE8F6E') + lin('co', '#FBE9D2', '#F6D7B2', '#EBBE92') + lin('tr', '#F6C98E', '#E3A35E', '#B87636') + rad('nu', '#C79BF2', '#8A4FD0', '#54239A') + rad('gr', '#FFFDF0', '#FFEFAE', '#EDC25A') + rad('ro', '#FF9AA2', '#E2384A', '#8E1022') + rad('az', '#CFEBFF', '#86C4F0', '#3F86C4') + rad('ma', '#EBD3FA', '#C79AEA', '#8E56C0') + rad('hu', '#FFF8E6', '#F0DDB2', '#CDAA6E') + rad('or', '#FFC9B8', '#EE8E7E', '#B24A48') + '</defs>';
  const u = id => `url(#mn${id})`;
  // núcleo con cromatina y nucléolo
  const nuc = (x, y, a, b, g) => G(`translate(${f1(x)} ${f1(y)})${g ? ` rotate(${g})` : ''}`, E(0, 0, a, b, u('nu'), st(NU, .8)) + (a > 3.4 ? lis(5, i => { const t = i * 1.9 + .6; return C(f1(a * .62 * Math.cos(t)), f1(b * .62 * Math.sin(t)), f1(Math.min(a, b) * .13), '#3F1778'); }) + C(f1(a * .1), f1(b * .1), f1(Math.min(a, b) * .24), '#2E0E5E') : '') + E(f1(-a * .3), f1(-b * .4), f1(a * .3), f1(b * .18), '#fff', ' fill-opacity=".55"'));
  const mit = (x, y, g, k) => P(x, y, k || 1, E(0, 0, 4.2, 2.1, '#FF9A4A', st('#8A3208', .7)) + D('M-2.600 -.9L-1.600 1L-.4 -1L.8 1L2 -1', 0, '#8A3208', .6), g || 0);
  // célula epitelial; ny = altura del núcleo (0 a 1), o = opciones
  const cep = (x, y, w, h, o) => { o = o || {}; const a = Math.min(w * .3, o.nr || 9), b = Math.min(h * .26, o.nb || o.nr || 9), ny = o.ny == null ? .62 : o.ny; return R(f1(x), f1(y), f1(w), f1(h), Math.min(3, w / 5), u(o.f || 'ce'), st(ME, 1)) + D(`M${f1(x + 1.700)} ${f1(y + h - 3)}V${f1(y + 3)}`, 0, '#fff', .8, ' stroke-opacity=".7"') + (h > 30 && w > 16 && !o.s ? mit(x + w * .3, y + h * (ny > .5 ? .24 : .82), 30, .8) + mit(x + w * .7, y + h * (ny > .5 ? .34 : .74), -40, .8) + D(`M${f1(x + w * .22)} ${f1(y + h * .9)}h${f1(w * .5)}`, 0, '#C85A8A', .7) : '') + nuc(x + w / 2, y + h * ny, a, b); };
  const plana = (x, y, w, h, f, nn) => D(`M${x} ${y + h / 2}C${x + w * .2} ${y + h * .3} ${x + w * .32} ${y} ${x + w / 2} ${y}S${x + w * .8} ${y + h * .3} ${x + w} ${y + h / 2}C${x + w * .8} ${y + h * .7} ${x + w * .68} ${y + h} ${x + w / 2} ${y + h}S${x + w * .2} ${y + h * .7} ${x} ${y + h / 2}Z`, u(f || 'ce'), ME, .9) + (nn ? '' : nuc(x + w / 2, y + h / 2, Math.min(w * .15, 7), h * .27));
  const mvi = (x, y, w, h) => { const n = Math.round(w / 2.6), d = lis(n, i => `M${f1(x + (i + .5) * w / n)} ${y}v${-(h || 7)}`); return D(d, 0, ME, 2.100) + D(d, 0, '#FFC2D8', 1.100); };
  const cil = (x, y, w, h) => { const n = Math.round(w / 4.4); return lis(n, i => { const q = f1(x + (i + .5) * w / n); return mece(D(`M${q} ${y}q-2.500 ${-(h || 12) / 2} 1.500 ${-(h || 12)}`, 0, '#2E7FA8', 1.300) + C(q, y, .9, '#1C4A6A'), 9, q, y, 1.1 + i % 3 * .14); }); };
  const est = (x, y, w, h) => { const n = Math.round(w / 6); return lis(n, i => { const q = f1(x + (i + .5) * w / n), a = h || 20; return D(`M${q} ${y}q-3 ${-a * .5} 1 ${-a}M${q} ${y - a * .35}q3 ${-a * .25} 4 ${-a * .5}`, 0, '#2E7A3A', 1.200); }); };
  const mbas = (y, w, x) => R(x || 0, y, w || W, 4, 0, '#FFD65A', st('#8A5A08', .7)) + D(`M${x || 0} ${y + 2}h${w || W}`, 0, '#B07A12', .8, ' stroke-dasharray="3 2"');
  const fibr = (x, y, k, g) => G(`translate(${x} ${y}) rotate(${g || 0}) scale(${k || 1})`, D('M-26 2C-17 -1 -12 -6 -3 -7C6 -8 13 -2 27 -5C17 1 13 6 3 7C-7 8 -15 4 -26 2Z', '#F79CB8', ME, 1.100) + nuc(0, 0, 7, 3.800));
  const cap = (x, y, r) => C(x, y, r, '#FFD6DA', st('#B02A3A', 1.500)) + C(x, y, r - 2, '#F9A9B2', st('#D85A6A', .6)) + [[-.3, -.25], [.32, .05], [-.1, .4]].map(p => E(f1(x + p[0] * r), f1(y + p[1] * r), f1(r * .27), f1(r * .22), u('ro'), st('#7A0C1C', .6))).join('');
  // conectivo de fondo con fibras finas
  const con = (y, h, w) => { w = w || W; return R(0, y, w, h, 0, u('co')) + lis(Math.ceil(h / 9), j => D(`M-4 ${y + 6 + j * 9}q${w / 8} ${j % 2 ? 6 : -6} ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4 + 8} 0`, 0, ['#E39A72', '#D9845E', '#EDB48E'][j % 3], j % 2 ? 1.100 : 1.900)); };
  const fon = (a, w, h) => R(0, 0, w || W, h || H, 0, a);
  const cel = (h, n, w, hh) => meCel(DF + h, w || W, hh || H, n);
  const claro = (x, y, t, z, c, a) => T(x, y, t, z, c || '#fff', a).replace('<text ', `<text data-papel="${c || '#fff'}" `);
  const pil = (x, y, t, z, c) => { z = z || 11; const w = f1(t.length * z * .58 + 12); return R(f1(x - w / 2), f1(y - z * .82), w, f1(z * 1.640), f1(z * .82), c || '#fff', st(OS, .9)) + T(x, f1(y + z * .36), t, z, '#120E22'); };
  const ojal = (x, y, r, h, f) => C(x, y, r + 1.500, OS) + C(x, y, r, f || '#F4F8FF') + P(x, y, r / 27, h) + C(x, y, r, 'none', st('#fff', 1.500));
  const f2 = (x, y, x2, y2, c, w) => meF(x, y, x2, y2, c || '#fff', w || 2.200);
  const rbc = (x, y, k, g) => P(x, y, k || 1, E(0, 0, 7, 5.200, u('ro'), st('#7A0C1C', .7)) + E(0, 0, 3.200, 2, '#8E1022', ' fill-opacity=".7"'), g || 0);

  // rótulo suelto alineado a la izquierda
  const izq = (x, y, t, z, c) => `<text x="${x}" y="${y}" font-size="${z || 13}" font-weight="800" fill="${c || '#fff'}">${t}</text>`;
  const MB = '#6E0F20', rayo = (x, y, k, g) => P(x, y, k || 1, D('M3 -14L-7 2H-1L-4 14L8 -4H2Z', AM, '#7A5208', 1.200), g || 0), glob = (x, y, r) => C(x, y, r, u('ro'), st('#7A0C1C', .7)), cab = (x, y, r) => C(x, y, r || 3.200, '#7BE03A', st('#1C4A10', .9));
  const hexa = (x, y, r, c) => D(`M${x - r} ${y}L${x - r / 2} ${y - r * .87}H${x + r / 2}L${x + r} ${y}L${x + r / 2} ${y + r * .87}H${x - r / 2}Z`, c || '#FFD65A', '#8A5A08', .9);
  // fibra estriada horizontal: bandas A oscuras, I claras con su línea Z
  const estri = (x, y, w, h, o) => { o = o || {}; const p = o.p || 7, q0 = o.r > 9 ? Math.ceil(o.r * .45 / p) : 0, n = Math.floor(w / p) - q0 * 2; return R(x, y, w, h, o.r == null ? 3 : o.r, u(o.f || 'mu'), st(MB, 1)) + D(lis(n, i => `M${f1(x + (q0 + i + .5) * p)} ${y + 1}V${y + h - 1}`), 0, '#8E1F30', p * .46, ' stroke-opacity=".55" stroke-linecap="butt"') + D(lis(n, i => `M${f1(x + (q0 + i + 1) * p)} ${y + 1}V${y + h - 1}`), 0, '#5A0F1C', .6, ' stroke-opacity=".7"') + D(`M${x + 2} ${f1(y + h * .22)}H${x + w - 2}`, 0, '#fff', h * .07, ' stroke-opacity=".45"'); };
  // vientre muscular con tendones, horizontal y centrado
  const vien = (l, g, o) => { o = o || {}; const a = l / 2, t = o.t || 16; return D(`M${-a - t} -4L${-a + 4} -7V7L${-a - t} 4ZM${a + t} -4L${a - 4} -7V7L${a + t} 4Z`, '#EAF0FF', '#6B7694', 1.200) + D(`M${-a} 0C${-a * .7} ${-g} ${a * .7} ${-g} ${a} 0C${a * .7} ${g} ${-a * .7} ${g} ${-a} 0Z`, u('mu'), MB, 1.500) + D([-.62, -.3, 0, .3, .62].map(q => `M${f1(-a * .86)} ${f1(q * g * .3)}C${f1(-a * .5)} ${f1(q * g * .98)} ${f1(a * .5)} ${f1(q * g * .98)} ${f1(a * .86)} ${f1(q * g * .3)}`).join(''), 0, '#8E1F30', 1.100, ' stroke-opacity=".7"') + D(`M${f1(-a * .55)} ${f1(-g * .5)}C${f1(-a * .2)} ${f1(-g * .66)} ${f1(a * .1)} ${f1(-g * .66)} ${f1(a * .35)} ${f1(-g * .6)}`, 0, '#FFD3CE', 2.200, ' stroke-opacity=".8"'); };
  const hueso = (l, k) => G(`scale(${k || 1})`, D(`M${-l / 2} -5H${l / 2}C${l / 2 + 2} -13 ${l / 2 + 13} -12 ${l / 2 + 11} -3C${l / 2 + 15} 4 ${l / 2 + 8} 13 ${l / 2} 5H${-l / 2}C${-l / 2 - 8} 13 ${-l / 2 - 15} 4 ${-l / 2 - 11} -3C${-l / 2 - 13} -12 ${-l / 2 - 2} -13 ${-l / 2} -5Z`, u('hu'), '#7A5A30', 1.300) + D(`M${-l / 2 + 4} -2H${l / 2 - 4}`, 0, '#fff', 1.400, ' stroke-opacity=".8"'));
  const pilz = (x, y, t, c) => pil(x, y, t, 11, c);

  // ---- 1 Funciones y propiedades
  LAM.funmus = function (N, _h, k) {
    const piel = ['#F7C9A6', '#8A4A24'];
    return cel([
      () => fon('#E6F3FF') + D('M0 128H200V150H0Z', '#BFD9A8') + D('M34 126C20 90 30 52 58 40C70 36 82 44 80 58L74 88C104 92 128 82 142 58C146 50 160 52 160 62C158 92 132 118 96 122C72 126 60 126 54 128Z', piel[0], piel[1], 1.600) + G('translate(58 78) rotate(-74)', hueso(44, .8)) + G('translate(112 100) rotate(-32)', hueso(58, .8)) + G('translate(86 72) rotate(-22)', vien(52, 26, { t: 12 })) + C(156, 48, 12, piel[0], st(piel[1], 1.500)) + D('M146 42q10 -6 20 2M147 48q9 -4 18 2', 0, piel[1], 1.200) + G('translate(158 34) rotate(-12)', R(-24, -4, 48, 8, 3, '#7A869C', st('#25324A', 1.200)) + R(-32, -14, 12, 28, 3, '#3F4C66', st('#141C2C', 1.200)) + R(20, -14, 12, 28, 3, '#3F4C66', st('#141C2C', 1.200))) + meQ('M182 106C194 84 192 66 182 56', 180, 53, 235, '#C2185B', 2.600),
      () => fon('#FFF3DC') + D('M0 134H200V150H0Z', '#D9C3A0') + D('M100 14V134', 0, '#C2185B', 1.600, ' stroke-dasharray="5 4"') + C(100, 26, 12, '#F7C9A6', st('#8A4A24', 1.500)) + D('M94 36H106L112 46C118 60 114 76 112 88L110 134H98L96 92L90 134H82L86 80C82 62 84 50 94 42Z', '#F7C9A6', '#8A4A24', 1.500) + D('M96 44C90 56 92 66 95 78M104 44C110 56 108 66 106 78', 0, MB, 6.600) + D('M96 44C90 56 92 66 95 78M104 44C110 56 108 66 106 78', 0, '#EE5A5A', 4.600) + D('M91 88L88 124M106 90L104 124', 0, MB, 6.400) + D('M91 88L88 124M106 90L104 124', 0, '#EE5A5A', 4.400) + lis(6, i => E(100, 48 + i * 6, 3.200, 2, '#FFF8E6', st('#7A5A30', .8))) + G('translate(42 82)', D('M-22 0H22M0 -20V26M-12 26H12', 0, '#6B7694', 3) + D('M-22 0L-30 16H-14ZM22 0L14 16H30Z', '#EAF0FF', '#6B7694', 1.400)) + pilz(158, 58, 'tono'),
      () => fon('#E4EEFA') + [[18, 22], [48, 12], [176, 20], [186, 60], [12, 70], [150, 12]].map((p, i) => mueve(D('M0 -5V5M-4.500 -2.500L4.500 2.500M-4.500 2.500L4.500 -2.500', 0, '#7FA8D8', 1.200).replace('<path', `<path transform="translate(${p[0]} ${p[1]})"`), '0 -4;0 8;0 -4', 4, i * .5)).join('') + mueve(G('translate(88 92)', vien(116, 34, { t: 20 })), '-1 0;1 0;-1 0', .3) + [56, 88, 120].map((x, i) => mueve(D(`M${x} 60q7 -8 0 -15t0 -15`, 0, '#FF5A3A', 3), '0 3;0 -4;0 3', 1.800, i * .3)).join('') + G('translate(174 88)', R(-7, -42, 14, 62, 7, '#fff', st('#25324A', 1.400)) + C(0, 26, 12, u('ro'), st('#25324A', 1.400)) + R(-3, -18, 6, 38, 3, '#E2384A') + lis(4, i => D(`M7 ${-32 + i * 11}h5`, 0, '#25324A', 1.300))) + pilz(70, 138, 'calor corporal', '#FFD9C2'),
      () => fon('#FBE6E0') + estri(-6, -8, 218, 84, { p: 14, r: 0 }) + estri(-6, 76, 218, 84, { p: 14, r: 0 }) + lis(8, j => D(`M-6 ${8 + j * 19}H206`, 0, '#FFC6BE', 3.400)) + [[36, 48], [92, 92], [150, 52], [58, 106], [168, 104]].map(p => lis(12, i => { const q = 3.600 * Math.sqrt(i + .4), t = i * 2.400; return hexa(f1(p[0] + q * Math.cos(t)), f1(p[1] + q * Math.sin(t)), 3); })).join('') + [[110, 40], [28, 82], [130, 114]].map(p => mit(p[0], p[1], 0, 2.400)).join('') + pilz(100, 74, 'glucógeno', '#FFE9A0')
    ][k](), N[k]);
  };
  LAM.funmus.rejilla = 4;
  LAM.promus = function (N, _h, k) {
    const ner = D('M-6 26C30 22 48 34 64 58', 0, '#7A5A08', 6) + D('M-6 26C30 22 48 34 64 58', 0, '#FFD25C', 3.800) + D('M64 58l-8 10M64 58l4 12M64 58l14 6', 0, '#7A5A08', 4) + D('M64 58l-8 10M64 58l4 12M64 58l14 6', 0, '#FFD25C', 2.200);
    return cel([
      () => fon('#2A1F4E') + G('translate(108 92)', vien(136, 38)) + ner + meFl('M-6 26C30 22 48 34 64 58', meBri('#fff'), 1.500) + rayo(34, 48, 1.300) + rayo(120, 38, 1.700, 10) + [96, 142].map(x => rayo(x, 58, .8)).join(''),
      () => fon('#2A1F4E') + D('M22 40C50 14 150 14 178 40', 0, '#fff', 1.300, ' stroke-dasharray="4 4" stroke-opacity=".6"') + G('translate(100 82)', vien(100, 44, { t: 28 })) + f2(10, 130, 54, 130, '#7BE03A', 3) + f2(190, 130, 146, 130, '#7BE03A', 3) + pilz(100, 130, 'se acorta', '#D8F7C8'),
      () => fon('#2A1F4E') + G('translate(100 44)', vien(150, 22, { t: 14 })) + G('translate(100 112)', vien(104, 42, { t: 20 })) + f2(100, 60, 100, 80, '#7BE03A', 3) + f2(30, 44, 6, 44, '#fff', 2.200) + f2(170, 44, 194, 44, '#fff', 2.200) + T(100, 20, 'estirado', 12, '#fff') + T(42, 144, 'vuelve', 12, '#fff'),
      () => fon('#2A1F4E') + G('translate(100 78)', vien(130, 38)) + [[62, 72], [100, 90], [134, 74], [84, 62], [118, 62]].map((p, i) => meLa(p[0], p[1], C(0, 0, 6, AM, ' fill-opacity=".55"') + C(0, 0, 2.800, '#FFF3B0'), .8 + i * .15)).join('') + pilz(100, 128, 'algo contraído en reposo') + D('M152 14c8 0 0 10 8 10M166 8c12 0 0 14 12 14', 0, '#C9D6FF', 2)
    ][k](), N[k]);
  };
  LAM.promus.rejilla = 4;

  // ---- 2 Los tipos de músculo
  LAM.tipmus = function (N, _h, k) {
    const huso = (x, y, l, i) => D(`M${x - l} ${y}C${x - l * .5} ${y - 11} ${x + l * .5} ${y - 11} ${x + l} ${y}C${x + l * .5} ${y + 11} ${x - l * .5} ${y + 11} ${x - l} ${y}Z`, u('ml'), '#8E2F3A', 1.100) + D(`M${x - l * .7} ${y - 3}C${x - l * .3} ${y - 6} ${x + l * .3} ${y - 6} ${x + l * .7} ${y - 3}M${x - l * .7} ${y + 4}C${x - l * .3} ${y + 7} ${x + l * .3} ${y + 7} ${x + l * .7} ${y + 4}`, 0, '#C9525A', .8, ' stroke-opacity=".8"') + nuc(x, y, 11, 3.800);
    const card = (d, w) => D(d, 0, MB, w + 2) + D(d, 0, '#E8606A', w), disc = (x, y, g) => G(`translate(${x} ${y}) rotate(${g || 0})`, D('M0 -14V-7H5V0H0V7H5V14', 0, '#1A0A30', 3.400) + D('M0 -14V-7H5V0H0V7H5V14', 0, '#E3CBFF', 1.300));
    const est = lis(34, i => D(`M${i * 6.2} -4V156`, 0, '#7A1628', 2, ' stroke-opacity=".3"'));
    return cel([
      () => con(0, H) + lis(7, j => lis(4, i => huso(i * 74 - 12 + (j % 2) * 37, 8 + j * 22.500, 44, i))) + ojal(172, 28, 24, D('M-8 -22V-10C-20 -4 -20 18 -2 20C14 22 22 8 18 -4C16 -12 4 -8 0 -10V-22Z', u('or'), '#7A2A30', 1.500) + D('M-10 2C-8 12 2 14 10 8', 0, '#FFE3DC', 1.600)),
      () => con(0, H) + [6, 54, 102].map((y, j) => estri(-6, y, 212, 41, { p: 6.4, r: 0 }) + lis(4, i => nuc(20 + i * 52 + j * 13 % 40, i % 2 ? y + 3.500 : y + 37.500, 9, 3))).join('') + cap(58, 50.500, 5) + cap(138, 99, 5) + ojal(172, 28, 24, G('rotate(-50)', hueso(30, .8)) + G('translate(5 5) rotate(-50)', vien(24, 15, { t: 6 }))),
      () => con(0, H) + card('M-10 24H70C86 24 92 50 108 50H210M-10 78H50C70 78 76 104 94 104H210M108 50C96 50 92 78 72 78M150 50C166 50 160 14 184 14H210M-10 130H60C74 130 80 104 94 104M150 104C164 104 166 140 184 140H210', 25) + `<g style="mix-blend-mode:multiply">${est}</g>` + D('M-10 18H66M-10 72H48M112 44H146M98 98H150', 0, '#FFC3BC', 1.800, ' stroke-opacity=".7"') + disc(40, 24) + disc(128, 50) + disc(30, 78) + disc(120, 104) + disc(176, 104) + disc(38, 130) + disc(184, 50) + [[18, 24], [60, 26], [98, 47], [156, 50], [10, 78], [50, 78], [90, 103], [148, 104], [16, 130], [188, 104]].map(p => nuc(p[0], p[1], 7, 4.600)).join('') + ojal(172, 28, 24, G('translate(0 -2) scale(.72)', D('M-8 -20C-10 -34 0 -36 4 -34M4 -22C4 -34 14 -36 18 -32', 0, '#5A0C18', 9) + D('M-8 -20C-10 -34 0 -36 4 -34', 0, '#5A8AF0', 6) + D('M4 -22C4 -34 14 -36 18 -32', 0, '#E2384A', 6) + D('M0 34C-26 16 -36 -2 -30 -18C-24 -32 -6 -30 0 -16C8 -30 26 -30 30 -14C34 4 20 20 0 34Z', '#D8404E', '#5A0C18', 2) + D('M2 -14C-4 2 6 12 2 28M-1 0C-10 4 -14 8 -16 14', 0, '#FFD65A', 1.800)))
    ][[1, 2, 0][k]](), N[k]);
  };
  LAM.tipmus.rejilla = 3;

  // ---- 3 Músculo esquelético: del músculo a la sarcómera
  const sarco = (x, y, w, h, c, o) => {
    o = o || {}; const za = c * w * .115, x0 = x + za, x1 = x + w - za, m = x + w / 2, mi = w * .25, ac = w * .385, f = [.1, .366, .633, .9].map(q => f1(y + q * h)), g = [.233, .5, .766].map(q => f1(y + q * h)), n = Math.round(ac / 7);
    const act = (a, d) => f.map(q => D(`M${a} ${q}h${f1(d * ac)}`, 0, '#0E3A66', 6.400) + D(`M${a} ${q}h${f1(d * ac)}`, 0, '#4AB8F2', 4.600) + lis(n, i => C(f1(a + d * (i + .6) * ac / n), q + (i % 2 ? 1 : -1), 2.300, '#9BE0FF', st('#0E3A66', .6)))).join('');
    const mio = g.map(q => D(`M${f1(m - mi)} ${q}H${f1(m + mi)}`, 0, '#6E0F20', 8.600) + D(`M${f1(m - mi)} ${q}H${f1(m + mi)}`, 0, '#F2606A', 6.200) + D(`M${f1(m - mi)} ${q - 1.500}H${f1(m + mi)}`, 0, '#FFC3BC', 1.400) + lis(6, i => [-1, 1].map(d => [-1, 1].map(e => { const z = m + d * (mi - 3 - i * mi / 8.5); return D(`M${f1(z)} ${q}l${d * 5} ${f1(e * h * .075)}`, 0, '#6E0F20', 2.200) + E(f1(z + d * 6), f1(q + e * h * .085), 3.200, 2.200, '#FF8A8A', st('#6E0F20', .8)); }).join('')).join(''))).join('');
    const z = q => { const d = `M${q} ${y - 3}` + lis(8, i => `L${f1(q + (i % 2 ? 4 : -4))} ${f1(y - 3 + (i + .5) * (h + 6) / 8)}`) + `L${q} ${y + h + 3}`; return D(d, 0, OS, 6.500) + D(d, 0, AM, 4); };
    return o.p === 'i' ? act(x0, 1) + z(f1(x0)) : o.p === 'd' ? act(x1, -1) + z(f1(x1)) : (o.p ? '' : act(x0, 1) + act(x1, -1)) + D(`M${m} ${y}V${y + h}`, 0, '#C98BFF', 2.400) + mio + (o.p ? '' : z(f1(x0)) + z(f1(x1)));
  };
  LAM.orgmus = function (N) {
    const alt = 640, w = 440; let s = DF + R(0, 0, w, alt, 14, '#1B1840'); const guia = d => D(d, 0, '#fff', 1.200, ' stroke-dasharray="4 4" stroke-opacity=".75"');
    const corte = (x, y, rx, ry, n, r, c1, o) => E(x, y, rx, ry, '#FFE3D6', st(MB, 2)) + lis(n, i => { const q = i ? 1 : 0, a = (i - 1) * 2 * Math.PI / (n - 1); return E(f1(x + q * rx * .6 * Math.cos(a)), f1(y + q * ry * .62 * Math.sin(a)), f1(rx * r), f1(ry * r), c1, st(o || MB, 1)) + (rx > 26 ? lis(6, j => E(f1(x + q * rx * .6 * Math.cos(a) + rx * r * .55 * Math.cos(j * 1.050)), f1(y + q * ry * .62 * Math.sin(a) + ry * r * .55 * Math.sin(j * 1.050)), rx * .055, ry * .05, '#B8283C')) : ''); });
    // hueso y tendón
    s += D('M-10 30C14 18 34 22 52 34C60 44 60 60 52 72C36 84 12 84 -10 76Z', u('hu'), '#7A5A30', 1.800) + D('M44 40C76 42 100 36 132 28V78C100 70 76 66 46 64Z', '#EAF0FF', '#6B7694', 1.600) + D('M56 46L128 38M58 52H130M58 58L128 68', 0, '#9AA8C8', 1.200);
    // músculo
    s += D('M126 28C176 -2 270 -4 330 14C340 30 340 78 330 94C270 112 176 108 126 80C120 64 120 44 126 28Z', u('mu'), MB, 2) + D('M132 40C190 16 270 12 326 24M130 54H328M132 68C190 92 270 96 326 84', 0, '#8E1F30', 1.400) + D('M150 30C200 12 260 8 312 16', 0, '#FFD3CE', 3, ' stroke-opacity=".7"') + D('M126 28C176 -2 270 -4 330 14', 0, '#F3E3C8', 3) + corte(332, 54, 24, 41, 7, .27, '#EE5A5A');
    s += guia('M326 38L176 142M346 70L390 150');
    // fascículo
    s += R(96, 140, 292, 80, 22, u('mu'), st(MB, 2)) + [152, 166, 180, 194, 208].map(y => D(`M104 ${y}H372`, 0, '#8E1F30', 1.600)).join('') + D('M112 146H366', 0, '#FFD3CE', 2.600, ' stroke-opacity=".7"') + D('M108 226C180 232 280 222 360 230', 0, '#E2384A', 3.400) + D('M108 232C180 238 280 228 360 236', 0, '#5A8AF0', 3.400) + corte(384, 180, 23, 40, 8, .25, '#F58A84') + guia('M378 168L300 262M398 196L408 268');
    // fibra
    s += estri(62, 262, 338, 74, { p: 9, r: 26 }) + [[110, 267], [210, 332], [300, 267]].map(p => nuc(p[0], p[1], 15, 5)).join('') + corte(392, 299, 20, 37, 10, .19, '#FFB3A8') + guia('M388 288L330 382M404 312L420 392');
    // miofibrilla
    s += R(30, 384, 396, 38, 17, '#FFCBC2', st(MB, 1.800)) + lis(6, i => R(52 + i * 64, 385.500, 32, 35, 1.500, '#B8283C') + R(65 + i * 64, 385.500, 6, 35, 0, '#E8707A') + D(`M${36 + i * 64} 385V421`, 0, OS, 2)) + D('M44 391H414', 0, '#fff', 2.400, ' stroke-opacity=".5"') + guia('M164 424L52 474M228 424L390 474');
    // sarcómera
    s += R(24, 462, 392, 128, 12, '#120F30', st('#5A4A9A', 1.600)) + sarco(48, 480, 344, 92, 0);
    return recorta(svg(s + L(N, 0, 76, 110, 88, 54) + L(N, 1, 246, 122, 246, 88) + L(N, 2, 62, 244, 118, 196) + L(N, 3, 70, 352, 96, 316) + L(N, 4, 344, 440, 320, 412) + L(N, 5, 214, 612, 214, 560), alt, 'Organización del músculo esquelético'));
  };
  LAM.fibmus = function (N) {
    const alt = 500; let s = DF + R(0, 0, 440, alt, 14, '#1B1840'); const Y = [128, 196, 264, 332];
    // interior de la fibra
    s += D('M34 96H372C392 96 400 160 400 236S392 376 372 376H34C16 376 10 310 10 236S16 96 34 96Z', '#FBD2C2', MB, 2.400);
    s += lis(34, i => hexa(20 + (i * 97) % 350, 110 + (i * 53) % 262, 3, '#FFE08A'));
    s += Y.map((y, j) => { const x1 = 430 - j % 2 * 14; return R(18, y - 25, x1 - 18, 50, 6, '#FFC0B6', st(MB, 1.600)) + lis(5, i => R(36 + i * 74, y - 24, 38, 48, 1, '#C23A4A') + R(51 + i * 74, y - 24, 8, 48, 0, '#EE8A8E')) + lis(6, i => D(`M${18 + i * 74} ${y - 24}V${y + 24}`, 0, OS, 1.800)) + D(`M20 ${y - 16}H${x1 - 6}`, 0, '#fff', 3, ' stroke-opacity=".45"') + E(x1, y, 9, 25, '#FFD9D0', st(MB, 1.600)) + lis(9, i => C(f1(x1 + (i % 3 - 1) * 4.600), f1(y - 14 + Math.floor(i / 3) * 14), 2.200, i % 2 ? '#4AB8F2' : '#C23A4A')); }).join('');
    // retículo sarcoplásmico y túbulos T sobre las miofibrillas
    const red = (x, y) => D(`M${x} ${y - 25}V${y + 25}M${x + 40} ${y - 25}V${y + 25}M${x} ${y - 14}C${x + 12} ${y - 22} ${x + 28} ${y - 6} ${x + 40} ${y - 14}M${x} ${y}C${x + 12} ${y - 8} ${x + 28} ${y + 8} ${x + 40} ${y}M${x} ${y + 14}C${x + 12} ${y + 6} ${x + 28} ${y + 22} ${x + 40} ${y + 14}M${x + 20} ${y - 15}V${y + 15}`, 0, '#1C4A7A', 6) + D(`M${x} ${y - 25}V${y + 25}M${x + 40} ${y - 25}V${y + 25}M${x} ${y - 14}C${x + 12} ${y - 22} ${x + 28} ${y - 6} ${x + 40} ${y - 14}M${x} ${y}C${x + 12} ${y - 8} ${x + 28} ${y + 8} ${x + 40} ${y}M${x} ${y + 14}C${x + 12} ${y + 6} ${x + 28} ${y + 22} ${x + 40} ${y + 14}M${x + 20} ${y - 15}V${y + 15}`, 0, '#86C4F0', 3.800);
    s += Y.map((y, j) => j === 3 ? '' : red(114, y) + red(172, y) + red(230, y)).join('') + [104, 163, 221, 279].map(x => D(`M${x} 88V304`, 0, '#7A5208', 7.400) + D(`M${x} 88V304`, 0, AM, 4.800)).join('');
    s += [[56, 162], [330, 162], [348, 230], [60, 298], [140, 298], [250, 298], [330, 298]].map((p, i) => E(p[0], p[1], 19, 8, u('mg'), st('#8A3208', 1.300)) + D(`M${p[0] - 13} ${p[1]}l4 -4l4 8l5 -8l5 8l5 -8l3 4`, 0, '#8A3208', 1.200)).join('');
    // sarcolema levantado
    s += D('M34 96C24 96 14 130 11 180V92C14 76 22 70 34 70H372C380 70 388 74 392 86L398 120C392 100 382 96 372 96Z', '#F2A08E', MB, 2) + D('M40 77H366', 0, '#FFE3DA', 3, ' stroke-opacity=".8"') + [104, 163, 221, 279].map(x => E(x, 84, 7, 5, OS, st(AM, 1.800))).join('') + D('M34 376C24 376 14 340 11 292V384C14 398 22 402 34 402H372C382 402 392 396 396 380L399 330C394 366 384 376 372 376Z', '#F2A08E', MB, 2) + nuc(330, 84, 20, 8) + nuc(90, 390, 20, 8);
    return recorta(svg(s + L(N, 0, 68, 38, 52, 82) + L(N, 1, 196, 38, 163, 92) + L(N, 2, 336, 38, 260, 132) + L(N, 3, 76, 440, 60, 300) + L(N, 4, 214, 440, 200, 336) + L(N, 5, 356, 440, 374, 366), alt, 'Interior de la fibra muscular'));
  };
  const cota = (a, b, y, t, c) => D(`M${f1(a)} ${y}H${f1(b)}M${f1(a)} ${y - 4}V${y + 4}M${f1(b)} ${y - 4}V${y + 4}`, 0, c, 2) + pil((a + b) / 2, y, t, 11.500, c);
  LAM.sarcodet = function (N) {
    const alt = 344, x = 38, w = 364, m = x + w / 2, mi = w * .25, ac = w * .385; let s = DF + R(0, 0, 440, alt, 14, '#1B1840') + R(x + w / 2 - mi, 84, mi * 2, 150, 0, '#C23A4A', ' fill-opacity=".22"') + R(x + ac, 84, w - 2 * ac, 150, 0, '#fff', ' fill-opacity=".1"');
    s += D(`M-10 112H${x}M-10 144H${x}M-10 176H${x}M-10 208H${x}M${x + w} 112H450M${x + w} 144H450M${x + w} 176H450M${x + w} 208H450`, 0, '#4AB8F2', 4) + sarco(x, 100, w, 120, 0);
    s += cota(x, m - mi, 252, 'banda I', '#9BE0FF') + cota(m - mi, m + mi, 252, 'banda A', '#FF9A9A') + cota(m + mi, x + w, 252, 'banda I', '#9BE0FF') + cota(x + ac, x + w - ac, 78, 'banda H', '#E3CBFF') + cota(x, x + w, 280, 'sarcómera', '#FFE08A');
    return recorta(svg(s + L(N, 0, 60, 38, 38, 104) + L(N, 1, 360, 38, 330, 112) + L(N, 2, 200, 38, 138, 131) + L(N, 3, 340, 318, m, 214), alt, 'La sarcómera'));
  };

  // ---- 4 Contracción
  LAM.sarcocon = function (N, _h, k) {
    const w = 360, h = 190, x = 34, W1 = 292, d = W1 * .115, m = x + W1 / 2, mi = W1 * .25, ac = W1 * .385, y = 46, al = 92;
    if (!k) return cel(fon('#1B1840', w, h) + sarco(x, y, W1, al, 0) + cota(x, m - mi, 162, 'banda I', '#9BE0FF') + cota(m - mi, m + mi, 162, 'banda A', '#FF9A9A') + cota(m + mi, x + W1, 162, 'banda I', '#9BE0FF') + cota(x + ac, x + W1 - ac, 24, 'banda H', '#E3CBFF'), N[k], w, h);
    // empieza contraída (así sale también en el PDF), se relaja y se vuelve a contraer; la miosina no se mueve
    const t = ' dur="7s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.3;.48;.74;.94;1" keySplines="0 0 1 1;.4 0 .3 1;0 0 1 1;.4 0 .3 1;0 0 1 1"', va = (a, b) => ` values="${f1(a)};${f1(a)};${f1(b)};${f1(b)};${f1(a)};${f1(a)}"${t}/>`, an = (q, a, b) => `<animate attributeName="${q}"` + va(a, b);
    const mv = (g, q) => `<g transform="translate(${f1(q)} 0)">${g}<animateTransform attributeName="transform" type="translate" values="${f1(q)} 0;${f1(q)} 0;0 0;0 0;${f1(q)} 0;${f1(q)} 0"${t}/></g>`, ve = (g, vs, ks) => `<g opacity="${vs[0]}">${g}<animate attributeName="opacity" values="${vs}" keyTimes="${ks}" dur="7s" repeatCount="indefinite"/></g>`;
    const bI = (a, b, q, r) => `<line x1="${f1(a + q)}" x2="${f1(b + r)}" y1="162" y2="162" stroke="#9BE0FF" stroke-width="2">${an('x1', a + q, a)}${an('x2', b + r, b)}</line>` + mv(D(`M${f1(q ? a : b)} 158V166`, 0, '#9BE0FF', 2), q || r) + mv(pil((a + b) / 2, 162, 'I', 11.500, '#9BE0FF'), (q + r) / 2);
    return cel(fon('#1B1840', w, h) + mv(sarco(x, y, W1, al, 0, { p: 'i' }), d) + mv(sarco(x, y, W1, al, 0, { p: 'd' }), -d) + sarco(x, y, W1, al, 0, { p: 'c' })
      + bI(x, m - mi, d, 0) + bI(m + mi, x + W1, 0, -d) + cota(m - mi, m + mi, 162, 'banda A', '#FF9A9A')
      + ve(pil(m, 24, 'desaparece la banda H', 12, '#E3CBFF') + f2(2, 92, 38, 92, '#7BE03A', 4) + f2(358, 92, 322, 92, '#7BE03A', 4), '1;1;0;0;1;1', '0;.3;.35;.9;.94;1') + ve(cota(x + ac, x + W1 - ac, 24, 'banda H', '#E3CBFF'), '0;0;1;1;0;0', '0;.38;.44;.76;.82;1'), N[k], w, h);
  };
  LAM.sarcocon.rejilla = 2;
  LAM.acopmus = function (N, _h, k) {
    const mem = '#F2A08E', actx = (y, ab) => lis(17, i => C(i * 13 - 4, y + (i % 2 ? 3 : -3), 8, '#7FD0F7', st('#0E3A66', 1)) + (i % 2 ? C(i * 13 - 4, y - 5, 2.200, '#0E3A66') : '')) + D(`M-6 ${y - (ab ? 15 : 7)}C30 ${y - (ab ? 21 : 13)} 60 ${y - (ab ? 9 : 1)} 100 ${y - (ab ? 15 : 7)}S170 ${y - (ab ? 21 : 13)} 206 ${y - (ab ? 15 : 7)}`, 0, '#7A1F6E', 5) + D(`M-6 ${y - (ab ? 15 : 7)}C30 ${y - (ab ? 21 : 13)} 60 ${y - (ab ? 9 : 1)} 100 ${y - (ab ? 15 : 7)}S170 ${y - (ab ? 21 : 13)} 206 ${y - (ab ? 15 : 7)}`, 0, '#F08AE0', 3);
    const trop = (x, y) => C(x - 6, y, 7, '#FFC24A', st('#7A4A08', 1.100)) + C(x + 6, y, 7, '#FFD98A', st('#7A4A08', 1.100)) + C(x, y - 8, 6.500, '#FFA22E', st('#7A4A08', 1.100)), mio = (y, g, xs) => D(`M-6 ${y}H206`, 0, '#6E0F20', 16) + D(`M-6 ${y}H206`, 0, '#F2606A', 13) + D(`M-6 ${y - 3}H206`, 0, '#FFC3BC', 2.400) + xs.map(x => G(`translate(${x} ${y - 6}) rotate(${g})`, D('M0 0V-26', 0, '#6E0F20', 7) + D('M0 0V-26', 0, '#F2606A', 4.600) + E(-4, -31, 7, 9.500, '#FF8A8A', st('#6E0F20', 1.200)) + E(5, -31, 7, 9.500, '#FF9E9E', st('#6E0F20', 1.200)))).join('');
    const cis = (x, y, w, h) => R(x, y, w, h, 14, '#A9DAF8', st('#1C4A7A', 1.600)) + R(x + 4, y + 4, w - 8, 5, 3, '#fff', ' fill-opacity=".6"');
    return cel([
      () => fon('#231C4E') + D('M-4 108C30 104 50 112 62 100C74 88 84 108 100 108C116 108 124 88 138 100C150 112 170 104 204 108V154H-4Z', mem, MB, 1.800) + D('M66 -6H134V26C160 40 168 66 146 82C128 92 72 92 54 82C32 66 40 40 66 26Z', u('ne'), '#7A4A08', 1.800) + mit(74, 40, 20, 2.600) + [[60, 62], [82, 66], [104, 58], [126, 66], [140, 54], [104, 76]].map(p => C(p[0], p[1], 8, '#F0F8FF', st('#1C6A8A', 1.200)) + lis(4, i => C(p[0] + (i % 2 ? 2.500 : -2.500), p[1] + (i > 1 ? 2.500 : -2.500), 1.500, '#E2384A'))).join('') + lis(9, i => mueve(C(62 + i * 9.500, 93 + i % 3 * 3, 1.900, '#E2384A', st('#5A0C18', .6)), '0 -4;0 6;0 -4', 1.800, i * .2)) + [58, 78, 122, 142].map(x => R(x - 5, 98, 4, 14, 2, '#8A5AD0', st(OS, .9)) + R(x + 1, 98, 4, 14, 2, '#8A5AD0', st(OS, .9))).join('') + pilz(100, 136, 'fibra muscular', '#FFE3DA'),
      () => fon(mem) + R(0, 0, 200, 34, 0, '#231C4E') + D('M-6 34H78C86 34 88 40 88 48V140C88 150 112 150 112 140V48C112 40 114 34 122 34H206', '#231C4E', MB, 3) + R(0, 0, 200, 33, 0, '#231C4E') + D('M4 42H74C80 42 80 46 80 52V142M196 42H126C120 42 120 46 120 52V142', 0, AM, 2.600, ' stroke-dasharray="7 5"') + meFl('M4 42H74C80 42 80 46 80 52V142', meBri('#fff'), 1.600) + meFl('M196 42H126C120 42 120 46 120 52V142', meBri('#fff'), 1.600) + rayo(24, 20, 1.100) + rayo(176, 20, 1.100) + f2(100, 60, 100, 118, '#7BE03A', 3) + pilz(40, 72, 'sarcolema') + pilz(158, 100, 'túbulo T'),
      () => fon('#FBD2C2') + R(88, -6, 24, 162, 0, '#231C4E', st(MB, 2)) + cis(8, 14, 74, 88) + cis(118, 14, 74, 88) + lis(10, i => cab(22 + i % 4 * 15, 32 + Math.floor(i / 4) * 20, 4.600) + cab(133 + i % 4 * 15, 32 + Math.floor(i / 4) * 20, 4.600)) + [[34, 0], [60, .5], [142, .3], [168, .8]].map(p => meFl(`M${p[0]} 84V142`, cab(0, 0, 4.600), 1.600, p[1])).join('') + f2(46, 98, 46, 126, '#2E7A12', 3) + f2(154, 98, 154, 126, '#2E7A12', 3) + cab(26, 132, 4.600) + cab(68, 136, 4.600) + cab(134, 136, 4.600) + cab(176, 130, 4.600) + meFl('M100 0V150', meBri(AM), 1.200) + pilz(100, 138, 'Ca²⁺ ', '#D8F7C8'),
      () => fon('#FBD2C2') + actx(96, 1) + trop(52, 76) + trop(144, 76) + cab(52, 60, 5) + cab(144, 60, 5) + [[16, 14], [98, 16], [186, 18]].map((p, i) => mueve(cab(p[0], p[1], 5), '0 0;4 12;0 0', 2.400, i * .5)).join('') + f2(98, 60, 98, 78, '#7A1F6E', 2.600) + pilz(56, 36, 'troponina', '#FFE3A8') + pilz(146, 42, 'Ca²⁺ ', '#D8F7C8') + pilz(100, 130, 'actina libre', '#CDEBFF'),
      () => fon('#FBD2C2') + actx(62, 1) + mio(122, 24, [34, 92, 150]) + f2(150, 24, 60, 24, '#C2185B', 3.600) + P(184, 98, .95, C(0, 0, 13, AM, st('#7A5208', 1.300)) + T(0, 4, 'ATP', 10.500, OS)) + pilz(28, 40, 'actina', '#CDEBFF') + pilz(100, 141, 'miosina', '#FFD3D3'),
      () => fon('#FBD2C2') + cis(20, 14, 160, 50) + lis(8, i => cab(38 + i * 18, 36 + i % 2 * 12, 4.600)) + [60, 140].map(x => C(x, 68, 10, '#C98BFF', st('#4A1F86', 1.400)) + f2(x, 100, x, 46, '#2E7A12', 2.600)).join('') + [60, 140].map((x, i) => meFl(`M${x} 112V40`, cab(0, 0, 4.200), 1.800, i * .7)).join('') + P(100, 78, .9, C(0, 0, 13, AM, st('#7A5208', 1.300)) + T(0, 4, 'ATP', 10.500, OS)) + actx(116, 0) + pilz(100, 140, 'vuelve el Ca²⁺ ', '#D8F7C8')
    ][k](), N[k]);
  };
  LAM.acopmus.rejilla = 3;
  // ---- 5 Tejido nervioso. Cuerpo de neurona estrellado: brazos que se ramifican y se afinan
  const TA = '#7A4A08', rama = (pts, w) => { let o = '', r = ''; pts.forEach(p => { o += D(p[0], 0, TA, w * p[1] + 2.200); r += D(p[0], 0, '#FFCF57', w * p[1]); }); return [o, r]; };
  // neurona pequeña multipolar: n dendritas, tamaño k; el axón lo pone cada dibujo
  const neuM = (x, y, k, a0) => { const g = [0, 52, 104, 156, 208, 260].map(q => q + (a0 || 0)); const br = 'M0 0C10 -3 16 3 24 0C30 -2 34 -8 40 -11M24 0C30 3 34 8 42 9M32 -5L36 -13M34 6L38 14'; return G(`translate(${x} ${y}) scale(${k})`, g.map(q => G(`rotate(${q})`, D(br, 0, TA, 6))).join('') + C(0, 0, 17, u('nr'), st(TA, 2)) + g.map(q => G(`rotate(${q})`, D(br, 0, '#FFCF57', 3.600) + D('M8 -6L20 -2V2L8 6Z', '#FFCF57'))).join('') + C(0, 0, 14, u('nr')) + lis(9, i => D(`M${f1(10.500 * Math.cos(i * .7))} ${f1(10.500 * Math.sin(i * .7))}h2.400`, 0, '#A86A9C', 1.500)) + C(0, 0, 6.600, u('nu'), st('#3E1A78', 1)) + C(-1, -1, 2, '#2A1060')); };
  // axón con vainas de mielina sobre una curva horizontal
  const axo = (d) => D(d, 0, TA, 6) + D(d, 0, '#FFCF57', 3.600), vai = (x, y, l, h, g) => G(`translate(${x} ${y}) rotate(${g || 0})`, R(-l / 2, -h / 2, l, h, h / 2, u('my'), st('#4A5E96', 1.200)) + D(`M${-l / 2 + h / 2} ${-h * .22}H${l / 2 - h / 2}`, 0, '#fff', h * .12) + D(`M${-l / 2 + 4} ${h * .2}H${l / 2 - 4}`, 0, '#9FB2E0', 1) + E(l * .12, -h * .34, h * .26, h * .13, '#8E5AD0', st('#3E1A78', .7)));
  const boto = (x, y, g, k) => P(x, y, k || 1, D('M-14 -2C-4 -3 -4 -10 5 -9C12 -8 12 8 5 9C-4 10 -4 3 -14 2Z', '#FFCF57', TA, 1.300) + C(4, -4, 1.500, '#E2384A') + C(5, 0, 1.500, '#E2384A') + C(4, 4, 1.500, '#E2384A'), g);
  LAM.proneu = function (N, _h, k) {
    const f = fon('#20204E'), ax = 'M58 76C92 76 100 76 200 76';
    return cel([
      () => f + D('M150 150L132 96', 0, OS, 12) + D('M150 150L132 96', 0, '#8B99BC', 8) + D('M132 96L128 82', 0, OS, 5) + D('M132 96L128 82', 0, '#E6EEFF', 3) + neuM(82, 74, 1.500, 10) + rayo(124, 58, 1.500, 14) + rayo(36, 28, .9) + rayo(150, 34, .8) + meLa(82, 74, C(0, 0, 25, AM, ' fill-opacity=".3"'), 1) + pilz(46, 138, 'estímulo'),
      () => f + axo('M40 74H206') + neuM(34, 74, 1.050, 20) + [88, 134, 180].map(x => vai(x, 74, 40, 20)).join('') + [0, .6].map(b => meFl('M48 74H204', meBri(AM), 1.300, b)).join('') + f2(70, 38, 180, 38, AM, 4) + rayo(111, 56, .7) + rayo(157, 56, .7) + pilz(120, 118, 'impulso nervioso'),
      () => f + axo('M34 50C70 50 76 78 104 78') + neuM(28, 44, .95, 30) + neuM(166, 90, 1.200, 12) + boto(112, 78, 0, 1.200) + lis(5, i => mueve(C(126 + i % 2 * 3, 70 + i * 4, 1.800, '#FF7A8A'), '-2 0;5 0;-2 0', 1.200, i * .2)) + meFl('M34 50C70 50 76 78 104 78', meBri('#fff'), 1.400) + pilz(112, 26, 'sinapsis') + D('M112 38V62', 0, '#fff', 1.400)
    ][k](), N[k]);
  };
  LAM.proneu.rejilla = 3;

  // ---- 6 Neurona
  LAM.neuest = function (N) {
    const alt = 640; let s = DF + R(0, 0, 440, alt, 14, '#1B1840');
    // dendritas gruesas que se afinan
    const den = [['M150 150C120 128 108 96 84 78', 'M108 104C92 104 74 112 56 108', 'M96 88C94 70 100 58 96 44', 'M84 78C72 72 62 76 50 66', 'M74 110C66 118 60 122 48 124'], ['M196 128C196 100 206 84 200 58', 'M200 92C186 80 180 66 166 58', 'M202 78C214 68 222 56 224 42', 'M200 58C196 50 198 42 192 34'], ['M240 146C266 122 290 118 304 92', 'M276 118C294 122 312 120 326 128', 'M296 104C296 88 290 76 296 64', 'M304 92C312 84 322 82 330 72'], ['M250 186C280 192 300 186 324 198', 'M292 190C304 180 316 176 326 164', 'M306 192C312 204 322 212 334 214'], ['M146 190C118 196 100 192 76 206', 'M108 194C96 184 84 180 70 172', 'M92 200C88 214 78 222 66 228'], ['M160 220C146 236 142 250 124 262', 'M142 246C146 258 142 268 146 280', 'M150 234C136 234 124 232 112 240']];
    const cu = 'M146 144C160 118 230 116 246 144C262 166 260 196 240 214C228 224 222 232 216 246H188C184 232 172 226 160 216C138 198 134 166 146 144Z', ws = [13, 7, 6, 4.600, 4];
    s += den.map(q => q.map((d, i) => D(d, 0, TA, ws[i] + 3)).join('')).join('') + D(cu, u('nr'), TA, 3.200) + den.map(q => q.map((d, i) => D(d, 0, '#FFCF57', ws[i])).join('')).join('') + D(cu, u('nr')) + den.map(q => q.slice(0, 3).map((d, i) => D(d, 0, '#FFF0B8', 1.600 - i * .3, ' stroke-opacity=".7"')).join('')).join('');
    s += den.map((q, j) => lis(7, i => { const t = [[70, 70], [188, 50], [318, 80], [318, 206], [80, 196], [130, 252]][j]; return C(t[0] + i * 5 - 12, t[1] + (i * 7) % 11 - 6, 0, '#FFCF57'); })).join('');
    // orgánulos: grumos de Nissl, mitocondrias, Golgi, lipofuscina
    s += [[160, 158, 20], [168, 200, -20], [234, 158, -30], [236, 190, 30], [198, 134, 0], [204, 220, 5]].map(p => P(p[0], p[1], 1, lis(3, i => D(`M-9 ${i * 4 - 4}q4 -3 9 0t9 0`, 0, '#8E4A9C', 1.700)) + lis(5, i => C(-8 + i * 4, i % 2 * 8 - 4, 1, '#5A1F6E')), p[2])).join('') + mit(178, 142, 30, 1.900) + mit(222, 206, -40, 1.900) + mit(152, 180, 80, 1.900) + D('M214 138q8 -4 14 2M216 143q7 -3 12 2M218 148q5 -2 9 2', 0, '#E0702A', 2) + lis(5, i => C(180 + i * 4, 212 + i % 2 * 4, 1.900, '#A8741A')) + C(198, 176, 22, u('nu'), st('#3E1A78', 2)) + C(192, 172, 7, '#2A1060') + lis(7, i => C(f1(198 + 15 * Math.cos(i * .9)), f1(176 + 15 * Math.sin(i * .9)), 1.500, '#4A2A8E'));
    // axón, vainas y nódulos
    const ax = 'M202 240V508'; s += D(ax, 0, TA, 12) + D(ax, 0, '#FFCF57', 8.400) + D('M200 246V506', 0, '#FFF0B8', 1.800);
    s += [276, 350, 424].map(y => R(182, y, 40, 62, 17, u('my'), st('#4A5E96', 1.800)) + D(`M190 ${y + 8}V${y + 54}M214 ${y + 8}V${y + 54}M186 ${y + 14}V${y + 48}M218 ${y + 14}V${y + 48}`, 0, '#9FB2E0', 1.100) + R(196, y + 4, 12, 54, 5, '#fff', ' fill-opacity=".6"') + E(219, y + 31, 5, 11, u('nu'), st('#3E1A78', 1))).join('');
    // corte de la vaina
    s += C(340, 380, 46, u('my'), st('#4A5E96', 2)) + [40, 34, 28, 22].map(r => C(340, 380, r, 'none', st('#8FA4D8', 1.600))).join('') + C(340, 380, 15, u('nr'), st(TA, 2)) + lis(6, i => C(f1(340 + 8 * Math.cos(i * 1.050)), f1(380 + 8 * Math.sin(i * 1.050)), 1.300, TA)) + E(376, 354, 10, 5.500, u('nu'), st('#3E1A78', 1)).replace('<ellipse', '<ellipse transform="rotate(45 376 354)"') + D('M222 364L296 356M222 396L298 402', 0, '#fff', 1.200, ' stroke-dasharray="4 4"') + T(340, 444, 'corte del axón', 13, '#fff');
    // telodendrón
    const tel = ['M202 500C198 530 160 530 140 566', 'M202 500C202 536 200 548 204 580', 'M202 500C210 530 244 530 268 562', 'M170 530C146 528 126 530 106 544', 'M236 532C256 526 280 526 300 536'];
    s += tel.map(d => D(d, 0, TA, 7)).join('') + tel.map(d => D(d, 0, '#FFCF57', 4.400)).join('') + [[134, 576, 118], [204, 590, 90], [274, 570, 52], [98, 550, 150], [308, 541, 25]].map(b => boto(b[0], b[1], b[2], 1.350)).join('') + [0, 1.200].map(b => meFl('M202 250V508C210 530 244 530 268 562', meBri('#fff'), 2.400, b)).join('');
    return recorta(svg(s + L(N, 0, 60, 24, 94, 60) + L(N, 1, 384, 146, 252, 170) + L(N, 2, 392, 250, 212, 178) + L(N, 3, 330, 292, 210, 243) + L(N, 4, 80, 318, 196, 343) + L(N, 5, 84, 384, 188, 384) + L(N, 6, 82, 450, 200, 417) + L(N, 7, 76, 508, 160, 540) + L(N, 8, 356, 606, 284, 576), alt, 'Partes de la neurona'));
  };
  LAM.neutip = function (N, _h, k) {
    const f = fon('#20204E'), term = (x, y) => axo(`M${x - 24} ${y}C${x - 12} ${y} ${x - 8} ${y - 18} ${x + 6} ${y - 20}M${x - 24} ${y}H${x + 6}M${x - 24} ${y}C${x - 12} ${y} ${x - 8} ${y + 18} ${x + 6} ${y + 20}`) + boto(x + 14, y - 20) + boto(x + 14, y) + boto(x + 14, y + 20), rec = x => axo(`M${x} 74C${x - 14} 74 ${x - 18} 52 ${x - 34} 50M${x} 74H${x - 36}M${x} 74C${x - 14} 74 ${x - 18} 96 ${x - 34} 98`) + [50, 74, 98].map(y => C(x - 38, y, 4.500, '#7FD0F7', st('#0E3A66', 1.200))).join('');
    const so = (x, y) => C(x, y, 18, u('nr'), st(TA, 1.800)) + lis(9, i => D(`M${f1(x + 12 * Math.cos(i * .7))} ${f1(y + 12 * Math.sin(i * .7))}h2.400`, 0, '#A86A9C', 1.500)) + C(x, y, 7, u('nu'), st('#3E1A78', 1)) + C(x - 1, y - 1, 2, '#2A1060');
    return cel([
      () => f + rec(54) + axo('M50 74H160') + term(178, 74) + so(100, 74) + T(62, 128, '1 dendrita', 12, '#fff') + T(150, 128, '1 axón', 12, '#fff'),
      () => f + rec(54).replace(/ 74/g, ' 74') + axo('M50 74H160M100 74V48') + [70, 130].map(x => vai(x, 74, 32, 14)).join('') + term(178, 74) + so(100, 32) + D('M100 76', 0, '#fff', 1) + T(100, 116, '1 prolongación', 12, '#fff') + T(100, 133, 'en forma de T', 12, '#fff'),
      () => f + axo('M56 72H160') + neuM(52, 68, 1.250, 26) + vai(122, 72, 32, 14) + term(178, 72) + T(56, 142, 'varias dendritas', 12, '#fff') + T(156, 128, '1 axón', 12, '#fff')
    ][k](), N[k]);
  };
  LAM.neutip.rejilla = 3;
  LAM.neufun = function (N) {
    const H = 440; let s = DF + R(0, 0, 440, H, 14, '#1E3A5C');
    // médula en corte, con raíces y ganglio
    s += D('M296 44C338 20 420 40 428 108C432 172 366 200 296 190C226 200 160 172 164 108C172 40 254 20 296 44Z', '#FFF6E2', '#7A5A3A', 2.200) + lis(46, i => C(f1(296 + (104 + i % 3 * 8) * Math.cos(i * .137)), f1(114 + (60 + i % 3 * 5) * Math.sin(i * .137)), 1.600, 'none', st('#D8C39A', 1))) + D('M296 92C286 74 268 52 252 56C246 64 258 86 268 102C246 108 220 128 222 156C228 174 262 166 276 144C282 132 288 126 296 126C304 126 310 132 316 144C330 166 364 174 370 156C372 128 346 108 324 102C334 86 346 64 340 56C324 52 306 74 296 92Z', '#E0A8B8', '#7A3A4E', 1.800) + C(296, 109, 4.500, '#fff', st('#7A3A4E', 1.400)) + D('M296 44V88M296 190V130', 0, '#7A5A3A', 1.500);
    s += D('M252 70C214 40 168 40 132 62C96 74 60 110 44 160', 0, '#7A5A3A', 21) + D('M252 70C214 40 168 40 132 62C96 74 60 110 44 160', 0, '#FFE6B8', 18) + E(128, 64, 28, 20, '#FFE6B8', st('#7A5A3A', 1.600)) + D('M236 156C200 180 150 176 118 204C92 230 82 256 78 292', 0, '#7A5A3A', 17) + D('M236 156C200 180 150 176 118 204C92 230 82 256 78 292', 0, '#FFE6B8', 14);
    // brazo, músculo y vela
    s += D('M-10 282C40 270 100 280 156 306C200 316 236 336 262 354C274 364 264 374 250 368C232 358 218 352 208 352C218 364 224 378 216 384C208 386 200 374 188 368C190 380 190 390 182 392C172 392 170 378 162 372C160 382 154 386 148 382C142 376 146 364 140 358C94 368 44 364 -10 370Z', '#F2B78C', '#7A3E1E', 1.800) + D('M254 356q8 2 8 7M208 374q6 3 6 8', 0, '#7A3E1E', 1.200) + G('translate(66 322) rotate(8)', vien(108, 24, { t: 18 }));
    s += R(296, 366, 40, 80, 4, '#FFF6E2', st('#7A5A3A', 1.600)) + D('M304 368V392M330 368V384', 0, '#E6D2A8', 3) + D('M316 366V352', 0, OS, 2.400) + mueve(D('M316 356C300 346 306 326 316 306C326 326 332 346 316 356Z', '#FF9F2E', '#A83A08', 1.500) + D('M316 354C308 348 311 338 316 328C321 338 324 348 316 354Z', '#FFF0A0'), '0 0;1.500 -2;-1 0;0 0', .8);
    // neuronas
    const se = 'M260 360C214 330 60 280 46 200C40 140 80 82 128 70C170 48 214 50 256 76', mo = 'M244 152C200 178 150 172 120 202C94 230 82 262 78 306', de = 'M258 78C262 98 256 122 248 142', via = (d, c, w) => D(d, 0, OS, w + 2.600) + D(d, 0, c, w);
    s += via(se, '#5AC8FF', 3.600) + D('M128 70V60', 0, OS, 6) + D('M128 70V60', 0, '#5AC8FF', 3.600) + C(128, 56, 11, '#5AC8FF', st(OS, 1.800)) + C(128, 56, 4.500, '#0E3A66') + via(mo, '#FF7A7A', 3.600) + via(de, '#A8EE7A', 3) + C(260, 102, 7.500, '#A8EE7A', st(OS, 1.600)) + C(260, 102, 3, '#1C4A10') + giros(7, g => G(`translate(242 154) rotate(${g})`, D('M0 -8V-17M0 -13L4 -18', 0, '#FF7A7A', 2.400))) + C(242, 154, 10, '#FF7A7A', st(OS, 1.800)) + C(242, 154, 4, '#5A0F1C') + [0, 1, 2].map(i => meFl(se, meBri('#fff'), 3, i)).join('') + [0, 1].map(i => meFl(mo, meBri(AM), 2, i)).join('') + izq(152, 26, 'posterior', 12, '#CDE6F8') + izq(172, 214, 'anterior', 12, '#CDE6F8') + izq(352, 176, 'médula', 12, '#7A5A3A');
    s += D('M272 356l-10 -10M280 344l-8 -12M268 372h-12', 0, '#FF5A3A', 2.400);
    return recorta(svg(s + L(N, 0, 366, 302, 262, 358) + L(N, 1, 76, 30, 90, 90) + L(N, 2, 350, 224, 262, 108) + L(N, 3, 218, 242, 112, 212) + L(N, 4, 74, 412, 62, 330), H, 'Arco reflejo: sensitiva, interneurona y motora'));
  };
  LAM.grisbl = function (N, _h, k) {
    return cel([
      () => fon('#E0A8B8') + lis(26, i => C((i * 41) % 200, (i * 67) % 150, 1.800, '#7A3A4E', ' fill-opacity=".5"')) + neuM(38, 36, .85, 0) + neuM(110, 28, .75, 30) + neuM(76, 92, .95, 14) + neuM(20, 116, .7, 40) + neuM(140, 80, .8, 50) + neuM(128, 136, .75, 5) + neuM(186, 128, .7, 25) + neuM(190, 60, .5, 25) + ojal(172, 30, 24, D('M0 -3C-3 -8 -10 -15 -14 -13C-16 -10 -12 -4 -9 0C-16 2 -22 8 -20 14C-16 18 -8 14 -5 8L0 4L5 8C8 14 16 18 20 14C22 8 16 2 9 0C12 -4 16 -10 14 -13C10 -15 3 -8 0 -3Z', '#D98AA0', '#7A3A4E', 1.300)),
      () => fon('#FFF6E2') + lis(6, j => D(`M-6 ${14 + j * 25}H206`, 0, TA, 6) + D(`M-6 ${14 + j * 25}H206`, 0, '#FFCF57', 3.800) + lis(5, i => vai(i * 52 - (j % 2) * 26 + 4, 14 + j * 25, 46, 20))) + ojal(172, 30, 24, D('M-22 0C-22 -20 22 -20 22 0C22 20 -22 20 -22 0Z', '#fff', '#7A5A3A', 1.300) + D('M0 -2C-2 -5 -6 -10 -9 -9C-10 -7 -8 -3 -6 0C-10 1 -14 5 -13 9C-10 12 -5 9 -3 5L0 3L3 5C5 9 10 12 13 9C14 5 10 1 6 0C8 -3 10 -7 9 -9C6 -10 2 -5 0 -2Z', '#EEC6D0', '#B07A8A', .9))
    ][k](), N[k]);
  };
  LAM.grisbl.rejilla = 2;

  // ---- 7 Neuroglía
  LAM.gliatip = function (N, _h, k) {
    const f = fon('#173A40'), tej = lis(16, i => D(`M${(i * 53) % 210 - 10} ${(i * 37) % 160 - 6}q14 -8 26 2t24 -4`, 0, '#2C5E66', 1.300)), cu = (x, y, r, c, o) => C(x, y, r, u(c), st(o, 1.500)) + C(x, y, r * .5, u('nu'), st('#3E1A78', 1)) + C(x - 1, y - 1, r * .15, '#2A1060');
    return cel([
      () => { const p = [[-6, 24], [-6, 62], [30, -6], [72, -6], [112, 4], [48, 92], [92, 96], [16, 96], [128, 52]]; const br = p.map(q => `M66 48L${q[0]} ${q[1]}M${f1(66 + (q[0] - 66) * .55)} ${f1(48 + (q[1] - 48) * .55)}l${f1((q[1] - 48) * .22)} ${f1(-(q[0] - 66) * .22)}M${f1(66 + (q[0] - 66) * .7)} ${f1(48 + (q[1] - 48) * .7)}l${f1(-(q[1] - 48) * .2)} ${f1((q[0] - 66) * .2)}`).join(''); return f + tej + D('M-8 112C50 98 140 120 208 100V136C150 154 50 134 -8 148Z', u('ro'), '#7A0C1C', 1.800) + D('M-8 118C50 104 140 126 208 106', 0, '#FFC3CC', 2, ' stroke-opacity=".7"') + [20, 74, 130, 180].map((x, i) => E(x, 127 + i % 2 * 3, 9, 5, '#C2203A', st('#7A0C1C', 1)) + E(x, 127 + i % 2 * 3, 4, 2, '#8E1228')).join('') + D(br, 0, '#0E4A2C', 7) + D(br, 0, '#7BE0A2', 4.600) + [[16, 104, -6], [48, 102, 0], [92, 106, 8]].map(q => P(q[0], q[1], 1, D('M-15 6C-13 -3 -5 -5 0 -9C5 -5 13 -3 15 6C6 9 -6 9 -15 6Z', '#7BE0A2', '#0E4A2C', 1.300), q[2])).join('') + cu(66, 48, 16, 'as', '#0E4A2C') + axo('M128 52C150 52 150 40 160 36') + neuM(168, 40, .85, 20) + pilz(154, 84, 'pie vascular', '#D8F7E4') + D('M118 88L100 102', 0, '#fff', 1.300); },
      () => f + tej + [30, 122].map(y => D(`M-6 ${y}H206`, 0, TA, 8) + D(`M-6 ${y}H206`, 0, '#FFCF57', 5.400)).join('') + D('M100 76C80 62 56 60 42 40M100 76C120 60 136 58 152 40M100 76C84 92 66 94 48 112M100 76C118 92 142 92 156 112', 0, '#1C4A7A', 7) + D('M100 76C80 62 56 60 42 40M100 76C120 60 136 58 152 40M100 76C84 92 66 94 48 112M100 76C118 92 142 92 156 112', 0, '#7CC2F7', 4.600) + [[42, 30], [152, 30], [48, 122], [156, 122]].map(p => R(p[0] - 36, p[1] - 14, 72, 28, 13, '#CFE6FF', st('#1C4A7A', 1.500)) + D(lis(5, i => `M${p[0] - 24 + i * 12} ${p[1] - 13}q5 13 0 26`), 0, '#6FA4D8', 1.400) + D(`M${p[0] - 24} ${p[1] - 9}H${p[0] + 24}`, 0, '#fff', 2.200)).join('') + cu(100, 76, 17, 'ol', '#1C4A7A'),
      () => f + tej + D('M-6 74H206', 0, TA, 15) + D('M-6 74H206', 0, '#FFCF57', 11.500) + D('M-6 71H206', 0, '#FFF0B8', 2) + [-8, 82, 172].map(x => R(x, 46, 82, 56, 24, u('my'), st('#4A5E96', 1.600)) + D(`M${x + 20} 52H${x + 62}M${x + 14} 58H${x + 68}M${x + 14} 90H${x + 68}M${x + 20} 96H${x + 62}`, 0, '#8FA4D8', 1.200) + R(x + 6, 66, 70, 16, 7, '#FFE39A', ' fill-opacity=".75"') + E(x + 41, 45, 15, 8, u('nu'), st('#3E1A78', 1.200))).join('') + meFl('M-6 74H206', meBri('#fff'), 1.600) + pilz(78, 126, 'nódulo de Ranvier', '#FFF3C8') + D('M78 114V90', 0, '#fff', 1.400),
      () => { const br = 'M94 74C74 66 62 48 38 44M62 52L56 30M46 45L30 58M94 74C108 54 110 38 128 24M112 44L98 26M120 32L140 38M94 74C76 88 62 94 44 116M62 95L36 92M52 108L64 128M94 74C104 94 100 112 112 132M103 108L88 124'; return f + tej + D(br, 0, '#7A2A08', 7) + D(br, 0, '#FF9A6A', 4.400) + D('M78 64C92 54 116 58 126 64C142 60 160 52 168 62C160 66 152 74 154 82C158 92 170 94 174 102C160 108 142 98 128 90C112 96 86 92 78 82C74 76 74 70 78 64Z', '#FF9A6A', '#7A2A08', 1.600) + E(100, 75, 12, 8, u('nu'), st('#3E1A78', 1)) + [[176, 80], [186, 66], [188, 94]].map((p, i) => mueve(P(p[0], p[1], 1, R(-7, -3.500, 14, 7, 3.500, '#7BE03A', st('#1C4A10', 1.100)) + D('M-3 -3v-4M2 -3v-4M-3 3v4M2 3v4', 0, '#1C4A10', 1), i * 40), '3 0;-5 0;3 0', 2, i * .3)).join('') + C(118, 84, 5, '#FFD9C2', st('#7A2A08', 1)) + R(115, 82.500, 6, 3, 1.500, '#7BE03A') + pilz(150, 126, 'fagocita', '#FFE0D0'); },
      () => fon('#A9DAF8') + lis(5, i => D(`M${i * 50 - 14} ${20 + i % 2 * 16}q12 -7 25 0t25 0`, 0, '#fff', 1.800)) + R(0, 122, 200, 30, 0, '#2C5E66') + lis(9, i => D(`M${i * 26 - 6} ${132 + i % 2 * 8}q8 -6 18 0`, 0, '#5E98A0', 1.400)) + lis(8, i => R(i * 26 - 5, 74, 26, 50, 4, u('az'), st('#1C4A7A', 1.300)) + nuc(i * 26 + 8, 102, 7.500, 9) + lis(5, j => D(`M${i * 26 - .5 + j * 4.300} 74q${j % 2 ? 4 : 2} -9 5 -17`, 0, '#1C4A7A', 1.300)) + D(`M${i * 26 + 8} 124v10`, 0, '#1C4A7A', 1.400)) + f2(40, 44, 156, 44, '#2F78BE', 3) + pilz(100, 22, 'líquido cefalorraquídeo')
    ][k](), N[k]);
  };
  LAM.gliatip.rejilla = 3;
  // ---- 8 Impulso nervioso y sinapsis
  const io = (x, y, t, c, r) => C(x, y, r || 9, c, st(OS, 1.300)) + T(x, y + 3.600, t, 9.500, OS), NA = '#8FDBFF', KA = '#FFC58A';
  LAM.impfas = function (N, _h, k) {
    // membrana del axón: arriba fuera, abajo dentro
    const mem = lis(26, i => C(4 + i * 8, 62, 3.400, '#FFB03A', st('#8A5A08', .9)) + C(4 + i * 8, 88, 3.400, '#FFB03A', st('#8A5A08', .9)) + D(`M${4 + i * 8} 65V85`, 0, '#FFE0A0', 1.400)), can = (x, c, ab) => R(x - 15, 56, 30, 38, 4, '#5FB0D8') + R(x - (ab ? 16 : 11), 55, 10, 40, 5, c, st(OS, 1.400)) + R(x + (ab ? 6 : 1), 55, 10, 40, 5, c, st(OS, 1.400)), sig = (a, b) => lis(4, i => T(24 + i * 50, 50, a, 15, a === '+' ? '#C2185B' : '#1C4A7A') + T(24 + i * 50, 106, b, 15, b === '+' ? '#C2185B' : '#1C4A7A'));
    const base = fon('#BFE6F7') + R(0, 75, 200, 75, 0, '#FFE6B8') + R(0, 62, 200, 26, 0, '#7A5230') + mem;
    const naF = lis(6, i => io(16 + i * 34, 16 + i % 2 * 14, 'Na⁺', NA)), kD = lis(6, i => io(18 + i * 33, 120 + i % 2 * 12, 'K⁺', KA));
    return cel([
      () => base + can(62, '#1CB0F6') + can(144, '#FF9F2E') + sig('+', '−') + naF + lis(5, i => io(18 + i * 41, 118, 'K⁺', KA)) + pilz(100, 139, 'dentro: −70 mV'),
      () => base + can(62, '#1CB0F6', 1) + can(144, '#FF9F2E') + sig('−', '+') + lis(4, i => io(116 + i * 24, 18 + i % 2 * 10, 'Na⁺', NA)) + io(26, 20, 'Na⁺', NA) + [0, .5, 1].map(b => meFl('M62 14V116', io(0, 0, 'Na⁺', NA), 1.500, b)).join('') + f2(92, 30, 92, 118, '#1C5AA8', 3.600) + io(36, 122, 'Na⁺', NA) + io(116, 118, 'Na⁺', NA) + pilz(150, 136, 'entra Na⁺ ', '#CDEBFF'),
      () => base + can(62, '#1CB0F6') + can(144, '#FF9F2E', 1) + sig('+', '−') + io(178, 48, 'K⁺', KA) + io(170, 20, 'K⁺', KA) + [0, .5, 1].map(b => meFl('M144 128V14', io(0, 0, 'K⁺', KA), 1.500, b)).join('') + f2(114, 118, 114, 28, '#C2500E', 3.600) + lis(3, i => io(20 + i * 30, 124, 'Na⁺', NA)) + io(176, 122, 'K⁺', KA) + pilz(50, 24, 'sale K⁺ ', '#FFE0C2'),
      () => base + C(100, 75, 27, '#C98BFF', st('#4A1F86', 1.800)) + D('M100 48C90 62 90 88 100 102C110 88 110 62 100 48Z', '#E9D2FF', '#4A1F86', 1.200) + f2(84, 116, 84, 28, '#1C5AA8', 3.200) + f2(116, 30, 116, 116, '#C2500E', 3.200) + [14, 38, 62].map((x, i) => io(x, 22 + i % 2 * 12, 'Na⁺', NA)).join('') + [0, 1].map(i => io(146 + i * 26, 112, 'K⁺', KA)).join('') + C(48, 124, 13, AM, st('#7A5208', 1.300)) + T(48, 128, 'ATP', 10.500, OS) + pilz(147, 24, '3 Na⁺ afuera', '#CDEBFF') + pilz(147, 138, '2 K⁺ adentro', '#FFE0C2')
    ][k](), N[k]);
  };
  LAM.impfas.rejilla = 4;
  LAM.impcur = function (N) {
    const H = 300, Y = v => f1(136 - v * .95); let s = DF + R(0, 0, 440, H, 14, NOCHE);
    s += [30, 0, -55, -70].map(v => D(`M58 ${Y(v)}H424`, 0, v === -55 ? '#FF9F2E' : '#fff', v === -55 ? 1.800 : .8, v === -55 ? ' stroke-dasharray="7 5"' : ' stroke-opacity=".25"') + `<text x="50" y="${f1(+Y(v) + (v === -70 ? 9 : v === -55 ? 1 : 4))}" text-anchor="end" font-size="12.500" font-weight="800" fill="#CDE6F8">${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}</text>`).join('') + D('M58 74V240H428', 0, '#fff', 1.800) + izq(20, 78, 'mV', 13) + izq(366, 184, 'umbral', 12, '#FFB86B') + izq(66, 258, 'tiempo', 12, '#CDE6F8');
    const c = `M60 ${Y(-70)}H140C156 ${Y(-70)} 162 ${Y(-55)} 170 ${Y(-50)}C182 ${Y(0)} 186 ${Y(30)} 198 ${Y(30)}C212 ${Y(30)} 220 ${Y(-20)} 236 ${Y(-66)}C246 ${Y(-88)} 270 ${Y(-86)} 292 ${Y(-76)}C310 ${Y(-70)} 330 ${Y(-70)} 424 ${Y(-70)}`;
    s += D(c + `V240H60Z`, '#7BE03A', 0, 0, ' fill-opacity=".12"') + D(c, 0, OS, 6.500) + D(c, 0, '#7BE03A', 3.600) + meFl(c, meBri('#fff'), 3);
    return recorta(svg(s + L(N, 0, 116, 168, 100, +Y(-70)) + L(N, 1, 120, 40, 185, 132) + L(N, 2, 322, 78, 218, 142) + L(N, 3, 318, 272, 262, 218), H, 'Curva del potencial de acción'));
  };
  LAM.sinqui = function (N) {
    const alt = 480; let s = DF + R(0, 0, 440, alt, 14, '#20204E');
    // botón presináptico
    s += D('M168 -8H272V44C274 84 356 100 372 160C384 214 340 236 300 240H140C100 236 56 214 68 160C84 100 166 84 168 44Z', '#FFDC86', TA, 2.400) + D('M176 -4V50C172 96 92 108 78 166', 0, '#FFF6D8', 4, ' stroke-opacity=".8"') + D('M200 0V60M220 0V66M240 0V60', 0, '#C98E2E', 1.600) + P(272, 128, 2, mit(0, 0, -20, 3)) + mit(112, 172, 60, 3.600);
    const ves = (x, y, r) => C(x, y, r || 15, '#EAF6FF', st('#1C6A8A', 1.600)) + lis(6, i => C(f1(x + (r || 15) * .5 * Math.cos(i * 1.050)), f1(y + (r || 15) * .5 * Math.sin(i * 1.050)), 2.300, '#E2384A')) + C(x, y, 2.300, '#E2384A');
    s += [[160, 118], [200, 100], [150, 160], [196, 144], [234, 168], [160, 202], [316, 176]].map(p => ves(p[0], p[1])).join('') + mueve(ves(216, 90), '0 -8;4 6;0 -8', 3);
    // vesículas que se abren
    s += [[204, 240], [272, 240]].map(p => D(`M${p[0] - 9} ${p[1] + 1.500}C${p[0] - 26} ${p[1] - 14} ${p[0] - 12} ${p[1] - 32} ${p[0]} ${p[1] - 32}C${p[0] + 12} ${p[1] - 32} ${p[0] + 26} ${p[1] - 14} ${p[0] + 9} ${p[1] + 1.500}Z`, '#EAF6FF', '#1C6A8A', 1.600) + R(p[0] - 8, p[1] - 1, 16, 4, 0, '#4A4A8E') + lis(5, i => C(p[0] - 7 + i * 3.600, p[1] - 14 + i % 2 * 7, 2.300, '#E2384A'))).join('');
    // canales de calcio
    s += [[68, 178, 90], [372, 178, 90]].map(p => P(p[0], p[1], 1, R(-14, -9, 10, 18, 4, '#5FD08E', st('#0E4A2C', 1.400)) + R(4, -9, 10, 18, 4, '#5FD08E', st('#0E4A2C', 1.400)), p[2])).join('') + [0, .6].map(b => meFl('M410 178H336', cab(0, 0, 6), 1.800, b) + meFl('M30 178H100', cab(0, 0, 6), 1.800, b)).join('') + [[404, 160], [412, 192], [396, 204], [28, 158], [36, 196], [110, 196], [336, 200]].map(p => cab(p[0], p[1], 6)).join('');
    // hendidura y neurotransmisores
    s += lis(16, i => C(130 + (i * 71) % 184, 252 + (i * 13) % 30, 3, '#E2384A', st('#5A0C18', .8))) + [0, .5, 1, 1.500].map((b, i) => meFl(`M${i % 2 ? 272 : 204} 230V296`, C(0, 0, 3.200, '#FF5A6A', st('#5A0C18', .8)), 2, b)).join('');
    // neurona postsináptica
    s += D('M-10 332C60 330 90 306 130 306H310C350 306 380 330 450 332V500H-10Z', '#8FD0F0', '#1C4A7A', 2.400) + D('M0 340C62 338 94 314 132 314H308C346 314 378 338 440 340', 0, '#fff', 2.600, ' stroke-opacity=".6"');
    s += [152, 204, 256, 296].map((x, i) => D(`M${x - 13} 294C${x - 10} 304 ${x - 7} 306 ${x - 4} 308V332H${x - 13}ZM${x + 13} 294C${x + 10} 304 ${x + 7} 306 ${x + 4} 308V332H${x + 13}Z`, '#A26AE0', '#3E1A78', 1.500) + C(x, 296, 3.200, '#E2384A', st('#5A0C18', .8))).join('') + [0, .7].map((b, i) => meFl(`M${i ? 256 : 152} 304V384`, P(0, 0, 1.400, io(0, 0, 'Na⁺', NA, 9)), 1.900, b)).join('') + P(200, 372, 1.400, io(0, 0, 'Na⁺', NA)) + P(300, 376, 1.400, io(0, 0, 'Na⁺', NA)) + f2(226, 344, 226, 398, AM, 4) + claro(222, 414, 'nuevo impulso', 14, '#13322C');
    return recorta(svg(s + L(N, 0, 66, 44, 160, 118) + L(N, 1, 374, 112, 404, 160) + L(N, 2, 372, 34, 262, 252) + L(N, 3, 82, 284, 170, 268) + L(N, 4, 86, 448, 150, 324), alt, 'Sinapsis química'));
  };
})();
