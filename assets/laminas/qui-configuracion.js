/* Láminas de Química · Configuración electrónica y números cuánticos (ver MCLamKit en assets/teoria-laminas.js; usa escena y tira de hu-kit.js) */
(function () {
  const { LAM, T, C, E, R, D, G, L, svg, recorta, meCel, meF, meFl, meBri, punta } = window.MCLamKit;
  const OS = '#0A0D20', NOCHE = '#141B3E', AM = '#FFD21A', VE = '#8BE04E', CE = '#5CC8FF', RS = '#FF8FBE', NJ = '#FF9F5A', VI = '#C9A6FF', GR = '#AEB9D6';
  // Átomos: color fijo por elemento (C gris, H blanco, O rojo, N azul, Cl verde, S amarillo, Na morado, M metal)
  const EL = { H: ['#fff', '#DCE5F2', '#8794AE'], O: ['#FF9A90', '#E8392E', '#7A0E0A'], C: ['#9AA3B8', '#525B73', '#1B2030'], N: ['#A9C1FF', '#3F6BE8', '#142A6E'], Cl: ['#CFF7A6', '#5FC22A', '#1F5A0C'], S: ['#FFF3A6', '#F2C21A', '#7A5A08'], Na: ['#E2C4FF', '#9B5BE8', '#43197E'], M: ['#F2F6FB', '#9FB0C6', '#47546A'], P: ['#FFD5A8', '#F08A2A', '#7A3A08'], X: ['#A6F1FF', '#22B8D6', '#0B4E63'], Y: ['#FFC6DE', '#F0559A', '#7A1646'], Cu: ['#FFCBA0', '#D9733A', '#6E2E0E'], Au: ['#FFF0A0', '#F0B81A', '#8A5A00'] };
  const qD = '<defs>' + Object.keys(EL).map(k => `<radialGradient id="q${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${EL[k][0]}"/><stop offset=".5" stop-color="${EL[k][1]}"/><stop offset="1" stop-color="${EL[k][2]}"/></radialGradient>`).join('') + '<linearGradient id="qAg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD6FF"/><stop offset="1" stop-color="#1C6FC4"/></linearGradient><linearGradient id="qFu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF4B1F"/><stop offset=".6" stop-color="#FFA51F"/><stop offset="1" stop-color="#FFE66B"/></linearGradient></defs>';
  const st = (c, w) => ` stroke="${c || OS}" stroke-width="${w || 2}"`;
  const at = (x, y, r, e, t, z) => C(x, y, r, `url(#q${e})`, st(EL[e][2], 1)) + (t ? T(x, y + (z || r * .9) * .36, t, z || r * .9, /^(H|S|Cl|M|Au|P|X)$/.test(e) ? '#10142A' : '#fff') : '');
  const ele = (x, y, r) => C(x, y, r || 5, '#5CC8FF', st('#0B3A5E', 1.4)) + D(`M${x - (r || 5) * .5} ${y}h${r || 5}`, 0, '#062338', 1.6);
  const gira = (h, t, i) => `<g>${h}<animateTransform attributeName="transform" type="rotate" from="${i ? 360 : 0}" to="${i ? 0 : 360}" dur="${t || 6}s" repeatCount="indefinite"/></g>`;
  const mueve = (h, v, t, b) => `<g${/^0 0/.test(v) ? '' : ` transform="translate(${v.split(';')[0]})"`}>${h}<animateTransform attributeName="transform" type="translate" values="${v}" dur="${t || 3}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  const sm = (h, v, t, a, b) => `<g>${h}<animate attributeName="${a || 'opacity'}" values="${v}" dur="${t || 2}s" begin="${b || 0}s" repeatCount="indefinite"/></g>`;
  // Trazo fino: líneas y letras más delgadas; las letras propias del dibujo, un poco más chicas (los rótulos L no cambian de tamaño)
  const fino = h => h.replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${+(n * .62).toFixed(2)}"`).replace(/font-weight="1000"/g, 'font-weight="700"');
  const chico = h => h.replace(/font-size="([\d.]+)"/g, (_, n) => `font-size="${+(n > 60 ? n * .72 : n > 11 ? n * .86 : +n).toFixed(1)}"`);
  const cel = (s, n, w, h) => meCel(qD + R(0, 0, w || 160, h || 110, 0, NOCHE) + fino(chico(s)), w || 160, h || 110, n);
  const lam = (s, H, n) => recorta(svg(qD + R(0, 0, 440, H, 14, NOCHE) + fino(s), H, n));
  const izq = (x, y, t, z, c) => T(x, y, t, z || 13, c || '#fff', 'start');
  const nub = (n, s) => { let r = s || 7; const u = () => { r = (r + 0x6D2B79F5) | 0; let t = Math.imul(r ^ (r >>> 15), 1 | r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return Array.from({ length: n }, () => [u(), u()]); };   // puntos repartidos, siempre los mismos
  const cj = (x, y, a, w, c) => { w = w || 22; const f = (d, k) => D(d > 0 ? `M${k} ${y + w - 4}V${y + 5}M${k - 3} ${y + 8.4}L${k} ${y + 4}L${k + 3} ${y + 8.4}` : `M${k} ${y + 4}V${y + w - 5}M${k - 3} ${y + w - 8.4}L${k} ${y + w - 4}L${k + 3} ${y + w - 8.4}`, 0, d > 0 ? '#FFC93C' : '#5CC8FF', 2.2); return a.split('').map((e, i) => R(x + i * (w + 2), y, w, w, 4, '#1A2250', st(c || '#7F8FCB', 1.6)) + (e === '2' ? f(1, x + i * (w + 2) + w * .32) + f(-1, x + i * (w + 2) + w * .7) : e === '1' ? f(1, x + i * (w + 2) + w / 2) : '')).join(''); };
  const lob = (g, c, l, a) => G(`rotate(${g})`, D(`M0 0C-${a} -${l * .5} -${a * .9} -${l} 0 -${l}C${a * .9} -${l} ${a} -${l * .5} 0 0Z`, c, 'rgba(255,255,255,.55)', 1));
  const op = (h, v, t, d) => `<g>${h}<animate attributeName="opacity" values="${v}" keyTimes="${t}" dur="${d}s" repeatCount="indefinite"/></g>`;
  const { escena, tira } = window.MCHistU;
  const conD = h => h.replace('<defs>', qD.replace('</defs>', ''));   // las bolas usan los degradados de qD
  const tiraF = (n, f) => tira(n, () => f().map(h => conD(fino(chico(h)))));
  // Electrón que gira sobre su eje: los meridianos pasan por delante (s = 1 hacia la derecha, −1 hacia la izquierda)
  const espin = (x, y, r, s, c) => { const V = [-1, -.87, -.5, 0, .5, .87, 1].map(v => `${(v * s).toFixed(2)} 1`).join(';'); return C(x, y, r, 'url(#qEs)', st('#0B3A5E', 1.6)) + G(`translate(${x} ${y})`, [0, .5, 1, 1.5].map(b => `<g transform="scale(${(b - .75).toFixed(2)} 1)">${D(`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}`, 0, '#0B3A5E', 1.6, ' stroke-opacity=".6" vector-effect="non-scaling-stroke"')}<animateTransform attributeName="transform" type="scale" values="${V}" dur="2s" begin="${-b}s" repeatCount="indefinite"/></g>`).join('') + E(0, 0, r, r * .3, 'none', st('#0B3A5E', 1.2) + ' stroke-opacity=".45"') + R(-r * .42, -2, r * .84, 4, 1, '#062338')) + E(x - r * .36, y - r * .5, r * .26, r * .15, '#fff', ' fill-opacity=".7"'); };
  const qE = '<defs><radialGradient id="qEs" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#D9F4FF"/><stop offset=".5" stop-color="#5CC8FF"/><stop offset="1" stop-color="#1C6FA8"/></radialGradient></defs>';
  const N1 = '#141B3E', N2 = '#26306A', CS = ['#FFC93C', '#5CC8FF', '#8BE04E', '#FF8FBE'], NO = '#FF5F6E', SI = '#8BE04E';   // color fijo de s, p, d y f
  const esc3 = (d, h) => escena(d, N1, N2, h);
  // Flechas sueltas de electrones: u = 1 hacia arriba (+½), −1 hacia abajo (−½)
  const fle = (x, y, h, u) => { const c = u > 0 ? '#FFC93C' : '#5CC8FF', a = u > 0 ? y - h / 2 : y + h / 2, b = u > 0 ? y + h / 2 : y - h / 2, k = h * .24 * u; return D(`M${x} ${b}V${a}M${(x - h * .2).toFixed(1)} ${(a + k).toFixed(1)}L${x} ${a}L${(x + h * .2).toFixed(1)} ${(a + k).toFixed(1)}`, 0, c, 3); };
  const caja = (x, y, w, c, q) => R(x, y, w, w, 4, '#1A2250', st(c || '#7F8FCB', 1.6) + (q || ''));
  const bien = (x, y, k) => C(x, y, 9 * (k || 1), SI) + D(`M${x - 4} ${y}l3 3.500l5.500 -7`, 0, '#10142A', 3), mal = (x, y, k) => C(x, y, 9 * (k || 1), NO) + D(`M${x - 3.5} ${y - 3.5}l7 7M${x + 3.5} ${y - 3.5}l-7 7`, 0, '#fff', 3);
  // Subnivel escrito con su exponente
  const sub = (x, y, n, l, e, z, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z}" fill="${c || CS['spdf'.indexOf(l)]}">${n}${l}<tspan dy="${-z * .4}" font-size="${(z * .68).toFixed(1)}">${e}</tspan></text>`;
  const orb = (k, r) => [C(0, 0, r * .72, 'url(#qX)', ' fill-opacity=".92"'), lob(0, 'url(#qP)', r, r * .6) + lob(180, 'url(#qP)', r, r * .6), [45, 135, 225, 315].map(g => lob(g, 'url(#qCl)', r, r * .42)).join(''), [0, 45, 90, 135, 180, 225, 270, 315].map((g, i) => lob(g, i % 2 ? 'url(#qY)' : 'url(#qNa)', i % 2 ? r * .8 : r, r * .24)).join('')][k] + C(0, 0, 2.6, '#fff');
  const arco = (x, y, r, m, c, w, q) => { const a = Math.min(1.15, Math.asin(Math.min(1, m / r))); return D(`M${(x + r * Math.cos(a)).toFixed(1)} ${(y - r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`, 0, c, w, q); };
  const elA = (x, y, r, m, t, b) => { const a = Math.min(1.1, Math.asin(Math.min(1, m / r))) * .9, p = s => `${(x + r * Math.cos(a)).toFixed(1)} ${(y + s * r * Math.sin(a)).toFixed(1)}`; return meFl(`M${p(-1)}A${r} ${r} 0 0 1 ${p(1)}A${r} ${r} 0 0 0 ${p(-1)}`, ele(0, 0, 5), t, b); };
  // Átomo de capas: n = electrones por capa, r = radios, col = color de los electrones de cada capa
  const capas = (x, y, z, n, r, col, e) => r.map((q, i) => C(x, y, q, 'none', st('#8FA3D9', 1.8)) + G(`translate(${x} ${y})`, gira(Array.from({ length: n[i] }, (_, j) => { const a = j / n[i] * 6.2832; return C(+(q * Math.cos(a)).toFixed(1), +(q * Math.sin(a)).toFixed(1), e || 4, (col || [])[i] || '#5CC8FF', st('#0B3A5E', 1)); }).join(''), 14 + i * 5, i % 2))).join('') + at(x, y, Math.min(14, r[0] * .6), 'O', z, Math.min(12, r[0] * .5));

  // ===== Zona extranuclear =====
  LAM.orgzona = (N, _, k) => cel([
    () => at(18, 55, 11, 'O', '+', 14) + [38, 66, 94, 122].map((r, i) => arco(18, 55, r, 44, i === 2 ? AM : '#6E7FC0', i === 2 ? 5 : 2.4) + T(18 + r + 10, 60, i + 1, 14, i === 2 ? AM : GR)).join('') + elA(18, 55, 94, 44, 3, 0) + elA(18, 55, 94, 44, 3, 1.5) + T(134, 15, 'n = 3', 15, AM),
    () => [['3d', 5], ['3p', 3], ['3s', 1]].map((q, i) => T(20, 27 + i * 32, q[0], 15, CS[2 - i]) + Array.from({ length: q[1] }, (_, j) => caja(36 + j * 24, 11 + i * 32, 21, CS[2 - i])).join('')).join(''),
    () => D('M80 6V104M30 55H130', 0, '#5E6E9E', 1.4, ' stroke-dasharray="4 4"') + G('translate(80 55)', sm(orb(1, 46), '1;.7;1', 3)) + nub(26, 5).map((q, i) => C(80 + (q[0] - .5) * 26, 55 + (i % 2 ? -1 : 1) * (12 + q[1] * 28), 1.6, '#FFF4D0')).join(''),
    () => caja(52, 22, 56, AM) + mueve(fle(70, 50, 38, 1), '0 0;0 -3;0 0', 1.6) + mueve(fle(90, 50, 38, -1), '0 0;0 3;0 0', 1.6) + T(80, 99, 'máximo 2 e⁻', 14, '#fff')][k](), N[k]);
  LAM.orgzona.rejilla = 4;

  LAM.capasq = N => {
    const H = 330, X = 30, Y = 150, r = [56, 108, 160, 212, 264, 316, 368];
    let s = at(X, Y, 22, 'O', '+', 24);
    r.forEach((q, i) => { const a = Math.min(1.15, Math.asin(Math.min(1, 80 / q))); s += arco(X, Y, q, 80, ['#FFD21A', '#D9D94A', '#8BE04E', '#4FD0B0', '#5CC8FF', '#9FA8FF', '#FF8FBE'][i], 4) + elA(X, Y, q, 80, 3 + i * .7, 0) + T(X + q * Math.cos(a) + 8, Y - q * Math.sin(a) - 9, 'KLMNOPQ'[i], 20, '#fff') + T(X + q * Math.cos(a) + 6, Y + q * Math.sin(a) + 18, i + 1, 15, GR); });
    s += T(26, 248, 'n =', 15, GR);
    return lam(s + L(N, 0, 60, 20, 61, 64) + L(N, 1, 62, 280) + meF(118, 280, 408, 280, NJ, 5) + L(N, 2, 74, 312) + meF(408, 312, 150, 312, SI, 5), H, 'Capas o niveles de energía de la K a la Q');
  };

  LAM.orbitales = (N, _, k) => cel(D('M80 6V104M24 55H136', 0, '#5E6E9E', 1.4, ' stroke-dasharray="4 4"') + G('translate(80 55)', k ? gira(orb(k, 46), 12 + k * 4) : sm(orb(0, 46), '1;.75;1', 3)), N[k]);
  LAM.orbitales.rejilla = 4;

  const puntos = (f, n) => nub(n, 23).map((q, i) => { const p = f(q, i); return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.7" fill="#CDEBFF" fill-opacity="${(.95 - q[0] * .5).toFixed(2)}"><animate attributeName="opacity" values="1;1;.1;1" keyTimes="0;.6;.8;1" dur="${(2 + (i % 5) * .5).toFixed(1)}s" begin="${-(i % 7) * .4}s" repeatCount="indefinite"/></circle>`; }).join('');
  tiraF('reempe', () => [
    esc3('Zona donde es más probable hallar al electrón', D('M120 8V126M52 67H188', 0, '#5E6E9E', 1.6, ' stroke-dasharray="5 5"') + E(120, 67, 54, 54, '#5CC8FF', ' fill-opacity=".16"' + st('#5CC8FF', 1.6)) + puntos(q => { const r = q[0] * 50, a = q[1] * 6.283; return [120 + r * Math.cos(a), 67 + r * Math.sin(a)]; }, 120) + at(120, 67, 6, 'O') + izq(182, 30, 'más', 14, '#fff') + izq(182, 46, 'probable', 14, '#fff') + D('M178 38L140 54', 0, '#fff', 1.8)),
    esc3('Un orbital guarda dos electrones con giro opuesto', caja(78, 24, 84, AM) + mueve(fle(103, 66, 56, 1), '0 0;0 -4;0 0', 1.6) + mueve(fle(137, 66, 56, -1), '0 0;0 4;0 0', 1.6) + T(120, 127, '2 electrones, giros opuestos', 14, '#fff')),
    esc3('El electrón no sigue una trayectoria; se halla en una zona', C(62, 60, 36, 'none', st('#8FA3D9', 2.4)) + at(62, 60, 8, 'O') + G('translate(62 60)', gira(ele(36, 0, 5), 4)) + mal(98, 22) + T(62, 122, 'camino fijo', 14, '#fff') + C(178, 60, 40, '#5CC8FF', ' fill-opacity=".14"') + puntos(q => { const r = q[0] * 40, a = q[1] * 6.283; return [178 + r * Math.cos(a), 60 + r * Math.sin(a)]; }, 80) + at(178, 60, 7, 'O') + bien(216, 22) + T(178, 122, 'zona de probabilidad', 14, '#fff'))]);

  LAM.orbestado = (N, _, k) => cel(caja(50, 18, 60, [SI, AM, '#7F8FCB'][k], k === 2 ? ' stroke-dasharray="6 5"' : '') + [mueve(fle(70, 48, 40, 1), '0 0;0 -3;0 0', 1.6) + mueve(fle(90, 48, 40, -1), '0 0;0 3;0 0', 1.6), mueve(fle(80, 48, 40, 1), '0 0;0 -3;0 0', 1.6), ''][k] + T(80, 99, ['2 e⁻', '1 e⁻', '0 e⁻'][k], 17, '#fff'), N[k]);
  LAM.orbestado.rejilla = 3;

  // ===== Números cuánticos =====
  LAM.numcuant = (N, _, k) => cel([
    () => [16, 28, 40].map((r, i) => C(80, 48, r, 'none', st(['#FFD21A', '#8BE04E', '#5CC8FF'][i], 2.4))).join('') + at(80, 48, 7, 'O') + meF(80, 48, 117, 48, '#fff', 2.4) + G('translate(80 48)', gira(ele(40, 0, 5), 5)) + T(80, 104, '1, 2, 3, …', 14, '#fff'),
    () => [0, 1, 2].map(i => G(`translate(${30 + i * 50} 48)`, orb(i, 24)) + T(30 + i * 50, 96, 'spd'[i] + ' = ' + i, 14, CS[i])).join(''),
    () => [0, 1, 2].map(i => G(`translate(${32 + i * 48} 48)`, D('M-20 0H20M0 -26V26M-14 14L14 -14', 0, '#5E6E9E', 1.2) + G(`rotate(${[90, 0, 45][i]})`, orb(1, 24))) + T(32 + i * 48, 98, ['−1', '0', '+1'][i], 15, '#FFC93C')).join(''),
    () => qE + [48, 112].map((x, i) => espin(x, 46, 20, i ? -1 : 1, 0) + fle(x + (i ? 30 : -30), 46, 44, i ? -1 : 1) + T(x, 98, i ? '−½' : '+½', 16, '#fff')).join('')][k](), N[k]);
  LAM.numcuant.rejilla = 4;

  const gato = (x, y, q) => G(`translate(${x} ${y})`, D('M16 22Q38 20 32 2Q30 -6 36 -8', 0, OS, 9) + D('M16 22Q38 20 32 2Q30 -6 36 -8', 0, '#E8923A', 6) + D('M-15 28Q-20 -2 0 -4Q20 -2 16 28Z', '#E8923A', OS, 2) + D('M-6 28Q-8 8 0 8Q8 8 6 28Z', '#FFE3BC') + D('M-15 -10L-14 -32L-4 -24H4L14 -32L15 -10Q12 2 0 2Q-12 2 -15 -10Z', '#E8923A', OS, 2) + (q ? D('M-9 -14l6 6M-3 -14l-6 6M3 -14l6 6M9 -14l-6 6', 0, OS, 2.4) : sm(E(-6, -12, 3, 4.4, '#D8F7A0', st(OS, 1.4)) + E(6, -12, 3, 4.4, '#D8F7A0', st(OS, 1.4)) + E(-6, -12, 1, 3.4, OS) + E(6, -12, 1, 3.4, OS), '1;1;.1;1;1', 4)) + D('M-2 -6H2L0 -4ZM-4 -2Q0 1 4 -2M-10 -5H-20M-10 -3L-19 0M10 -5H20M10 -3L19 0', '#FF8FA8', OS, 1.2));
  LAM.gatosch = (N, _, k) => cel(R(0, 0, 220, 130, 0, '#1B2450') + D('M0 108H220V130H0Z', '#6B4524', '#3A2008', 1.4) + (k ?
    D('M60 58H160V112H60Z', '#C08A50', '#54300F', 2.4) + D('M60 58L36 40H72L84 58ZM160 58L184 40H148L136 58Z', '#D9A868', '#54300F', 2) + R(68, 58, 84, 20, 0, '#5A3A1C') + mueve(gato(110, 58), '0 0;0 -3;0 0', 2.4) + D('M60 78H160V112H60Z', '#C08A50', '#54300F', 2.4) + D('M176 82Q192 66 208 82Q192 98 176 82Z', '#fff', OS, 1.8) + C(192, 82, 7, '#3F7FE0', st(OS, 1.4)) + C(192, 82, 3, OS) + T(110, 100, 'un solo estado', 13.5, '#2A1606') :
    D('M58 24H162V112H58Z', '#C08A50', '#54300F', 2.4) + R(66, 32, 88, 72, 4, '#2A1C3E') + sm(gato(110, 74), '.95;.15;.95', 4) + `<g opacity=".45">${G('rotate(-90 110 74) translate(-14 0)', gato(110, 74, 1))}<animate attributeName="opacity" values=".2;.95;.2" dur="4s" repeatCount="indefinite"/></g>` + T(110, 20, 'vivo + muerto', 14, '#FFE58A') + T(30, 74, '?', 40, '#9FDCFF') + T(190, 74, '?', 40, '#9FDCFF')), N[k], 220, 130);
  LAM.gatosch.rejilla = 2;

  const recta = (y, a, b, x1, x2, q) => D(`M${x1 - 12} ${y}H${x2 + 12}`, 0, '#8FA3D9', 3) + Array.from({ length: b - a + 1 }, (_, i) => { const x = x1 + (x2 - x1) * i / (b - a), v = a + i; return D(`M${x} ${y - 6}V${y + 6}`, 0, '#8FA3D9', 3) + T(x, y + 25, (v < 0 ? '−' : v > 0 && q ? '+' : '') + Math.abs(v), 17, '#fff'); }).join('');
  tiraF('tamn', () => [
    esc3('El número n indica el nivel del electrón', at(24, 67, 14, 'O', '+', 18) + [52, 92, 132, 172].map((r, i) => arco(24, 67, r, 52, i === 2 ? AM : '#6E7FC0', i === 2 ? 5 : 2.4) + T(24 + r + 12, 72, i + 1, 15, i === 2 ? AM : GR)).join('') + elA(24, 67, 132, 52, 3.4, 0) + T(214, 24, 'n = 3', 16, AM)),
    esc3('A mayor n, más grande es el orbital', [[34, 16], [96, 30], [182, 46]].map((q, i) => C(q[0], 60, q[1], 'url(#qX)', ' fill-opacity=".85"' + st('#0B4E63', 1.2)) + (i ? C(q[0], 60, q[1] * .55, 'none', st('#0B4E63', 1.6) + ' stroke-dasharray="4 4"') : '') + T(q[0], 126, (i + 1) + 's', 17, '#fff')).join('')),
    esc3('Valores de n: enteros desde 1', recta(56, 1, 7, 26, 194) + T(222, 61, '… ∞', 17, AM) + meFl('M26 40H194', C(0, 0, 6, AM), 4) + T(120, 112, 'solo enteros, sin el cero', 14, GR))]);

  tiraF('formal', () => [
    esc3('El número ℓ indica el subnivel del electrón', [['3d', 5], ['3p', 3], ['3s', 1]].map((q, i) => T(34, 35 + i * 40, q[0], 18, CS[2 - i]) + Array.from({ length: q[1] }, (_, j) => caja(58 + j * 34, 14 + i * 40, 30, CS[2 - i])).join('')).join('') + mueve(fle(107, 69, 20, 1), '0 0;0 -2;0 0', 1.6) + meF(208, 69, 166, 69, AM, 3) + T(214, 60, 'ℓ = 1', 15, AM)),
    esc3('El número ℓ indica la forma del orbital', [0, 1, 2, 3].map(i => G(`translate(${32 + i * 59} 56)`, i ? gira(orb(i, 28), 12 + i * 3) : orb(0, 30)) + T(32 + i * 59, 116, 'spdf'[i], 18, CS[i])).join('')),
    esc3('Valores de ℓ: desde 0 hasta n − 1', recta(66, 0, 3, 40, 200) + ['s', 'p', 'd', 'f'].map((t, i) => T(40 + i * 160 / 3, 48, t, 20, CS[i])).join('') + T(120, 124, 'si n = 4: 0, 1, 2 y 3', 15, GR))]);

  tiraF('orienta', () => [
    esc3('El número mℓ indica en qué orbital está el electrón', [-1, 0, 1].map((v, i) => caja(38 + i * 58, 28, 48, i === 2 ? AM : '#7F8FCB') + T(62 + i * 58, 98, ['−1', '0', '+1'][i], 18, i === 2 ? AM : '#fff')).join('') + mueve(fle(178, 52, 34, 1), '0 0;0 -3;0 0', 1.6) + T(120, 124, 'está en mℓ = +1', 14, GR)),
    esc3('Los tres orbitales p apuntan a ejes distintos', [90, 45, 0].map((g, i) => { const x = 42 + i * 78; return D(`M${x - 32} 58H${x + 32}M${x} 22V94M${x - 23} 81L${x + 23} 35`, 0, '#7F8FCB', 1.6) + G(`translate(${x} 58)`, G(`rotate(${g})`, sm(orb(1, 32), '1;.78;1', 3, 0, i * .5))) + T(x, 122, ['pₓ', 'p_y', 'p_z'][i].replace('_y', '<tspan dy="5" font-size="11">y</tspan>').replace('_z', '<tspan dy="5" font-size="11">z</tspan>').replace('ₓ', '<tspan dy="5" font-size="11">x</tspan>'), 18, '#fff'); }).join('')),
    esc3('Valores de mℓ: de −ℓ a +ℓ', recta(58, -2, 2, 34, 206, 1) + meFl('M34 40H206H34', C(0, 0, 6, AM), 5) + T(120, 118, 'si ℓ = 2: cinco valores', 15, GR))]);

  LAM.mlcajas = N => {
    const H = 292; let s = '';
    for (let l = 0; l < 4; l++) for (let j = 0; j <= 2 * l; j++) { const x = 128 + (3 - l) * 21 + j * 42, y = 14 + l * 69, v = j - l; s += caja(x, y, 36, CS[l]) + op(fle(x + 12, y + 18, 24, 1), '0;0;1;1;0', `0;${(.04 + j * .05).toFixed(2)};${(.07 + j * .05).toFixed(2)};.95;1`, 7) + op(fle(x + 24, y + 18, 24, -1), '0;0;1;1;0', `0;${(.42 + j * .05).toFixed(2)};${(.45 + j * .05).toFixed(2)};.95;1`, 7) + T(x + 18, y + 53, (v < 0 ? '−' : v ? '+' : '') + Math.abs(v), 15, '#fff'); }
    return lam(s + [0, 1, 2, 3].map(l => L(N, l, 58, 32 + l * 69)).join(''), H, 'Orbitales y valores de mℓ de cada subnivel');
  };

  LAM.girosp = (N, _, k) => cel(qE + D('M80 4V106', 0, '#8FA3D9', 1.8, ' stroke-dasharray="5 4"') + espin(80, 52, 27, k ? -1 : 1, 0) + D(k ? 'M48 74Q80 98 112 74' : 'M48 74Q80 98 112 74', 0, '#fff', 2.6) + (k ? D('M50 84L47 73L58 75', 0, '#fff', 2.6) : D('M110 84L113 73L102 75', 0, '#fff', 2.6)) + mueve(fle(138, 50, 52, k ? -1 : 1), k ? '0 0;0 4;0 0' : '0 0;0 -4;0 0', 1.6) + T(24, 57, k ? '−½' : '+½', 21, k ? '#5CC8FF' : '#FFC93C'), N[k]);
  LAM.girosp.rejilla = 2;

  tiraF('revisanq', () => { const g = (a, b, t, ok) => R(18, 22, 204, 44, 10, '#1A2250', st('#3C4C8F', 1.6)) + ['3', '1', '−1', '+½'].map((q, i) => { const x = 46 + i * 50; return (i === a || i === b ? sm(R(x - 20, 27, 40, 34, 8, AM, ' fill-opacity=".25"' + st(AM, 2)), '1;.5;1', 2) : '') + T(x, 52, q, 21, i === a || i === b ? AM : '#fff') + T(x, 16, ['n', 'ℓ', 'mℓ', 'ms'][i], 14, GR); }).join('') + T(112, 104, t, 18, '#fff') + bien(206, 98, 1.2); return [
    esc3('ℓ es menor que n', g(0, 1, '1 es menor que 3')), esc3('mℓ está entre −ℓ y +ℓ', g(1, 2, '−1 está entre −1 y +1')), esc3('ms es +½ o −½', g(3, 3, 'es +½ o −½'))]; });

  LAM.arbolnq = N => {
    const H = 262, w = 27, g = [[142], [188, 218, 248], [294, 324, 354, 384, 414].map(x => x - 6)], cx = [142 + w / 2, 218 + w / 2, 348 + w / 2], y1 = 34, y2 = 118, y3 = 196; let s = '';
    cx.forEach((x, l) => { s += D(`M230 ${y1 + 18}C230 ${y1 + 50} ${x} ${y1 + 40} ${x} ${y2 - 18}`, 0, CS[l], 3); g[l].forEach((q, j) => { const v = j - l; s += D(`M${x} ${y2 + 18}C${x} ${y2 + 42} ${q + w / 2} ${y2 + 36} ${q + w / 2} ${y3 - 1}`, 0, CS[l], 2) + caja(q, y3, w, CS[l]) + mueve(fle(q + 9, y3 + w / 2, 17, 1), '0 0;0 -1.500;0 0', 1.6) + mueve(fle(q + 18, y3 + w / 2, 17, -1), '0 0;0 1.500;0 0', 1.6) + T(q + w / 2, y3 + 45, (v < 0 ? '−' : v ? '+' : '') + Math.abs(v), 13.5, '#fff'); }); s += R(x - 28, y2 - 18, 56, 36, 10, '#1A2250', st(CS[l], 2.4)) + T(x, y2 - 1, 'ℓ = ' + l, 14, '#fff') + T(x, y2 + 13, '3' + 'spd'[l], 14, CS[l]); });
    s += R(194, y1 - 18, 72, 36, 10, AM, st(OS, 2)) + T(230, y1 + 6, 'n = 3', 18, '#10142A');
    return lam(s + L(N, 0, 60, y1) + L(N, 1, 60, y2) + L(N, 2, 60, y3 + 14), H, 'Subniveles y orbitales del nivel 3');
  };

  // ===== Configuración electrónica =====
  LAM.notacq = N => lam(`<text x="196" y="150" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="112" fill="#FFC93C">4</text><text x="262" y="150" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="112" fill="#5CC8FF">p</text><text x="318" y="88" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="62" fill="#8BE04E">5</text>` + [0, 1, 2].map(i => caja(164 + i * 46, 196, 40, CS[1]) + mueve(fle(177 + i * 46, 216, 26, 1), '0 0;0 -2;0 0', 1.6) + (i < 2 ? mueve(fle(191 + i * 46, 216, 26, -1), '0 0;0 2;0 0', 1.6) : '') + T(184 + i * 46, 254, ['−1', '0', '+1'][i], 14, '#fff')).join('') + L(N, 0, 62, 60, 170, 104) + L(N, 1, 70, 176, 240, 150) + L(N, 2, 372, 146, 326, 94), 268, 'Partes de la notación 4p⁵');

  LAM.energiarel = N => {
    const H = 300, a = [['1s', 1, 1], ['2s', 1, 2], ['2p', 3, 3], ['3s', 1, 3], ['3p', 3, 4], ['4s', 1, 4], ['3d', 5, 5], ['4p', 3, 5], ['5s', 1, 5]], X = i => 26 + i * 45, Y = i => 258 - i * 25;
    let s = a.map((q, i) => { const c = CS['spdf'.indexOf(q[0][1])], z = i === 5 || i === 6; return D(`M${X(i)} ${Y(i)}h43V274h-43Z`, z ? c : '#2A3570', '#10142A', 1.6, z ? ' fill-opacity=".45"' : ' data-papel="#DCE4F8"') + D(`M${X(i)} ${Y(i)}h43`, 0, c, 5) + T(X(i) + 21, Y(i) - 9, q[0], 17, c) + T(X(i) + 21, 268, q[2], 14, '#fff'); }).join('') + izq(26, 292, 'energía relativa (n + ℓ)', 13.5, GR) + meFl('M' + a.map((_, i) => `${X(i) + 8} ${Y(i) - 34}`).join('L'), ele(0, 0, 6.5), 8);
    return lam(s + L(N, 0, 66, 150, 77, 233) + L(N, 1, 160, 40, X(5) + 14, Y(5) - 25), H, 'Subniveles ordenados por su energía relativa');
  };

  LAM.reglasconf = (N, _, k) => cel([
    () => [['1s', 1, 0], ['2s', 1, 0], ['2p', 3, 1], ['3s', 1, 0]].map((q, i) => { const y = 108 - i * 29, x = 52 + i * 14; return T(x - 16, y + 17, q[0], 16, CS[q[2]]) + Array.from({ length: q[1] }, (_, j) => caja(x + j * 26, y, 23, CS[q[2]]) + op(fle(x + 7.5 + j * 26, y + 11.5, 15, 1), '0;0;1;1;0', `0;${(.05 + i * .18).toFixed(2)};${(.08 + i * .18).toFixed(2)};.96;1`, 7) + op(fle(x + 15.5 + j * 26, y + 11.5, 15, -1), '0;0;1;1;0', `0;${(.12 + i * .18).toFixed(2)};${(.15 + i * .18).toFixed(2)};.96;1`, 7)).join(''); }).join('') + meF(196, 126, 196, 20, NJ, 4) + `<text transform="translate(212 74) rotate(-90)" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="14" fill="${NJ}">energía</text>`,
    () => [0, 1].map(i => { const x = 60 + i * 100; return caja(x - 27, 22, 54, i ? SI : NO) + fle(x - 10, 49, 36, 1) + mueve(fle(x + 10, 49, 36, i ? -1 : 1), i ? '0 0;0 3;0 0' : '-1.500 0;1.500 0;-1.500 0', i ? 1.6 : .4) + (i ? bien(x + 30, 20) : mal(x + 30, 20)) + T(x, 100, '(1, 0, 0, +½)', 14, '#fff') + T(x, 120, i ? '(1, 0, 0, −½)' : '(1, 0, 0, +½)', 14, i ? '#8BE04E' : '#FF9AA4'); }).join(''),
    () => T(28, 45, '3p⁴', 19, CS[1]) + [0, 1, 2].map(j => caja(58 + j * 40, 20, 36, SI) + op(fle(70 + j * 40, 38, 24, 1), '0;0;1;1;0', `0;${.06 + j * .12};${(.09 + j * .12).toFixed(2)};.96;1`, 6) + (j ? '' : op(fle(82, 38, 24, -1), '0;0;1;1;0', '0;.46;.5;.96;1', 6)) + T(76 + j * 40, 72, ['−1', '0', '+1'][j], 13, GR)).join('') + bien(196, 38) + T(28, 109, '3p⁴', 19, CS[1]) + [0, 1, 2].map(j => caja(58 + j * 40, 86, 36, NO) + (j < 2 ? fle(70 + j * 40, 104, 24, 1) + fle(82 + j * 40, 104, 24, -1) : '')).join('') + mal(196, 104)][k](), N[k], 220, 138);
  LAM.reglasconf.rejilla = 3;

  LAM.serrucho = N => {
    const H = 326, X = n => 68 + (n - 1) * 56, Y = l => 74 + l * 58, e = [2, 6, 10, 14], sq = [['1s'], ['2s'], ['2p', '3s'], ['3p', '4s'], ['3d', '4p', '5s'], ['4d', '5p', '6s'], ['4f', '5d', '6p', '7s'], ['5f', '6d', '7p']], p = t => [X(+t[0]), Y('spdf'.indexOf(t[1]))];
    let s = R(38, 6, 396, 40, 8, '#1A2250') + T(20, 24, 'n', 15, GR);
    for (let n = 1; n <= 7; n++) s += T(X(n), 23, n, 16, '#fff') + T(X(n), 40, 'KLMNOPQ'[n - 1], 14, AM);
    sq.forEach((g, i) => { for (let j = 1; j < g.length; j++) { const a = p(g[j - 1]), b = p(g[j]); s += D(`M${a[0] + 16} ${a[1] - 16}L${b[0] - 17} ${b[1] + 17}`, 0, NJ, 3.4) + punta(b[0] - 17, b[1] + 17, -46, NJ); } if (i + 1 < sq.length) { const a = p(g[g.length - 1]), b = p(sq[i + 1][0]); s += D(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, 0, '#6E7FC0', 1.8, ' stroke-dasharray="4 5"'); } });
    sq.flat().forEach(t => { const [x, y] = p(t), l = 'spdf'.indexOf(t[1]); s += R(x - 21, y - 15, 42, 30, 9, '#1A2250', st(CS[l], 2.4)) + sub(x, y + 6, t[0], t[1], e[l], 17); });
    s += meFl('M' + sq.flat().map(t => p(t).join(' ')).join('L'), C(0, 0, 11, '#fff', ' fill-opacity=".35"') + ele(0, 0, 6), 18);
    return lam(s + L(N, 0, 82, 176, 68, 92) + L(N, 1, 88, 248, 214, 248) + L(N, 2, 340, 304, 300, 256), H, 'Orden de llenado de los subniveles');
  };

  LAM.piramq = N => {
    const H = 338, f = [['1s2'], ['2s2', '2p6'], ['3s2', '3p6'], ['4s2', '3d10', '4p6'], ['5s2', '4d10', '5p6'], ['6s2', '4f14', '5d10', '6p6'], ['7s2', '5f14', '6d10', '7p6']], g = ['He · 2', 'Ne · 10', 'Ar · 18', 'Kr · 36', 'Xe · 54', 'Rn · 86', '118 e⁻']; let s = '', pt = [];
    f.forEach((r, i) => { const y = 46 + i * 36, x0 = 158 - r.length * 32; s += D(`M${x0 + r.length * 64 + 4} ${y + 15}H326`, 0, '#5E6E9E', 1.8, ' stroke-dasharray="4 5"'); r.forEach((t, j) => { const c = CS['spdf'.indexOf(t[1])]; s += R(x0 + j * 64 + 2, y, 60, 31, 7, '#1A2250', st(c, 2.4)) + sub(x0 + j * 64 + 32, y + 21, t[0], t[1], t.slice(2), 18); pt.push(`${x0 + j * 64 + 32} ${y + 2}`); }); s += R(326, y, 94, 31, 15, i < 6 ? '#2E2460' : AM, st(i < 6 ? VI : OS, 2) + (i < 6 ? ' data-papel="#E6DEFA"' : '')) + T(373, y + 21, g[i], 15.5, i < 6 ? '#fff' : '#10142A'); });
    return lam(s + meFl('M' + pt.join('L'), ele(0, 0, 5.5), 16) + L(N, 0, 62, 26, 128, 56) + L(N, 1, 372, 22, 372, 46) + L(N, 2, 340, 320, 372, 292), H, 'Forma lineal de la configuración y gases nobles');
  };

  LAM.valbromo = N => { const x = 146, y = 146, r = [38, 66, 94, 124]; return lam(C(x, y, 132, '#FFD21A', ' fill-opacity=".10"') + C(x, y, 112, '#141B3E') + capas(x, y, '35+', [2, 8, 18, 7], r, [0, 0, 0, '#FFD21A'], 5.4).replace(`r="124" fill="none" stroke="#8FA3D9" stroke-width="1.8"`, `r="124" fill="none" stroke="#FFD21A" stroke-width="4"`) + sm(C(x, y, 104, 'none', st(VI, 2.4) + ' stroke-dasharray="6 6"'), '1;.4;1', 2.4) + '<g data-letra="1">' + ['K', 'L', 'M', 'N'].map((t, i) => C(x, y - r[i], 9, '#1A2250', st(i > 2 ? AM : '#8FA3D9', 1.6)) + T(x, y - r[i] + 5, t, 13.5, i > 2 ? AM : '#fff')).join('') + '</g>' + L(N, 0, 350, 46, 243, 68) + L(N, 1, 326, 272, 218, 247) + L(N, 2, 380, 150, 250, 150), 292, 'Capa de valencia y Kernel del bromo'); };

  LAM.anomalas = (N, _, k) => cel(sub(56, 19, 3, 'd', k ? 9 : 4, 15, NO) + sub(141, 19, 4, 's', 2, 15, NO) + cj(4, 24, k ? '22221' : '11110', 19, NO) + cj(131, 24, '2', 19, NO) + D('M140 46C138 62 120 58 104 54', 0, AM, 2.6, ' stroke-dasharray="4 3"') + meFl('M140 46C138 62 120 58 98 50', ele(0, 0, 4.6), 2) + sub(56, 78, 3, 'd', k ? 10 : 5, 15, SI) + sub(141, 78, 4, 's', 1, 15, SI) + cj(4, 83, k ? '22222' : '11111', 19, SI) + cj(131, 83, '1', 19, SI), N[k]);
  LAM.anomalas.rejilla = 2;

  LAM.bypass = (N, _, k) => cel(sub(24, 45, k ? 5 : 4, 'f', k ? 0 : 1, 18) + sub(24, 101, k ? 6 : 5, 'd', 1, 18) + Array.from({ length: 7 }, (_, j) => caja(46 + j * 24, 28, 21, CS[3], j === (k ? 0 : 1) ? ' stroke-dasharray="3 3"' : '')).join('') + (k ? '' : fle(56.5, 38.5, 14, 1)) + Array.from({ length: 5 }, (_, j) => caja(46 + j * 24, 84, 21, CS[2])).join('') + fle(56.5, 94.5, 14, 1) + (k ? D('M56 52V80', 0, AM, 2.4, ' stroke-dasharray="4 3"') + punta(56, 81, 90, AM) + meFl('M56 38V94', ele(0, 0, 5), 2.2) : D('M80 52C80 66 60 64 58 80', 0, AM, 2.4, ' stroke-dasharray="4 3"') + punta(57.5, 81, 95, AM) + meFl('M80 38V52C80 66 60 64 57 94', ele(0, 0, 5), 2.2)) + izq(96, 71, 'pasa 1 electrón', 14, AM), N[k], 220, 124);
  LAM.bypass.rejilla = 2;

  LAM.ionesconf = (N, _, k) => cel(k ?
    sub(28, 40, 3, 's', 1, 18) + caja(56, 20, 30, NO, ' stroke-dasharray="4 3"') + D('M92 35H150', 0, NO, 2.4, ' stroke-dasharray="4 4"') + punta(154, 35, 0, NO) + meFl('M71 35H196', ele(0, 0, 6), 2.4) + izq(94, 24, 'sale 1 e⁻', 14, '#FF9AA4') + sub(28, 82, 2, 'p', 6, 18) + cj(56, 62, '222', 30, SI) + izq(56, 117, '11 − 1 = 10 e⁻', 16, '#fff') :
    sub(28, 82, 2, 'p', 6, 18) + cj(56, 62, '111', 30, SI) + [0, 1, 2].map(i => op(fle(77.4 + i * 32, 77, 21, -1), '0;0;1;1;0', `0;${(.3 + i * .12).toFixed(2)};${(.34 + i * .12).toFixed(2)};.96;1`, 5) + mueve(ele(77 + i * 32, 22, 6), '0 -6;0 30;0 -6', 5, 0)).join('') + izq(152, 27, 'entran 3', 14, '#9FE27A') + izq(56, 117, '7 + 3 = 10 e⁻', 16, '#fff'), N[k], 220, 130);
  LAM.ionesconf.rejilla = 2;

  LAM.isoelec = (N, _, k) => cel(capas(80, 55, ['8+', '10+', '11+'][k], [2, 8], [[23, 47], [21, 41], [18, 34]][k], 0, 4), N[k]);
  LAM.isoelec.rejilla = 3;

  tiraF('comparaiso', () => [
    esc3('Los dos tienen 10 electrones', [62, 178].map((x, i) => capas(x, 56, i ? '11+' : '8+', [2, 8], i ? [19, 36] : [22, 46], 0, 4) + T(x, 124, i ? '11 − 1 = 10' : '8 + 2 = 10', 15, '#fff')).join('') + T(120, 64, '=', 30, SI)),
    esc3('Los dos tienen la misma configuración', [0, 1].map(i => T(28, 45 + i * 52, i ? 'Na⁺' : 'O²⁻', 16, '#fff') + cj(56, 26 + i * 52, '2', 28, CS[0]) + cj(92, 26 + i * 52, '2', 28, CS[0]) + cj(128, 26 + i * 52, '222', 28, CS[1])).join('') + T(70, 18, '1s', 14, CS[0]) + T(106, 18, '2s', 14, CS[0]) + T(172, 18, '2p', 14, CS[1]) + T(120, 128, 'casillas iguales', 13, SI)),
    esc3('Igual número de electrones, pero distinta configuración', [0, 1].map(i => T(28, 45 + i * 52, i ? 'Ru²⁺' : 'Mo', 16, '#fff') + cj(56, 26 + i * 52, i ? '0' : '1', 28, NO) + cj(94, 26 + i * 52, i ? '21111' : '11111', 26, i ? NO : NO)).join('') + T(70, 18, '5s', 14, CS[0]) + T(160, 18, '4d', 14, CS[2]) + T(120, 128, '42 e⁻ cada uno, pero distintas', 13, '#FF9AA4'))]);

  // ===== Propiedades magnéticas =====
  const iman = D('M14 8H46V22H30V56H46V70H14Z', '#E2384A', '#5E0A16', 2.4) + R(36, 8, 12, 14, 0, '#E9EEF8', st('#5A6880', 1)) + R(36, 56, 12, 14, 0, '#E9EEF8', st('#5A6880', 1)) + T(22, 20, 'N', 11, '#fff') + T(22, 68, 'S', 11, '#fff');
  LAM.magnetismo = (N, _, k) => cel(iman + [16, 28, 50, 62].map((y, i) => sm(D(`M52 ${y}Q${74 + (i % 3 ? 10 : 0)} ${39 + (y - 39) * .7} ${i % 3 ? 70 : 76} 39`, 0, '#7F8FCB', 1.4, ' stroke-dasharray="3 4"'), '1;.3;1', 2)).join('') + [
    () => mueve(at(108, 39, 17, 'M', 'Zn', 13), '-8 0;10 0;-8 0', 4) + meF(92, 11, 128, 11, RS, 3) + cj(9, 82, '2', 20, CS[0]) + cj(39, 82, '22222', 20, CS[2]),
    () => mueve(at(108, 39, 17, 'C', 'Al', 13), '10 0;-8 0;10 0', 4) + meF(128, 11, 92, 11, SI, 3) + cj(36, 82, '2', 20, CS[0]) + cj(66, 82, '100', 20, CS[1]),
    () => mueve(R(84, 20, 58, 38, 4, '#8794AE', st('#2A3450', 2)) + [0, 1, 2].map(i => [0, 1].map(j => { const x = 91 + i * 17, y = 31 + j * 16; return D(`M${x + 12} ${y}H${x}M${x + 4} ${y - 4}L${x} ${y}L${x + 4} ${y + 4}`, 0, '#2A1C6E', 3.4); }).join('')).join('') + T(113, 73, 'Fe', 14, '#fff'), '16 0;-32 0;-32 0;16 0', 2.6) + meF(134, 11, 72, 11, SI, 5) + T(80, 100, 'espines alineados', 14, '#FFE58A')][k](), N[k]);
  LAM.magnetismo.rejilla = 3;

  // ===== Ejemplos resueltos: cada capa sale con su paso (la última, con la respuesta) =====
  const capa = (n, h) => `<g class="oculto" data-ver="${n}">${h}</g>`;
  const idx = (x, y, a, b, z, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="${z}" fill="${c}">${a}<tspan dy="${z * .24}" font-size="${(z * .72).toFixed(1)}">${b}</tspan></text>`;
  const cuatro = (y, v) => v.map((t, i) => { const x = 49 + i * 74; return R(x - 30, y, 60, 30, 8, '#fff', st(SI, 3)) + T(x, y + 21, t, 18, '#10142A') + (i < 2 ? T(x, y - 7, 'nℓ'[i], 17, SI) : idx(x, y - 8, 'm', ' ℓs'[i - 1], 17, SI)); }).join('');
  const dos = (x, y, w, a) => fle(x + w * (a > 1 ? .32 : .5), y + w / 2, w * .66, 1) + (a > 1 ? fle(x + w * .68, y + w / 2, w * .66, -1) : '');   // 1 o 2 electrones en la caja de lado w
  LAM.ejcuatro = () => {
    const X = [116, 168, 220], Y = 34;
    return cel(T(62, 68, '3p', 34, CS[1]) + X.map(x => caja(x, Y, 48, '#8FA3D9')).join('') + mueve(fle(244, 58, 32, -1), '0 0;0 3;0 0', 1.6) +
      capa(1, T(62, 98, 'n = 3', 17, CE) + T(62, 120, 'ℓ = 1', 17, CE)) +
      capa(2, X.map((x, i) => T(x + 24, 104, ['−1', '0', '+1'][i], 18, i === 2 ? AM : '#fff')).join('') + sm(R(217, 31, 54, 54, 7, 'none', st(AM, 4)), '1;.35;1', 1.6)) +
      capa(3, meF(293, 42, 293, 74, SI, 4) + T(293, 98, '−½', 18, SI)) +
      capa(4, cuatro(162, ['3', '1', '+1', '−½'])), 'Números cuánticos de un electrón en 3p', 320, 206);
  };
  LAM.ejcasillas = () => {
    const x = m => 182 + m * 33, y = l => 34 + l * 34;
    return cel(idx(48, 22, 'm', 'ℓ', 16, GR) + [-3, -2, -1, 0, 1, 2, 3].map(m => T(x(m), 23, m < 0 ? '−' + -m : m ? '+' + m : 0, 15, GR)).join('') + [0, 1, 2, 3].map(l => T(20, y(l) + 20, '4' + 'spdf'[l], 18, CS[l]) + Array.from({ length: 2 * l + 1 }, (_, i) => caja(x(i - l) - 14, y(l), 28, CS[l])).join('')).join('') +
      capa(1, [0, 1, 2, 3].map(l => T(52, y(l) + 20, 'ℓ=' + l, 15, CE)).join('')) +
      capa(2, R(x(1) - 18, y(1) - 5, 36, 106, 8, 'none', st(AM, 4)) + [1, 2, 3].map(l => R(x(1) - 14, y(l), 28, 28, 4, '#4A4012', st(AM, 2.4) + ' data-papel="#FFF3C4"')).join('') + T(x(1), 23, '+1', 15, AM)) +
      capa(3, [1, 2, 3].map(l => dos(x(1) - 14, y(l), 28, 2)).join('') + T(96, 202, '3 × 2 = 6', 19, SI)) +
      capa(4, R(160, 183, 138, 28, 9, SI) + T(229, 203, '6 electrones', 18, '#10142A')), 'Orbitales del nivel 4 con número magnético +1', 320, 222);
  };
  LAM.ejenergia = () => {
    const niv = (x, y, n, t, c) => Array.from({ length: n }, (_, i) => caja(x + (i - n / 2) * 18, y - 18, 17, c)).join('') + T(x, y - 24, t, 18, c);
    return cel(D('M30 172V30', 0, '#8FA3D9', 2.6) + punta(30, 24, -90, '#8FA3D9') + T(34, 16, 'energía', 14, GR) + [[4, 160], [5, 98]].map(q => T(17, q[1] + 5, q[0], 17, '#fff') + D(`M26 ${q[1]}H308`, 0, '#5E6E9E', 1.6, ' stroke-dasharray="5 5"')).join('') +
      capa(1, niv(92, 97, 5, '3d', CS[2]) + T(92, 116, '3 + 2 = 5', 15, '#fff')) +
      capa(2, niv(176, 159, 1, '4s', CS[0]) + T(176, 178, '4 + 0 = 4', 15, '#fff')) +
      capa(3, D('M233 98H287', 0, CS[1], 4) + T(260, 116, '4 + 1 = 5', 15, '#fff')) +
      capa(4, meF(222, 97, 222, 54, AM, 4) + niv(260, 56, 3, '4p', CS[1]) + T(92, 134, 'n = 3', 15, AM) + T(260, 134, 'n = 4: sube', 15, AM)) +
      capa(5, R(86, 190, 148, 30, 9, SI) + T(160, 211, '4s < 3d < 4p', 19, '#10142A')), 'Energía de 4s, 3d y 4p', 320, 230);
  };
  LAM.ejfosforo = () => {
    const A = [[52, '1s'], [104, '2s'], [156, ''], [190, '2p'], [224, '']], B = [146, 190, 234];
    return cel(A.map(q => caja(q[0], 14, 32, CS[q[1] === '1s' || q[1] === '2s' ? 0 : 1]) + (q[1] ? T(q[0] + 16, 66, q[1], 17, CS[q[1] === '2p' ? 1 : 0]) : '')).join('') + caja(70, 92, 42, CS[0]) + T(91, 157, '3s', 19, CS[0]) + B.map(x => caja(x, 92, 42, CS[1])).join('') + T(211, 157, '3p', 19, CS[1]) +
      capa(1, A.map(q => dos(q[0], 14, 32, 2)).join('') + dos(70, 92, 42, 2) + T(299, 119, '3 e⁻', 16, AM)) +
      capa(2, B.map((x, i) => mueve(fle(x + 21, 113, 28, 1), '0 0;0 -3;0 0', 1.6, i * .25)).join('')) +
      capa(3, sm(R(B[0] - 4, 88, 138, 50, 7, 'none', st(SI, 4)), '1;.35;1', 1.6) + R(86, 172, 148, 30, 9, SI) + T(160, 193, '3 desapareados', 18, '#10142A')), 'Electrones desapareados del fósforo', 320, 214);
  };
  LAM.ejcloro = () => {
    const B = [142, 192, 242], n = (x, y, t, c) => T(x, y, t, 12, c), dn = (x, h) => fle(x + 32, 75, 30, -1);
    return cel(T(40, 82, 'Cl', 28, '#fff') + T(40, 102, 'Z = 17', 14, GR) + caja(80, 52, 46, CS[0]) + B.map(x => caja(x, 52, 46, CS[1])).join('') +
      capa(1, sub(103, 40, 3, 's', 2, 19) + sub(215, 40, 3, 'p', 5, 19) + T(40, 40, '[Ne]', 17, '#fff') + dos(80, 52, 46, 2)) +
      capa(2, T(103, 122, 'n = 3', 17, CE) + T(103, 143, 'ℓ = 1', 17, CE)) +
      capa(3, B.map((x, i) => fle(x + 15, 75, 30, 1) + T(x + 23, 118, ['−1', '0', '+1'][i], 18, '#fff') + (i < 2 ? dn(x) : '')).join('')) +
      capa(4, sm(R(189, 49, 52, 52, 7, 'none', st(AM, 4)), '1;.35;1', 1.6) + T(215, 118, '0', 18, AM) + T(215, 142, '5.º electrón: ↓', 16, AM)) +
      capa(5, cuatro(184, ['3', '1', '0', '−½'])), 'Último electrón del cloro', 320, 226);
  };
  LAM.ejhierro = () => {
    const f = [['', 2, 6], ['2+', 0, 6], ['3+', 0, 5]], y = i => 34 + i * 54, x = j => 116 + j * 30;
    const pone = (i, a, b) => (a ? dos(66, y(i), 28, 2) : '') + [0, 1, 2, 3, 4].map(j => dos(x(j), y(i), 28, j < b - 5 ? 2 : 1)).join('');
    const vacio = (X, i, t, tx) => R(X, y(i), 28, 28, 4, 'none', st(NO, 3) + ' stroke-dasharray="5 4"') + T(tx, y(i) - 6, t, 15, '#FF9A90');
    return cel(T(80, 20, '4s', 17, CS[0]) + T(190, 20, '3d', 17, CS[2]) + f.map((q, i) => `<text x="30" y="${y(i) + 21}" text-anchor="middle" font-family="Nunito" font-weight="1000" font-size="20" fill="#fff">Fe<tspan dy="-8" font-size="14">${q[0]}</tspan></text>` + caja(66, y(i), 28, CS[0]) + [0, 1, 2, 3, 4].map(j => caja(x(j), y(i), 28, CS[2])).join('')).join('') +
      capa(1, pone(0, 1, 6)) +
      capa(2, pone(1, 0, 6) + vacio(66, 1, 'salen 2 e⁻', 80)) +
      capa(3, pone(2, 0, 5) + vacio(x(0), 2, 'sale 1 e⁻', x(0) + 14)) +
      capa(4, [1, 2].map(i => R(272, y(i), 42, 28, 8, SI) + sub(293, y(i) + 21, 3, 'd', 7 - i, 18, '#10142A')).join('')), 'Electrones que pierde el hierro al formar sus iones', 320, 184);
  };
})();
