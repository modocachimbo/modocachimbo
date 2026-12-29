/* Láminas de Anatomía · Sistema cardiovascular: corazón por fuera (`corE`) y por dentro (`corI`), capas, válvulas, coronarias, sistema nodal, ciclo, ECG, vasos, circulación y presión (ver MCLamKit en assets/teoria-laminas.js) */
(function () {
  const { LAM, C, E, R, D, G, L, svg, recorta, meCel } = window.MCLamKit;
  const NU = '#3A1570', RO = '#6E0A18', AO = '#1B2A66', LI = '#2A3350';
  const st = (c, w) => ` stroke="${c || LI}" stroke-width="${w || 1.2}"`, f1 = n => +n.toFixed(1), rr = Math.round, lis = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const TR = (d, c, w, x) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${x || ''}/>`;
  const P = (x, y, k, h, g) => G(`translate(${f1(x)} ${f1(y)}) scale(${k})${g ? ` rotate(${f1(g)})` : ''}`, h);
  const az = s => { let v = s; return () => (v = (v * 16807) % 2147483647) / 2147483647; };
  const lin = (id, a, b, c, h) => `<linearGradient id="cv${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const rad = (id, a, b, c, x, y, r) => `<radialGradient id="cv${id}" cx="${x || .4}" cy="${y || .35}" r="${r || .75}"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const u = id => `url(#cv${id})`;
  const clip = (id, d) => `<clipPath id="cv${id}"><path d="${d}"/></clipPath>`, en = (id, h) => `<g clip-path="url(#cv${id})">${h}</g>`;
  // sombra suave sin filtros: el mismo trazo, cada vez más angosto y casi transparente
  const som = (d, c, w, o, n) => lis(n || 6, i => TR(d, c, f1(w * (1 - i / (n || 6))), ` stroke-opacity="${o || .12}" stroke-linecap="round" stroke-linejoin="round"`));
  // vaso cilíndrico: del borde oscuro al brillo del centro
  const TON = { r: ['#5E0812', '#A81422', '#C81F2E', '#DE3440', '#EA5258', '#F27A7C'], a: ['#141F56', '#28409C', '#3553B8', '#466ACF', '#6286E0', '#8EABF0'], c: ['#7A0F1C', '#C22232', '#DE3A46', '#F06A6E', '#F69A98', '#FBC2BE'], v: ['#1B2A66', '#3A56B4', '#4F6FCC', '#7490E2', '#98AFEE', '#BCCBF6'] };
  const mez = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const tubo = (d, w, t, cap) => { const c = TON[t], n = 13, q = ` stroke-linecap="${cap || 'butt'}" stroke-linejoin="round"`; return TR(d, c[0], w, q) + lis(n, i => { const k = i / (n - 1), e = k * (c.length - 2), j = Math.min(c.length - 3, Math.floor(e)); return `<g transform="translate(${f1(-w * .1 * k)} ${f1(-w * .07 * k)})">` + TR(d, mez(c[j + 1], c[j + 2], e - j), f1((w - 3) * (1 - k * .9)), q) + '</g>'; }); };
  const boca = (x, y, a, b, t, g) => P(x, y, 1, E(0, 0, a, b, TON[t][3], st(TON[t][0], 2)) + E(0, 0, f1(a * .78), f1(b * .7), TON[t][0]) + E(0, f1(b * .22), f1(a * .6), f1(b * .4), TON[t][1]), g || 0);
  const eti = (x, y, t, c, z) => { z = z || 11; const w = f1(t.replace(/[⁺⁻²]/g, '.').length * z * .53 + 13); return R(f1(x - w / 2), f1(y - z * .82), w, f1(z * 1.64), f1(z * .82), c || '#fff', st('#2A3350', .7)) + txt(x, y + z * .35, t, z); };
  const txt = (x, y, t, z, c, p) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${z}" font-weight="${p || 700}" fill="${c || '#1B2238'}">${t}</text>`;
  const DF = '<defs>' + rad('mio', '#FFC2AE', '#EE8C78', '#B8443E', .42, .4, .8) + rad('ad', '#9FA6E6', '#626CC4', '#2B347E', .45, .4, .75) + rad('vd', '#8C93DC', '#5059B2', '#262E74', .4, .35, .8) + rad('ai', '#F58C86', '#D84650', '#8E1526', .45, .4, .75) + rad('vi', '#EE7A78', '#C62F3E', '#7A0E20', .4, .35, .85) + rad('gr', '#FFF2C4', '#F7D98C', '#D9A548', .35, .3, .9)
    + rad('ex', '#F9A794', '#DD6456', '#9A2A30', .42, .34, .78) + rad('au', '#F2BDBC', '#CF8088', '#8A3A4C', .38, .3, .85) + rad('rb', '#C62C40', '#D8404E', '#8E1022', .5, .5, .5) + rad('rz', '#3B3F98', '#5A62C0', '#252B6C', .5, .5, .5) + lin('pap', '#F6A59A', '#DB5E5C', '#A02C38', 1) + lin('pab', '#A9AEEA', '#6C74CA', '#3A4290', 1) + '</defs>';

  // ---- corazón por dentro, lienzo de 640 × 770 -----------------------------------------
  const T0 = 2.4; // un latido, en cámara lenta
  const AFU = 'M146 262C112 304 96 366 101 428C106 486 128 530 166 570C222 630 302 688 392 720C454 740 512 730 536 684C566 612 568 520 546 440C534 394 514 352 494 306C474 254 420 226 366 234L300 270L220 252Z';
  const CAD = 'M160 280C130 326 120 388 128 440C135 484 154 506 184 502C224 484 250 456 268 422C282 390 282 338 264 300C240 268 190 260 160 280Z';
  const CVD = 'M188 510C232 580 312 644 392 676C402 668 396 656 404 646C398 606 372 556 358 500C350 460 348 426 349 392L288 392C284 408 278 420 270 430Z';
  const CAI = 'M372 262C350 290 352 326 390 346L500 330C492 292 474 266 442 254C416 246 388 250 372 262Z';
  const CVI = 'M364 404C378 440 392 480 406 530C420 580 434 620 450 646C458 660 470 664 478 648C498 600 504 520 500 440C499 400 500 366 498 334L426 354L408 372Z';
  const kt = '0;.5;.6;.86;.94;1';
  const anD = (a, b, x, vivo) => vivo ? `<path d="${a}"${x}><animate attributeName="d" values="${a};${a};${b};${b};${a};${a}" keyTimes="${kt}" dur="${T0}s" repeatCount="indefinite"/></path>` : `<path d="${a}"${x}/>`;
  const esc2 = (h, x, y, k, vivo, au) => vivo ? `<g transform="translate(${x} ${y})"><g>${G(`translate(${-x} ${-y})`, h)}<animateTransform attributeName="transform" type="scale" values="${au ? `1;1;${k};1;1` : `1;1;${k};${k};1;1`}" keyTimes="${au ? '0;.4;.5;.6;1' : kt}" dur="${T0}s" repeatCount="indefinite"/></g></g>` : G(`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`, h);
  // trabéculas: red de cordones carnosos
  const trab = (n, x, y, w, h, s, g, cl, os, me) => { const a = az(s), v = Array.from({ length: n }, (_, i) => { const cr = i % 4 === 3, px = x + a() * w, py = y + Math.pow(a(), .8) * h, l = cr ? 16 + a() * 14 : 34 + a() * 44, t = (g + (cr ? 70 : 0) + (a() - .5) * 26) * Math.PI / 180, dx = l * Math.cos(t), dy = l * Math.sin(t), q = (a() - .5) * 16; return `M${rr(px)} ${rr(py)}q${rr(dx / 2 + q)} ${rr(dy / 2 - q * .5)} ${rr(dx)} ${rr(dy)}`; }).join(''), q = ' stroke-linecap="round"'; return G('translate(2 2.500)', TR(v, os, 8, q + ' stroke-opacity=".5"')) + TR(v, me, 5.500, q) + G('translate(-1 -1.200)', TR(v, cl, 2, q + ' stroke-opacity=".6"')); };
  const papi = (x, y, x2, y2, w, f, o) => { const a = Math.atan2(y2 - y, x2 - x), p = (r, s) => `${rr(x + r * Math.cos(a) - s * Math.sin(a))} ${rr(y + r * Math.sin(a) + s * Math.cos(a))}`, l = Math.hypot(x2 - x, y2 - y); return D(`M${p(0, -w * .3)}C${p(l * .3, -w * .6)} ${p(l * .7, -w * .7)} ${p(l, -w)}L${p(l, w)}C${p(l * .7, w * .7)} ${p(l * .3, w * .6)} ${p(0, w * .3)}C${p(-5, w * .1)} ${p(-5, -w * .1)} ${p(0, -w * .3)}Z`, u(f), o, 1.600) + lis(3, i => D(`M${p(6, (i - 1) * w * .22)}L${p(l * .8, (i - 1) * w * .5)}`, 0, i ? '#fff' : o, 1.100, ' stroke-opacity=".35"')); };
  // m: 0 llenado, 1 contracción isovolumétrica, 2 eyección, 3 relajación isovolumétrica; sin m, late
  const corI = (m, op) => {
    op = op || {};
    const viv = m == null, cer = m === 1 || m === 2 || m === 3, abre = m === 2, kv = m === 2 ? .9 : m === 1 ? .97 : 1;
    const val = (a, b) => anD(cer ? b : a, b, ` fill="#FFF3DA" stroke="#A8743A" stroke-width="1.800" stroke-linejoin="round"`, viv), cue = (a, b) => anD(cer ? b : a, b, ' fill="none" stroke="#FFF6E2" stroke-width="1.700" stroke-linecap="round"', viv), sig = (a, b) => anD(abre ? b : a, b, ' fill="#FFF3DA" stroke="#A8743A" stroke-width="1.700" stroke-linejoin="round"', viv);
    const a = az(31);
    // vasos de atrás
    let s = tubo('M168 540V764', 70, 'a') + boca(168, 762, 35, 9, 'a') + tubo('M352 690V764', 56, 'r') + boca(352, 762, 28, 7, 'r')
      + tubo('M250 214C190 214 130 214 66 222', 50, 'a') + boca(64, 222, 9, 25, 'a', -6)
      + tubo('M150 300C116 300 90 300 58 294', 36, 'r') + boca(56, 294, 7, 18, 'r', 6) + tubo('M140 362C106 366 82 368 48 374', 36, 'r') + boca(46, 374, 7, 18, 'r', -6)
      + tubo('M470 288C520 282 552 274 588 262', 36, 'r') + boca(590, 261, 8, 18, 'r', -18) + tubo('M486 334C530 332 564 330 602 326', 36, 'r') + boca(604, 326, 8, 18, 'r', -6);
    // aorta y sus ramas
    s += tubo('M302 118C294 84 284 56 272 24', 38, 'r') + boca(271, 22, 19, 7, 'r', -14) + tubo('M372 96C372 66 374 40 376 12', 32, 'r') + boca(376, 11, 16, 6, 'r', 3) + tubo('M428 108C436 78 446 52 458 26', 32, 'r') + boca(459, 25, 16, 6, 'r', 22)
      + tubo('M396 384C350 346 274 306 268 222C264 138 322 92 384 96C446 100 474 148 468 214C466 250 456 290 436 350', 82, 'r');
    // vena cava superior
    s += tubo('M182 34V292', 72, 'a') + boca(182, 34, 36, 10, 'a');
    if (viv && !op.sinS) s += SAT();
    // pared cortada
    s += D(AFU, '#F4D488', '#8A5A16', 11, ' stroke-linejoin="round"') + D(AFU, '#F4D488', '#F8E2A6', 8) + D(AFU, u('mio'), '#9A2F30', 2.200) + en('afu', som(AFU, '#8E2530', 44, .07) + [['#FFD9CC', 0], ['#B34A42', 1]].map(([co]) => TR(lis(op.poco ? 40 : 95, () => { const t = a() * 6.283, r = 170 + a() * 90, x = 330 + r * .92 * Math.cos(t), y = 470 + r * 1.08 * Math.sin(t), l = 10 + a() * 20, g = t + 1.57 + (a() - .5) * .3; return `M${rr(x)} ${rr(y)}q${rr(l / 2 * Math.cos(g) + 2)} ${rr(l / 2 * Math.sin(g) + 2)} ${rr(l * Math.cos(g))} ${rr(l * Math.sin(g))}`; }), co, 1.500, ' stroke-opacity=".55" stroke-linecap="round"')).join('') + lis(op.poco ? 8 : 24, i => { const y = 430 + i * 9; return D(`M${rr(358 + i * 1.900 + a() * 8)} ${y}q12 ${rr(4 + a() * 5)} 24 3`, 0, i % 2 ? '#FFD9CC' : '#B34A42', 1.400, ' stroke-opacity=".6"'); }));
    const cav = (d, id, f, os, h) => D(d, 0, '#FFE1D6', 7, ' stroke-linejoin="round"') + D(d, u(f), os, 2, ' stroke-linejoin="round"') + en(id, h + som(d, os, 34, .1)) + D(d, 0, os, 1.800, ' stroke-linejoin="round"');
    // aurícula derecha: músculos pectíneos, fosa oval, bocas de las cavas y del seno coronario
    s += esc2(cav(CAD, 'cad', 'ad', '#1F2766', lis(11, i => { const y = 316 + i * 15, d = `M${rr(122 - Math.min(i, 4))} ${y}C142 ${y - 7} 158 ${y - 3} ${rr(176 + a() * 16)} ${y + 5}`; return D(d, 0, '#1F2766', 6, ' stroke-opacity=".5" stroke-linecap="round"') + G('translate(0 -2)', D(d, 0, '#C2C6F4', 2.600, ' stroke-opacity=".75" stroke-linecap="round"')); }) + E(186, 284, 33, 11, '#161D54') + E(186, 288, 26, 7, '#2C3888') + P(236, 366, 1, E(0, 0, 17, 25, '#3A4498', st('#C2C6F4', 2.400)) + E(3, 4, 11, 17, '#2B347E') + D('M-12 -14C-8 -24 6 -26 12 -14', 0, '#E4E6FF', 2, ' stroke-opacity=".7"'), 10) + P(166, 462, 1, E(0, 0, 24, 17, '#161D54', st('#A9AEEA', 2)) + D('M-22 6C-8 16 14 14 23 2', 0, '#D6D9FA', 3), 14) + P(222, 436, 1, E(0, 0, 9, 7, '#161D54', st('#A9AEEA', 1.600)))), 190, 300, m === 0 ? 1 : .95, viv, 1);
    // aurícula izquierda
    s += esc2(cav(CAI, 'cai', 'ai', '#6A0C1C', P(464, 284, 1, E(0, 0, 13, 9, '#5E0816', st('#FFC2BA', 1.800)), 30) + P(480, 312, 1, E(0, 0, 12, 8, '#5E0816', st('#FFC2BA', 1.800)), 20) + D('M392 272C410 262 432 264 444 274M398 300C420 292 440 296 452 306', 0, '#FFD0C8', 3, ' stroke-opacity=".4" stroke-linecap="round"')), 430, 270, m === 0 ? 1 : .95, viv, 1);
    // ventrículo derecho
    s += esc2(cav(CVD, 'cvd', 'vd', '#1A2158', trab(op.poco ? 22 : 46, 200, 420, 200, 240, 77, 62, '#C2C6F4', '#1A2158', '#737CD0')) + papi(300, 584, 340, 652, 13, 'pab', '#1A2158') + papi(336, 556, 384, 622, 12, 'pab', '#1A2158') + papi(262, 562, 284, 618, 9, 'pab', '#1A2158')
      + cue('M262 546L262 562M256 540L262 562M268 552L300 584M262 546L300 584M302 506L336 556M296 498L336 556M302 506L300 584', 'M250 494L262 562M240 492L262 562M252 494L300 584M246 494L300 584M256 480L336 556M254 486L336 556M254 490L300 584')
      + val('M186 508C212 500 246 518 266 552C244 540 212 534 188 520Z', 'M186 508C206 488 228 484 252 494C236 508 212 518 188 520Z') + val('M274 420C276 452 286 482 306 510C280 498 262 462 264 428Z', 'M274 420C272 446 266 472 252 494C250 470 252 446 264 428Z'), 300, 440, kv === 1 ? 1 : kv, viv);
    // ventrículo izquierdo
    s += esc2(cav(CVI, 'cvi', 'vi', '#5E0816', trab(op.poco ? 18 : 38, 376, 440, 120, 210, 53, 74, '#FFC2BA', '#5E0816', '#E2606A')) + papi(434, 512, 452, 634, 15, 'pap', '#5E0816') + papi(484, 500, 490, 604, 14, 'pap', '#5E0816')
      + cue('M438 446L434 512M432 440L434 512M444 448L434 512M482 436L484 500M488 430L484 500M476 438L484 500M438 446L484 500', 'M458 390L434 512M446 386L434 512M462 392L434 512M464 390L484 500M476 384L484 500M468 392L484 500M458 392L484 500')
      + val('M424 350C420 384 426 420 442 452C448 420 444 384 436 352Z', 'M424 350C426 372 438 388 462 394C460 376 450 360 436 352Z') + val('M498 330C500 366 494 402 476 442C472 408 478 366 488 338Z', 'M498 330C496 358 484 384 462 394C462 374 474 352 488 338Z'), 440, 400, kv === 1 ? 1 : kv, viv);
    // raíz de la aorta con su válvula
    s += D('M356 402C352 374 382 342 418 350L426 356L408 384L372 412Z', '#7A0E1C', '#5E0816', 2) + D('M362 398C362 376 388 352 416 354', 0, '#E8535A', 4, ' stroke-opacity=".7"') + sig('M362 404C366 384 380 376 392 382C388 394 378 404 366 410Z', 'M362 404C358 386 360 374 368 364C372 376 372 394 366 410Z') + sig('M416 360C400 360 390 368 390 382C402 386 414 376 420 364Z', 'M416 360C406 350 394 348 384 352C392 362 406 366 420 364Z') + D('M360 408C376 412 402 386 424 356', 0, '#F6E3C0', 5, ' stroke-linecap="round" stroke-opacity=".0"');
    // tronco pulmonar, abierto abajo
    s += tubo('M318 396C314 322 318 254 352 218C384 186 440 186 532 194', 68, 'a') + boca(534, 194, 10, 34, 'a', 4) + D('M286 398C284 376 286 352 292 336C308 324 332 324 346 338C350 356 351 380 351 398Z', '#1A2560', '#141F56', 2) + D('M296 342C308 332 330 332 342 344', 0, '#8EABF0', 3, ' stroke-opacity=".8"') + D('M286 398C284 376 286 352 292 336M351 398C351 380 350 356 346 338', 0, '#C9D6FA', 4.500, ' stroke-linecap="round"') + sig('M288 380C296 398 312 400 319 386C312 376 298 372 288 372Z', 'M288 380C290 366 294 352 298 344C302 356 298 370 288 372Z'.replace('M288 380', 'M288 382')) + sig('M349 380C342 398 326 400 319 386C326 376 340 372 349 372Z', 'M349 382C347 366 344 352 340 344C336 356 340 370 349 372Z');
    // surcos con grasa y coronarias cortadas
    s += [[172, 520, 0], [512, 328, 20]].map(p => P(p[0], p[1], 1, D('M-16 -8C-10 -18 10 -16 16 -4C20 8 6 18 -6 14C-18 10 -22 0 -16 -8Z', u('gr'), '#A8741E', 1.500) + C(-4, -3, 5.500, '#D8303E', st(RO, 1.600)) + C(6, 5, 5, '#4F6FCC', st(AO, 1.600)), p[2])).join('');
    return s;
  };
  const CLI = '<defs>' + clip('afu', AFU) + clip('cad', CAD) + clip('cvd', CVD) + clip('cai', CAI) + clip('cvi', CVI) + '</defs>';
  // sangre que avanza con el latido: a = de la vena al ventrículo; b = del ventrículo a la arteria
  const rbc = (x, y, k, z, g) => P(x, y, k || 1, E(0, 0, 12, 9.500, u(z ? 'rz' : 'rb'), st(z ? '#1A2158' : RO, 1.200)) + D('M-8 -4C-5 -8 2 -8 6 -6', 0, '#fff', 1.500, ' stroke-opacity=".6" stroke-linecap="round"'), g || 0);
  const pas = (d, z, i, sal) => `<g opacity="0">${rbc(0, 0, .85, z, i * 50)}<animate attributeName="opacity" values="${sal ? '0;0;1;1;0;0' : '0;1;1;0;0;0'}" keyTimes="${sal ? '0;.56;.61;.84;.9;1' : '0;.08;.5;.6;.7;1'}" dur="${T0}s" begin="${(i * (sal ? .05 : .09)).toFixed(2)}s" repeatCount="indefinite"/><animateMotion path="${d}" keyPoints="${sal ? '0;0;1;1' : '0;1;1'}" keyTimes="${sal ? '0;.57;.9;1' : '0;.58;1'}" calcMode="linear" dur="${T0}s" begin="${(i * (sal ? .05 : .09)).toFixed(2)}s" repeatCount="indefinite"/></g>`;
  // lo que viaja por las cavas y venas de atrás va debajo de la pared (SAT); lo demás, encima (SAN)
  const SAT = () => lis(2, i => pas(`M${160 + i * 16} 750V500`, 1, i)) + lis(3, i => pas(`M${170 + i * 10} 50V320`, 1, i)) + pas('M592 262C560 274 520 284 440 290', 0, 0) + pas('M604 326C560 330 530 332 440 334', 0, 1) + pas('M54 294C90 300 120 300 180 300', 0, 0) + pas('M46 374C80 368 110 364 170 360', 0, 1);
  const SAN = () => lis(3, i => pas(`M${176 + i * 10} 300C${166 + i * 14} 380 ${190 + i * 12} 420 ${222 + i * 6} 460S${270 + i * 14} 540 ${300 + i * 10} 580`, 1, i)) + lis(2, i => pas(`M166 462C190 440 230 ${456 + i * 14} 290 560`, 1, i + 1)) + lis(4, i => pas(`M${300 + i * 10} 580C${330 + i * 3} 500 ${306 + i * 8} 430 ${308 + i * 7} 390V330`, 1, i, 1))
    + lis(2, i => pas(`M${464 + i * 14} ${284 + i * 26}C440 300 448 340 460 400V${500 + i * 20}`, 0, i)) + lis(4, i => pas(`M${450 + i * 6} 540C440 470 410 420 ${384 + i * 5} 384L${372 + i * 5} 372`, 0, i, 1));
  // lo que ya va dentro de las arterias
  const SAA = () => lis(4, i => pas(`M${308 + i * 7} 330C312 290 324 246 352 218C390 188 440 188 530 194`, 1, i + 1, 1)) + lis(4, i => pas(`M350 346C300 316 272 290 268 222C264 138 322 92 384 96C${440 + i * 4} 100 470 146 468 190`, 0, i + 1, 1));
  // ---- corazón por fuera, lienzo de 640 × 770 ------------------------------------------
  const EV = 'M196 330C240 300 290 296 340 300C400 296 450 316 486 352C528 396 552 456 556 526C560 600 548 676 516 712C492 736 452 730 408 712C320 676 236 622 196 560C164 508 160 380 196 330Z';
  const EAD = 'M132 262C168 246 214 244 244 262C268 276 286 292 280 312C262 336 236 356 222 392C208 430 204 480 200 524C186 566 150 560 126 522C98 470 92 390 104 330C110 298 118 272 132 262Z';
  const OI = 'M440 282C462 262 496 262 516 282C536 304 560 330 566 362C566 384 544 382 524 368C500 352 470 346 450 330C434 316 430 296 440 282Z';
  // coronarias: [trazo, grosor]
  const CDE = [['M300 330C270 332 244 356 230 396C216 440 214 500 226 556C246 606 300 646 372 676', 9], ['M228 404C250 420 262 440 286 446C300 452 312 466 330 470', 4.500], ['M217 470C240 484 254 498 280 504', 4], ['M236 580C262 580 282 594 306 600', 4]];
  const CIZ = [['M404 328C414 344 416 360 414 388C410 440 420 500 440 556C456 604 474 650 496 690', 9], ['M414 380C400 402 390 420 376 432C368 440 362 450 356 462', 4.500], ['M418 470C400 496 386 510 376 540', 4.200], ['M416 420C440 440 462 470 478 510C486 532 494 548 504 560', 5], ['M432 530C452 552 462 580 484 600', 4]];
  const CIR = [['M406 334C440 330 480 350 514 392C540 430 552 480 554 540', 7], ['M520 402C520 440 526 470 530 500', 4]];
  const VEN = [['M426 330C430 350 428 372 428 394C424 446 434 500 452 548C466 588 480 620 498 650', 7], ['M428 410C452 424 474 452 492 490', 4], ['M432 500C412 520 402 540 394 566', 3.600], ['M212 440C206 480 208 520 214 548', 5]];
  const vas = (l, t) => l.map(q => { const c = TON[t], x = ' stroke-linecap="round" stroke-linejoin="round"'; return TR(q[0], c[0], q[1] + 1.600, x) + TR(q[0], c[2], q[1] - .4, x) + G('translate(-.8 -.8)', TR(q[0], c[5], f1(q[1] * .28), x + ' stroke-opacity=".85"')); }).join('');
  // puntos a lo largo de un trazo de curvas C absolutas
  const punt = (d, n) => { const v = d.match(/-?[\d.]+/g).map(Number), o = []; for (let i = 0; i + 7 < v.length; i += 6) for (let k = 0; k < n; k++) { const t = k / n, q = 1 - t, b = [q * q * q, 3 * q * q * t, 3 * q * t * t, t * t * t]; o.push([0, 1].map(z => b[0] * v[i + z] + b[1] * v[i + 2 + z] + b[2] * v[i + 4 + z] + b[3] * v[i + 6 + z])); } return o; };
  // grasa del surco: racimos irregulares, cada vez más chicos hacia la punta
  const grasa = l => { const a = az(9), g = l.flatMap(([d, w]) => { const p = punt(d, 9); return p.flatMap(([x, y], i) => [0, 1].map(() => { const k = 1 - i / p.length * .55; return [x + (a() - .5) * w * 2.300 * k, y + (a() - .5) * w * 1.700 * k, w * (.62 + a() * .62) * k]; })); }), ci = (dx, dy, m, f, o) => `<path fill="${f}"${o || ''} d="${g.map(([x, y, r]) => { r = f1(r * m); return `M${f1(x + dx - r)} ${f1(y + dy)}a${r} ${r} 0 1 0 ${f1(2 * r)} 0a${r} ${r} 0 1 0 ${f1(-2 * r)} 0`; }).join('')}"/>`; return ci(1.500, 2.500, 1.180, '#7A3A16', ' fill-opacity=".5"') + ci(0, 0, 1.080, '#C08A34') + ci(0, 0, .97, '#EDC468') + ci(-1, -1.400, .72, '#F6D988'); };
  // op.inf: infarto; op.quieto: sin latido
  const corE = op => {
    op = op || {};
    const a = az(17), fib = (n, x0, y0, w, h, f, co, wd, o) => TR(lis(n, () => { const x = x0 + a() * w, y = y0 + a() * h, g = f(x, y), l = 26 + a() * 44; return `M${rr(x)} ${rr(y)}q${rr(l / 2 * Math.cos(g))} ${rr(l / 2 * Math.sin(g) + 3)} ${rr(l * Math.cos(g))} ${rr(l * Math.sin(g))}`; }), co, wd, ` stroke-linecap="round" stroke-opacity="${o}"`);
    let s = tubo('M172 540V752', 68, 'a') + boca(172, 750, 34, 9, 'a') + tubo('M360 690V758', 54, 'r') + boca(360, 756, 27, 7, 'r')
      + tubo('M250 206C190 206 130 208 66 218', 48, 'a') + boca(64, 218, 9, 24, 'a', -6) + tubo('M150 296C116 296 90 296 56 290', 34, 'r') + boca(54, 290, 7, 17, 'r', 6) + tubo('M140 356C106 360 82 362 44 370', 34, 'r') + boca(42, 370, 7, 17, 'r', -6)
      + tubo('M500 296C536 290 560 284 594 274', 34, 'r') + boca(596, 273, 8, 17, 'r', -14) + tubo('M520 344C552 344 578 342 606 340', 34, 'r') + boca(608, 340, 8, 17, 'r', -4)
      + tubo('M302 118C294 84 284 56 272 24', 38, 'r') + boca(271, 22, 19, 7, 'r', -14) + tubo('M372 96C372 66 374 40 376 12', 32, 'r') + boca(376, 11, 16, 6, 'r', 3) + tubo('M428 108C436 78 446 52 458 26', 32, 'r') + boca(459, 25, 16, 6, 'r', 22)
      + tubo('M330 350C292 310 270 276 268 222C264 138 322 92 384 96C446 100 474 148 468 214C466 250 456 290 436 350', 82, 'r')
      + tubo('M182 34V292', 72, 'a') + boca(182, 34, 36, 10, 'a');
    // orejuela izquierda
    s += D(OI, u('au'), '#5E2A44', 2) + en('oi', som(OI, '#5E2A44', 26, .1) + TR('M448 292C470 286 496 292 512 310M452 312C476 312 506 326 528 348M470 274C490 276 510 290 524 308M520 356C532 352 544 354 556 364', '#5E2A44', 2.400, ' stroke-linecap="round" stroke-opacity=".5"') + TR('M450 288C472 282 498 288 514 306M454 308C478 308 508 322 530 344', '#FBE0E8', 1.800, ' stroke-linecap="round" stroke-opacity=".8"'));
    // tronco pulmonar
    s += tubo('M352 330C330 290 326 250 356 216C386 184 440 184 532 192', 72, 'a') + boca(534, 192, 10, 36, 'a', 4);
    // ventrículos: fibras del miocardio
    let v = D(EV, u('ex'), '#6A141E', 2.400) + en('ev', som(EV, '#7A1A24', 74, .075, 9) + fib(op.poco ? 30 : 110, 170, 300, 400, 430, (x, y) => .18 + (x - 200) / 900 + (y - 500) / 1100, '#8E2A30', 2, .4) + fib(op.poco ? 30 : 95, 170, 300, 400, 430, (x, y) => .18 + (x - 200) / 900 + (y - 500) / 1100, '#FFC9BA', 1.600, .5) + som('M250 420C270 380 310 350 350 350', '#FFE2D6', 50, .05) + som('M500 480C514 540 512 590 500 640', '#FFE2D6', 30, .06) + som('M416 390C412 450 424 520 446 580C460 620 476 660 498 700', '#7A1A24', 44, .05) + (op.inf ? '<g>' + D('M440 540C470 530 508 548 530 590C548 640 536 700 506 718C470 730 452 690 442 640C434 600 430 560 440 540Z', '#4A2230', '#2A0E18', 2, ' stroke-dasharray="6 4"') + som('M480 590C500 620 506 660 500 690', '#8A4A5A', 40, .08) + '</g>' : ''));
    if (!op.poco) v += grasa([[CDE[0][0], 15], [CDE[1][0], 9], [CDE[3][0], 6], [CIZ[0][0], 17], [CIZ[1][0], 8], [CIZ[3][0], 9], [CIZ[4][0], 6], [CIR[0][0], 11]]); v += lis(5, i => TR('M322 380C290 420 280 480 296 540', '#fff', 44 - i * 9, ' stroke-linecap="round" stroke-opacity=".07"') + TR('M430 420C446 470 452 520 446 580', '#fff', 26 - i * 5, ' stroke-linecap="round" stroke-opacity=".06"')) + TR('M306 392C288 424 280 456 282 490', '#fff', 6, ' stroke-linecap="round" stroke-opacity=".42"') + TR('M284 512L286 522', '#fff', 6, ' stroke-linecap="round" stroke-opacity=".42"'); v += vas(VEN, 'a') + vas(CDE, 'r') + vas(CIR, 'r') + vas(CIZ, 'r');
    // aurícula derecha y su orejuela
    let q = D(EAD, u('au'), '#5E2A44', 2.200) + en('ead', som(EAD, '#5E2A44', 44, .09, 7) + lis(15, i => { const y = 282 + i * 17 + a() * 6, x0 = 112 + Math.abs(i - 6) * 2.500 + a() * 8, l = 50 + a() * 60, d = `M${rr(x0)} ${rr(y + 6)}C${rr(x0 + l * .3)} ${rr(y - 6 - a() * 6)} ${rr(x0 + l * .6)} ${rr(y - 4)} ${rr(x0 + l)} ${rr(y + a() * 8)}${i % 3 ? '' : `M${rr(x0 + l * .5)} ${rr(y - 4)}C${rr(x0 + l * .7)} ${rr(y - 16)} ${rr(x0 + l * .9)} ${rr(y - 16)} ${rr(x0 + l * 1.150)} ${rr(y - 24)}`}`; return TR(d, '#6A2438', 4.500, ' stroke-opacity=".32" stroke-linecap="round"') + G('translate(-1 -3)', TR(d, '#FFE6E4', 2, ' stroke-opacity=".7" stroke-linecap="round"')); }) + som('M128 330C120 390 128 440 146 490', '#FFF4F8', 26, .06)) + TR('M244 262C268 276 286 292 280 312C262 336 236 356 222 392', '#5E2A44', 2.200, ' stroke-linecap="round"');
    const lat = (h, x, y, k, kt2) => op.quieto ? h : `<g transform="translate(${x} ${y})"><g>${G(`translate(${-x} ${-y})`, h)}<animateTransform attributeName="transform" type="scale" values="1;1;${k};1;1" keyTimes="${kt2}" dur="1.2s" repeatCount="indefinite"/></g></g>`;
    return s + lat(v, 330, 330, .955, '0;.3;.48;.72;1') + lat(q, 190, 300, .965, '0;.08;.2;.36;1');
  };
  const CLE = '<defs>' + clip('ev', EV) + clip('ead', EAD) + clip('oi', OI) + '</defs>';
  // ---- piezas comunes -------------------------------------------------------------------
  let nsm = 0, FZ = 0;
  const sm = (d, ...o) => { const i = 'cvsm' + (nsm++); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${som(d, ...o)}</g>`; };
  const hoja = (s, h, w, d) => recorta(svg(DF + CLI + CLE + s, h, d)), fon = (h, c) => lis(4, i => R(i * 110, 0, 110.500, h, 0, c || '#FFF3EA'));
  const cel = (h, n, w, hh, bg) => meCel(DF + CLI + `<clipPath id="cvm${w}x${hh}"><rect width="${w}" height="${hh}"/></clipPath><g clip-path="url(#cvm${w}x${hh})">${h}</g>`, w, hh, n).replace('<svg ', bg ? `<svg style="background:${bg}" ` : '<svg ');
  const fle = (x, y, x2, y2, c, w) => { const a = Math.atan2(y2 - y, x2 - x), q = (r, s) => `${f1(x2 + r * Math.cos(a) - s * Math.sin(a))} ${f1(y2 + r * Math.sin(a) + s * Math.cos(a))}`; w = w || 4; return TR(`M${x} ${y}L${q(-w * 2, 0)}`, '#fff', w + 3, ' stroke-linecap="round"') + `<path d="M${q(-w * 2.600, w * 1.700)}L${f1(x2)} ${f1(y2)}L${q(-w * 2.600, -w * 1.700)}Z" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/>` + TR(`M${x} ${y}L${q(-w * 2, 0)}`, c, w, ' stroke-linecap="round"'); };
  const flu = (d, h, t, b) => `<g opacity="0">${h}<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="${t}s" begin="${f1(b || 0)}s" repeatCount="indefinite"/><animateMotion path="${d}" dur="${t}s" begin="${f1(b || 0)}s" repeatCount="indefinite"/></g>`;
  const corre = (h, w, t) => `<g>${G(`translate(${-w} 0)`, h)}${h}<animateTransform attributeName="transform" type="translate" from="0 0" to="${w} 0" dur="${t}s" repeatCount="indefinite"/></g>`;
  const pulsa = (h, x, y, k, t, eje) => `<g transform="translate(${x} ${y})"><g>${G(`translate(${-x} ${-y})`, h)}<animateTransform attributeName="transform" type="scale" values="1 1;${eje ? `1 ${k}` : `${k} ${k}`};1 1" dur="${t}s" repeatCount="indefinite"/></g></g>`;
  const fibro = (y, h, w) => R(-2, y, w + 4, h, 0, '#FCE9D6') + lis(Math.ceil(h / 10), j => TR(`M-4 ${y + 7 + j * 10}q${w / 8} ${j % 2 ? 6 : -6} ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4 + 8} 0`, j % 2 ? '#F0BE9C' : '#EBAF90', j % 2 ? 1 : 1.700));
  const nuc = (x, y, a, b, g) => P(x, y, 1, E(0, 0, a, b, '#8A4FD0', st(NU, .7)) + E(-a * .3, -b * .35, a * .35, b * .25, '#fff', ' fill-opacity=".45"'), g || 0);
  const endot = (y, w, s, f) => lis(Math.ceil(w / 44) + 2, i => { const x = i * 44 - 30; return D(`M${x} ${y}C${x + 12} ${y - 5} ${x + 32} ${y - 5} ${x + 44} ${y}C${x + 32} ${y + 5} ${x + 12} ${y + 5} ${x} ${y}Z`, f || '#FFBE9C', '#A8503A', .9) + nuc(x + 22, y, 7.500, 2.600); });
  const alv = (x, y, r) => D(lis(8, i => { const t = i * .785, q = (i + 1) * .785; return `${i ? '' : `M${f1(x + r * Math.cos(t))} ${f1(y + r * Math.sin(t))}`}Q${f1(x + r * 1.450 * Math.cos((t + q) / 2))} ${f1(y + r * 1.450 * Math.sin((t + q) / 2))} ${f1(x + r * Math.cos(q))} ${f1(y + r * Math.sin(q))}`; }) + 'Z', '#FFE3DE', '#D98A88', 1.200);
  // pulmón: v = 1 el de la izquierda del dibujo
  const pulm = (x, y, k, v) => `<g transform="translate(${x} ${y}) scale(${v ? k : -k} ${k})">` + D('M96 6C70 -6 42 26 26 74C8 128 -4 190 4 232C10 252 40 244 74 232C98 224 112 218 112 200C110 160 116 120 114 80C114 40 112 14 96 6Z', '#F4A9A8', '#A84A56', 2.400) + TR('M20 96C50 108 84 104 112 92M8 178C40 150 76 142 112 140', '#A84A56', 2) + sm('M96 6C70 -6 42 26 26 74C8 128 -4 190 4 232C10 252 40 244 74 232C98 224 112 218 112 200C110 160 116 120 114 80C114 40 112 14 96 6Z', '#A84A56', 30, .07) + lis(26, i => { const a = (i * 37 % 80) + 22, b = 40 + (i * 53 % 180); return C(a, b, 5 + i % 3, '#FFC9C6', ' fill-opacity=".6"'); }) + TR('M112 92C92 92 76 80 62 62M92 90C72 104 50 112 36 140M78 98C74 130 66 170 40 206M76 128C88 150 90 176 88 206M58 118C44 116 36 112 30 104', '#C8606A', 3.400, ' stroke-linecap="round"') + TR('M112 92C92 92 76 80 62 62M92 90C72 104 50 112 36 140M78 98C74 130 66 170 40 206M76 128C88 150 90 176 88 206', '#FFE3DE', 1.300, ' stroke-linecap="round"') + '</g>';

  // fondo del corazón: brillo, pulmones al trasluz, ondas del latido, pulso y células flotando
  const FO = [['#F4FFFD', '#A6E3E4', '#3E9DB4', '#1F6C8C', '#1C6480'], ['#FFF8EE', '#FFC9BC', '#D9708E', '#7C3A78', '#8E3A6E']];
  const fonC = (w, h, x, y, z, solo) => {
    const q = FO[z || 0], i = `cvfo${z || 0}${w}x${h}`, a = az(31), m = Math.min(w, h), k = m / 440;
    let s = `<defs><radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${f1(Math.hypot(w, h) * .62)}"><stop offset="0" stop-color="${q[0]}"/><stop offset=".42" stop-color="${q[1]}"/><stop offset=".82" stop-color="${q[2]}"/><stop offset="1" stop-color="${q[3]}"/></radialGradient></defs>` + R(-1, -1, w + 2, h + 2, 0, `url(#${i})`);
    // pulmones y costillas al trasluz
    s += `<g opacity=".3">` + [1, -1].map(g => `<g transform="translate(${x + g * 30 * k} ${y - 190 * k}) scale(${g * 1.750 * k} ${1.600 * k})">` + D('M10 6C36 -6 74 26 92 74C112 128 122 190 114 232C106 252 78 244 46 232C22 224 6 218 6 200C8 160 0 116 2 80C2 40 -4 14 10 6Z', '#fff', 'none', 0, ' fill-opacity=".42"') + TR('M4 92C24 92 40 80 54 62M24 90C44 104 66 112 80 140M38 98C42 130 50 170 76 206M40 128C30 150 28 176 30 206M58 118C72 116 80 112 88 104M66 128C84 136 92 150 98 172', '#fff', 3.200, ' stroke-linecap="round" stroke-opacity=".9"') + '</g>').join('') + '</g>';
    s += lis(6, j => TR(`M${-10 * k} ${f1(y + (-150 + j * 62) * k)}Q${x} ${f1(y + (-215 + j * 62) * k)} ${w + 10 * k} ${f1(y + (-150 + j * 62) * k)}`, '#fff', f1(9 * k), ' stroke-opacity=".13"'));
    // ondas que nacen con cada latido
    s += lis(3, j => `<circle cx="${x}" cy="${y}" r="${f1((150 + j * 45) * k)}" fill="none" stroke="#fff" stroke-width="${f1(2.500 * k)}" stroke-opacity="${.5 - j * .13}"><animate attributeName="r" values="${f1(120 * k)};${f1(300 * k)}" dur="4.8s" begin="${-j * 1.600}s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".6;0" dur="4.8s" begin="${-j * 1.600}s" repeatCount="indefinite"/></circle>`);
    // glóbulos desenfocados que flotan
    s += lis(solo ? 8 : 16, j => { const g = j * 2.400 + a(), r = .4 + a() * .1, cx = rr(x + Math.cos(g) * w * r), cy = rr(y + Math.sin(g) * h * r), z2 = rr((7 + a() * 9) * k); return `<g opacity=".62">${P(cx, cy, 1, E(0, 0, z2 * 1.300, z2, j % 4 ? '#F0576A' : '#fff', ' fill-opacity=".55"') + E(0, 0, rr(z2 * .7), rr(z2 * .45), j % 4 ? '#A81C38' : q[1], ' fill-opacity=".45"') + E(-z2 * .4, -z2 * .5, rr(z2 * .4), rr(z2 * .16), '#fff', ' fill-opacity=".7"'), j * 47 % 180)}<animateTransform attributeName="transform" type="translate" values="0 0;${rr(a() * 14 - 7)} ${rr(-10 * k)};0 0" dur="${5 + j % 4}s" repeatCount="indefinite"/></g>`; });
    // trazo del pulso
    if (!solo) { const py = h - 34 * k, d = `M-5 ${f1(py)}` + lis(4, j => { const p = j * w / 4; return `H${f1(p + 20 * k)}q${f1(7 * k)} ${f1(-10 * k)} ${f1(14 * k)} 0h${f1(8 * k)}l${f1(5 * k)} ${f1(6 * k)}l${f1(7 * k)} ${f1(-46 * k)}l${f1(8 * k)} ${f1(60 * k)}l${f1(5 * k)} ${f1(-20 * k)}h${f1(8 * k)}q${f1(8 * k)} ${f1(-14 * k)} ${f1(16 * k)} 0`; }) + `H${w + 5}`; s += TR(d, '#fff', 7 * k, ' stroke-linejoin="round" stroke-opacity=".16"') + TR(d, '#fff', 1.800 * k, ' stroke-linejoin="round" stroke-opacity=".65"') + `<path d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="${f1(3 * k)}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="10 100" stroke-dashoffset="10"><animate attributeName="stroke-dashoffset" values="10;-100" dur="4.8s" repeatCount="indefinite"/></path>`; }
    return s;
  };
  // luz suave detrás del corazón y su sombra
  const halo = (d, o) => TR(d, '#fff', 60, ' stroke-linejoin="round" stroke-opacity=".10"') + TR(d, '#fff', 36, ' stroke-linejoin="round" stroke-opacity=".16"') + TR(d, '#fff', 16, ' stroke-linejoin="round" stroke-opacity=".34"');

  // ---- 1 Ubicación y corazón por fuera
  LAM.ubicor = function (N) {
    const piel = 'M150 -4C152 24 146 40 118 50C70 64 30 74 14 116C2 150 0 220 -4 404H444C440 220 438 150 426 116C410 74 370 64 322 50C294 40 288 24 290 -4Z';
    let s = fon(400, '#E8F2FB') + D(piel, '#F6CBA8', '#A8683E', 2.400) + sm(piel, '#B8703E', 40, .05) + TR('M200 62C160 60 110 66 66 92M240 62C280 60 330 66 374 92', '#C98A5E', 3, ' stroke-linecap="round" stroke-opacity=".7"');
    s += D('M196 -4H244V74C244 90 262 100 276 112L264 124C244 112 224 98 220 90C216 98 196 112 176 124L164 112C178 100 196 90 196 74Z', '#DCE9F2', '#6A8AA2', 1.800) + lis(8, i => TR(`M198 ${4 + i * 10}H242`, '#8FAEC4', 2.400));
    s += pulm(60, 88, 1.140, 1) + pulm(380, 88, 1.140, 0);
    s += lis(5, i => TR(`M206 ${132 + i * 30}C150 ${122 + i * 32} 84 ${134 + i * 34} 52 ${178 + i * 36}M234 ${132 + i * 30}C290 ${122 + i * 32} 356 ${134 + i * 34} 388 ${178 + i * 36}`, '#FFF8E8', 9, ' stroke-linecap="round" stroke-opacity=".42"'));
    s += D('M30 366C70 316 150 330 206 330C270 330 366 316 410 366L410 404H30Z', '#C9584E', '#6E1E1E', 2) + lis(13, i => TR(`M220 338C${40 + i * 30} 340 ${46 + i * 29} 362 ${38 + i * 30} 400`, '#F09A86', 1.800, ' stroke-opacity=".7"'));
    s += G('translate(126 112) scale(.31)', corE({ poco: 1 }));
    s += D('M206 116C214 110 226 110 234 116L238 146C230 152 232 200 232 236C230 254 226 262 220 270C214 262 210 254 208 236C208 200 210 152 202 146Z', '#FFF6DE', '#A8884E', 1.800, ' fill-opacity=".5"');
    return hoja(s + L(N, 0, 100, 34, 206, 172) + L(N, 1, 352, 34, 232, 134) + L(N, 2, 92, 376, 150, 350) + L(N, 3, 360, 300, 281, 322), 400, 0, 'Ubicación del corazón en el tórax');
  };
  LAM.corext = function (N) {
    const S = ['Cava superior', 'Aorta', 'Tronco pulmonar', 'Aurícula D', 'Coronarias', 'Ventrículo D', 'Ápex'], n = S.map((t, i) => N[i] == null ? null : t);
    return hoja(fonC(440, 500, 212, 258, FZ) + G('translate(44 44) scale(.56)', halo(AFU) + corE()) + L(n, 0, 78, 20, 146, 120) + L(n, 1, 350, 20, 262, 96) + L(n, 2, 356, 108, 300, 152) + L(n, 3, 64, 230, 128, 262) + L(n, 4, 374, 286, 286, 300) + L(n, 5, 76, 430, 206, 350) + L(n, 6, 390, 462, 330, 438), 500, 0, 'El corazón por fuera');
  };

  // ---- 2 Por dentro y válvulas
  LAM.corazon = function (N) {
    const S = ['Cava superior', 'Aurícula D', 'Fosa oval', 'Tricúspide', 'Ventrículo D', 'Tronco pulmonar', 'Aurícula I', 'Mitral', 'Ventrículo I', 'Aorta'], n = S.map((t, i) => N[i] == null ? null : t);
    return hoja(fonC(440, 500, 212, 258, FZ) + G('translate(44 44) scale(.56)', halo(AFU) + corI() + SAN() + SAA()) + L(n, 0, 78, 20, 146, 120) + L(n, 1, 62, 226, 146, 226) + L(n, 2, 58, 284, 175, 252) + L(n, 3, 60, 344, 166, 328) + L(n, 4, 70, 414, 212, 368) + L(n, 5, 356, 106, 300, 148) + L(n, 6, 382, 178, 290, 206) + L(n, 7, 388, 292, 316, 262) + L(n, 8, 372, 446, 306, 350) + L(n, 9, 340, 20, 262, 96), 500, 0, 'El corazón por dentro');
  };
  LAM.valvulas = function (N, _h, k) {
    const w = 200, h = 180, X = 100, Y = 90, r = 54, semi = k > 1, p = (q, g) => [f1(q * Math.cos(g * Math.PI / 180)), f1(q * Math.sin(g * Math.PI / 180))];
    const A = k === 1 ? [[-20, 200], [200, 340]] : semi ? [[-90, 30], [30, 150], [150, 270]] : [[-80, 50], [50, 160], [160, 280]], c0 = k === 1 ? [0, 22] : [0, 0], bl = k === 0 || k === 2 ? ['#1A2158', '#5A62C0', 'rz'] : ['#5E0816', '#D8404E', 'rb'];
    const hoj = ([a, b], ab) => { const m = (a + b) / 2, P0 = p(r, a), P1 = p(r, b), gr = b - a > 180 ? 1 : 0, T = ab ? p(r * .72, m) : c0, q = (Z, g) => ab ? p(r * .8, g) : [f1((Z[0] + T[0]) / 2 + (semi ? T[1] - Z[1] : 0) * .12), f1((Z[1] + T[1]) / 2 + (semi ? Z[0] - T[0] : 0) * .12)]; return `M${P0}A${r} ${r} 0 ${gr} 1 ${P1}Q${q(P1, m + (b - m) * .55)} ${T}Q${ab ? p(r * .8, m - (m - a) * .55) : q(P0, 0)} ${P0}Z`; };
    // las auriculoventriculares y las sigmoideas nunca están abiertas a la vez
    const kt3 = '0;.42;.5;.92;1', al = (a, b) => semi ? [b, b, a, a, b] : [a, a, b, b, a];
    let s = R(0, 0, w, h, 0, '#F2A493') + som(`M0 0H${w}V${h}H0Z`, '#A8443E', 60, .06) + TR(lis(40, i => { const g = i * 9, [x, y] = p(76 + (i * 7 % 22), g), [x2, y2] = p(76 + (i * 7 % 22), g + 12); return `M${f1(X + x * 1.200)} ${f1(Y + y)}L${f1(X + x2 * 1.200)} ${f1(Y + y2)}`; }), '#FFD9CC', 2, ' stroke-linecap="round" stroke-opacity=".7"');
    s += C(X, Y, r + 15, u('gr'), st('#A8741E', 1.600)) + C(X, Y, r + 5, '#FFF3DA', st('#A8743A', 1.800)) + C(X, Y, r, bl[0]) + C(X, Y, r * .8, bl[1], ' fill-opacity=".45"') + (semi ? '' : lis(5, i => { const [x, y] = p(r * .7, i * 72); return TR(`M${X + x} ${Y + y}L${X + x * .3} ${Y + y * .3 + 6}`, '#FFF3DA', 1.300, ' stroke-opacity=".5"'); })) + lis(4, i => rbc(X + [-14, 12, 2, -4][i], Y + [-8, -4, 12, 2][i], .8, bl[2] === 'rz', i * 40));
    s += G(`translate(${X} ${Y})`, A.map(q => { const a = hoj(q, 1), b = hoj(q, 0), v = al(a, b), m = (q[0] + q[1]) / 2, o = p(r * .72, m); return `<path d="${b}" fill="#FFF6E2" stroke="#A8743A" stroke-width="1.700" stroke-linejoin="round"><animate attributeName="d" values="${v.join(';')}" keyTimes="${kt3}" dur="2.4s" repeatCount="indefinite"/></path>` + lis(3, i => { const g = m + (i - 1) * (q[1] - q[0]) * .24, [x, y] = p(r * .93, g), [x2, y2] = p(r * .78, g); return TR(`M${x} ${y}L${x2} ${y2}`, '#D9AE74', 1.300, ' stroke-linecap="round"'); }) + (semi ? `<circle r="4.200" fill="#F0B860" stroke="#8A5210" stroke-width="1.200" cx="${p(4, m)[0]}" cy="${p(4, m)[1]}"><animate attributeName="cx" values="${al(o[0], p(4, m)[0]).join(';')}" keyTimes="${kt3}" dur="2.4s" repeatCount="indefinite"/><animate attributeName="cy" values="${al(o[1], p(4, m)[1]).join(';')}" keyTimes="${kt3}" dur="2.4s" repeatCount="indefinite"/></circle>` : ''); }).join(''));
    return cel(s, N[k], w, h);
  };
  LAM.valvulas.rejilla = 4;

  // ---- 3 Capas y coronarias
  LAM.paredcor = function (N) {
    const h = 370, a = az(41);
    let s = fon(h, '#F4A9A8') + lis(30, i => alv(8 + (i * 47) % 60, 10 + i * 13, 9)).replace(/undefined/g, '');
    // pericardio fibroso
    s += D('M56 -4C44 90 44 280 56 374H86C74 280 74 90 86 -4Z', '#E9D9B8', '#8A6A34', 1.800) + lis(9, i => TR(`M${60 + i * 2.800} -4C${48 + i * 2.800} 90 ${48 + i * 2.800} 280 ${60 + i * 2.800} 374`, i % 2 ? '#FFF6DC' : '#B8945A', 1.300, ' stroke-dasharray="26 7"'));
    // hoja parietal, líquido
    s += D('M86 -4C74 90 74 280 86 374H122C110 280 110 90 122 -4Z', '#BFE6F8', '#4A8AB0', 1.200) + lis(17, i => { const y = i * 23 - 4, x = 84 - 11 * Math.sin((y + 4) / 378 * Math.PI) * .8; return P(x + 3, y, 1, E(0, 0, 4, 11, '#FFD0B4', st('#A8503A', .8)) + E(0, 0, 2, 4.500, '#8A4FD0')); }) + lis(12, i => flu(`M${98 + i % 3 * 5} 380C${88 + i % 3 * 5} 280 ${88 + i % 3 * 5} 90 ${98 + i % 3 * 5} -10`, C(0, 0, 2.600, '#fff', st('#5AA8D0', .7)), 7, i * .58)).replace(/undefined/g, '');
    // epicardio: mesotelio, grasa y coronaria
    s += D('M122 -4C110 90 110 280 122 374H186C176 280 176 90 186 -4Z', '#F6D88C', '#A8741E', 1.400) + lis(58, i => { const x = 126 + (i % 4) * 14 + a() * 5, y = Math.floor(i / 4) * 27 + (i % 2) * 11; return D(`M${rr(x)} ${rr(y)}m-8 0a8.500 10 0 1 0 17 0a8.500 10 0 1 0 -17 0`, '#FFF0BE', '#D0982E', 1.300) + E(rr(x + 5), rr(y + 6), 2.600, 1.600, '#8A4FD0'); }) + lis(17, i => { const y = i * 23 - 4, x = 120 - 11 * Math.sin((y + 4) / 378 * Math.PI) * .8; return P(x + 2, y, 1, E(0, 0, 4, 11, '#FFD0B4', st('#A8503A', .8)) + E(0, 0, 2, 4.500, '#8A4FD0')); });
    s += P(150, 176, 1, C(0, 0, 25, '#F7B0A4', st('#8A2A2A', 1.600)) + C(0, 0, 20, '#D8564E', st('#8A2A2A', 1)) + lis(10, i => P(17.500 * Math.cos(i * .628), 17.500 * Math.sin(i * .628), 1, E(0, 0, 4, 1.500, '#8A4FD0'), i * 36 + 90)) + C(0, 0, 14.500, '#FFD0B4', st('#A8503A', 1)) + C(0, 0, 12.500, '#A81828') + pulsa(rbc(-3, -3, .55, 0, 20) + rbc(4, 5, .5, 0, -30), 0, 0, 1.140, 1.2)) + P(152, 236, 1, E(0, 0, 17, 15, '#C9D6FA', st(AO, 1.500)) + E(0, 0, 13, 11, '#33479E') + rbc(-2, 0, .5, 1, 10));
    // miocardio: fibras ramificadas con estrías y discos intercalares
    s += D('M186 -4C176 90 176 280 186 374H362V-4Z', '#C8434A', '#7A141E', 1.600) + pulsa(lis(10, i => { const y = 18 + i * 38, d = `M176 ${y}C220 ${y - 9} 260 ${y + 11} 300 ${y - 2}S350 ${y + 5} 370 ${y - 3}`; return TR(d, '#7A141E', 31) + TR(d, '#E8726E', 28) + TR(d, '#F4968C', 16) + TR(d, '#B8343E', 27, ' stroke-dasharray="1.500 5" stroke-opacity=".5"') + (i % 2 ? TR(`M${212 + i * 3} ${y + 10}L${236 + i * 3} ${y + 32}`, '#E8726E', 13) + TR(`M${212 + i * 3} ${y + 10}L${236 + i * 3} ${y + 32}`, '#B8343E', 12, ' stroke-dasharray="1.500 5" stroke-opacity=".5"') : '') + TR(`M${246 + (i % 3) * 26} ${y - 14}v9h5v9h-5v9`, '#5E0816', 2.600) + nuc(212 + (i % 3) * 38, y, 11, 5.500) + (i % 3 === 1 ? P(330, y + 17, 1, E(0, 0, 9, 4, '#A81828', st('#FFBE9C', 2))) : ''); }), 270, 185, .975, 1.2);
    // endocardio y cavidad
    s += R(362, -4, 84, 380, 0, u('vi')) + D('M360 -4H378V374H360Z', '#FFE0C8', '#A8503A', 1.200) + lis(12, i => TR(`M362 ${i * 32}q6 14 12 30`, '#D98A6A', 1.200)) + lis(10, i => P(380, i * 40, 1, E(0, 0, 4.500, 19, '#FFC9A8', st('#A8503A', 1)) + E(0, 0, 2.600, 7, '#8A4FD0', st(NU, .6)))) + lis(6, i => flu(`M${402 + i % 2 * 20} 390V-20`, rbc(0, 0, 1, 0, i * 50), 5, i * .83)) + rbc(410, 90, 1, 0, 20) + rbc(424, 240, 1, 0, -30);
    const S = ['Fibroso', 'Líquido', 'Epicardio', 'Miocardio', 'Endocardio'], n = S.map((t, i) => N[i] == null ? null : t);
    return hoja(s + L(n, 0, 58, 26, 66, 92) + L(n, 1, 70, 344, 99, 270) + L(n, 2, 176, 66, 150, 120) + L(n, 3, 262, 300, 270, 236) + L(n, 4, 356, 34, 380, 92), h, 0, 'Capas del corazón');
  };
  LAM.coronarias = function (N) {
    const S = ['Aorta', 'Coronaria D', 'Coronaria I', 'Interventricular', 'Circunfleja', 'Infarto'], n = S.map((t, i) => N[i] == null ? null : t);
    let c = corE({ inf: 1 });
    const zoom = P(76, 432, 1, C(0, 0, 47, '#FFF6EE', st('#2A3350', 2.400)) + `<clipPath id="cvzo"><circle r="45"/></clipPath><g clip-path="url(#cvzo)">` + R(-50, -22, 100, 44, 0, '#D8564E', st('#7A141E', 2)) + R(-50, -15, 100, 30, 0, '#F9C2BE', st('#A8503A', 1.200)) + D('M-24 -15C-14 6 6 8 22 -15Z', '#F7D98C', '#A8741E', 1.300) + D('M-22 15C-12 -2 8 -4 24 15Z', '#F7D98C', '#A8741E', 1.300) + D('M-10 -4C-2 -9 10 -7 13 0C10 8 -4 8 -9 5Z', '#7A0E1C', '#4A0612', 1.200) + rbc(-38, 0, .7, 0, 20) + rbc(-24, 2, .7, 0, -30) + `<g>${rbc(-46, -2, .7, 0, 0)}<animateMotion path="M-10 0L8 0L8 0" dur="1.6s" repeatCount="indefinite"/></g>` + '</g>');
    return hoja(fonC(440, 500, 212, 258, FZ) + G('translate(44 44) scale(.56)', halo(AFU) + c) + TR('M104 394L294 332', '#2A3350', 1.600, ' stroke-dasharray="5 4"') + C(293, 333, 7, 'none', st('#2A3350', 2)) + zoom + L(n, 0, 350, 20, 262, 96) + L(n, 1, 70, 196, 176, 268) + L(n, 2, 372, 176, 271, 232) + L(n, 3, 352, 244, 280, 306) + L(n, 4, 382, 316, 348, 300) + L(n, 5, 386, 462, 320, 400), 500, 0, 'Arterias coronarias e infarto');
  };

  // ---- 4 Sistema nodal y ECG
  LAM.conduccion = function (N) {
    const S = ['Nodo sinusal', 'Internodales', 'Nodo AV', 'Haz de His', 'Purkinje'], n = S.map((t, i) => N[i] == null ? null : t), T = 2.4;
    const IN = ['M176 312C220 296 262 330 268 372S280 420 284 438', 'M170 318C186 350 214 400 282 440', 'M164 318C136 380 150 460 210 470S262 452 280 446', 'M184 304C236 262 300 250 420 276'];
    const HI = ['M288 442C316 424 340 420 356 440C364 458 366 470 370 484', 'M370 484C380 540 392 600 408 660', 'M370 484C388 530 408 600 440 668'];
    const PU = ['M408 660C380 664 330 640 290 600S216 540 190 500', 'M394 610C360 600 330 560 318 520', 'M330 632C312 600 300 580 296 556', 'M262 578C262 552 256 536 246 520', 'M440 668C470 690 496 664 506 612S514 480 506 400', 'M424 624C444 612 452 580 450 540', 'M500 632C484 606 480 580 480 556', 'M510 540C494 520 488 500 486 480', 'M382 546C360 530 350 500 346 470', 'M398 566C420 546 424 520 420 490'];
    const ner = (d, w) => TR(d, '#7A4A00', w + 4, ' stroke-linecap="round"') + TR(d, '#FFC21A', w, ' stroke-linecap="round"') + TR(d, '#FFF0A8', f1(w * .35), ' stroke-linecap="round"');
    const luz = (d, a, b, w) => `<path d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="16 200" stroke-dashoffset="16"><animate attributeName="stroke-dashoffset" values="16;16;-101;-101" keyTimes="0;${a};${b};1" dur="${T}s" repeatCount="indefinite"/></path>`;
    const bri = (x, y, r, a) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3A0" opacity="0"><animate attributeName="opacity" values="0;0;.9;0;0" keyTimes="0;${a};${a + .04};${(a + .16).toFixed(2)};1" dur="${T}s" repeatCount="indefinite"/><animate attributeName="r" values="${r * .5};${r * .5};${r};${r * 1.500};${r * 1.500}" keyTimes="0;${a};${a + .04};${(a + .16).toFixed(2)};1" dur="${T}s" repeatCount="indefinite"/></circle>`;
    const nod = (x, y, a, b, g) => P(x, y, 1, E(0, 0, a, b, '#FFB400', st('#7A4A00', 3)) + E(-a * .2, -b * .25, a * .6, b * .5, '#FFF0A8') + lis(5, i => TR(`M${-a + 5 + i * a * .38} ${b * .3}q4 -6 9 0`, '#B86A00', 1.500)), g);
    const c = G('', corI(0, { poco: 1 })) + D(AFU, '#FFF6EE', 'none', 0, ' fill-opacity=".34"') + PU.map(d => ner(d, 4)).join('') + HI.map(d => ner(d, 8)).join('') + IN.map(d => ner(d, 5)).join('') + bri(174, 312, 34, .02) + bri(286, 442, 28, .3) + nod(174, 312, 19, 12, 60) + nod(286, 442, 15, 11, -10) + IN.map(d => luz(d, .04, .3, 5)).join('') + luz(HI[0], .4, .48, 7) + luz(HI[1], .47, .56, 7) + luz(HI[2], .47, .56, 7) + PU.map((d, i) => luz(d, i % 4 ? .56 : .54, .74, 4)).join('');
    return hoja(fonC(440, 500, 212, 258, FZ) + G('translate(44 44) scale(.56)', halo(AFU) + c) + L(n, 0, 66, 170, 141, 219) + L(n, 1, 66, 336, 134, 288) + L(n, 2, 62, 424, 204, 291) + L(n, 3, 384, 326, 246, 296) + L(n, 4, 382, 424, 327, 386), 500, 0, 'Sistema nodal');
  };
  LAM.ecg = function (N) {
    const S = ['Onda P', 'QRS', 'Onda T'], n = S.map((t, i) => N[i] == null ? null : t), T = 3.6, h = 350, y0 = 158;
    const d = `M-6 ${y0}H56C66 ${y0} 72 ${y0 - 24} 86 ${y0 - 24}S106 ${y0} 116 ${y0}H146L154 ${y0 + 14}L170 ${y0 - 116}L186 ${y0 + 36}L194 ${y0}H236C256 ${y0} 262 ${y0 - 42} 284 ${y0 - 42}S310 ${y0} 322 ${y0}H372C382 ${y0} 388 ${y0 - 24} 402 ${y0 - 24}S422 ${y0} 446 ${y0}`;
    const zona = (x, w, c) => R(x, 36, w, 168, 8, c, ' fill-opacity=".22"');
    // corazoncito que enciende la zona que toca
    const cz = (x, on, c, a, b) => { const k = `<animate attributeName="opacity" values=".45;.45;1;1;.45;.45" keyTimes="0;${a};${(a + .02).toFixed(2)};${b};${(b + .03).toFixed(2)};1" dur="${T}s" repeatCount="indefinite"/>`; return P(x - 48, 222, .152, D(AFU, '#E98A7C', '#5E1A1E', 12) + som(AFU, '#7A141E', 60, .08) + TR('M182 34V292', '#4F6FCC', 48) + TR('M320 390V300C320 230 380 200 470 196', '#4F6FCC', 60) + TR('M400 380V230C300 200 270 96 384 96S480 180 470 300', '#DE3440', 56) + [CAD, CVD, CAI, CVI].map((q, i) => D(q, i < 2 ? '#5D74C8' : '#D8404E', '#FFF6EE', 9)).join('') + `<g opacity="1">${on.map(i => D([CAD, CVD, CAI, CVI][i], c, '#fff', 12) + som([CAD, CVD, CAI, CVI][i], '#fff', 30, .1)).join('')}${k}</g>`); };
    let s = R(0, 0, 440, h, 0, '#FFF7F5') + TR(lis(56, i => `M${i * 8} 0V212`) + lis(27, i => `M0 ${i * 8}H440`), '#FBD3CE', .7) + TR(lis(12, i => `M${i * 40} 0V212`) + lis(6, i => `M0 ${i * 40}H440`), '#F2A49C', 1.200) + R(0, 212, 440, 140, 0, '#FBE6DC');
    s += zona(54, 64, '#FF9A1A') + zona(142, 56, '#E8455A') + zona(234, 90, '#2E9E5B');
    s += TR(d, '#1B2238', 2.200, ' stroke-linejoin="round" stroke-opacity=".45"') + `<clipPath id="cvec"><rect x="0" y="0" width="440" height="212"><animate attributeName="width" values="0;440" dur="${T}s" repeatCount="indefinite"/></rect></clipPath><g clip-path="url(#cvec)">${TR(d, '#1B2238', 3.600, ' stroke-linejoin="round" stroke-linecap="round"')}</g><g><path d="M0 8V204" stroke="#E8455A" stroke-width="1.500" stroke-dasharray="4 4"/><animateTransform attributeName="transform" type="translate" from="0 0" to="440 0" dur="${T}s" repeatCount="indefinite"/></g>`;
    s += TR('M86 206V220M170 206V220M280 206V220', '#6A5A56', 1.200, ' stroke-dasharray="3 3"') + cz(86, [0, 2], '#FFB020', .12, .27) + cz(182, [1, 3], '#FF5468', .32, .45) + cz(284, [1, 3], '#5CC98A', .53, .74);
    return hoja(s + txt(380, 268, 'La luz marca', 12.500, '#5A3A36') + txt(380, 285, 'la zona activa', 12.500, '#5A3A36') + L(n, 0, 62, 88, 86, 132) + L(n, 1, 222, 34, 172, 52) + L(n, 2, 300, 78, 284, 114), h, 0, 'Electrocardiograma');
  };

  // ---- 5 Ciclo cardíaco
  LAM.ciclocar = function (N, _h, k) { 
    const va = (d, z) => lis(3, i => flu(d, rbc(0, 0, 1.250, z, i * 50), 1.800, i * .6)), A = '#FFD23A', B = '#1B2238', f = (a, b, c, d, w) => fle(a, b, c, d, A, 10).replace(/#fff/g, B);
    const ex = [va('M190 380C230 430 280 480 310 580', 1) + va('M440 290C458 360 456 440 452 560', 0) + f(214, 398, 288, 500) + f(446, 296, 454, 420),
      f(92, 590, 168, 548) + f(236, 700, 286, 640) + f(590, 540, 520, 526) + f(560, 690, 500, 640),
      va('M310 580C330 500 306 430 318 390C312 290 324 246 352 218C390 188 440 188 530 194', 1) + va('M450 540C430 460 400 400 350 346C300 316 272 290 268 222C264 138 322 92 384 96', 0) + f(320, 470, 326, 300) + f(424, 470, 372, 372) + f(290, 300, 268, 200),
      va('M190 330C190 360 200 380 220 400', 1) + va('M420 270C430 290 440 300 450 310', 0) + f(268, 640, 200, 690) + f(130, 540, 70, 580) + f(510, 520, 594, 530) + f(490, 650, 560, 700)][k];
    return cel(fonC(280, 300, 142, 155, FZ, 1) + P(24, 8, .37, halo(AFU) + corI(k, { poco: 1 }) + ex) + (k % 2 ? eti(238, 28, k === 1 ? '«lub»' : '«dub»', '#fff', 19) : ''), N[k], 280, 300); };
  LAM.ciclocar.rejilla = 4;

  // ---- 6 Capilares y cayado
  LAM.tiposcap = function (N, _h, k) {
    const w = 240, h = 200, a = az(7 + k), y1 = k === 2 ? 48 : 62, y2 = k === 2 ? 152 : 138, on = (x, s) => k === 2 ? s * 9 * Math.sin(x / 27) : 0;
    let s = R(0, 0, w, h, 0, ['#FBD9C8', '#F9E2C6', '#F0C7A6'][k]);
    // tejido de alrededor
    s += [[k === 2 ? 14 : 22, 0], [h - (k === 2 ? 14 : 22), 1]].map(([y, j]) => k === 0 ? TR(`M-4 ${y}H244`, '#8A2A34', 34) + TR(`M-4 ${y}H244`, '#E8827A', 31) + TR(`M-4 ${y}H244`, '#C8505A', 30, ' stroke-dasharray="2 6"') + nuc(70 + j * 90, y + (j ? -11 : 11), 14, 4) : lis(6, i => D(`M${i * 46 - 18 + j * 12} ${y - 20}h42q5 0 5 6v27q0 6 -6 6h-40q-5 0 -5 -6v-27q0 -6 4 -6Z`, k === 1 ? '#F7B98E' : '#D9835A', '#8A4A24', 1.300) + nuc(i * 46 + 4 + j * 12, y, 9, 8) + lis(5, q => E(rr(i * 46 - 12 + j * 12 + a() * 34), rr(y - 13 + a() * 26), 2.600, 1.500, k === 1 ? '#C8643A' : '#A8482A')))).join('');
    // luz y pared de atrás
    const bor = (y, sg) => 'M-4 ' + rr(y + on(-4, sg)) + lis(32, i => `L${i * 8} ${rr(y + on(i * 8, sg))}`), vue = (y, sg) => lis(32, i => `L${(31 - i) * 8} ${rr(y + on((31 - i) * 8, sg))}`), luz = bor(y1, 1) + vue(y2, -1) + 'Z';
    s += D(luz, '#F48A86', 'none', 0) + som(luz, '#A81828', 40, .1);
    if (k === 0) s += TR(`M52 ${y1}C60 86 44 112 56 ${y2}M132 ${y1}C124 90 142 110 130 ${y2}M206 ${y1}C214 90 198 116 208 ${y2}`, '#B8404A', 1.600, ' stroke-dasharray="4 2.500"');
    if (k === 1) s += lis(44, i => { const x = 8 + (i % 11) * 22 + (Math.floor(i / 11) % 2) * 11, y = y1 + 14 + Math.floor(i / 11) * 16; return E(x, y, 4.200, 3.200, '#7A1220', st('#FFC9B0', 1.200)); });
    if (k === 2) s += lis(9, i => { const x = 14 + (i % 5) * 50 + (i > 4 ? 24 : 0), y = i > 4 ? 118 : 82; return D(`M${x - 13} ${y}C${x - 10} ${y - 13} ${x + 8} ${y - 14} ${x + 13} ${y - 2}C${x + 14} ${y + 11} ${x - 8} ${y + 14} ${x - 13} ${y}Z`, '#7A1220', '#FFC9B0', 1.500); });
    // membrana basal y endotelio cortado
    const hue = k === 0 ? 0 : k === 1 ? 9 : 24, paso = k === 0 ? 80 : k === 1 ? 22 : 62;
    s += [[y1, 1], [y2, -1]].map(([y, sg]) => { const Y = x => rr(y + on(x, sg)); return TR(bor(y - sg * 8, sg), '#8A6AC8', k === 2 ? 2 : 3, k === 2 ? ' stroke-dasharray="16 26"' : '') + lis(Math.ceil(260 / paso) + 1, i => { const x = i * paso - 14 + (sg < 0 ? paso / 2 - 10 : 0), x2 = x + paso - hue, m = (x + x2) / 2; return D(`M${rr(x)} ${Y(x)}Q${rr(m)} ${rr(+Y(m) - 5)} ${rr(x2)} ${Y(x2)}Q${rr(m)} ${rr(+Y(m) + 5)} ${rr(x)} ${Y(x)}Z`, '#FFD0B0', '#A8503A', 7).replace(/stroke-width="7"/, 'stroke-width="9" stroke="#A8503A"') + TR(`M${rr(x)} ${Y(x)}Q${rr(m)} ${Y(m)} ${rr(x2)} ${Y(x2)}`, '#FFD0B0', 6.500, ' stroke-linecap="round"') + (k !== 1 || i % 4 === 2 ? E(rr(m), Y(m), k === 1 ? 7 : 13, k === 1 ? 4 : 5.500, '#8A4FD0', st(NU, .8)) : ''); }); }).join('');
    // sangre en fila y lo que cruza
    s += corre(lis(k === 2 ? 5 : 4, i => rbc(20 + i * (k === 2 ? 48 : 60), k === 2 ? 84 + (i % 3) * 16 : 100, k === 2 ? 1.200 : 1.750, 0, k === 2 ? i * 40 : 84 + i * 7)), 240, k === 2 ? 9 : 6);
    const sale = (x, c, r, b, up) => flu(`M${x} 100V${up ? 26 : 174}`, C(0, 0, r, c, st('#2A3350', .8)), 3, b);
    s += k === 0 ? sale(92, '#7FD0FF', 3, 0, 1) + sale(172, '#7FD0FF', 3, 1.500) : k === 1 ? lis(6, i => sale(26 + i * 38, i % 2 ? '#FFD23A' : '#7FD0FF', 3.400, i * .5, i % 2)) : sale(48, '#FFD23A', 7, 0, 1) + sale(110, '#FFD23A', 7, 1, 0) + sale(172, '#7FD0FF', 4, 2, 1);
    return cel(s, N[k], w, h, ['#FBD9C8', '#F9E2C6', '#D9835A'][k]);
  };
  LAM.tiposcap.rejilla = 3;
  LAM.cayado = function (N) {
    const S = ['Braquiocefálico', 'Carótida I', 'Subclavia I', 'Ascendente', 'Descendente'], n = S.map((t, i) => N[i] == null ? null : t), h = 440;
    const AO1 = 'M150 372C146 300 138 236 160 186C186 128 262 126 290 190C304 226 304 330 304 452', fl = (d, i, t) => flu(d, rbc(0, 0, .95, 0, i * 47), t, i * t / 5);
    let s = fonC(440, h, 220, 230, FZ, 1) + D('M206 -4H252V200C252 222 282 240 300 256L286 274C262 256 238 242 229 232C220 242 196 256 172 274L158 256C176 240 206 222 206 200Z', '#DCE9F2', '#6A8AA2', 1.800, ' fill-opacity=".85"') + lis(15, i => TR(`M208 ${6 + i * 14}H250`, '#A8C4D6', 4)) + lis(3, i => R(268, 262 + i * 62, 74, 48, 9, '#FFF2D0', st('#A8884E', 1.600)) + R(270, 312 + i * 62, 70, 10, 4, '#BFD8EA', st('#6A8AA2', 1)));
    s += lis(4, i => tubo(`M304 ${268 + i * 46}C340 ${262 + i * 46} 372 ${270 + i * 46} 404 ${288 + i * 46}`, 9, 'r')) + tubo('M194 158C184 116 168 96 150 76', 26, 'r') + tubo('M152 80C146 54 150 30 152 4', 17, 'r') + tubo('M154 82C124 62 92 58 48 78', 18, 'r') + tubo('M238 150C240 100 232 56 230 4', 18, 'r') + tubo('M272 164C288 106 318 72 384 66', 20, 'r') + tubo(AO1, 58, 'r');
    // raíz: senos, válvula y coronarias
    s += tubo('M124 366C96 366 84 390 70 424', 11, 'r') + tubo('M178 362C206 366 226 386 238 420', 11, 'r') + D('M116 352C104 372 110 396 126 404H176C194 394 198 370 184 350Z', TON.r[3], TON.r[0], 2) + sm('M116 352C104 372 110 396 126 404H176C194 394 198 370 184 350Z', TON.r[0], 16, .1) + D('M126 404C122 380 144 376 151 392C158 376 180 380 176 404Z', '#FFF3DA', '#A8743A', 1.600) + boca(151, 406, 27, 8, 'r') + boca(48, 78, 5, 9, 'r', -20) + boca(152, 4, 8.500, 4, 'r') + boca(230, 4, 9, 4, 'r') + boca(385, 66, 5, 10, 'r', -4);
    s += TR('M136 340C130 290 126 240 144 196', '#FFC9C6', 4, ' stroke-linecap="round" stroke-opacity=".5"');
    s += lis(5, i => fl('M150 400C146 300 138 236 160 186C186 128 262 126 290 190C304 226 304 330 304 460', i, 4)) + lis(2, i => flu('M158 250C160 186 194 158 150 76C146 54 150 30 152 0', rbc(0, 0, .6, 0, 30), 2.600, i * 1.300) + flu('M168 200C200 150 236 170 238 130C240 90 232 50 230 0', rbc(0, 0, .6, 0, 70), 2.600, .6 + i * 1.300) + flu('M230 150C260 150 272 160 284 126C300 90 330 68 390 66', rbc(0, 0, .65, 0, 10), 2.600, .9 + i * 1.300));
    s += txt(84, 432, 'coronarias', 12, '#5A2A26').replace('x="84"', 'x="38"') ;
    return hoja(s + L(n, 0, 76, 128, 176, 118) + L(n, 1, 302, 26, 234, 54) + L(n, 2, 366, 116, 296, 108) + L(n, 3, 66, 262, 144, 262) + L(n, 4, 374, 226, 304, 250), h, 0, 'Cayado de la aorta');
  };

  // ---- 7 Circulación
  LAM.circula = function (N) {
    const h = 540, T = 5, S = ['Ventrículo D', 'Pulmones', 'Aurícula I', 'Ventrículo I', 'Tejidos', 'Aurícula D'], n = S.map((t, i) => N[i] == null ? null : t);
    const hx = x => f1(130 + x * .28), hy = y => f1(130 + y * .28);
    let s = `<defs><linearGradient id="cvrz"><stop offset="0" stop-color="#3553B8"/><stop offset="1" stop-color="#DE3440"/></linearGradient><linearGradient id="cvzr"><stop offset="0" stop-color="#DE3440"/><stop offset="1" stop-color="#3553B8"/></linearGradient><linearGradient id="cvpv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3553B8"/><stop offset="1" stop-color="#DE3440"/></linearGradient></defs>` + fonC(440, h, 220, 230, FZ, 1);
    s += pulm(6, 44, 1.120, 1) + pulm(434, 44, 1.120, 0);
    const red = (x, sg) => lis(5, i => TR(`M${x} 128C${x + sg * (14 + i * 9)} ${136 + i * 3} ${x + sg * (14 + i * 9)} ${196 - i * 3} ${x} 206`, 'url(#cvpv)', 3.400) + '') + lis(6, i => alv(x + sg * (26 + (i % 3) * 13), 142 + i * 10, 5));
    s += red(352, 1) + red(88, -1);
    // tejidos del cuerpo
    s += R(0, 440, 440, 104, 0, '#F3B8A0') + lis(3, j => { const y = 456 + j * 34; return TR(`M-4 ${y}H444`, '#8A2A34', 29) + TR(`M-4 ${y}H444`, '#E8827A', 26) + TR(`M-4 ${y}H444`, '#C8505A', 25, ' stroke-dasharray="2 6" stroke-opacity=".8"') + lis(4, i => nuc(50 + i * 110 + j * 30, y + 8, 11, 3.500)); });
    s += lis(5, i => TR(`M300 ${452 + i * 18}C260 ${446 + i * 19} 170 ${462 + i * 16} 118 ${452 + i * 18}`, '#fff', 8) + TR(`M300 ${452 + i * 18}C260 ${446 + i * 19} 170 ${462 + i * 16} 118 ${452 + i * 18.010}`, '#8A3E78', 5.500));
    s = s.replace(/#8A3E78/g, '#A0427C');
    // tubos grandes
    const VCI = `M118 530V448C118 410 ${hx(168)} 410 ${hx(168)} ${hy(740)}`, AOD = `M${hx(376)} ${hy(700)}V384C${hx(376)} 420 300 400 300 448V530`;
    s += tubo(VCI, 17, 'a') + tubo(AOD, 17, 'r') + tubo(`M${hx(520)} ${hy(196)}C310 184 316 128 354 126`, 14, 'a') + tubo(`M354 208C330 208 326 ${hy(300)} ${hx(560)} ${hy(300)}`, 12, 'r') + tubo(`M${hx(90)} ${hy(230)}C128 192 124 128 86 126`, 13, 'a') + tubo(`M86 208C112 208 116 ${hy(300)} ${hx(100)} ${hy(298)}`, 12, 'r');
    s += G('translate(130 130) scale(.28)', corI(undefined, { poco: 1 }));
    const cz = (d, z, t, b, m) => lis(m, i => flu(d, rbc(0, 0, .58, z, i * 50), t, b + i * t / m));
    s += cz(`M${hx(440)} ${hy(196)}L${hx(520)} ${hy(196)}C310 184 316 128 354 126C380 130 392 150 392 166`, 1, 2.500, 0, 3) + cz(`M392 168C392 186 380 204 354 208C330 208 326 ${hy(300)} ${hx(560)} ${hy(300)}H${hx(430)}`, 0, 2.500, .4, 3) + cz(`M${hx(90)} ${hy(230)}C128 192 124 128 86 126C60 130 48 150 48 166`, 1, 2.500, .2, 2) + cz(`M48 168C48 186 60 204 86 208C112 208 116 ${hy(300)} ${hx(100)} ${hy(298)}`, 0, 2.500, .6, 2) + cz(`M${hx(376)} ${hy(730)}V384C${hx(376)} 420 300 400 300 448V484C260 486 230 484 208 486`, 0, 3, 0, 4) + cz(`M208 486C170 488 150 484 118 484V448C118 410 ${hx(168)} 410 ${hx(168)} ${hy(740)}V${hy(560)}`, 1, 3, .4, 4);
    s += eti(220, 26, 'Circulación menor', '#DCE7FF', 13) + eti(368, 424, 'Circulación mayor', '#FFE0DC', 13);
    s += eti(52, 424, 'sangre con CO₂', '#fff', 11.500) + eti(360, 316, 'sangre con O₂', '#fff', 11.500).replace('x="360"', 'x="360"');
    return hoja(s + L(n, 0, 72, 372, hx(290), hy(560)) + L(n, 1, 366, 84, 380, 168) + L(n, 2, 368, 262, hx(440), hy(280)) + L(n, 3, 366, 356, hx(450), hy(520)) + L(n, 4, 214, 516, 210, 470) + L(n, 5, 70, 300, hx(190), hy(390)), h, 0, 'Circulación mayor y menor');
  };
  LAM.fetal = function (N) {
    const S = ['Placenta', 'Vena umbilical', 'Conducto venoso', 'Agujero de Botal', 'Conducto arterioso', 'Arterias umbilicales'], h = 560, n = S.map((t, i) => N[i] == null ? null : t), k = .235, hx = x => f1(92 + x * k), hy = y => f1(166 + y * k);
    let s = fon(h, '#F9D3CC') + lis(26, i => C((i * 71) % 440, (i * 113) % 560, 3 + i % 4, '#fff', ' fill-opacity=".35"')) + E(176, 292, 200, 286, '#FDE9E2', st('#E8A8A0', 3)) + E(176, 292, 192, 278, '#FFF3EC', ' fill-opacity=".8"');
    // cuerpo del feto
    const pi = '#F8C6A6', bo = '#A8683E', cu = 'M124 134C104 150 70 156 58 190C46 230 56 250 62 290C60 330 58 380 80 420C110 446 236 446 266 420C290 380 288 330 284 290C292 250 302 230 290 190C278 156 244 150 224 134Z';
    s += D('M92 404C52 420 34 470 70 498C104 520 150 506 164 482C150 470 138 466 128 462C150 456 160 440 158 424Z', pi, bo, 2) + D('M256 404C296 420 314 470 278 498C244 520 198 506 184 482C198 470 210 466 220 462C198 456 188 440 190 424Z', pi, bo, 2) + TR('M66 486q-4 8 2 12M282 486q4 8 -2 12', bo, 1.600);
    s += D('M66 178C34 190 20 240 26 290C28 316 46 324 56 310C62 280 66 250 78 226Z', pi, bo, 2) + D('M282 178C314 190 328 240 322 290C320 316 302 324 292 310C286 280 282 250 270 226Z', pi, bo, 2) + D(cu, pi, bo, 2) + sm(cu, '#C8784E', 34, .05);
    s += D('M174 8C232 8 252 54 242 94C234 130 206 146 174 146S114 130 106 94C96 54 116 8 174 8Z', pi, bo, 2) + E(104, 88, 9, 14, pi, st(bo, 1.800)) + E(244, 88, 9, 14, pi, st(bo, 1.800)) + sm('M174 8C232 8 252 54 242 94C234 130 206 146 174 146S114 130 106 94C96 54 116 8 174 8Z', '#C8784E', 26, .05) + TR('M138 90q12 8 24 0M186 90q12 8 24 0', '#6A3A1E', 2.600, ' stroke-linecap="round"') + TR('M168 104q6 5 12 0', bo, 2) + D('M160 120q14 -7 28 0q-14 11 -28 0Z', '#E88A86', '#A84A56', 1.300) + E(130, 106, 10, 6, '#F6A596', ' fill-opacity=".6"') + E(218, 106, 10, 6, '#F6A596', ' fill-opacity=".6"') + TR('M160 24C150 14 172 8 180 18S196 24 204 20', '#8A5A3A', 2, ' stroke-linecap="round"');
    // pulmones sin aire, hígado
    s += G('', pulm(66, 176, .55, 1) + pulm(284, 176, .55, 0));
    const hi = 'M80 352C100 332 160 336 226 346C214 372 176 384 142 392C104 398 76 386 80 352Z';
    s += tubo(`M${hx(168)} 416V${hy(720)}`, 13, 'a') + tubo(`M${hx(376)} ${hy(700)}V396`, 13, 'r') + D(hi, '#A8523A', '#5E2414', 1.800, ' fill-opacity=".88"') + sm(hi, '#5E2414', 22, .08);
    // arterias umbilicales, vena y conducto venoso
    const nx = 200, ny = 428, cor = (o) => `M${nx} ${ny}C240 ${452 + o} 262 ${392 + o} 300 ${408 + o}S352 ${440 + o} 384 ${408 + o * .5}`;
    s += TR(cor(8), '#8A6A8A', 45) + TR(cor(8), '#F3E6F2', 42) + TR(cor(8), '#fff', 20, ' stroke-opacity=".5"');
    const AU1 = `M${hx(376)} 392C${hx(376)} 416 186 440 200 440` + cor(18).replace(/^M[\d.]+ [\d.]+/, ''), AU2 = `M${hx(376)} 392C196 404 214 424 206 432` + cor(8).replace(/^M[\d.]+ [\d.]+/, '');
    const VU = cor(-3).replace(/^M/, 'M'), VI = `M${nx} ${ny}C176 418 168 392 158 374C152 358 ${hx(168)} 352 ${hx(168)} ${hy(720)}`;
    s += tubo(AU2, 8, 'a') + tubo(AU1, 8, 'a') + tubo(VU, 12, 'r') + tubo(VI, 11, 'r') + TR(`M158 374C152 358 ${hx(168)} 352 ${hx(168)} ${hy(720)}`, '#FFD23A', 2.600, ' stroke-dasharray="5 4"');
    // placenta con vellosidades
    const pl = 'M372 300C400 296 446 304 452 330V500C440 524 398 528 376 516C352 480 352 340 372 300Z';
    s += D(pl, '#B8404A', '#5E141C', 2.200) + sm(pl, '#5E141C', 24, .08) + lis(6, i => { const y = 326 + i * 32; return TR(`M380 410C388 ${(410 + y) / 2} 394 ${y} 410 ${y}M400 ${y}q12 -12 24 -8M404 ${y}q12 10 24 8M408 ${y}h28`, '#5E141C', 8, ' stroke-linecap="round"') + TR(`M380 410C388 ${(410 + y) / 2} 394 ${y} 410 ${y}M400 ${y}q12 -12 24 -8M404 ${y}q12 10 24 8M408 ${y}h28`, i % 2 ? '#7FA0F0' : '#FF9A92', 4.500, ' stroke-linecap="round"'); });
    // corazón, foramen y conducto arterioso
    s += G(`translate(92 166) scale(${k})`, corI(undefined, { poco: 1 }) + tubo('M470 200C474 214 472 230 468 250', 44, 'v') + TR('M470 196C478 214 476 232 470 256', '#FFD23A', 9, ' stroke-dasharray="16 12"') + TR('M210 372C262 340 330 322 420 306', '#fff', 30, ' stroke-linecap="round"') + TR('M210 372C262 340 330 322 414 307', '#FFD23A', 18, ' stroke-linecap="round"') + D('M404 276L452 300L412 336Z', '#FFD23A', '#fff', 7));
    const cz = (d, z, t, m) => lis(m, i => flu(d, rbc(0, 0, .4, z, i * 40), t, i * t / m)), inv = 'M384 406C352 438 332 390 300 406S240 450 200 428';
    s += cz(inv + VI.replace(/^M[\d.]+ [\d.]+/, '') + `V${hy(480)}`, 0, 4, 5) + cz(AU1, 1, 3.600, 3) + cz(AU2, 1, 3.600, 3);
    return hoja(s + L(n, 0, 380, 270, 408, 318) + L(n, 1, 352, 366, 316, 405) + L(n, 2, 92, 454, 150, 358) + L(n, 3, 88, 172, hx(300), hy(334)) + L(n, 4, 340, 160, hx(472), hy(226)) + L(n, 5, 326, 538, 288, 424), h, 0, 'Circulación fetal');
  };

  // ---- 8 Presión y placa
  LAM.presarte = function (N, _h, k) {
    const w = 360, h = 246, s0 = !k, y = 196, b = s0 ? 30 : 19, dur = 1.2;
    let s = fonC(w, h, 190, 70, s0 ? 1 : 0, 1) + R(0, 144, w, 110, 0, '#F9D8C2') + lis(22, i => C(8 + i * 17, i % 2 ? 150 : 246, 8, '#FFF0BE', st('#D0982E', 1.200)));
    s += P(28, 0, .185, halo(AFU) + corI(s0 ? 2 : 0, { poco: 1 }));
    const wal = q => `M-4 ${y - q}C80 ${y - q} 110 ${y - q - (s0 ? 8 : 0)} 180 ${y - q - (s0 ? 8 : 0)}S290 ${y - q} 364 ${y - q}V${y + q}C290 ${y + q} 250 ${y + q + (s0 ? 8 : 0)} 180 ${y + q + (s0 ? 8 : 0)}S80 ${y + q} -4 ${y + q}Z`;
    s += pulsa(D(wal(b + 12), '#F6D3A4', '#8A5A24', 1.500) + D(wal(b + 8), '#D8564E', '#7A141E', 1.200) + TR(wal(b + 5), '#F7A79C', 1.400, ' stroke-dasharray="14 4"') + TR(wal(b + 2.500), '#FFE07A', 1.500) + D(wal(b), '#C81F2E', '#FFD0B4', 2.400) + som(wal(b), '#5E0812', 14, .1), 180, y, s0 ? 1.090 : .97, dur, 1);
    s += corre(lis(s0 ? 16 : 8, i => rbc(10 + i * (s0 ? 22.500 : 45), y + ((i * 17) % (b * 1.300)) - b * .62, .8, 0, i * 50)), 360, s0 ? 2.400 : 7);
    s += s0 ? fle(180, 184, 180, 152, '#1B2238', 4) + fle(180, 208, 180, 240, '#1B2238', 4) : '';
    s += txt(258, 78, s0 ? '120' : '80', 46, s0 ? '#C81F2E' : '#2F56C0', 800) + txt(258, 100, 'mmHg', 14, '#4A5064');
    return cel(s, N[k], w, h);
  };
  LAM.presarte.rejilla = 2;
  LAM.placa = function (N, _h, k) {
    const w = 220, h = 210, X = 110, Y = 105, a = az(23);
    let s = R(0, 0, w, h, 0, '#FBE3C4') + lis(40, i => C(rr(a() * w), rr(a() * h), 11, '#FFF3CC', st('#E0B45A', 1.200)));
    s += C(X, Y, 98, '#EBCB9A', st('#8A6A34', 1.600)) + lis(40, i => { const g = i * 9 * Math.PI / 180, r = 90 + i % 3 * 3; return TR(`M${f1(X + r * Math.cos(g))} ${f1(Y + r * Math.sin(g))}A${r} ${r} 0 0 1 ${f1(X + r * Math.cos(g + .13))} ${f1(Y + r * Math.sin(g + .13))}`, i % 2 ? '#FFF6DC' : '#B8945A', 1.600); });
    s += C(X, Y, 84, '#C8434A', st('#7A141E', 1.500)) + lis(3, j => lis(22 - j * 3, i => { const g = i * 360 / (22 - j * 3) + j * 8, r = 79 - j * 7.500; return G(`translate(${f1(X + r * Math.cos(g * Math.PI / 180))} ${f1(Y + r * Math.sin(g * Math.PI / 180))}) rotate(${f1(g + 90)})`, E(0, 0, 12, 3.500, '#F08A80', st('#8A1E28', .8)) + E(0, 0, 4, 1.500, '#8A4FD0')); }));
    s += C(X, Y, 59, '#FFE07A', st('#B8862A', 1.200)) + C(X, Y, 56, '#FFE3D0', st('#A8503A', 1)) + C(X, Y, 49, u('vi'), st('#8A2A2A', 1)) + lis(20, i => { const g = i * 18; return G(`translate(${f1(X + 50 * Math.cos(g * Math.PI / 180))} ${f1(Y + 50 * Math.sin(g * Math.PI / 180))}) rotate(${g + 90})`, E(0, 0, 8, 2.600, '#FFC9A8', st('#A8503A', .8)) + E(0, 0, 3, 1.400, '#8A4FD0')); });
    if (k) {
      const pq = 'M62 122C48 74 84 48 118 50C150 52 168 84 160 116C150 96 128 88 110 94C88 100 78 126 74 146C66 140 64 132 62 122Z', nu = 'M70 116C62 82 88 60 116 62C140 64 154 80 154 96C138 82 120 80 104 86C84 92 76 108 72 126Z';
      s += D(pq, '#F7E2B8', '#A8741E', 1.600) + D(nu, '#F6CE5A', '#C8921E', 1.200) + lis(16, i => { const g = (190 + i * 9.500) * Math.PI / 180, r = 35 + (i % 2) * 6; return C(f1(X + r * Math.cos(g)), f1(Y + r * Math.sin(g) + 1), 4.300, i % 3 ? '#FFF0A8' : '#FFB84A', st('#B8741E', .8)); }) + lis(5, i => TR(`M${84 + i * 14} ${80 - (i % 3) * 5}l7 -6`, '#fff', 1.800, ' stroke-linecap="round"')) + TR('M74 146C78 126 88 100 110 94C128 88 150 96 160 116', '#FFC9A8', 5) + TR('M74 146C78 126 88 100 110 94C128 88 150 96 160 116', '#A8503A', 1, ' stroke-dasharray="9 2"');
    }
    const bam = (x, y, i) => `<g>${rbc(x, y, .85, 0, i * 43)}<animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 4 : -4} ${i % 3 ? 3 : -3};0 0" dur="${(2 + i * .2).toFixed(1)}s" repeatCount="indefinite"/></g>`;
    if (k === 2) {
      const tr = 'M75 147C78 126 90 102 110 95C130 90 152 100 159 118C158 138 140 152 118 153C98 154 82 152 75 147Z';
      s += D(tr, '#6E0C18', '#3E040C', 1.600) + lis(12, i => rbc(rr(88 + (i % 5) * 14), rr(110 + Math.floor(i / 5) * 14 + (i % 2) * 4), .5, 0, i * 40)) + TR('M80 144C98 118 128 104 156 118M84 124C108 132 134 136 154 130M96 108C104 126 116 140 132 150M126 98C122 118 112 136 100 150M146 106C140 126 134 138 124 152', '#FFE9A8', 1.500, ' stroke-linecap="round"') + TR('M104 96l6 6l6 -8l5 8', '#fff', 2.200, ' stroke-linejoin="round"');
    } else s += (k ? [[104, 118], [128, 112], [92, 138], [118, 138], [140, 130]] : [[92, 84], [122, 80], [80, 108], [108, 106], [138, 106], [94, 132], [124, 134]]).map(([x, y], i) => bam(x, y, i)).join('');
    return cel(s, N[k], w, h, '#FBE3C4');
  };
  LAM.placa.rejilla = 3;
})();
