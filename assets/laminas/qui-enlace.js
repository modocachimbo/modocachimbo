/* Láminas de Química · Enlace químico (ver MCLamKit en assets/teoria-laminas.js) */
(function () {
  const { LAM, T, C, E, R, D, G, L, svg, recorta, meCel, meF, meFl, meBri, punta } = window.MCLamKit;
  const OS = '#0A0D20', NOCHE = '#141B3E', AM = '#FFD21A', VE = '#8BE04E', CE = '#5CC8FF', RS = '#FF8FBE', NJ = '#FF9F5A', VI = '#C9A6FF', GR = '#AEB9D6';
  // Átomos: color fijo por elemento (C gris, H blanco, O rojo, N azul, Cl verde, S amarillo, Na morado, M metal)
  const EL = { H: ['#fff', '#DCE5F2', '#8794AE'], O: ['#FF9A90', '#E8392E', '#7A0E0A'], C: ['#9AA3B8', '#525B73', '#1B2030'], N: ['#A9C1FF', '#3F6BE8', '#142A6E'], Cl: ['#CFF7A6', '#5FC22A', '#1F5A0C'], S: ['#FFF3A6', '#F2C21A', '#7A5A08'], Na: ['#E2C4FF', '#9B5BE8', '#43197E'], M: ['#F2F6FB', '#9FB0C6', '#47546A'], P: ['#FFD5A8', '#F08A2A', '#7A3A08'], X: ['#A6F1FF', '#22B8D6', '#0B4E63'], Y: ['#FFC6DE', '#F0559A', '#7A1646'], Cu: ['#FFCBA0', '#D9733A', '#6E2E0E'], Au: ['#FFF0A0', '#F0B81A', '#8A5A00'] };
  const qD = '<defs>' + Object.keys(EL).map(k => `<radialGradient id="q${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${EL[k][0]}"/><stop offset=".5" stop-color="${EL[k][1]}"/><stop offset="1" stop-color="${EL[k][2]}"/></radialGradient>`).join('') + '<linearGradient id="qAg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD6FF"/><stop offset="1" stop-color="#1C6FC4"/></linearGradient><linearGradient id="qFu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF4B1F"/><stop offset=".6" stop-color="#FFA51F"/><stop offset="1" stop-color="#FFE66B"/></linearGradient></defs>';
  const st = (c, w) => ` stroke="${c || OS}" stroke-width="${w || 2}"`;
  const at = (x, y, r, e, t, z) => C(x, y, r, `url(#q${e})`, st(EL[e][2], 1)) + (t ? T(x, y + (z || r * .9) * .36, t, z || r * .9, /^(H|S|Cl|M|Au|P|X)$/.test(e) ? '#10142A' : '#fff') : '');
  const enl = (x, y, x2, y2, n, c) => { const l = Math.hypot(x2 - x, y2 - y), a = (y2 - y) / l, b = (x2 - x) / l; return (n === 2 ? [-3.6, 3.6] : n === 3 ? [-6, 0, 6] : [0]).map(d => D(`M${(x - a * d).toFixed(1)} ${(y + b * d).toFixed(1)}L${(x2 - a * d).toFixed(1)} ${(y2 + b * d).toFixed(1)}`, 0, c || '#A9B6DA', n === 3 ? 3 : 3.6)).join(''); };
  const ele = (x, y, r) => C(x, y, r || 5, '#5CC8FF', st('#0B3A5E', 1.4)) + D(`M${x - (r || 5) * .5} ${y}h${r || 5}`, 0, '#062338', 1.6);
  const P = (x, y, k, h, g) => G(`translate(${x} ${y}) scale(${k})${g ? ` rotate(${g})` : ''}`, h);
  const gira = (h, t, i) => `<g>${h}<animateTransform attributeName="transform" type="rotate" from="${i ? 360 : 0}" to="${i ? 0 : 360}" dur="${t || 6}s" repeatCount="indefinite"/></g>`;
  const mueve = (h, v, t, b) => `<g${/^0 0/.test(v) ? '' : ` transform="translate(${v.split(';')[0]})"`}>${h}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${t || 3}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  const vib = (h, a, i) => mueve(h, `0 0;${a} ${-a};${-a} ${a * .6};${a * .6} ${a};0 0`, .5 + (i % 5) * .13);
  const sm = (h, v, t, a, b) => `<g>${h}<animate attributeName="${a || 'opacity'}" values="${v}" dur="${t || 2}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  const cel = (s, n, w, h) => meCel(qD + R(0, 0, w || 160, h || 110, 0, NOCHE) + s, w || 160, h || 110, n);
  const lam = (s, H, n) => recorta(svg(qD + R(0, 0, 440, H, 14, NOCHE) + s, H, n));
  const izq = (x, y, t, z, c) => T(x, y, t, z || 13, c || '#fff', 'start');
  const pil = (x, y, t, c, z) => { z = z || 12; const w = t.length * z * .6 + 16; return R(x - w / 2, y - z * .85, w, z * 1.7, z * .85, c || AM, st(OS, 1.5)) + T(x, y + z * .36, t, z, '#120E22'); };
  // Ejes de una gráfica: origen (x, y), ancho w y alto h, con sus nombres
  const ejes = (x, y, w, h, nx, ny, z, m) => Array.from({ length: 4 }, (_, i) => D(`M${x} ${y - h * (i + 1) / 5}H${x + w}`, 0, 'rgba(255,255,255,.1)', 1.2) + D(`M${x + w * (i + 1) / 5} ${y}V${y - h}`, 0, 'rgba(255,255,255,.1)', 1.2)).join('') + D(`M${x} ${y - h - 8}V${y}H${x + w + 8}M${x - 5} ${y - h - 1}L${x} ${y - h - 9}L${x + 5} ${y - h - 1}M${x + w + 1} ${y - 5}L${x + w + 9} ${y}L${x + w + 1} ${y + 5}`, 0, '#8FA3D9', 2.6) + T(x + w / 2, y + (z || 13) + 8, nx, z || 13, GR) + `<text transform="translate(${x - (m || 12)} ${y - h / 2}) rotate(-90)" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z || 13}" fill="${GR}">${ny}</text>`;
  const llama = (x, y, k) => P(x, y, k, sm(D('M0 0C-16 -2 -16 -20 -8 -30C-7 -22 -2 -22 -2 -28C-3 -38 4 -44 8 -50C8 -36 18 -28 16 -14C15 -4 8 0 0 0Z', 'url(#qFu)', '#A82A08', 1.6) + D('M1 -2C-6 -4 -6 -12 0 -20C2 -14 9 -12 7 -6C6 -3 4 -2 1 -2Z', '#FFF4B0'), '1;.82;1;.9;1', .7));
  const matraz = (x, y, k, c, h) => P(x, y, k, D('M-9 -46V-20L-30 18C-34 26 -30 32 -22 32H22C30 32 34 26 30 18L9 -20V-46', 'rgba(200,225,255,.14)', '#9FC0EA', 2.6) + D('M-20 3L-28 18C-31 25 -28 29 -22 29H22C28 29 31 25 28 18L20 3Z', c || 'url(#qAg)') + (h || '') + D('M-13 -46H13', 0, '#9FC0EA', 4));
  const vaso = (x, y, w, h, c, n) => R(x - w / 2 + 2, y - h * (n || .65), w - 4, h * (n || .65) - 2, 4, c || 'url(#qAg)') + D(`M${x - w / 2 - 4} ${y - h}L${x - w / 2} ${y - h + 5}V${y - 6}Q${x - w / 2} ${y} ${x - w / 2 + 6} ${y}H${x + w / 2 - 6}Q${x + w / 2} ${y} ${x + w / 2} ${y - 6}V${y - h}`, 0, '#9FC0EA', 2.6);
  const nub = (n, s) => { let r = s || 7; const u = () => { r = (r + 0x6D2B79F5) | 0; let t = Math.imul(r ^ (r >>> 15), 1 | r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return Array.from({ length: n }, () => [u(), u()]); };   // puntos repartidos, siempre los mismos
  const agua = (x, y, k, g) => P(x, y, k || 1, at(-8, 7, 5.4, 'H') + at(8, 7, 5.4, 'H') + at(0, 0, 9, 'O'), g);
  const lew = (x, y, t, p, c) => T(x, y + 7, t, 20, '#fff') + p.split('').map((n, i) => { const [a, b, h] = [[0, -18, 1], [18, 0, 0], [0, 18, 1], [-18, 0, 0]][i], q = d => C(x + a + (h ? d : 0), y + b + (h ? 0 : d), 3, c || '#5CC8FF'); return n === '2' ? q(-4.5) + q(4.5) : n === '1' ? q(0) : ''; }).join('');
  const lb = (x, y, g, c, l, a) => G(`translate(${x} ${y}) rotate(${g})`, D(`M0 0C-${a} -${l * .5} -${a * .9} -${l} 0 -${l}C${a * .9} -${l} ${a} -${l * .5} 0 0Z`, c, 'rgba(255,255,255,.5)', 1));
  const par = (x, y, g) => G(`translate(${x} ${y}) rotate(${g})`, E(0, -20, 9, 15, '#FFD21A', ' fill-opacity=".45"' + st('#FFD21A', 1.4)) + C(-3.5, -22, 2.6, '#5CC8FF') + C(3.5, -22, 2.6, '#5CC8FF'));

  LAM.tiposenlace = (N, _, k) => cel([
    () => at(44, 52, 20, 'Na', 'Na¹⁺', 12) + at(116, 52, 27, 'Cl', 'Cl¹⁻', 14) + mueve(ele(0, 0, 5), '44 26;80 12;110 22;110 22', 2.4) + D('M46 24Q80 0 108 20', 0, '#5CC8FF', 1.8, ' stroke-dasharray="3 5"') + T(80, 100, 'uno cede, otro gana', 11, GR),
    () => C(62, 52, 32, '#8794AE', ' fill-opacity=".3"' + st('#DCE5F2', 1.6)) + C(98, 52, 32, '#8794AE', ' fill-opacity=".3"' + st('#DCE5F2', 1.6)) + at(54, 52, 12, 'H', 'H') + at(106, 52, 12, 'H', 'H') + G('translate(80 52)', gira(ele(0, -8, 4.6) + ele(0, 8, 4.6), 2.4)) + T(80, 100, 'comparten un par', 11, GR),
    () => [0, 1, 2].map(j => [0, 1, 2, 3].map(i => at(26 + i * 36, 22 + j * 30, 11, 'M', '+', 14)).join('')).join('') + nub(12, 5).map((p, i) => mueve(ele(0, 0, 3.6), `${(16 + p[0] * 60).toFixed(0)} ${(14 + p[1] * 70).toFixed(0)};${(90 + p[1] * 56).toFixed(0)} ${(14 + p[0] * 70).toFixed(0)};${(16 + p[0] * 60).toFixed(0)} ${(14 + p[1] * 70).toFixed(0)}`, 2.6 + i * .2)).join('') + T(80, 104, 'mar de electrones', 11, GR)][k](), N[k]);
  LAM.tiposenlace.rejilla = 3;

  LAM.lewisgrupos = N => {
    const H = 150, d = [['Li', '0100', 'IA'], ['Be', '0101', 'IIA'], ['B', '1101', 'IIIA'], ['C', '1111', 'IVA'], ['N', '2111', 'VA'], ['O', '2121', 'VIA'], ['F', '2221', 'VIIA'], ['Ne', '2222', 'VIIIA']];
    return lam(d.map((x, i) => R(8 + i * 53.4, 14, 49, 122, 10, '#1A2250', st('#5E6E9E', 1.4)) + T(32.5 + i * 53.4, 36, x[2], 12, '#FFC93C') + G(`translate(${32.5 + i * 53.4} 82) scale(.92)`, lew(0, 0, x[0], x[1])) + T(32.5 + i * 53.4, 128, i + 1 + ' e⁻', 11, GR)).join(''), H, 'Símbolos de Lewis');
  };

  LAM.escalaen = N => {
    const H = 226, X = v => 40 + v / 3.3 * 360; let s = '<defs><linearGradient id="qEn"><stop offset="0" stop-color="#8BE04E"/><stop offset=".3" stop-color="#5CC8FF"/><stop offset=".6" stop-color="#C9A6FF"/><stop offset="1" stop-color="#FF8FBE"/></linearGradient></defs>' + R(40, 96, 360, 26, 13, 'url(#qEn)', st(OS, 2));
    s += [[0, '0'], [.4, '0,4'], [1.7, '1,7'], [3.3, '3,3']].map(p => D(`M${X(p[0]).toFixed(1)} 90V128`, 0, '#8FA3D9', 2.6) + T(X(p[0]).toFixed(1), 146, p[1], 14)).join('') + T(220, 170, 'diferencia de electronegatividad (ΔEN)', 12, GR);
    s += [[0, 'Cl₂', 0], [.9, 'HCl', 1], [1.4, 'H₂O', 1], [2.1, 'NaCl', 2], [3.2, 'KF', 2]].map(p => C(X(p[1] === 'Cl₂' ? .05 : p[0]).toFixed(1), 109, 6, '#fff', st(OS, 2)) + T(X(p[0] || .08).toFixed(1), 208, p[1], 13, '#FFC93C') + D(`M${X(p[0] || .05).toFixed(1)} 116V194`, 0, '#5E6E9E', 1.4, ' stroke-dasharray="3 4"')).join('');
    return lam(s + L(N, 0, 62, 24, 58, 96) + L(N, 1, 176, 56, 150, 96) + L(N, 2, 328, 24, 330, 96), H, 'Escala de diferencia de electronegatividad');
  };

  LAM.covalentes = (N, _, k) => cel([
    () => enl(48, 50, 112, 50, 1) + at(48, 50, 24, 'Cl', 'Cl') + at(112, 50, 24, 'Cl', 'Cl') + T(80, 98, '1 par', 13, '#FFC93C'),
    () => enl(48, 50, 112, 50, 2) + at(48, 50, 22, 'O', 'O') + at(112, 50, 22, 'O', 'O') + T(80, 98, '2 pares', 13, '#FFC93C'),
    () => enl(48, 50, 112, 50, 3) + at(48, 50, 22, 'N', 'N') + at(112, 50, 22, 'N', 'N') + T(80, 98, '3 pares', 13, '#FFC93C'),
    () => par(60, 60, 90) + meF(84, 60, 104, 60, '#FF9F5A', 3) + enl(48, 60, 48, 22, 1) + enl(48, 60, 16, 78, 1) + enl(48, 60, 76, 90, 1) + at(48, 60, 17, 'N', 'N') + at(48, 20, 9, 'H') + at(16, 80, 9, 'H') + at(78, 92, 9, 'H') + mueve(at(0, 0, 12, 'H', 'H⁺', 12), '138 60;118 60;118 60;138 60', 3)][k](), N[k]);
  LAM.covalentes.rejilla = 4;

  LAM.sigmapi = (N, _, k) => cel(D('M14 52H146', 0, '#5E6E9E', 1.4, ' stroke-dasharray="4 4"') + (k ? [48, 112].map(x => lb(x, 52, 0, 'url(#qY)', 38, 20) + lb(x, 52, 180, 'url(#qX)', 38, 20)).join('') + sm(D('M52 22Q80 10 108 22M52 82Q80 94 108 82', 0, '#FFD21A', 4), '1;.3;1', 1.8) + T(80, 56, 'π', 20, '#FFD21A') : mueve(lb(24, 52, 90, 'url(#qP)', 54, 22), '-4 0;2 0;-4 0', 2.4) + mueve(lb(136, 52, 270, 'url(#qCl)', 54, 22), '4 0;-2 0;4 0', 2.4) + E(80, 52, 9, 13, '#FFD21A', ' fill-opacity=".9"') + T(80, 100, 'σ', 20, '#FFD21A')) + C(k ? 48 : 24, 52, 5, '#fff', st(OS, 1.4)) + C(k ? 112 : 136, 52, 5, '#fff', st(OS, 1.4)), N[k]);
  LAM.sigmapi.rejilla = 2;

  LAM.hibridos = (N, _, k) => { const g = [[90, 270], [0, 120, 240], [0, 112, 172, 248]][k], c = ['url(#qX)', 'url(#qCl)', 'url(#qP)'][k]; return cel(G('translate(80 55)', gira(g.map(a => lb(0, 0, a, c, 44, 22)).join(''), 16) + C(0, 0, 5, '#fff', st(OS, 1.5))) + T(154, 102, ['180°', '120°', '109,5°'][k], 13, '#FFC93C', 'end'), N[k]); };
  LAM.hibridos.rejilla = 3;

  LAM.geometrias = (N, _, k) => cel([
    () => enl(80, 50, 34, 50, 2) + enl(80, 50, 126, 50, 2) + at(80, 50, 17, 'C', 'C') + at(32, 50, 15, 'O', 'O') + at(128, 50, 15, 'O', 'O') + T(80, 98, 'CO₂ · 180°', 13, '#FFC93C'),
    () => enl(80, 54, 80, 18, 1) + enl(80, 54, 44, 78, 1) + enl(80, 54, 116, 78, 1) + at(80, 54, 15, 'Y', 'B', 14) + at(80, 16, 13, 'Cl', 'F') + at(42, 78, 13, 'Cl', 'F') + at(118, 78, 13, 'Cl', 'F') + T(80, 104, 'BF₃ · 120°', 13, '#FFC93C'),
    () => enl(80, 48, 80, 14, 1) + enl(80, 48, 42, 66, 1) + enl(80, 48, 120, 60, 1) + D('M80 48L96 84L104 80Z', '#D5DDF0') + at(80, 48, 16, 'C', 'C') + at(80, 13, 10, 'H', 'H') + at(40, 67, 10, 'H', 'H') + at(122, 61, 10, 'H', 'H') + at(100, 82, 11, 'H', 'H') + T(36, 100, 'CH₄', 13, '#FFC93C') + T(132, 100, '109,5°', 12, '#FFC93C'),
    () => par(80, 44, 0) + enl(80, 46, 42, 74, 1) + enl(80, 46, 118, 74, 1) + D('M80 46L74 84L84 84Z', '#D5DDF0') + at(80, 46, 16, 'N', 'N') + at(40, 75, 10, 'H', 'H') + at(120, 75, 10, 'H', 'H') + at(79, 86, 11, 'H', 'H') + T(24, 102, 'NH₃', 13, '#FFC93C') + T(136, 102, '107°', 12, '#FFC93C'),
    () => par(76, 48, -38) + par(84, 48, 38) + enl(80, 50, 44, 80, 1) + enl(80, 50, 116, 80, 1) + at(80, 50, 18, 'O', 'O') + at(42, 82, 11, 'H', 'H') + at(118, 82, 11, 'H', 'H') + T(24, 26, 'H₂O', 13, '#FFC93C') + T(136, 26, '104,5°', 12, '#FFC93C'),
    () => par(80, 42, 0) + enl(80, 46, 38, 72, 2) + enl(80, 46, 122, 72, 2) + at(80, 46, 18, 'S', 'S') + at(36, 74, 14, 'O', 'O') + at(124, 74, 14, 'O', 'O') + T(80, 100, 'SO₂ · 119°', 12, '#FFC93C')][k](), N[k]);
  LAM.geometrias.rejilla = 3;

  LAM.polaridad = (N, _, k) => cel(k ? enl(80, 34, 46, 64, 1) + enl(80, 34, 114, 64, 1) + at(80, 34, 18, 'O', 'O') + at(44, 66, 12, 'H', 'H') + at(116, 66, 12, 'H', 'H') + T(110, 24, 'δ⁻', 14, '#FF9A90') + T(22, 62, 'δ⁺', 14, '#5CC8FF') + T(140, 62, 'δ⁺', 14, '#5CC8FF') + sm(meF(80, 96, 80, 62, '#8BE04E', 4), '1;.4;1', 1.6) + T(80, 106, 'μ ≠ 0', 12, '#8BE04E') : enl(80, 44, 34, 44, 2) + enl(80, 44, 126, 44, 2) + at(80, 44, 16, 'C', 'C') + at(32, 44, 15, 'O', 'O') + at(128, 44, 15, 'O', 'O') + sm(meF(70, 74, 28, 74, '#FF8FBE', 4) + meF(90, 74, 132, 74, '#FF8FBE', 4), '1;.4;1', 1.6) + T(80, 100, 'se anulan: μ = 0', 13, '#FF8FBE'), N[k]);
  LAM.polaridad.rejilla = 2;

  LAM.intermol = (N, _, k) => { const pd = '<path d="M%s" fill="none" stroke="#FFD21A" stroke-width="3.4" stroke-dasharray="1 7" stroke-linecap="round"/>', p = d => sm(pd.replace('%s', d), '1;.35;1', 1.4); return cel([
    () => [48, 112].map((x, i) => E(x, 50, 28, 24, 'url(#qX)', ' fill-opacity=".85"') + mueve(C(x - 10, 50, 3, '#fff') + C(x - 4, 42, 3, '#fff') + C(x - 6, 60, 3, '#fff'), '0 0;14 0;0 0', 1.6)).join('') + p('78 50H84') + T(80, 98, 'dipolos instantáneos', 11, GR),
    () => mueve(enl(24, 48, 54, 48, 1) + at(22, 48, 11, 'H', 'H') + at(52, 48, 18, 'Cl', 'Cl', 13), '0 0;4 0;0 0', 1.8) + mueve(enl(104, 48, 134, 48, 1) + at(104, 48, 11, 'H', 'H') + at(134, 48, 18, 'Cl', 'Cl', 13), '0 0;-4 0;0 0', 1.8) + p('75 48H90') + T(22, 80, 'δ⁺', 13, '#5CC8FF') + T(52, 82, 'δ⁻', 13, '#8BE04E') + T(104, 80, 'δ⁺', 13, '#5CC8FF') + T(134, 82, 'δ⁻', 13, '#8BE04E'),
    () => enl(48, 34, 24, 52, 1) + enl(48, 34, 78, 46, 1) + at(48, 34, 15, 'O', 'O') + at(22, 53, 9, 'H') + at(78, 46, 9, 'H', 'H') + enl(118, 62, 108, 90, 1) + enl(118, 62, 144, 78, 1) + at(118, 62, 15, 'O', 'O') + at(106, 92, 9, 'H') + at(145, 79, 9, 'H') + p('89 50L102 56') + T(48, 92, 'O–H···O', 13, '#FFD21A')][k](), N[k]); };
  LAM.intermol.rejilla = 3;

  LAM.ebullhid = N => {
    const H = 330, X = i => 122 + i * 82, Y = t => +(252 - (t + 180) * .72).toFixed(1), d = [['#5CC8FF', [100, -60, -41, -2], ['H₂O', 'H₂S', 'H₂Se', 'H₂Te']], ['#8BE04E', [20, -85, -67, -35], ['HF', 'HCl', 'HBr', 'HI']], ['#C9A6FF', [-33, -88, -62, -17], ['NH₃', 'PH₃', 'AsH₃', 'SbH₃']], ['#FF9F5A', [-161, -112, -88, -52], ['CH₄', 'SiH₄', 'GeH₄', 'SnH₄']]];
    const s = ejes(64, 262, 352, 226, 'Periodo del elemento', 'Temperatura de ebullición (°C)', 13, 44) + [-150, -100, -50, 0, 50, 100].map(t => T(56, Y(t) + 4, t, 11, GR, 'end')).join('') + [2, 3, 4, 5].map((p, i) => T(X(i), 277, '', 1) + C(X(i), 262, 3, '#8FA3D9')).join('') + d.map(x => D('M' + x[1].map((t, i) => X(i) + ' ' + Y(t)).join('L'), 0, x[0], 3) + x[1].map((t, i) => C(X(i), Y(t), 5.4, x[0], st(OS, 1.4))).join('')).join('') + d.map((x, j) => T(X(0) - 8, Y(x[1][0]) - 9, x[2][0], 13, x[0], 'end') + T(X(3) + 8, Y(x[1][3]) + [-2, 5, 3, 9][j], x[2][3], 11, x[0], 'start')).join('') + sm(C(X(0), Y(100), 13, 'none', st('#FFD21A', 2.4)) + C(X(0), Y(20), 13, 'none', st('#FFD21A', 2.4)) + C(X(0), Y(-33), 13, 'none', st('#FFD21A', 2.4)), '1;.2;1', 1.6);
    return lam(s + L(N, 0, 270, 50, X(0) + 10, Y(100) + 2) + L(N, 1, 330, 236, X(1), Y(-112)), H, 'Temperatura de ebullición de los hidruros');
  };
})();
