/* Láminas de Anatomía · Sistema respiratorio: cabeza de perfil (`cabS`), pulmones con su árbol (`pulmR`), laringe, tráquea, alvéolo, ventilación, gases y control (ver MCLamKit en assets/teoria-laminas.js) */
(function () {
  const { LAM, C, E, R, D, G, L, svg, recorta, meCel } = window.MCLamKit;
  const NU = '#3A1570', RO = '#6E0A18', AO = '#1B2A66', LI = '#2A3350';
  const st = (c, w) => ` stroke="${c || LI}" stroke-width="${w || 1.2}"`, f1 = n => +n.toFixed(1), rr = Math.round, lis = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const TR = (d, c, w, x) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${x || ''}/>`;
  const P = (x, y, k, h, g) => G(`translate(${f1(x)} ${f1(y)}) scale(${k})${g ? ` rotate(${f1(g)})` : ''}`, h);
  const az = s => { let v = s; return () => (v = (v * 16807) % 2147483647) / 2147483647; };
  const lin = (id, a, b, c, h) => `<linearGradient id="rs${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const rad = (id, a, b, c, x, y, r) => `<radialGradient id="rs${id}" cx="${x || .4}" cy="${y || .35}" r="${r || .75}"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const u = id => `url(#rs${id})`;
  const clip = (id, d) => `<clipPath id="rs${id}"><path d="${d}"/></clipPath>`, en = (id, h) => `<g clip-path="url(#rs${id})">${h}</g>`;
  // sombra suave sin filtros: el mismo trazo, cada vez más angosto y casi transparente
  const som = (d, c, w, o, n) => lis(n || 6, i => TR(d, c, f1(w * (1 - i / (n || 6))), ` stroke-opacity="${o || .12}" stroke-linecap="round" stroke-linejoin="round"`));
  // vaso cilíndrico: del borde oscuro al brillo del centro
  const TON = { r: ['#5E0812', '#A81422', '#C81F2E', '#DE3440', '#EA5258', '#F27A7C'], a: ['#141F56', '#28409C', '#3553B8', '#466ACF', '#6286E0', '#8EABF0'], c: ['#7A0F1C', '#C22232', '#DE3A46', '#F06A6E', '#F69A98', '#FBC2BE'], v: ['#1B2A66', '#3A56B4', '#4F6FCC', '#7490E2', '#98AFEE', '#BCCBF6'] };
  const mez = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const tubo = (d, w, t, cap) => { const c = TON[t], n = 13, q = ` stroke-linecap="${cap || 'butt'}" stroke-linejoin="round"`; return TR(d, c[0], w, q) + lis(n, i => { const k = i / (n - 1), e = k * (c.length - 2), j = Math.min(c.length - 3, Math.floor(e)); return `<g transform="translate(${f1(-w * .1 * k)} ${f1(-w * .07 * k)})">` + TR(d, mez(c[j + 1], c[j + 2], e - j), f1((w - 3) * (1 - k * .9)), q) + '</g>'; }); };
  const boca = (x, y, a, b, t, g) => P(x, y, 1, E(0, 0, a, b, TON[t][3], st(TON[t][0], 2)) + E(0, 0, f1(a * .78), f1(b * .7), TON[t][0]) + E(0, f1(b * .22), f1(a * .6), f1(b * .4), TON[t][1]), g || 0);
  const eti = (x, y, t, c, z) => { z = z || 11; const w = f1(t.replace(/[⁺⁻²]/g, '.').length * z * .53 + 13); return R(f1(x - w / 2), f1(y - z * .82), w, f1(z * 1.64), f1(z * .82), c || '#fff', st('#2A3350', .7)) + txt(x, y + z * .35, t, z); };
  const txt = (x, y, t, z, c, p) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="middle" font-size="${z}" font-weight="${p || 700}" fill="${c || '#1B2238'}">${t}</text>`;
  TON.p = ['#A84A56', '#DE8A86', '#EFA49C', '#F8BEB6', '#FCD4CC', '#FFE9E4'];
  TON.b = ['#7A5A2A', '#C79A52', '#E0BC7A', '#EFD5A0', '#F8E8C6', '#FFF8E8'];
  const DF = '<defs>' + rad('rb', '#C62C40', '#D8404E', '#8E1022', .5, .5, .5) + rad('rz', '#3B3F98', '#5A62C0', '#252B6C', .5, .5, .5) + rad('l1', '#FFC9C4', '#F4A19E', '#C25F68', .45, .35, .8) + rad('l2', '#FFE0B8', '#F6BE86', '#C47C48', .45, .35, .8) + rad('l3', '#F6C4DA', '#DE92B6', '#9C4F7E', .45, .35, .8) + rad('cer', '#FFD9D0', '#F2AFA4', '#C27A78', .45, .35, .8) + rad('mus', '#F0988A', '#D8645C', '#A03A3C', .45, .35, .8) + lin('hue', '#FFF8E4', '#F4E2B8', '#D2B27A') + lin('car', '#E4F2FA', '#BBD8E8', '#7FA8C0') + rad('air', '#FFFFFF', '#CFEFFF', '#6FBDE8', .35, .3, .8) + rad('co', '#FFFFFF', '#D9D3F2', '#8A7FC8', .35, .3, .8) + '</defs>';
  const rbc = (x, y, k, z, g) => P(x, y, k || 1, E(0, 0, 12, 9.500, u(z ? 'rz' : 'rb'), st(z ? '#1A2158' : RO, 1.200)) + D('M-8 -4C-5 -8 2 -8 6 -6', 0, '#fff', 1.500, ' stroke-opacity=".6" stroke-linecap="round"'), g || 0);
  let nsm = 0;
  const sm = (d, ...o) => { const i = 'rssm' + (nsm++); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${som(d, ...o)}</g>`; };
  const fle = (x, y, x2, y2, c, w) => { const a = Math.atan2(y2 - y, x2 - x), q = (r, s) => `${f1(x2 + r * Math.cos(a) - s * Math.sin(a))} ${f1(y2 + r * Math.sin(a) + s * Math.cos(a))}`; w = w || 4; return TR(`M${x} ${y}L${q(-w * 2, 0)}`, '#fff', w + 3, ' stroke-linecap="round"') + `<path d="M${q(-w * 2.600, w * 1.700)}L${f1(x2)} ${f1(y2)}L${q(-w * 2.600, -w * 1.700)}Z" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/>` + TR(`M${x} ${y}L${q(-w * 2, 0)}`, c, w, ' stroke-linecap="round"'); };
  const flu = (d, h, t, b) => `<g opacity="0">${h}<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="${t}s" begin="${f1(b || 0)}s" repeatCount="indefinite"/><animateMotion path="${d}" dur="${t}s" begin="${f1(b || 0)}s" repeatCount="indefinite"/></g>`;
  const corre = (h, w, t) => `<g>${G(`translate(${-w} 0)`, h)}${h}<animateTransform attributeName="transform" type="translate" from="0 0" to="${w} 0" dur="${t}s" repeatCount="indefinite"/></g>`;
  const pulsa = (h, x, y, k, t, eje) => `<g transform="translate(${x} ${y})"><g>${G(`translate(${-x} ${-y})`, h)}<animateTransform attributeName="transform" type="scale" values="1 1;${eje ? `1 ${k}` : `${k} ${k}`};1 1" dur="${t}s" repeatCount="indefinite"/></g></g>`;
  const nuc = (x, y, a, b, g) => P(x, y, 1, E(0, 0, a, b, '#8A4FD0', st(NU, .7)) + E(-a * .3, -b * .35, a * .35, b * .25, '#fff', ' fill-opacity=".45"'), g || 0);
  const halo = d => lis(8, i => TR(d, '#7FA6FF', 96 - i * 12, ' stroke-linejoin="round" stroke-opacity=".045"'));
  // fondo: azul noche liso con luz suave al centro y puntos finos, sin movimiento
  const fonC = (w, h, x, y) => {
    const i = `rsfo${w}x${h}`, k = Math.min(w, h) / 440, p = f1(13 * k);
    return `<defs><radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${f1(Math.hypot(w, h) * .6)}"><stop offset="0" stop-color="#2C3E7C"/><stop offset=".5" stop-color="#1E2A5A"/><stop offset="1" stop-color="#1A244E"/></radialGradient><pattern id="${i}p" width="${p}" height="${p}" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="${f1(.9 * k)}" fill="#fff"/></pattern></defs>` + R(-1, -1, w + 2, h + 2, 0, `url(#${i})`) + `<rect width="${w}" height="${h}" fill="url(#${i}p)" fill-opacity=".13"/>`;
  };
  const noche = (h, x, y) => fonC(440, h, x || 220, y || h * .45);
  const hoja = (s, h, d) => recorta(svg(DF + s, h, d));
  const cel = (h, n, w, hh, bg) => meCel(DF + `<clipPath id="rsm${w}x${hh}"><rect width="${w}" height="${hh}"/></clipPath><g clip-path="url(#rsm${w}x${hh})">${h}</g>`, w, hh, n).replace('<svg ', bg ? `<svg style="background:${bg}" ` : '<svg ');
  const corto = (S, N) => S.map((t, i) => N[i] == null ? null : t);
  // moléculas y aire
  const gas = (t, z) => C(0, 0, z || 9, u(t === 'O₂' ? 'air' : 'co'), st(t === 'O₂' ? '#1F6FA8' : '#4A3F8E', 1)) + (z && z < 7 ? '' : (t === 'O₂' ? txt(0, 3, t, 8.500, '#14233F', 800) : txt(-1.800, 2.600, 'CO', 7.500, '#14233F', 800) + txt(5.400, 2.600, '₂', 7.500, '#14233F', 800)));
  const aire = (d, n, t, r, b) => lis(n, i => flu(d, C(0, 0, r || 5, u('air'), st('#1F6FA8', .8)), t, (b || 0) + i * t / n));

  // ---- cabeza de perfil (corte sagital), lienzo de 600 × 640; mira a la izquierda --------
  const PIEL = 'M232 660C234 596 240 562 234 532C200 530 150 522 128 502C112 486 116 464 126 450C108 444 104 430 116 420L130 413L114 406C102 396 106 382 120 376C124 368 124 360 118 354C96 358 68 352 63 336C62 320 84 300 100 276C112 256 118 240 116 222C104 206 104 180 110 150C124 70 210 14 320 14C440 14 540 90 540 220C540 300 510 350 492 392C480 430 484 480 494 660Z';
  const NARIZ = 'M94 344C100 324 122 296 134 264C140 250 160 243 186 241L262 246C284 254 296 270 306 290L304 350C250 356 180 354 124 352C112 354 100 352 94 344Z';
  const FAR = 'M304 288C334 280 366 292 379 324C389 366 389 440 385 520L379 574L361 574C360 546 354 524 347 502L330 500C318 480 316 452 324 424C336 412 341 402 342 392C332 372 316 356 303 351Z';
  const BOCA = 'M130 413C146 378 190 366 240 366C290 366 326 376 344 396L326 440L300 420C260 384 190 384 156 424Z';
  const LARI = 'M318 474C326 484 340 494 346 508C344 530 338 548 338 570C338 600 338 630 339 664H290C290 630 290 600 290 574C290 552 302 540 306 520C310 504 312 488 318 474Z';
  const conca = (d, w, c) => TR(d, '#8E3A44', w + 3, ' stroke-linecap="round"') + TR(d, '#D8747A', w, ' stroke-linecap="round"') + G('translate(-.500 -2)', TR(d, '#F09C9A', f1(w * .62), ' stroke-linecap="round"')) + G('translate(-1 -4)', TR(d, '#FFC9C0', f1(w * .24), ' stroke-linecap="round"')) + (c || '');
  // op.z: colores por zona de la faringe; op.cen: resalta puente y bulbo; op.air: aire en movimiento
  const cabS = op => {
    op = op || {};
    const a = az(13);
    let s = D(PIEL, '#F8CDAE', '#8A5432', 3) + sm(PIEL, '#C27A4E', 34, .07);
    // músculos del cuello y cráneo
    s += D('M470 380C458 440 462 520 470 660H494C484 520 480 430 492 392Z', '#D8645C', '#7A2A2A', 1.400) + lis(5, i => TR(`M${472 + i * 4} 420C${464 + i * 4} 500 ${468 + i * 4} 580 ${472 + i * 4} 660`, '#F0988A', 1.400));
    const HU = 'M124 170C134 86 220 28 320 28C432 28 526 100 526 220C526 280 500 322 470 342L440 330C480 300 508 264 508 216C508 116 424 48 320 48C226 48 150 100 142 186C146 214 158 226 180 232L262 236C284 236 306 238 322 250C350 276 372 304 396 326L380 344C362 318 340 294 318 284C290 278 270 262 262 250L176 246C150 248 138 256 130 270C124 262 124 240 122 222C116 206 120 190 124 170Z';
    s += D(HU, u('hue'), '#8A6A34', 1.800) + lis(46, i => { const t = (200 + i * 3.900) * Math.PI / 180; return C(f1(325 + 192 * Math.cos(t)), f1(226 + 189 * Math.sin(t)), 1.500 + i % 2, '#D9B97E'); });
    // encéfalo
    const CE = 'M150 196C152 106 230 56 320 56C420 56 500 122 500 214C500 250 484 274 452 284C420 270 392 262 366 262C340 250 330 236 318 230C270 236 200 234 172 222C158 216 150 208 150 196Z';
    s += D('M142 190C146 100 226 48 320 48C424 48 508 116 508 216C508 264 480 300 440 330L396 326C372 304 350 276 322 250C306 238 284 236 262 236L180 232C158 226 144 212 142 190Z', '#BFD8EC', '#5A7A9A', 1) + D(CE, u('cer'), '#8A4A4E', 1.600);
    s += TR('M176 210C168 176 186 150 214 150S238 176 226 196M210 120C230 96 262 100 268 126S240 168 262 184M280 80C308 74 326 94 316 118M340 72C372 74 384 104 362 124M396 88C430 100 432 132 404 142M440 122C474 140 474 170 444 176M456 196C484 200 484 236 458 246M170 180C162 150 176 128 196 118M236 92C246 76 262 72 276 70', '#B0686A', 2.400, ' stroke-linecap="round"') + TR('M176 210C168 176 186 150 214 150S238 176 226 196M210 120C230 96 262 100 268 126S240 168 262 184M340 72C372 74 384 104 362 124M396 88C430 100 432 132 404 142M440 122C474 140 474 170 444 176', '#FFE9E2', 1, ' stroke-linecap="round" transform="translate(-2 -2)"');
    s += D('M258 196C262 152 306 140 350 146C396 152 420 180 416 214C410 200 384 176 346 172C306 168 280 176 274 204C268 210 260 206 258 196Z', '#FFF6EA', '#A8787A', 1.400) + E(338, 200, 30, 20, '#E8A79E', st('#A8686A', 1.200));
    s += D('M412 268C440 250 484 256 492 284C494 312 466 330 434 322C414 314 402 288 412 268Z', '#EBA59A', '#8A4A4E', 1.500) + TR('M418 288C440 284 466 284 486 278M420 288C440 296 462 306 480 304M430 286C440 272 456 264 470 262M430 292C436 306 446 314 456 318', '#FFF0E6', 2, ' stroke-linecap="round"');
    // tronco: mesencéfalo, puente, bulbo y médula
    const PU = 'M356 238C348 254 352 272 364 288C376 300 392 304 404 300L416 272C408 254 396 240 384 226Z', BU = 'M378 300C392 314 410 332 432 344L450 336C444 318 428 300 412 288Z', on = op.cen;
    s += D('M340 214C346 228 350 236 356 242L388 230C384 216 378 206 372 200Z', '#FFE3C4', '#A8784E', 1.300) + D(PU, on ? '#FFB13A' : '#FBDDB8', on ? '#8A4A00' : '#A8784E', on ? 2.400 : 1.400) + D(BU, on ? '#FF6A6A' : '#F9D2A8', on ? '#8A1414' : '#A8784E', on ? 2.400 : 1.400) + D('M430 342C444 350 448 372 448 400V660H468V400C468 366 466 344 450 334Z', '#FBE3BE', '#A8784E', 1.300) + TR('M458 370V660', '#D9AE74', 1.400);
    if (on) s += `<g><circle cx="414" cy="316" r="20" fill="#FF6A6A" fill-opacity=".4"><animate attributeName="r" values="14;36" dur="2.5s" repeatCount="indefinite"/><animate attributeName="fill-opacity" values=".6;0" dur="2.5s" repeatCount="indefinite"/></circle></g>`;
    // vértebras, discos y apófisis
    s += lis(8, i => { const y = 336 + i * 42; return (i ? R(397, y - 9, 40, 9, 4, '#BFD8EA', st('#5A7A9A', .9)) : '') + D(`M396 ${y}Q418 ${y + 5} 440 ${y}Q436 ${y + 16} 441 ${y + 33}Q418 ${y + 28} 395 ${y + 33}Q399 ${y + 16} 396 ${y}Z`, u('hue'), '#8A6A34', 1.500) + lis(5, j => C(402 + j * 8, y + 12 + (j % 2) * 9, 1.700, '#D9B97E')) + D(`M470 ${y + 8}C480 ${y + 6} 490 ${y + 14} ${486} ${y + 26}C478 ${y + 28} 470 ${y + 24} 470 ${y + 8}Z`, u('hue'), '#8A6A34', 1.200); });
    // senos frontal y esfenoidal
    s += D('M126 226C122 204 126 186 136 176C142 188 146 204 146 222C140 232 130 234 126 226Z', '#8E3A50', '#5A1A2A', 1.400) + D('M284 252C300 246 318 256 330 270C334 280 322 284 310 280C294 278 282 266 284 252Z', '#8E3A50', '#5A1A2A', 1.400) + E(326, 240, 7, 6, '#F0A83A', st('#7A4A00', 1));
    // cavidades
    const F2 = op.z;
    s += D(NARIZ, '#7E2C38', '#5A1A2A', 2) + D(BOCA, '#7E2030', '#5A1A2A', 1.600) + D('M361 572H380C379 600 378 630 378 664H360C361 630 362 600 361 572Z', '#C85A5E', '#6A1E24', 1.600) + lis(3, i => TR(`M${365 + i * 5} 578C${366 + i * 4} 610 ${365 + i * 4} 640 ${365 + i * 4} 664`, '#8E3038', 1.200)) + D(FAR, '#8E3442', '#5A1A2A', 2) + D(LARI, '#8E3442', '#5A1A2A', 2);
    if (F2) s += clip('far', FAR) + en('far', R(290, 270, 110, 112, 0, '#4FA8E8', ' fill-opacity=".72"') + R(290, 382, 110, 84, 0, '#3DBB6A', ' fill-opacity=".72"') + R(290, 466, 110, 120, 0, '#F09A2E', ' fill-opacity=".78"')) + TR('M300 382H392M312 466H392', '#fff', 2, ' stroke-dasharray="6 4"');
    // cornetes, bulbo olfatorio y lámina cribosa
    s += TR('M130 262C126 290 108 318 98 336', '#D8747A', 6, ' stroke-linecap="round" stroke-opacity=".6"') + conca('M196 264C222 258 250 262 266 272', 12) + conca('M154 288C186 278 240 282 278 300C284 306 276 312 266 308', 17) + conca('M138 326C176 312 240 314 288 330C294 336 286 342 274 339', 19) + TR('M154 262C200 252 240 254 274 262', '#F3D25A', 5, ' stroke-linecap="round" stroke-opacity=".75"');
    s += lis(9, i => `<path d="M${172 + i * 9} 234L${168 + i * 10} 258" stroke="#FFD23A" stroke-width="2.200" stroke-linecap="round"/>`) + TR('M252 226C280 224 306 222 330 214', '#8A5A00', 7, ' stroke-linecap="round"') + TR('M252 226C280 224 306 222 330 214', '#FFD23A', 4.600, ' stroke-linecap="round"') + E(214, 227, 40, 8, '#FFD23A', st('#8A5A00', 1.500)) + E(206, 225, 24, 2.600, '#FFF0A8') + TR('M168 239H258', '#FFF6DC', 5, ' stroke-dasharray="6 4"');
    s += TR('M88 344l6 -14M96 348l5 -15M104 350l4 -14M112 351l3 -12', '#3A1A10', 2, ' stroke-linecap="round"');
    // paladar duro y blando, dientes, lengua, mandíbula
    s += D('M122 354C180 356 250 356 296 352C302 356 300 364 292 366C240 364 176 366 138 380C124 384 118 366 122 354Z', u('hue'), '#8A6A34', 1.500) + D('M290 351C316 350 338 366 346 388C350 402 344 410 338 404C330 386 312 370 290 367Z', '#E88A86', '#7A2A2A', 1.600);
    s += D('M150 440C148 404 186 380 236 380C292 380 328 408 326 448C324 484 300 508 262 510C206 510 156 486 150 440Z', u('mus'), '#7A2A2A', 1.800) + lis(7, i => TR(`M${176 + i * 20} 494C${180 + i * 18} 456 ${180 + i * 20} 420 ${186 + i * 19} ${392 - 6 * Math.sin(i / 6 * Math.PI)}`, '#FFC4B4', 1.500, ' stroke-opacity=".7"')) + TR('M160 424C176 396 210 388 240 388C280 388 308 404 318 430', '#FFC9BE', 3, ' stroke-linecap="round" stroke-opacity=".7"');
    s += D('M134 378C130 390 132 402 136 408C142 406 146 392 146 378Z', '#fff', '#8A8A9A', 1.200) + D('M138 440C132 428 134 418 140 412C146 418 150 430 150 440Z', '#fff', '#8A8A9A', 1.200) + D('M136 440C130 462 134 490 152 498C168 500 172 484 164 470C156 458 152 450 152 440Z', u('hue'), '#8A6A34', 1.500);
    s += E(250, 526, 14, 8, u('hue'), st('#8A6A34', 1.500));
    // laringe: epiglotis, tiroides, cricoides, cuerdas y tráquea
    s += D('M262 540C254 556 256 584 268 598L278 592C274 576 274 556 278 544Z', u('car'), '#3A6A8A', 1.600) + E(280, 612, 6, 9, u('car'), st('#3A6A8A', 1.500)) + D('M342 574C352 574 356 588 354 616H342Z', u('car'), '#3A6A8A', 1.500) + D('M340 556C344 540 348 526 352 520C358 532 358 554 354 568L342 570Z', u('car'), '#3A6A8A', 1.400);
    s += TR('M292 566C306 562 324 562 338 566', '#FFB0A6', 6, ' stroke-linecap="round"') + TR('M291 580C306 576 324 576 338 580', '#fff', 6, ' stroke-linecap="round"');
    const EP = 'M286 536C292 512 300 486 310 462C314 452 324 454 324 464C322 486 312 508 304 528C298 542 288 546 286 536Z';
    s += D(EP, '#FFE08A', '#8A5A10', 2) + TR('M294 532C300 508 308 486 316 464', '#FFF6D0', 2.600, ' stroke-linecap="round"');
    s += lis(3, i => R(279, 628 + i * 14, 11, 9, 4, u('car'), st('#3A6A8A', 1.300))) + TR('M341 620V664', '#D8645C', 6);
    // amígdalas y trompa
    s += D('M344 292C350 286 358 290 360 296C368 294 374 302 372 310C380 314 380 326 374 330C366 318 354 304 344 292Z', '#F4A6B8', '#8A2A4A', 1.500) + E(334, 330, 11, 7, '#FFC9C0', st('#8A3A44', 1.600), 0) + E(334, 331, 6, 3.500, '#4A0E1A') + E(334, 424, 8, 14, '#F4A6B8', st('#8A2A4A', 1.500)) + lis(3, i => C(333 + i % 2 * 3, 417 + i * 6, 1.300, '#8A2A4A'));
    if (op.air) s += aire('M70 350C100 336 130 318 190 304S300 300 330 316C362 340 366 400 358 450C350 480 330 500 322 530C314 560 314 600 314 660', 7, 4.200, 6);
    return s;
  };

  // ---- pulmones y árbol bronquial, lienzo de 440 × 380 ----------------------------------
  const PD = 'M186 36C160 12 120 38 94 88C58 158 32 250 28 336C30 354 46 350 64 338C100 314 150 310 194 330C206 334 208 320 206 300C200 240 198 190 204 140C208 100 204 54 186 36Z';
  const PI6 = 'M254 36C280 12 320 38 346 88C382 158 408 250 412 336C410 354 394 350 376 338C346 318 314 312 282 326C266 330 264 316 274 302C254 288 246 262 254 234C244 210 238 170 236 140C232 100 236 54 254 36Z';
  const rama = (x, y, g, l, w, n, a, o) => { const t = g * Math.PI / 180, x2 = x + l * Math.cos(t), y2 = y + l * Math.sin(t), m = (a() - .5) * l * .35; (o[n] = o[n] || []).push([`M${f1(x)} ${f1(y)}Q${f1((x + x2) / 2 - m * Math.sin(t))} ${f1((y + y2) / 2 + m * Math.cos(t))} ${f1(x2)} ${f1(y2)}`, w]); if (n) { const k = 24 + a() * 14; rama(x2, y2, g - k, l * (.68 + a() * .16), w * .66, n - 1, a, o); rama(x2, y2, g + k * .9, l * (.66 + a() * .16), w * .66, n - 1, a, o); } return o; };
  const arbol = (l, tono) => { const o = []; const a = az(29); l.forEach(q => rama(...q, a, o)); const c = tono || ['#7A5A2A', '#EBCB90', '#FFF3D6'], q = ' stroke-linecap="round" stroke-linejoin="round"', j = (dx, i, f) => o.map((v, n) => v ? TR(v.map(z => z[0]).join(''), c[i], f1(Math.max(.7, f(v[0][1]))), q) : '').join(''); return j(0, 0, w => w + 2) + j(0, 1, w => w) + G('translate(-.600 -.600)', j(0, 2, w => w * .4)); };
  const RD = [[188, 160, -118, 40, 8, 4], [180, 172, 168, 38, 7, 4], [180, 176, 100, 48, 9, 4], [178, 176, 134, 46, 7, 4]], RI = [[278, 158, -68, 32, 8, 4], [284, 162, 4, 34, 7, 4], [282, 164, 74, 60, 8, 4], [284, 164, 42, 48, 7, 4]];
  const anilT = (x, y, n, w, p) => lis(n, i => { const Y = y + i * (p || 9); return TR(`M${x - w} ${Y - 1.500}Q${x} ${Y + 3.500} ${x + w} ${Y - 1.500}`, '#5E86A0', 5.600, ' stroke-linecap="round"') + TR(`M${x - w} ${Y - 1.500}Q${x} ${Y + 3.500} ${x + w} ${Y - 1.500}`, '#D2E8F4', 3.800, ' stroke-linecap="round"') + TR(`M${x - w * .7} ${Y - 1}Q${x - w * .3} ${Y + 1} ${x} ${Y + 1}`, '#fff', 1.500, ' stroke-linecap="round"'); });
  const anilB = (x, y, x2, y2, n, w) => { const g = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI; return lis(n, i => { const k = i / (n - 1 || 1); return P(x + (x2 - x) * k, y + (y2 - y) * k, 1, TR(`M0 ${-w}Q3 0 0 ${w}`, '#5E86A0', 5, ' stroke-linecap="round"') + TR(`M0 ${-w}Q3 0 0 ${w}`, '#D2E8F4', 3.200, ' stroke-linecap="round"'), g); }); };
  const via = y0 => tubo('M226 108C240 134 260 148 286 162', 16, 'b') + tubo('M214 108C206 134 196 154 180 174', 20, 'b') + tubo(`M220 ${y0}V116`, 27, 'b') + D('M207 113C207 124 204 132 202 138L217 141C218 134 219 131 220 131S222 134 224 138L236 131C233 126 233 120 233 113Z', '#EFD5A0', 'none') + TR('M207 114C207 122 205 130 202 138M233 114C233 122 235 126 238 131M212 140C216 134 218 131 220 131S224 134 228 140', '#7A5A2A', 1.500) + anilT(220, y0 + 8, Math.floor((106 - y0) / 9), 12.500) + anilB(203, 142, 187, 166, 4, 8.500) + anilB(240, 137, 276, 158, 6, 6.500);
  // y0: dónde empieza la tráquea; op.lob: lóbulos de color; op.sin: sin árbol
  const pulmR = (y0, op) => {
    op = op || {};
    const a = az(41), pt = (d, id) => en(id, lis(70, i => { const x = rr(24 + a() * 392), y = rr(24 + a() * 320); return D(`M${x} ${y}l${rr(8 + a() * 6)} ${rr(-5 + a() * 8)}l${rr(3 + a() * 5)} ${rr(6 + a() * 5)}l${rr(-8 - a() * 5)} ${rr(3 + a() * 4)}Z`, 'none', '#A84A5A', .7, ' stroke-opacity=".2"'); }));
    let s = clip('pd', PD) + clip('pi', PI6);
    const lo = op.lob;
    s += en('pd', R(20, 0, 200, 360, 0, u('l1')) + (lo ? D('M210 204C150 196 100 204 40 226L50 232C90 262 130 296 166 330H220Z', u('l2')) + D('M40 226C90 258 130 294 166 336L20 370V200Z', u('l3')) : '')) + en('pi', R(220, 0, 200, 360, 0, u('l1')) + (lo ? D('M400 214C366 256 330 290 292 332L420 370V200Z', u('l3')) : ''));
    s += pt(PD, 'pd') + pt(PI6, 'pi');
    if (!op.sin) s += en('pd', `<g opacity="${op.ten || 1}">${arbol(RD)}</g>`) + en('pi', `<g opacity="${op.ten || 1}">${arbol(RI)}</g>`);
    s += sm(PD, '#7A2A3E', 34, .07) + sm(PI6, '#7A2A3E', 34, .07) + TR('M104 92C78 144 58 196 48 256M336 92C362 144 380 196 392 256', '#fff', 7, ' stroke-linecap="round" stroke-opacity=".28"');
    s += TR('M204 202C150 194 100 204 46 226M46 226C90 256 130 292 162 316', lo ? '#5A1430' : '#A84A5A', lo ? 3 : 1.800, ' stroke-linecap="round"') + TR('M396 216C366 256 334 288 298 318', lo ? '#5A1430' : '#A84A5A', lo ? 3 : 1.800, ' stroke-linecap="round"');
    return s + D(PD, 'none', '#7A2A3E', 2.200) + D(PI6, 'none', '#7A2A3E', 2.200) + (op.sin ? '' : via(y0));
  };

  // ---- 1 Camino del aire y epitelio
  const lin3 = (N, S) => (s => (i, x, y, a, b) => L(s, i, x, y, a, b))(corto(S, N));
  LAM.viasresp = function (N) {
    const l = lin3(N, ['Fosas nasales', 'Faringe', 'Laringe', 'Tráquea', 'Bronquios', 'Pulmones', 'Diafragma']), T = 'M188 228C186 250 150 258 110 268C60 280 20 300 10 350V564H430V350C420 300 384 280 330 268C300 260 288 250 286 228Z';
    let s = noche(560) + D(T, '#F8CDAE', '#8A5432', 2.200) + sm(T, '#C27A4E', 40, .06) + P(107, 4, .36, cabS()) + D('M190 236h94v10h-94Z', '#F8CDAE', 'none');
    s += lis(5, i => TR(`M206 ${300 + i * 34}C150 ${290 + i * 36} 84 ${304 + i * 38} 46 ${350 + i * 38}M234 ${300 + i * 34}C290 ${290 + i * 36} 356 ${304 + i * 38} 394 ${350 + i * 38}`, '#FFF8E8', 8, ' stroke-linecap="round" stroke-opacity=".55"'));
    s += D('M24 564C54 500 130 494 200 512C214 516 226 516 240 512C310 492 386 500 416 564Z', u('mus'), '#6E1E1E', 2) + lis(13, i => TR(`M220 520C${50 + i * 28} 518 ${50 + i * 28} 540 ${40 + i * 30} 564`, '#FFC4B4', 1.500, ' stroke-opacity=".6"'));
    s += P(44, 250, .8, pulsa(pulmR(-20), 220, 120, 1.030, 5)) + aire('M132 130C152 122 180 112 214 114C234 118 240 146 236 168C232 184 222 196 220 224V340C214 362 200 376 190 390', 6, 5, 3.600) + aire('M132 130C152 122 180 112 214 114C234 118 240 146 236 168C232 184 222 196 220 224V340C228 360 250 372 272 380', 3, 5, 3.600, .4);
    return hoja(s + l(0, 74, 62, 172, 118) + l(1, 376, 172, 240, 150) + l(2, 62, 206, 214, 208) + l(3, 372, 222, 224, 290) + l(4, 380, 300, 256, 372) + l(5, 66, 330, 110, 410) + l(6, 366, 538, 262, 516), 560, 'Vías respiratorias y pulmones');
  };
  LAM.epiresp = function (N) {
    const h = 340, a = az(5), l = lin3(N, ['Moco', 'Cilios', 'Caliciforme', 'Célula basal']);
    let s = R(0, 0, 440, h, 0, '#DDF1FB') + aire('M-10 30H450', 5, 9, 5) + aire('M-10 52H450', 4, 11, 4, 1);
    const x0 = i => i * 48 - 20, cal = i => i % 4 === 2;
    // cilios: baten hacia la derecha
    s += lis(11, i => cal(i) ? '' : `<g>${TR(lis(9, j => `M${x0(i) + 6 + j * 4.600} 126C${x0(i) + 5 + j * 4.600} 114 ${x0(i) + 7 + j * 4.600} 104 ${x0(i) + 11 + j * 4.600} 96`), '#8A5A3A', 2.600, ' stroke-linecap="round"') + TR(lis(9, j => `M${x0(i) + 6 + j * 4.600} 126C${x0(i) + 5 + j * 4.600} 114 ${x0(i) + 7 + j * 4.600} 104 ${x0(i) + 11 + j * 4.600} 96`), '#FFE0C0', 1.200, ' stroke-linecap="round"')}<animateTransform attributeName="transform" type="skewX" values="0;-14;0" dur="1.2s" begin="${-i * .12}s" repeatCount="indefinite" additive="sum"/><animateTransform attributeName="transform" type="translate" values="0 0;30 0;0 0" dur="1.2s" begin="${-i * .12}s" repeatCount="indefinite" additive="sum"/></g>`);
    // moco que avanza con polvo y bacterias
    const mo = lis(3, k => `M${k * 440 - 440} 100C${k * 440 - 400} 92 ${k * 440 - 370} 104 ${k * 440 - 330} 98S${k * 440 - 250} 92 ${k * 440 - 210} 100S${k * 440 - 120} 104 ${k * 440 - 80} 96S${k * 440 - 20} 104 ${k * 440} 100V74C${k * 440 - 30} 66 ${k * 440 - 60} 78 ${k * 440 - 100} 72S${k * 440 - 190} 66 ${k * 440 - 230} 74S${k * 440 - 330} 78 ${k * 440 - 370} 70S${k * 440 - 420} 70 ${k * 440 - 440} 74Z`);
    const suc = k => lis(9, i => { const x = k + 22 + i * 49, y = 84 + (i % 3) * 5; return i % 3 === 1 ? P(x, y, 1, R(-9, -4, 18, 8, 4, '#6BBF59', st('#2A6A2A', 1)) + TR('M9 0q6 -4 10 1M-5 -4v-4M3 -4v-4M-3 4v4', '#2A6A2A', 1), i * 33) : D(`M${x} ${y}l6 -4l6 3l-1 7l-7 3l-5 -4Z`, i % 3 ? '#5A5A66' : '#8A7A66', '#2A2A33', .9); });
    s += `<g>${D(mo, '#C9E88A', '#7AA23A', 1.400, ' fill-opacity=".82"')}${suc(-440)}${suc(0)}<animateTransform attributeName="transform" type="translate" from="0 0" to="440 0" dur="14s" repeatCount="indefinite"/></g>`;
    // células
    s += lis(11, i => {
      const x = x0(i);
      if (cal(i)) return D(`M${x + 4} 128C${x - 4} 150 ${x - 2} 190 ${x + 16} 210C${x + 20} 240 ${x + 18} 262 ${x + 20} 280H${x + 28}C${x + 30} 262 ${x + 28} 240 ${x + 32} 210C${x + 50} 190 ${x + 52} 150 ${x + 44} 128Z`, '#B6E08A', '#4A7A2A', 1.600) + lis(16, j => C(f1(x + 8 + a() * 32), f1(134 + a() * 58), 5, '#E4F8C0', st('#6A9A3A', .8))) + nuc(x + 24, 222, 7, 11) + `<g>${lis(3, j => C(x + 14 + j * 9, 126, 4.500, '#D6F09A', st('#6A9A3A', .8)))}<animateTransform attributeName="transform" type="translate" values="0 6;0 -20" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite"/></g>`;
      return D(`M${x + 1} 128H${x + 47}C${x + 49} 190 ${x + 42} 230 ${x + 32} 280H${x + 18}C${x + 6} 230 ${x - 1} 190 ${x + 1} 128Z`, i % 2 ? '#FFC9A8' : '#FFBE9C', '#A8503A', 1.500) + R(x + 2, 126, 44, 5, 2, '#F08A6A') + lis(4, j => E(f1(x + 12 + a() * 24), f1(142 + a() * 30), 4, 2.200, '#E8783A', st('#8A3A14', .7))) + nuc(x + 24, 190 + (i % 3) * 14, 8, 14) + lis(10, j => C(f1(x + 10 + a() * 28), f1(140 + a() * 90), .9, '#A8503A'));
    });
    s += lis(11, i => D(`M${i * 48 - 34} 282C${i * 48 - 32} 256 ${i * 48 - 20} 244 ${i * 48 - 10} 246C${i * 48} 248 ${i * 48 + 6} 262 ${i * 48 + 8} 282Z`, '#F59C8A', '#8A3A2A', 1.500) + nuc(i * 48 - 13, 266, 9, 8));
    s += R(-2, 281, 444, 7, 0, '#8A6AC8') + R(0, 288, 440, 60, 0, '#FCE4CE') + lis(6, i => TR(`M-4 ${298 + i * 8}q55 ${i % 2 ? 6 : -6} 110 0t110 0t110 0t120 0`, i % 2 ? '#F0BE9C' : '#E8A884', 1.600)) + E(300, 318, 34, 12, '#D8404E', st('#7A141E', 1.600)) + rbc(286, 318, .7, 0, 10) + rbc(308, 319, .7, 0, 60);
    return hoja(s + l(0, 66, 40, 104, 84) + l(1, 220, 34, 214, 110) + l(2, 354, 34, 302, 158) + l(3, 90, 316, 132, 268), h, 'Epitelio respiratorio');
  };

  // ---- 2 Fosas nasales y senos
  LAM.nasal = function (N) {
    const l = lin3(N, ['Seno frontal', 'Bulbo olfatorio', 'C. superior', 'C. medio', 'C. inferior', 'Vestíbulo', 'Coana']);
    return hoja(noche(330) + P(10, -180, 1.100, cabS({ air: 1 })) + l(0, 66, 34, 156, 46) + l(1, 262, 24, 244, 70) + l(2, 384, 60, 280, 108) + l(3, 384, 106, 296, 138) + l(4, 384, 292, 296, 178) + l(5, 60, 146, 126, 192) + l(6, 392, 226, 345, 170), 330, 'Fosa nasal por dentro');
  };
  LAM.senos = function (N) {
    const h = 420, l = lin3(N, ['Frontal', 'Etmoidal', 'Esfenoidal', 'Maxilar']), CA = 'M220 14C312 14 356 78 354 156C356 226 338 300 296 352C268 386 244 398 220 398S172 386 144 352C102 300 84 226 86 156C84 78 128 14 220 14Z';
    const bril = (h2, i) => `<g>${h2}<animate attributeName="opacity" values="1;.55;1" dur="3.2s" begin="${-i * .8}s" repeatCount="indefinite"/></g>`, par = d => d + G('translate(440 0) scale(-1 1)', d);
    let s = noche(h) + D('M160 360V424H280V360Z', '#EDB48E', '#8A5432', 2) + par(D('M88 170C66 160 62 192 74 220C80 240 92 244 98 236Z', '#F2BE98', '#8A5432', 2)) + D(CA, '#F8CDAE', '#8A5432', 2.600) + sm(CA, '#C27A4E', 50, .06);
    s += D('M84 160C76 70 130 4 220 6C310 4 364 70 356 160C346 120 330 96 300 86C250 74 190 74 140 86C110 96 94 120 84 160Z', '#4A2C1E', '#26140C', 2) + lis(12, i => TR(`M220 10C${100 + i * 22} 24 ${94 + i * 23} 60 ${104 + i * 21} 92`, '#7A4A30', 1.600, ' stroke-opacity=".7"'));
    s += par(TR('M124 166C142 152 170 152 188 162', '#4A2C1E', 7, ' stroke-linecap="round"') + D('M128 196C142 180 170 180 184 198C170 210 142 210 128 196Z', '#fff', '#5A3A2A', 1.600) + C(157, 195, 10, '#6A4226', st('#2A160C', 1.200)) + C(157, 195, 4.500, '#140A06') + C(160, 191, 2.200, '#fff') + TR('M126 194C142 178 170 178 186 196', '#2A160C', 2.600, ' stroke-linecap="round"'));
    s += TR('M204 200C202 240 194 256 190 268C188 282 202 286 208 280M236 200C238 240 246 256 250 268C252 282 238 286 232 280', '#A8623E', 2.400, ' stroke-linecap="round"') + D('M176 326C196 314 210 316 220 320C230 316 244 314 264 326C246 346 194 346 176 326Z', '#D8686A', '#8A2A3A', 1.600) + TR('M178 326C200 332 240 332 262 326', '#8A2A3A', 1.600);
    // senos
    const sen = (d, c, o) => D(d, c, o, 2, ' fill-opacity=".86"') + sm(d, '#fff', 8, .06);
    s += bril(par(sen('M216 146C196 150 172 146 162 130C160 112 176 100 194 98C206 98 216 104 216 116Z', '#4FA8E8', '#14477A')), 0) + bril(sen('M192 188C200 182 212 182 220 186C228 182 240 182 248 188C252 200 246 212 236 214C230 216 224 214 220 212C216 214 210 216 204 214C194 212 188 200 192 188Z', '#B06AE0', '#4A1A7A'), 2) + bril(par(lis(6, i => sen(`M${196 + (i % 2) * 9} ${182 + Math.floor(i / 2) * 17}q7 -5 9 3q2 9 -5 10q-8 0 -4 -13Z`, '#FFC83A', '#8A5A00'))), 1) + bril(par(sen('M132 232C146 222 172 226 184 240C188 260 186 284 170 294C154 298 138 280 130 260C126 248 126 238 132 232Z', '#3DBB6A', '#145A2E')), 3);
    return hoja(s + l(0, 66, 76, 184, 124) + l(1, 380, 130, 243, 206) + l(2, 380, 230, 226, 202) + l(3, 66, 320, 152, 266), h, 'Senos paranasales');
  };

  // ---- 3 Faringe y laringe
  LAM.faringe = function (N) {
    const l = lin3(N, ['Nasofaringe', 'Orofaringe', 'Laringofaringe', 'Epiglotis']);
    return hoja(noche(480) + P(-140, -300, 1.220, cabS({ z: 1, air: 1 })) + l(0, 366, 34, 290, 72) + l(1, 376, 232, 300, 222) + l(2, 360, 372, 300, 304) + l(3, 64, 372, 238, 300), 480, 'Regiones de la faringe');
  };
  LAM.laringe = function (N) {
    const h = 460, l = lin3(N, ['Hioides', 'Epiglotis', 'Tiroides', 'Cricoides', 'Corniculados', 'Aritenoides', 'Cuneiformes']), CO = '#2E5E7E', c = (d, w) => D(d, u('car'), CO, w || 2) + sm(d, '#4E86A8', 12, .1), par = (d, m) => d + G(`translate(${m} 0) scale(-1 1)`, d);
    const mem = (d, f) => D(d, f || '#F2B8A4', '#A85A4A', 1.200);
    const ani = (x, y, n, w) => lis(n, i => c(`M${x - w} ${y + i * 20}Q${x} ${y + 9 + i * 20} ${x + w} ${y + i * 20}V${y + 13 + i * 20}Q${x} ${y + 22 + i * 20} ${x - w} ${y + 13 + i * 20}Z`, 1.600));
    let s = noche(h);
    // de frente
    s += eti(112, 24, 'de frente', '#DCE7FF', 13) + eti(295, 24, 'por detrás', '#DCE7FF', 13);
    let f = mem('M74 330H150V462H74Z') + ani(112, 344, 6, 38) + D('M96 92C92 62 104 48 112 46C120 48 132 62 128 92Z', '#FFE08A', '#8A5A10', 2) + mem('M60 96H164L170 176H54Z') + lis(9, i => TR(`M${68 + i * 11} 104L${64 + i * 12} 170`, '#D98A78', 1)) + D('M52 86C58 76 72 84 84 88C104 94 120 94 140 88C152 84 166 76 172 86C176 98 164 104 148 104C124 110 100 110 76 104C60 104 48 98 52 86Z', u('hue'), '#8A6A34', 2) + par(D('M56 86C48 72 44 58 46 48C52 46 58 58 66 80Z', u('hue'), '#8A6A34', 1.600), 224);
    f += mem('M80 262H144L142 300H82Z', '#F7CDB8') + par(c('M112 186C104 170 90 160 74 158L62 160C58 144 58 128 56 116C48 116 48 136 50 164C44 196 52 236 66 262C64 276 66 288 72 292C76 286 76 276 76 268C90 276 104 274 112 270Z'), 224) + D('M112 186C108 196 107 214 112 232C117 214 116 196 112 186Z', '#fff', 'none', 0, ' fill-opacity=".7"') + par(D('M78 296C62 286 66 306 72 324L104 316L98 296Z', '#D8645C', '#7A2A2A', 1.400) + TR('M76 300L84 318M84 298L92 316', '#FFC4B4', 1.200), 224) + c('M68 296C84 302 98 304 112 304S140 302 156 296C162 310 158 326 150 334C126 340 98 340 74 334C66 326 62 310 68 296Z');
    s += G('translate(-10 0)', f);
    // por detrás
    let b = mem('M296 340H364V462H296Z', '#F2B8A4') + lis(6, i => c(`M286 ${346 + i * 20}q8 4 14 4v12q-8 0 -14 -4ZM374 ${346 + i * 20}q-8 4 -14 4v12q8 0 14 -4Z`, 1.400)) + lis(9, i => TR(`M302 ${346 + i * 13}H358`, '#D8645C', 3.400, ' stroke-opacity=".75"'));
    b += D('M272 86C290 96 310 98 330 98S370 96 388 86C394 96 386 106 368 108C342 114 318 114 292 108C274 106 266 96 272 86Z', u('hue'), '#8A6A34', 2) + par(D('M274 88C264 74 260 60 262 50C268 48 276 60 284 84Z', u('hue'), '#8A6A34', 1.600), 660) + par(c('M286 118C278 118 276 138 278 166C272 200 278 240 290 264C288 278 290 292 296 296C302 290 302 278 300 268C308 262 310 250 308 236L304 172C296 160 290 140 286 118Z'), 660);
    b += D('M330 226C322 200 296 176 292 136C290 96 308 62 330 60C352 62 370 96 368 136C364 176 338 200 330 226Z', '#FFE08A', '#8A5A10', 2.200) + sm('M330 226C322 200 296 176 292 136C290 96 308 62 330 60C352 62 370 96 368 136C364 176 338 200 330 226Z', '#C8901E', 18, .1) + lis(8, i => C(314 + (i * 13) % 34, 96 + i * 11, 1.800, '#C8901E'));
    b += mem('M310 224C304 236 300 252 302 270H358C360 252 356 236 350 224L330 236Z', '#E88A86') + c('M296 276C304 262 318 262 330 268C342 262 356 262 364 276C370 300 366 326 354 340C338 346 322 346 306 340C294 326 290 300 296 276Z') + TR('M330 272V338', CO, 1.200, ' stroke-opacity=".5"');
    b += par(`<g>${c('M306 278C302 262 308 242 318 230C324 236 326 254 326 266C320 276 314 280 306 278Z') + D('M314 232C312 222 318 214 324 214C328 220 326 230 320 234Z', '#9FE0B8', '#1E6A44', 1.600) + D('M302 226C298 214 302 204 308 204C312 212 312 224 308 230Z', '#FFB38A', '#8A3A14', 1.600)}<animateTransform attributeName="transform" type="translate" values="0 0;4 1;0 0" dur="2.6s" repeatCount="indefinite"/></g>`, 660);
    s += G('translate(-35 0)', b);
    return hoja(s + l(0, 46, 136, 54, 96) + l(1, 186, 72, 112, 66) + l(2, 46, 228, 74, 212) + l(3, 54, 390, 74, 322) + l(4, 374, 158, 306, 222) + l(5, 378, 322, 309, 256) + l(6, 198, 304, 270, 216), h, 'Cartílagos de la laringe');
  };
  LAM.cuerdas = function (N, _h, k) {
    const w = 300, h = 250, T = k ? 1.800 : 5, ab = k ? 3 : 34, ab2 = k ? 7 : 44, X = 150;
    const glo = q => `M${X} 74C${X - q * .55} 110 ${X - q} 150 ${X - q * .9} 186H${X + q * .9}C${X + q} 150 ${X + q * .55} 110 ${X} 74Z`;
    let s = R(0, 0, w, h, 0, '#C85A5E') + som(`M0 0H${w}V${h}H0Z`, '#5A1420', 70, .07) + E(X, 132, 112, 104, '#E88A86', st('#8A2A3A', 1.600)) + sm(`M${X - 112} 132a112 104 0 1 0 224 0a112 104 0 1 0 -224 0Z`, '#8A2A3A', 40, .06);
    s += D(`M${X - 66} 40C${X - 40} 10 ${X + 40} 10 ${X + 66} 40C${X + 40} 66 ${X - 40} 66 ${X - 66} 40Z`, '#FFE08A', '#8A5A10', 1.800) + TR(`M${X - 48} 40C${X - 30} 28 ${X + 30} 28 ${X + 48} 40`, '#FFF6D0', 3, ' stroke-linecap="round"');
    // cuerdas falsas, tráquea al fondo, cuerdas verdaderas
    s += D(`M${X} 64C${X - 62} 96 ${X - 72} 158 ${X - 54} 198H${X + 54}C${X + 72} 158 ${X + 62} 96 ${X} 64Z`, '#B8424C', '#7A1E2C', 1.600) + clip('glo' + k, `M${X} 70C${X - 50} 100 ${X - 58} 156 ${X - 46} 190H${X + 46}C${X + 58} 156 ${X + 50} 100 ${X} 70Z`);
    let g = R(X - 60, 60, 120, 140, 0, '#3A0A14') + lis(4, i => E(X, 142, 40 - i * 8, 46 - i * 9, ['#6A2430', '#501824', '#3A0E18', '#24060E'][i], st('#8A4450', 1.200)));
    const lado = sg => { const d = q => `M${X} 72C${X + sg * q * .55} 110 ${X + sg * q} 150 ${X + sg * q * .9} 192H${X + sg * 64}V60H${X}Z`, v = k ? [d(1.500), d(5), d(1.500), d(5), d(1.500)] : [d(26), d(ab), d(26)]; return `<path d="${v[1]}" fill="#FFF6EE" stroke="#C8A08A" stroke-width="1.600"><animate attributeName="d" values="${v.join(';')}" dur="${k ? .5 : T}s" repeatCount="indefinite"/></path>`; };
    g += lado(-1) + lado(1);
    s += en('glo' + k, g) + lis(2, j => { const sg = j ? 1 : -1; return TR(`M${X + sg * 3} 72C${X + sg * 50} 100 ${X + sg * 58} 156 ${X + sg * 46} 192`, '#F2A49C', 9, ' stroke-linecap="round"') + TR(`M${X + sg * 6} 74C${X + sg * 51} 102 ${X + sg * 58} 156 ${X + sg * 47} 190`, '#FFD0C8', 2.500, ' stroke-linecap="round"') + E(X + sg * (k ? 16 : 32), 204, 14, 12, '#F6B0A6', st('#8A2A3A', 1.600)) + E(X + sg * (k ? 17 : 33) - 3, 200, 5, 3, '#FFE4DE'); });
    if (k) s += lis(3, i => `<g opacity="0">${TR(`M${X - 20 - i * 9} ${118 - i * 6}Q${X} ${100 - i * 10} ${X + 20 + i * 9} ${118 - i * 6}`, '#FFE27A', 4, ' stroke-linecap="round"')}<animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="${i * .3}s" repeatCount="indefinite"/></g>`); else s += lis(5, i => `<g opacity="0">${C(X + (i % 3 - 1) * 10, 150, 6, u('air'), st('#1F6FA8', .8))}<animate attributeName="opacity" values="0;1;0" dur="2.5s" begin="${i * .5}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 40;0 -20" dur="2.5s" begin="${i * .5}s" repeatCount="indefinite"/></g>`);
    s += eti(64, 226, k ? 'glotis cerrada' : 'glotis abierta', '#fff', 14);
    return cel(s, N[k], w, h, '#C85A5E');
  };
  LAM.cuerdas.rejilla = 2;

  // ---- 4 Tráquea y bronquios
  LAM.traquea = function (N) {
    const l = lin3(N, ['Tráquea', 'Carina', 'B. derecho', 'B. izquierdo', 'Lobares', 'Segmentarios', 'Bronquiolos']);
    let s = noche(440) + `<g opacity=".3">${G('translate(0 60)', D(PD, u('l1'), '#FFC9C4', 2) + D(PI6, u('l1'), '#FFC9C4', 2))}</g>` + G('translate(0 60)', clip('pd', PD) + clip('pi', PI6) + en('pd', arbol(RD)) + en('pi', arbol(RI)) + via(-66));
    s += aire('M220 -10V170C214 196 200 214 182 236C180 270 172 300 160 330', 4, 4, 4) + aire('M220 -10V170C234 192 256 208 284 224C300 250 312 280 322 320', 4, 4, 4, .5);
    return hoja(s + l(0, 324, 30, 228, 62) + l(1, 66, 116, 219, 190) + l(2, 64, 172, 192, 222) + l(3, 372, 150, 262, 208) + l(4, 380, 206, 304, 226) + l(5, 72, 418, 150, 282) + l(6, 372, 418, 358, 316), 440, 'Árbol bronquial');
  };
  LAM.cortetraq = function (N) {
    const h = 400, X = 220, Y = 160, l = lin3(N, ['Mucosa', 'Submucosa', 'Cartílago', 'Músculo', 'Esófago']), a = az(8);
    const ar = (r, g0, g1) => { const q = g => `${f1(X + r * Math.cos(g * Math.PI / 180))} ${f1(Y + r * Math.sin(g * Math.PI / 180))}`; return `M${q(g0)}A${r} ${r} 0 ${g1 - g0 > 180 ? 1 : 0} 1 ${q(g1)}`; };
    let s = R(0, 0, 440, h, 0, '#FBE3C4') + lis(60, i => C(rr(a() * 440), rr(a() * h), 12, '#FFF0C2', st('#E0B45A', 1.200)));
    s += E(X, 308, 118, 62, '#E88A7A', st('#8A2A2A', 2)) + lis(34, i => { const t = i * 10.600 * Math.PI / 180; return TR(`M${f1(X + 112 * Math.cos(t))} ${f1(308 + 57 * Math.sin(t))}L${f1(X + 92 * Math.cos(t))} ${f1(308 + 44 * Math.sin(t))}`, '#B8443E', 2); }) + E(X, 308, 90, 42, '#F6C4B0', st('#A8503A', 1.400)) + D('M150 308C170 296 190 306 200 298C210 290 214 304 224 300C236 294 246 306 262 298C276 296 286 304 292 308C276 316 262 310 250 318C236 324 228 312 216 318C204 324 192 310 178 316C166 318 158 312 150 308Z', '#6A1420', '#5A0E18', 1.500) + TR('M150 308C170 296 190 306 200 298C210 290 214 304 224 300C236 294 246 306 262 298C276 296 286 304 292 308C276 316 262 310 250 318C236 324 228 312 216 318C204 324 192 310 178 316C166 318 158 312 150 308Z', '#FFD9C8', 4);
    // adventicia, submucosa con glándulas, cartílago en C
    s += C(X, Y, 142, '#F7D3B4', st('#A8703A', 1.600)) + C(X, Y, 104, '#FFE3CE', st('#C88A5A', 1.200));
    s += TR(ar(121, 136, 404), '#2E5E7E', 35, ' stroke-linecap="round"') + TR(ar(121, 136, 404), '#BBD8E8', 31.500, ' stroke-linecap="round"') + TR(ar(125, 136, 404), '#E4F2FA', 15, ' stroke-linecap="round" stroke-opacity=".8"') + lis(38, i => { const g = (140 + i * 7) * Math.PI / 180, r = 113 + (i % 2) * 15; return P(X + r * Math.cos(g), Y + r * Math.sin(g), 1, E(0, 0, 5, 3.400, '#fff', st('#5E8AA8', .8)) + C(0, 0, 1.500, '#4A6A9A'), i * 40); });
    s += lis(9, i => TR(`M${X - 84 + i * 1.500} ${Y + 84 + i * 3.200}Q${X} ${Y + 100 + i * 3.200} ${X + 84 - i * 1.500} ${Y + 84 + i * 3.200}`, i % 2 ? '#F0988A' : '#C8504A', 3.200, ' stroke-linecap="round"'));
    s += lis(16, i => { const g = (150 + i * 16) * Math.PI / 180, r = 92; return P(X + r * Math.cos(g), Y + r * Math.sin(g), 1, lis(4, j => C([-4, 4, 0, 0][j], [0, 0, -4, 4][j], 4, i % 2 ? '#B6E08A' : '#F2A8C0', st(i % 2 ? '#4A7A2A' : '#8A3A5A', .8))), 0); });
    // mucosa con cilios y luz con aire
    s += C(X, Y, 80, '#FFC9A8', st('#A8503A', 1.500)) + lis(60, i => { const g = i * 6 * Math.PI / 180; return TR(`M${f1(X + 80 * Math.cos(g))} ${f1(Y + 80 * Math.sin(g))}L${f1(X + 65 * Math.cos(g))} ${f1(Y + 65 * Math.sin(g))}`, '#C87A5A', .9) + P(X + 74 * Math.cos(g + .05), Y + 74 * Math.sin(g + .05), 1, E(0, 0, 3.400, 1.700, '#8A4FD0'), i * 6); }) + C(X, Y, 65, '#DDF1FB', st('#A8503A', 1.200)) + lis(120, i => { const g = i * 3 * Math.PI / 180; return TR(`M${f1(X + 65 * Math.cos(g))} ${f1(Y + 65 * Math.sin(g))}L${f1(X + 58 * Math.cos(g + .06))} ${f1(Y + 58 * Math.sin(g + .06))}`, '#C87A5A', 1); });
    s += lis(9, i => `<g>${C(X + 34 * Math.cos(i * .8) * (i % 2 ? 1 : .5), Y + 34 * Math.sin(i * .8) * (i % 2 ? 1 : .5), 5, u('air'), st('#1F6FA8', .8))}<animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 6 : -6} ${i % 3 ? 5 : -5};0 0" dur="${3 + i % 3}s" repeatCount="indefinite"/></g>`);
    s += eti(X, 14, 'adelante', '#fff', 12) + eti(X, 388, 'atrás', '#fff', 12);
    return hoja(s + l(0, 60, 40, 160, 114) + l(1, 384, 34, 296, 108) + l(2, 62, 200, 101, 148) + l(3, 384, 230, 262, 262) + l(4, 60, 350, 138, 318), h, 'Corte de la tráquea');
  };

  // ---- 5 Pulmones y pleura
  LAM.pulmones = function (N) {
    const l = lin3(N, ['Ápex', 'L. superior', 'C. horizontal', 'L. medio', 'C. oblicua', 'L. inferior', 'Escotadura']);
    let s = noche(430) + D('M16 440C40 366 140 356 204 372C214 375 226 375 236 372C300 356 400 366 424 440Z', u('mus'), '#6E1E1E', 2) + lis(13, i => TR(`M220 378C${50 + i * 28} 380 ${50 + i * 28} 410 ${40 + i * 30} 440`, '#FFC4B4', 1.500, ' stroke-opacity=".6"')) + G('translate(0 36)', pulsa(pulmR(-40, { lob: 1, ten: .5 }), 220, 120, 1.020, 5));
    return hoja(s + l(0, 62, 34, 150, 66) + l(1, 380, 40, 316, 116) + l(2, 66, 206, 118, 236) + l(3, 256, 402, 162, 290) + l(4, 384, 224, 366, 292) + l(5, 60, 402, 66, 330) + l(6, 384, 402, 266, 308), 430, 'Pulmones');
  };
  LAM.pleura = function (N) {
    const h = 370, l = lin3(N, ['Hoja parietal', 'Cavidad pleural', 'Hoja visceral', 'Pulmón']), T = 5;
    const cap = x => lis(18, i => P(x, i * 22 - 4, 1, E(0, 0, 4.500, 11, '#FFD0B4', st('#A8503A', .9)) + E(0, 0, 2.300, 4.800, '#8A4FD0')));
    let s = R(0, 0, 440, h, 0, '#F8CDAE') + R(0, 0, 14, h, 0, '#E8A884') + lis(18, i => C(24 + (i % 2) * 12, 10 + i * 21, 11, '#FFF0C2', st('#E0B45A', 1.200)));
    // costillas e intercostales
    s += R(48, -4, 92, h + 8, 0, '#D8645C') + lis(4, k => lis(11, i => TR(`M${50 + i * 8.500} ${k * 118 - 62}l${k % 2 ? 12 : -12} 64`, '#F2A090', 2.600))) + lis(3, k => P(94, 60 + k * 125, 1, E(0, 0, 44, 30, u('hue'), st('#8A6A34', 2)) + E(0, 0, 30, 18, '#F2B8A0', st('#C89A5A', 1.200)) + lis(12, i => C(-20 + (i % 6) * 8, -6 + Math.floor(i / 6) * 11, 2.600, '#E07A6A')) + C(-16, 38, 5, '#3A56B4', st('#141F56', 1)) + C(-4, 39, 4.500, '#DE3440', st('#5E0812', 1)) + C(7, 38, 3.500, '#FFD23A', st('#8A5A00', 1))));
    // hoja parietal
    s += R(140, -4, 24, h + 8, 0, '#F2C9A0', st('#A8743A', 1.400)) + lis(6, i => TR(`M${144 + i * 3} -4q4 90 0 190t0 190`, '#C8904A', 1)) + cap(166);
    s += R(171, -4, 70, h + 8, 0, '#A9DCF4');
    s += lis(14, i => flu(`M${178 + i % 2 * 5} ${i % 2 ? 380 : -10}V${i % 2 ? -10 : 380}`, C(0, 0, 2.600, '#fff', st('#3A8ABA', .8)), 8, i * .57));
    // pulmón y hoja visceral: se mueven con la respiración
    const rA = az(77), alvs = lis(56, i => { const x = 246 + (i % 7) * 31 + (Math.floor(i / 7) % 2) * 14, y = Math.floor(i / 7) * 50 + 18 + rA() * 6; return D(`M${x - 15} ${y}C${x - 18} ${y - 18} ${x - 4} ${y - 25} ${x + 6} ${y - 21}C${x + 18} ${y - 18} ${x + 19} ${y - 2} ${x + 15} ${y + 11}C${x + 8} ${y + 23} ${x - 13} ${y + 21} ${x - 15} ${y}Z`, '#FFE9E6', '#C8606A', 2.200) + C(f1(x + 12), f1(y - 16), 2.600, '#8A4FD0') + (i % 3 ? '' : E(f1(x - 16), f1(y + 14), 5, 4, u('rb'), st(RO, .8))); });
    s += `<g>${R(194, -4, 280, h + 8, 0, '#F4A19E') + R(194, -4, 13, h + 8, 0, '#F2C9A0', st('#A8743A', 1.200)) + G('translate(-14 0)', alvs) + cap(192)}<animateTransform attributeName="transform" type="translate" values="4 0;-3 0;4 0" dur="${T}s" repeatCount="indefinite"/></g>`;
    s += eti(94, 122, 'costilla', '#fff', 12) + fle(262, 200, 214, 200, '#1E2A5A', 4);
    return hoja(s + l(0, 72, 24, 152, 66) + l(1, 262, 24, 180, 78) + l(2, 292, 344, 198, 290) + l(3, 384, 120, 330, 170), h, 'Pleura');
  };

  // ---- 6 Lobulillo, alvéolo y membrana
  const raci = (x, y, r, n, s, red) => { const a = az(s), v = Array.from({ length: n }, (_, i) => { const g = i * 2.400, d = r * .82 * Math.sqrt((n - 1 - i) / n) * 1.500; return [x + d * Math.cos(g), y + d * Math.sin(g), r * (.5 + a() * .1)]; }); return v.map(([X, Y, q]) => C(f1(X), f1(Y), f1(q), u('l1'), st('#A84A56', 1.500)) + E(f1(X - q * .3), f1(Y - q * .38), f1(q * .34), f1(q * .2), '#fff', ' fill-opacity=".75"')).join('') + (red ? v.slice(2).map(([X, Y, q], i) => TR(`M${f1(X - q)} ${f1(Y - q * .2)}Q${f1(X - q * .2)} ${f1(Y + q * .5)} ${f1(X + q * .95)} ${f1(Y - q * .1)}M${f1(X - q * .3)} ${f1(Y - q * .9)}Q${f1(X + q * .35)} ${f1(Y)} ${f1(X - q * .1)} ${f1(Y + q * .95)}`, i % 3 ? (i % 3 === 1 ? '#8A3E98' : '#D8303E') : '#3F5FC4', 2.800, ' stroke-linecap="round"')).join('') : ''); };
  LAM.acino = function (N) {
    const h = 470, l = lin3(N, ['Terminal', 'Respiratorio', 'Conducto', 'Saco alveolar', 'Capilares']);
    const mus = (d, n, w) => n.map(([x, y, g]) => P(x, y, 1, TR(`M${-w} 0Q0 8 ${w} 0`, '#8E3A3A', 6, ' stroke-linecap="round"') + TR(`M${-w} 0Q0 8 ${w} 0`, '#F08A80', 3.800, ' stroke-linecap="round"'), g)).join('');
    let s = noche(h) + tubo('M246 -8C250 40 262 80 300 120C340 160 352 190 350 230', 9, 'a') + tubo('M160 -8C150 60 130 100 96 140C70 176 60 210 66 260', 9, 'r');
    s += raci(96, 262, 50, 17, 3, 1) + raci(342, 262, 50, 17, 5, 1) + raci(152, 372, 52, 18, 7) + raci(290, 380, 52, 18, 9);
    s += tubo('M206 236C184 250 152 256 124 262', 24, 'p', 'round') + tubo('M212 240C196 280 180 310 164 336', 24, 'p', 'round') + tubo('M226 240C246 284 262 312 280 342', 24, 'p', 'round') + tubo('M232 236C260 248 288 256 314 262', 24, 'p', 'round');
    s += [[150, 238], [170, 274], [190, 306], [140, 296], [262, 276], [286, 236], [262, 316], [236, 292], [200, 282], [300, 300]].map(([x, y], i) => C(x, y, 15 + i % 3, u('l1'), st('#A84A56', 1.500)) + E(x - 5, y - 6, 5, 3, '#fff', ' fill-opacity=".75"')).join('');
    s += tubo('M204 -8C202 60 206 110 214 150', 40, 'b') + tubo('M213 144C216 180 218 212 218 240', 34, 'b') + mus('', [[203, 20, 2], [203, 40, 1], [204, 60, 0], [205, 80, -3], [207, 100, -4], [210, 122, -6]], 18) + mus('', [[215, 164, -5], [217, 196, -3], [218, 226, 0]], 14);
    s += [[192, 178], [240, 172], [194, 212], [242, 206]].map(([x, y]) => C(x, y, 13, u('l1'), st('#A84A56', 1.500)) + E(x - 4, y - 5, 4, 2.600, '#fff', ' fill-opacity=".75"')).join('') + sm('M150 236a72 30 0 1 0 140 0Z', '#A84A56', 1, 0);
    s += lis(4, i => flu('M246 0C250 40 262 80 300 120C340 160 352 190 350 230', rbc(0, 0, .32, 1, i * 40), 3, i * .75) + flu('M66 260C60 210 70 176 96 140C130 100 150 60 160 0', rbc(0, 0, .32, 0, i * 40), 3, i * .75));
    s += aire('M204 -8C202 60 206 110 214 150C216 200 214 236 190 280C176 310 164 336 154 372', 5, 4, 4) + aire('M204 -8C202 60 206 110 214 150C216 200 222 240 250 292C262 312 276 336 290 376', 5, 4, 4, .4);
    return hoja(s + l(0, 72, 40, 196, 70) + l(1, 368, 60, 226, 150) + l(2, 72, 180, 160, 258) + l(3, 72, 444, 140, 382) + l(4, 378, 344, 356, 270), h, 'Lobulillo pulmonar');
  };
  LAM.alveolo = function (N) {
    const h = 430, X = 220, Y = 190, r = 142, l = lin3(N, ['Neumocito I', 'Neumocito II', 'Surfactante', 'Macrófago', 'Capilar']), q = (g, z) => [X + z * Math.cos(g * Math.PI / 180), Y + z * Math.sin(g * Math.PI / 180)];
    const capD = 'M-20 236C14 330 100 392 220 392S426 330 460 236';
    let s = R(0, 0, 440, h, 0, '#F9CFC4') + lis(60, i => TR(`M${(i * 67) % 440} ${(i * 43) % h}q10 -6 22 2`, i % 2 ? '#F0AFA0' : '#FFE4DA', 2, ' stroke-linecap="round"')) + lis(3, i => P([30, 410, 408][i], [40, 36, 404][i], 1, D('M-46 -20C-20 -60 40 -50 50 -10C56 30 10 50 -24 40C-50 30 -60 4 -46 -20Z', '#EAF6FC', '#C8606A', 3)));
    // capilar por debajo: la sangre entra azul y sale roja
    s += `<defs><linearGradient id="rscap"><stop offset="0" stop-color="#8FA0E8"/><stop offset=".5" stop-color="#D89AC0"/><stop offset="1" stop-color="#FF9A98"/></linearGradient></defs>` + TR(capD, '#8A3A2A', 62) + TR(capD, '#FFC9A8', 58) + TR(capD, 'url(#rscap)', 46) + lis(8, i => { const g = 168 - i * 22, [x, y] = q(g, 229); return P(x, y, 1, E(0, 0, 13, 4, '#8A4FD0', st(NU, .8)), g + 90); });
    // pared del alvéolo
    s += C(X, Y, r + 9, '#FFDCC4', st('#A8503A', 1.500)) + C(X, Y, r, '#9ADCF8', st('#A8503A', 1.500)) + C(X, Y, r - 9, '#F1FAFF', st('#5AB0DC', 1)) + lis(48, i => { const [x, y] = q(i * 7.500, r - 5); return P(x, y, 1, C(0, 0, 2.200, '#FFD23A', st('#8A5A00', .6)) + TR('M-1 2v5M1 2v5', '#8A5A00', .7), i * 7.500 + 90); });
    s += lis(6, i => { const g = 12 + i * 60, [x, y] = q(g, r + 5); return P(x, y, 1, E(0, 0, 16, 5.500, '#8A4FD0', st(NU, .9)) + E(-4, -1.500, 6, 1.600, '#fff', ' fill-opacity=".5"'), g + 90) + (() => { const [a1, b1] = q(g + 30, r), [a2, b2] = q(g + 30, r + 9); return TR(`M${f1(a1)} ${f1(b1)}L${f1(a2)} ${f1(b2)}`, '#A8503A', 1.500); })(); });
    s += [[-62]].map(([g]) => { const [x, y] = q(g, r - 12); return P(x, y, 1, D('M-30 12C-34 -12 -22 -28 0 -30C22 -28 34 -12 30 12C14 20 -14 20 -30 12Z', '#F6B24A', '#8A4A00', 1.800) + nuc(0, 4, 11, 9) + lis(9, j => C(-20 + (j % 5) * 10, -20 + Math.floor(j / 5) * 9 + (j % 2) * 3, 3.800, '#FFF3C4', st('#A8741E', 1))) + lis(3, j => `<g opacity="0">${C(-10 + j * 10, -34, 3.600, '#FFF3C4', st('#A8741E', 1))}<animate attributeName="opacity" values="0;1;0" dur="3s" begin="${j}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 8;0 -14" dur="3s" begin="${j}s" repeatCount="indefinite"/></g>`), g + 90 + 180); }).join('');
    // macrófago que come polvo
    s += `<g><g transform="translate(150 236)">${D('M-34 -4C-44 -22 -20 -24 -14 -30C-4 -42 8 -28 20 -30C38 -32 30 -12 40 -4C48 8 28 14 24 26C14 38 2 26 -10 32C-28 36 -24 16 -34 12C-44 8 -40 2 -34 -4Z', '#D9C6F6', '#5A3A9A', 2) + D('M-12 -10C-2 -18 14 -12 12 0C10 10 -2 4 -8 8C-18 8 -20 -4 -12 -10Z', '#8A4FD0', NU, 1) + lis(7, i => D(`M${-24 + i * 8} ${14 - (i % 3) * 5}l5 -3l4 4l-4 5l-5 -2Z`, '#4A4A56', '#1A1A22', .7))}</g><animateTransform attributeName="transform" type="translate" values="0 0;10 -6;0 0" dur="6s" repeatCount="indefinite"/></g>`;
    // hematosis
    s += lis(7, i => flu(capD, rbc(0, 0, 1.150, 1, i * 50) + `<g opacity="0">${rbc(0, 0, 1.150, 0, i * 50)}<animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.4;.6;1" dur="7s" begin="${i}s" repeatCount="indefinite"/></g>`, 7, i));
    s += lis(4, i => flu(`M${230 + i * 22} ${190 + i % 2 * 20}L${246 + i * 26} ${376 - i * 10}`, gas('O₂', 10), 3.200, i * .8)) + lis(3, i => flu(`M${196 - i * 30} ${380 - i * 8}L${206 - i * 6} ${170 - i * 26}`, gas('CO₂', 10), 3.600, i * 1.200));
    return hoja(s + l(0, 62, 128, 78, 160) + l(1, 366, 30, 300, 74) + l(2, 380, 170, 356, 192) + l(3, 62, 300, 128, 240) + l(4, 74, 408, 160, 386), h, 'Alvéolo pulmonar');
  };
  LAM.membrana6 = function (N) {
    const h = 380, l = lin3(N, ['Surfactante', 'Epitelio', 'M. basal', 'Endotelio', 'Eritrocito']);
    let s = R(0, 0, 440, 84, 0, '#EAF7FF') + R(0, 84, 440, 34, 0, '#9ADCF8') + lis(28, i => P(i * 16.300 + 4, 92, 1, C(0, 0, 5.500, '#FFD23A', st('#8A5A00', 1)) + TR('M-2 5q-2 7 0 14M2 5q2 7 0 14', '#8A5A00', 1.300)));
    const capa = (y, g, c, o, x0) => R(-2, y, 444, g, 0, c, st(o, 1.600)) + lis(30, i => E((i * 53 + x0) % 440, y + 6 + (i * 7) % (g - 12), 3.600, 1.900, '#E8783A', ' fill-opacity=".75"'));
    s += capa(118, 44, '#FFC9A8', '#A8503A', 0) + E(330, 140, 58, 13, '#8A4FD0', st(NU, 1.200)) + E(316, 136, 24, 4, '#fff', ' fill-opacity=".4"') + R(-2, 162, 444, 20, 0, '#B79AE8', st('#5A3A9A', 1.200)) + lis(24, i => TR(`M${i * 20 - 10} 164l16 16M${i * 20 + 6} 164l-16 16`, '#7A5AC0', 1.100)) + capa(182, 40, '#FFB0A4', '#8A2A2A', 20) + E(116, 202, 54, 12, '#8A4FD0', st(NU, 1.200)) + E(102, 198, 22, 4, '#fff', ' fill-opacity=".4"');
    s += R(0, 222, 440, 160, 0, '#FBD5B8') + lis(20, i => C((i * 61) % 440, 232 + (i * 37) % 140, 2.600, '#F0A878'));
    s += `<g>${E(220, 304, 158, 54, u('rb'), st(RO, 2.400)) + E(220, 296, 92, 22, '#A81428', ' fill-opacity=".55"') + TR('M90 286C130 262 180 256 230 256', '#fff', 5, ' stroke-linecap="round" stroke-opacity=".55"') + [[120, 306], [170, 326], [276, 326], [322, 304]].map(([x, y]) => P(x, y, .9, lis(4, j => C([-8, 8, -8, 8][j], [-7, -7, 7, 7][j], 9, j % 2 ? '#F08A6A' : '#E85A6A', st('#6E0A18', 1)) + C([-8, 8, -8, 8][j], [-7, -7, 7, 7][j], 2.800, '#FFD23A')))).join('')}<animateTransform attributeName="transform" type="translate" values="-6 0;6 0;-6 0" dur="6s" repeatCount="indefinite"/></g>`;
    s += lis(4, i => flu(`M${190 + i * 44} 16L${180 + i * 44} 306`, gas('O₂', 12), 4, i)) + lis(3, i => flu(`M${70 + i * 40} 340L${60 + i * 40} 18`, gas('CO₂', 12), 4.400, .5 + i * 1.450));
    s += eti(220, 20, 'aire del alvéolo', '#fff', 13);
    return hoja(s + l(0, 372, 56, 396, 100) + l(1, 62, 60, 40, 140) + l(2, 384, 252, 404, 172) + l(3, 60, 262, 30, 204) + l(4, 372, 358, 300, 320), h, 'Membrana alveolocapilar');
  };

  // ---- 7 Ventilación y volúmenes
  LAM.ventila = function (N, _h, k) {
    const w = 300, h = 330, T = k ? 6 : 4, ins = !k, an = (a, b, x) => `<path d="${ins ? b : a}"${x}><animate attributeName="d" values="${ins ? `${a};${b};${b}` : `${b};${a};${a}`}" keyTimes="0;.75;1" dur="${T}s" repeatCount="indefinite"/></path>`;
    const TO = q => `M122 18C120 44 96 50 ${66 - q} 62C${30 - q} 76 ${22 - q} 120 ${20 - q} 340H${280 + q}C${278 + q} 120 ${270 + q} 76 ${234 + q} 62C204 50 180 44 178 18Z`;
    const dia = (y, q) => `M${30 - q} 300C${50 - q} ${y + 22} 96 ${y} 132 ${y + 6}C144 ${y + 9} 156 ${y + 9} 168 ${y + 6}C204 ${y} ${250 + q} ${y + 22} ${270 + q} 300`, D0 = dia(222, 0), D1 = dia(256, 8);
    let s = fonC(w, h, 150, 150) + an(TO(0), TO(8), ` fill="#F8CDAE" stroke="#8A5432" stroke-width="2"`) + `<g>${lis(6, i => TR(`M150 ${84 + i * 27}C110 ${74 + i * 28} 60 ${84 + i * 29} 32 ${116 + i * 30}M150 ${84 + i * 27}C190 ${74 + i * 28} 240 ${84 + i * 29} 268 ${116 + i * 30}`, '#A8885A', 11, ' stroke-linecap="round"') + TR(`M150 ${84 + i * 27}C110 ${74 + i * 28} 60 ${84 + i * 29} 32 ${116 + i * 30}M150 ${84 + i * 27}C190 ${74 + i * 28} 240 ${84 + i * 29} 268 ${116 + i * 30}`, '#FFF1D2', 8, ' stroke-linecap="round"'))}<animateTransform attributeName="transform" type="translate" values="${ins ? '0 0;0 -7;0 -7' : '0 -7;0 0;0 0'}" keyTimes="0;.75;1" dur="${T}s" repeatCount="indefinite"/></g>`;
    s += `<g transform="translate(150 60)"><g>${G('translate(-132 6) scale(.6 .64)', pulmR(-106))}<animateTransform attributeName="transform" type="scale" values="${ins ? '.94 .88;1.040 1.060;1.040 1.060' : '1.040 1.060;.94 .88;.94 .88'}" keyTimes="0;.75;1" dur="${T}s" repeatCount="indefinite"/></g></g>`;
    s += an(D0 + 'V340H30Z', D1 + 'V340H22Z', ` fill="${u('mus').replace(/"/g, '')}" stroke="#6E1E1E" stroke-width="2"`) + an(D0, D1, ' fill="none" stroke="#FFC4B4" stroke-width="4" stroke-linecap="round"');
    s += ins ? aire('M150 -8V96C142 116 128 126 112 150', 4, 2, 5) + aire('M150 -8V96C160 116 176 124 194 146', 3, 2, 5, .3) + fle(82, 262, 82, 300, '#FFD23A', 5) + fle(218, 262, 218, 300, '#FFD23A', 5) + fle(34, 150, 10, 136, '#FFD23A', 5) + fle(266, 150, 290, 136, '#FFD23A', 5) : aire('M112 150C128 126 142 116 150 96V-8', 4, 3, 5) + aire('M194 146C176 124 160 116 150 96V-8', 3, 3, 5, .4) + fle(82, 300, 82, 262, '#FFD23A', 5) + fle(218, 300, 218, 262, '#FFD23A', 5) + fle(10, 136, 32, 150, '#FFD23A', 5) + fle(290, 136, 268, 150, '#FFD23A', 5);
    s += eti(56, 22, ins ? 'entra aire' : 'sale aire', '#fff', 14) + eti(236, 22, ins ? '↓ presión' : '↑ presión', ins ? '#DCE7FF' : '#FFE0DC', 14) + eti(150, 316, ins ? 'diafragma contraído' : 'diafragma relajado', '#fff', 14);
    return cel(s, N[k], w, h, '#1E2A5A');
  };
  LAM.ventila.rejilla = 2;
  LAM.espiro = function (N) {
    const h = 380, l = lin3(N, ['Corriente', 'R. inspiratoria', 'R. espiratoria', 'Residual', 'C. vital']), T = 8, y = v => f1(346 - v * .0535), x0 = 52;
    const on = (x, w, a, b) => `C${f1(x + w * .18)} ${a} ${f1(x + w * .32)} ${b} ${f1(x + w * .5)} ${b}S${f1(x + w * .82)} ${a} ${f1(x + w)} ${a}`;
    let d = `M${x0} ${y(2300)}`; [0, 1, 2].forEach(i => { d += on(x0 + i * 34, 34, y(2300), y(2800)); });
    d += `C164 ${y(2300)} 172 ${y(5800)} 196 ${y(5800)}S228 ${y(1200)} 254 ${y(1200)}S272 ${y(2300)} 282 ${y(2300)}` + on(282, 34, y(2300), y(2800)) + on(316, 34, y(2300), y(2800));
    let s = R(0, 0, 440, h, 0, '#F7FBFF') + TR(lis(23, i => `M${i * 20} 0V${h}`) + lis(19, i => `M0 ${i * 20 + 6}H440`), '#DCE8F4', .9);
    s += R(x0, y(5800), 308, y(2800) - y(5800), 0, '#4FA8E8', ' fill-opacity=".24"') + R(x0, y(2800), 308, y(2300) - y(2800), 0, '#3DBB6A', ' fill-opacity=".4"') + R(x0, y(2300), 308, y(1200) - y(2300), 0, '#F09A2E', ' fill-opacity=".3"') + R(x0, y(1200), 308, y(0) - y(1200), 0, '#8A8AA0', ' fill-opacity=".34"');
    s += [0, 1200, 2300, 2800, 5800].map(v => TR(`M${x0} ${y(v)}H360`, '#5A6A84', 1, ' stroke-dasharray="4 4"') + `<text x="46" y="${f1(+y(v) + 4)}" text-anchor="end" font-size="11.500" font-weight="700" fill="#1B2238">${String(v).replace(/(\d)(\d{3})$/, '$1 $2')}</text>`).join('') + TR(`M${x0} 20V${y(0)}H364`, '#1B2238', 2) + txt(28, 20, 'ml', 12);
    s += TR(d, '#1E2A5A', 2.200, ' stroke-opacity=".35" stroke-linecap="round"') + `<clipPath id="rsesp"><rect x="${x0}" y="0" width="308" height="${h}"><animate attributeName="width" values="0;308;308" keyTimes="0;.9;1" dur="${T}s" repeatCount="indefinite"/></rect></clipPath><g clip-path="url(#rsesp)">${TR(d, '#C81F2E', 4, ' stroke-linecap="round" stroke-linejoin="round"')}</g>`;
    s += TR(`M384 ${y(5800)}V${y(1200)}M377 ${y(5800)}H391M377 ${y(1200)}H391`, '#7A3EC8', 3, ' stroke-linecap="round"');
    return hoja(s + l(0, 112, 164, 120, 208) + l(1, 292, 84, 240, 110) + l(2, 124, 262, 218, 280) + l(3, 126, 330, 226, 316) + l(4, 368, 330, 384, 262), h, 'Espirograma');
  };

  // ---- 8 Transporte, control y enfermedades
  LAM.gasestrans = function (N, _h, k) {
    const w = 320, h = 260;
    let s = R(0, 0, w, h, 0, '#F8CDB4') + lis(9, i => D(`M${i * 40 - 20} -6h36v24q0 8 -8 8h-20q-8 0 -8 -8Z`, '#F2A48A', '#A85A3A', 1.200) + nuc(i * 40 - 2, 9, 8, 6)) + lis(9, i => D(`M${i * 40 - 20} ${h + 6}h36v-24q0 -8 -8 -8h-20q-8 0 -8 8Z`, '#F2A48A', '#A85A3A', 1.200) + nuc(i * 40 - 2, h - 9, 8, 6));
    s += R(-4, 32, w + 8, h - 64, 0, k ? '#CBD4FA' : '#FFD8D4', st(k ? '#28409C' : '#A81422', 2)) + lis(7, i => D(`M${i * 52 - 20} 32C${i * 52 - 8} 24 ${i * 52 + 18} 24 ${i * 52 + 32} 32C${i * 52 + 18} 40 ${i * 52 - 8} 40 ${i * 52 - 20} 32Z`, '#FFD0B0', '#A8503A', 1.200) + E(i * 52 + 6, 32, 9, 3, '#8A4FD0') + D(`M${i * 52 - 20} ${h - 32}C${i * 52 - 8} ${h - 40} ${i * 52 + 18} ${h - 40} ${i * 52 + 32} ${h - 32}C${i * 52 + 18} ${h - 24} ${i * 52 - 8} ${h - 24} ${i * 52 - 20} ${h - 32}Z`, '#FFD0B0', '#A8503A', 1.200) + E(i * 52 + 6, h - 32, 9, 3, '#8A4FD0'));
    const hb = (x, y, g) => P(x, y, 1, [[-12, -11], [12, -11], [-12, 11], [12, 11]].map(([a, b], i) => C(a, b, 14, i % 2 ? '#F0906A' : '#E85A6A', st('#6E0A18', 1.400)) + C(a, b, 4.500, '#FFD23A', st('#8A5A00', .9)) + (k ? (i < 1 ? P(a * 2.100, b * 2.100, 1, gas('CO₂', 9)) : '') : P(a * 2.150, b * 2.150, 1, gas('O₂', 9)))).join(''), g || 0);
    const fl = (h2, a, t) => `<g>${h2}<animateTransform attributeName="transform" type="translate" values="0 0;${a} 3;0 0" dur="${t}s" repeatCount="indefinite"/></g>`;
    s += fl(E(116, 130, 100, 72, u(k ? 'rz' : 'rb'), st(k ? '#1A2158' : RO, 2.200)) + TR('M36 104C58 74 96 66 128 68', '#fff', 5, ' stroke-linecap="round" stroke-opacity=".5"') + hb(78, 130) + hb(158, 130), 5, 5);
    if (k) s += [[252, 76, 'HCO₃⁻'], [290, 100, 'HCO₃⁻'], [254, 122, 'HCO₃⁻'], [292, 148, 'HCO₃⁻'], [252, 172, 'HCO₃⁻'], [288, 200, 'HCO₃⁻']].map(([x, y, t], i) => fl(eti(x, y, t, '#D6F09A', 11.500), i % 2 ? -5 : 5, 3 + i % 3)).join('') + fl(P(214, 204, 1, gas('CO₂', 10)), 6, 4) + eti(118, 48, '23 % en la Hb', '#fff', 13) + eti(272, 48, '70 %', '#fff', 13) + eti(150, 214, '7 % disuelto', '#fff', 13);
    else s += [[252, 84], [288, 176]].map(([x, y], i) => fl(P(x, y, 1, gas('O₂', 10)), 7, 3 + i)).join('') + eti(118, 48, '98 % en la Hb', '#fff', 13) + eti(262, 208, '2 % disuelto', '#fff', 13);
    return cel(s, N[k], w, h, '#F8CDB4');
  };
  LAM.gasestrans.rejilla = 2;
  LAM.controlresp = function (N) {
    const h = 560, l = lin3(N, ['Bulbo raquídeo', 'Protuberancia', 'C. carotídeo', 'C. aórticos', 'Nervio frénico']), k = .42;
    const FR = 'M286 200C292 250 300 300 306 350C312 400 322 430 330 462';
    const T = 'M190 262C184 292 140 300 104 310C56 322 24 340 14 390V564H430V390C420 340 384 322 336 310C306 300 300 290 300 262Z';
    let s = noche(h, 220, 200) + D(T, '#F8CDAE', '#8A5432', 2.200) + sm(T, '#C27A4E', 40, .06) + P(92, -2, k, cabS({ cen: 1 })) + D('M190 256h110v14h-110Z', '#F8CDAE', 'none');
    s += `<g opacity=".55">${G('translate(48 292) scale(.79 .62)', pulmR(-60, { sin: 1 }))}</g>`;
    // tráquea, aorta con sus ramas y cuerpos sensores
    s += tubo('M250 200C244 250 238 290 236 344', 11, 'r') + tubo('M262 206C262 250 262 300 262 344', 11, 'r') + tubo('M206 452C200 400 204 346 236 338C270 332 286 360 286 400V530', 28, 'r') + boca(206, 452, 14, 5, 'r');
    s += D('M186 446C160 462 170 512 214 530C250 520 268 486 254 454C240 438 204 438 186 446Z', '#D8645C', '#6E1E1E', 2) + sm('M186 446C160 462 170 512 214 530C250 520 268 486 254 454C240 438 204 438 186 446Z', '#6E1E1E', 16, .1);
    const dm = q => `M22 564C60 ${q + 20} 130 ${q - 6} 196 ${q + 4}C212 ${q + 8} 228 ${q + 8} 244 ${q + 4}C310 ${q - 6} 384 ${q + 20} 418 564Z`;
    s += `<path d="${dm(490)}" fill="${u('mus')}" stroke="#6E1E1E" stroke-width="2"><animate attributeName="d" values="${dm(490)};${dm(508)};${dm(490)}" dur="4s" repeatCount="indefinite"/></path>`;
    // nervio frénico: sale de C3 a C5 y baja al diafragma
    const ne = d => TR(d, '#7A4A00', 7, ' stroke-linecap="round"') + TR(d, '#FFD23A', 4.600, ' stroke-linecap="round"'), RA = 'M330 498C300 492 280 500 262 510M330 462C334 484 330 492 330 498C352 492 370 504 384 520';
    s += ne('M286 184C278 188 276 194 286 204') + ne('M288 168C276 180 278 192 286 204') + ne(FR + 'C334 484 330 492 330 498') + ne(RA) + lis(3, i => flu('M264 128C278 142 284 166 286 200C292 250 300 300 306 350C312 400 322 430 330 498', C(0, 0, 6, '#fff', st('#FFB400', 2.500)), 2.600, i * .87));
    const sen = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#5CE0FF" fill-opacity=".5"><animate attributeName="r" values="7;18" dur="2s" repeatCount="indefinite"/><animate attributeName="fill-opacity" values=".7;0" dur="2s" repeatCount="indefinite"/></circle>` + E(x, y, 7, 6, '#5CE0FF', st('#0E4A6A', 2));
    s += TR('M250 232C256 200 262 170 264 142M242 336C262 280 268 200 266 142', '#5CE0FF', 2.200, ' stroke-dasharray="5 4"') + sen(248, 230) + sen(238, 336) + sen(262, 340) + lis(2, i => flu('M250 232C256 200 262 170 264 142', C(0, 0, 4.500, '#5CE0FF', st('#0E4A6A', 1.400)), 2, i));
    return hoja(s + l(0, 368, 156, 268, 132) + l(1, 368, 50, 250, 112) + l(2, 78, 242, 242, 230) + l(3, 74, 340, 231, 336) + l(4, 374, 388, 314, 396), h, 'Control de la respiración');
  };
  LAM.enfresp = function (N, _h, k) {
    const w = 240, h = 210; let s = '';
    const alv = (x, y, r, c, o) => D(lis(9, i => { const t = i * .6981, q = (i + 1) * .6981, m = (t + q) / 2; return `${i ? '' : `M${f1(x + r)} ${f1(y)}`}Q${f1(x + r * 1.220 * Math.cos(m))} ${f1(y + r * 1.220 * Math.sin(m))} ${f1(x + r * Math.cos(q))} ${f1(y + r * Math.sin(q))}`; }) + 'Z', c || '#EAF6FC', o || '#C8606A', 3.200);
    if (k === 0) {
      s = R(0, 0, w, h, 0, '#F9CFC4') + lis(26, i => alv((i * 61) % 250, (i * 47) % 220, 17)) + C(120, 105, 88, '#C8504A', st('#7A1E22', 2)) + lis(30, i => { const g = i * 12; return P(120 + 78 * Math.cos(g * Math.PI / 180), 105 + 78 * Math.sin(g * Math.PI / 180), 1, E(0, 0, 13, 5, '#F0887C', st('#8A1E28', .9)) + E(0, 0, 4.500, 1.800, '#8A4FD0'), g + 90); }) + lis(24, i => { const g = i * 15 + 6; return P(120 + 66 * Math.cos(g * Math.PI / 180), 105 + 66 * Math.sin(g * Math.PI / 180), 1, E(0, 0, 11, 4.500, '#E8705F', st('#8A1E28', .9)), g + 90); });
      const q = r => { const n = 9; return lis(n, i => { const a0 = i * 40 * Math.PI / 180, a1 = (i + 1) * 40 * Math.PI / 180, m = (a0 + a1) / 2; return `${i ? '' : `M${f1(120 + r)} 105`}Q${f1(120 + r * .52 * Math.cos(m))} ${f1(105 + r * .52 * Math.sin(m))} ${f1(120 + r * Math.cos(a1))} ${f1(105 + r * Math.sin(a1))}`; }) + 'Z'; };
      s += C(120, 105, 58, '#FFC9A8', st('#A8503A', 1.400)) + lis(28, i => { const g = i * 12.900; return P(120 + 50 * Math.cos(g * Math.PI / 180), 105 + 50 * Math.sin(g * Math.PI / 180), 1, E(0, 0, 4, 2.200, '#8A4FD0'), g); }) + `<path d="${q(44)}" fill="#C9E88A" stroke="#6A9A2A" stroke-width="2"><animate attributeName="d" values="${q(46)};${q(36)};${q(46)}" dur="3s" repeatCount="indefinite"/></path><path d="${q(26)}" fill="#1E2A5A" stroke="#6A9A2A" stroke-width="1.500"><animate attributeName="d" values="${q(30)};${q(16)};${q(30)}" dur="3s" repeatCount="indefinite"/></path>` + [[24, 24, 40, 40], [216, 24, 200, 40], [24, 186, 40, 170], [216, 186, 200, 170]].map(z => fle(...z, '#FFD23A', 5)).join('');
    } else if (k === 1) {
      s = R(0, 0, w, h, 0, '#F4B0A6') + [[60, 62, 48], [170, 54, 44], [116, 150, 50], [22, 158, 36], [214, 148, 38]].map(([x, y, r], j) => { const i = 'neu' + j; return alv(x, y, r) + `<clipPath id="rs${i}"><circle cx="${x}" cy="${y}" r="${r + 3}"/></clipPath>` + en(i, `<g>${D(`M${x - r - 40} ${y - r * .25}q10 -6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0V${y + r + 20}H${x - r - 40}Z`, '#E8D26A', '#9A7A1A', 1.600)}<animateTransform attributeName="transform" type="translate" values="0 0;-20 2;0 0" dur="${4 + j % 3}s" repeatCount="indefinite"/></g>` + lis(7, z => { const a = x - r + 12 + (z * 23) % (r * 1.700), b = y + 4 + (z * 17) % (r * .75); return z % 3 ? P(a, b, 1, C(0, 0, 7, '#F4F0FF', st('#6A5AA0', 1.200)) + lis(3, v => C([-2.500, 2.500, 0][v], [-1.500, -1.500, 2.500][v], 2.600, '#8A4FD0'))) : P(a, b, 1, C(-3, 0, 3.200, '#3DAA5A', st('#145A2A', 1)) + C(3, 0, 3.200, '#3DAA5A', st('#145A2A', 1))); })); }).join('') + rbc(118, 88, .7, 1, 20) + rbc(66, 126, .7, 1, 70) + rbc(178, 110, .7, 1, -30);
    } else if (k === 2) {
      const ro = 'M118 12C150 4 200 14 218 50C236 84 228 108 214 118C232 134 226 178 196 192C168 206 130 202 118 184C112 172 126 166 124 156C118 148 108 152 104 140C100 128 118 122 116 110C112 100 100 104 98 90C96 78 114 76 112 62C108 48 92 26 118 12Z';
      s = R(0, 0, w, h, 0, '#F4B0A6') + lis(12, i => alv(16 + (i % 3) * 29, 18 + Math.floor(i / 3) * 52 + (i % 2) * 10, 15)) + D(ro, '#EAF6FC', '#A84A56', 3.600) + lis(5, i => TR(['M214 118C200 114 188 118 180 112', 'M124 156C140 154 146 160 156 154', 'M116 110C130 108 136 114 146 108', 'M112 62C126 60 134 66 142 62', 'M176 8C172 24 178 32 172 42'][i], '#A84A56', 3.400, ' stroke-linecap="round"')) + lis(10, i => C(124 + (i * 37) % 86, 30 + (i * 53) % 150, 3 + i % 3, '#4A4A56', ' fill-opacity=".75"')) + aire('M150 40C190 60 200 110 160 140C130 160 180 180 190 170', 3, 6, 5) + eti(48, 196, 'normal', '#fff', 14) + eti(172, 196, 'enfisema', '#fff', 14);
    } else {
      const TO = 'M96 -4C94 14 60 20 36 30C10 44 6 90 6 214H234C234 90 230 44 204 30C180 20 146 14 144 -4Z', p = (d, f) => D(d, f || u('l1'), '#7A2A3E', 2);
      s = fonC(w, h, 120, 100) + D(TO, '#F8CDAE', '#8A5432', 2) + D('M100 30C70 20 34 50 24 110C18 150 18 180 24 190C54 172 90 176 108 188C112 150 108 60 100 30Z', '#1E2A5A', '#8A6A34', 2) + D('M140 30C170 20 206 50 216 110C222 150 222 180 216 190C186 172 150 176 132 188C128 150 132 60 140 30Z', '#1E2A5A', '#8A6A34', 2);
      s += pulsa(p('M142 38C168 28 200 56 208 112C214 148 214 172 210 180C184 166 152 170 138 178C134 146 136 68 142 38Z'), 150, 90, 1.040, 4) + `<g transform="translate(100 96)"><g>${G('translate(-100 -96)', p('M102 66C88 60 74 76 70 100C66 122 68 136 72 140C84 132 98 134 106 140C110 116 108 84 102 66Z', u('l3')))}<animateTransform attributeName="transform" type="scale" values="1.150;.92;.92" keyTimes="0;.6;1" dur="5s" repeatCount="indefinite"/></g></g>`;
      s += tubo('M120 -6V62', 13, 'b') + tubo('M118 58C114 70 108 78 100 90', 9, 'b') + tubo('M122 58C128 70 136 78 146 90', 9, 'b') + anilT(120, 4, 6, 6) + lis(7, i => TR(`M${20 + i % 2} ${52 + i * 20}l-12 6M${220 - i % 2} ${52 + i * 20}l12 6`, '#FFF1D2', 7, ' stroke-linecap="round"')) + R(2, 104, 26, 12, 0, '#C81F2E') + aire('M-12 110H26C40 112 40 130 46 150', 4, 2.600, 5) + aire('M-12 110H26C40 106 40 80 52 60', 3, 2.600, 5, .4) + eti(52, 200, 'aire', '#fff', 14);
    }
    return cel(s, N[k], w, h, ['#F9CFC4', '#F4B0A6', '#F4B0A6', '#1E2A5A'][k]);
  };
  LAM.enfresp.rejilla = 4;
})();
