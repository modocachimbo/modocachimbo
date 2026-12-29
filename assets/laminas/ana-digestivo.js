/* Láminas de Anatomía · Sistema digestivo: cabeza de perfil (`cabS`), órganos del abdomen (`ORG`), estómago por capas, glándulas, hígado, páncreas y absorción (ver MCLamKit en assets/teoria-laminas.js) */
(function () {
  const { LAM, C, E, R, D, G, L, svg, recorta, meCel } = window.MCLamKit;
  const NU = '#3A1570', RO = '#6E0A18', AO = '#1B2A66', LI = '#2A3350';
  const st = (c, w) => ` stroke="${c || LI}" stroke-width="${w || 1.2}"`, f1 = n => +n.toFixed(1), rr = Math.round, lis = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const TR = (d, c, w, x) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${x || ''}/>`;
  const P = (x, y, k, h, g) => G(`translate(${f1(x)} ${f1(y)}) scale(${k})${g ? ` rotate(${f1(g)})` : ''}`, h);
  const az = s => { let v = s; return () => (v = (v * 16807) % 2147483647) / 2147483647; };
  const lin = (id, a, b, c, h) => `<linearGradient id="dg${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const rad = (id, a, b, c, x, y, r) => `<radialGradient id="dg${id}" cx="${x || .4}" cy="${y || .35}" r="${r || .75}"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
  const u = id => `url(#dg${id})`;
  const clip = (id, d) => `<clipPath id="dg${id}"><path d="${d}"/></clipPath>`, en = (id, h) => `<g clip-path="url(#dg${id})">${h}</g>`;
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
  const DF = '<defs>' + rad('rb', '#C62C40', '#D8404E', '#8E1022', .5, .5, .5) + rad('rz', '#3B3F98', '#5A62C0', '#252B6C', .5, .5, .5) + rad('l1', '#FFC9C4', '#F4A19E', '#C25F68', .45, .35, .8) + rad('l2', '#FFE0B8', '#F6BE86', '#C47C48', .45, .35, .8) + rad('l3', '#F6C4DA', '#DE92B6', '#9C4F7E', .45, .35, .8) + rad('cer', '#FFD9D0', '#F2AFA4', '#C27A78', .45, .35, .8) + rad('mus', '#F0988A', '#D8645C', '#A03A3C', .45, .35, .8) + lin('hue', '#FFF8E4', '#F4E2B8', '#D2B27A') + lin('car', '#E4F2FA', '#BBD8E8', '#7FA8C0') + rad('par', '#FFDDE0', '#FFB8C0', '#F08A9A', .4, .4, .8) + rad('ves', '#E2F8CC', '#94D070', '#3E8A2A', .35, .4, .8) + `<linearGradient id="dgaci"><stop offset="0" stop-color="#FFE0EC"/><stop offset="1" stop-color="#E888B4"/></linearGradient>` + rad('hig', '#C8604A', '#9A3426', '#5E1610', .4, .3, .85) + rad('est', '#FFC2B4', '#EE948A', '#B8544E', .5, .35, .8) + rad('pan', '#FFE6A8', '#F6C25E', '#C08A2A', .4, .35, .85) + rad('lab', '#F28A8E', '#DC5E68', '#A83244', .5, .5, .6) + rad('enc', '#FFC0BC', '#F0908E', '#C85A62', .5, .3, .8) + rad('pul', '#FFB0AA', '#F0787A', '#C03A4A', .5, .4, .8) + rad('air', '#FFFFFF', '#CFEFFF', '#6FBDE8', .35, .3, .8) + rad('co', '#FFFFFF', '#D9D3F2', '#8A7FC8', .35, .3, .8) + '</defs>';
  const rbc = (x, y, k, z, g) => P(x, y, k || 1, E(0, 0, 12, 9.500, u(z ? 'rz' : 'rb'), st(z ? '#1A2158' : RO, 1.200)) + D('M-8 -4C-5 -8 2 -8 6 -6', 0, '#fff', 1.500, ' stroke-opacity=".6" stroke-linecap="round"'), g || 0);
  let nsm = 0;
  const sm = (d, ...o) => { const i = 'dgsm' + (nsm++); return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${som(d, ...o)}</g>`; };
  const fle = (x, y, x2, y2, c, w) => { const a = Math.atan2(y2 - y, x2 - x), q = (r, s) => `${f1(x2 + r * Math.cos(a) - s * Math.sin(a))} ${f1(y2 + r * Math.sin(a) + s * Math.cos(a))}`; w = w || 4; return TR(`M${x} ${y}L${q(-w * 2, 0)}`, '#fff', w + 3, ' stroke-linecap="round"') + `<path d="M${q(-w * 2.600, w * 1.700)}L${f1(x2)} ${f1(y2)}L${q(-w * 2.600, -w * 1.700)}Z" fill="${c}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/>` + TR(`M${x} ${y}L${q(-w * 2, 0)}`, c, w, ' stroke-linecap="round"'); };
  const flu = (d, h, t, b) => `<g opacity="0">${h}<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="${t}s" begin="${f1(b || 0)}s" repeatCount="indefinite"/><animateMotion path="${d}" dur="${t}s" begin="${f1(b || 0)}s" repeatCount="indefinite"/></g>`;
  const corre = (h, w, t) => `<g>${G(`translate(${-w} 0)`, h)}${h}<animateTransform attributeName="transform" type="translate" from="0 0" to="${w} 0" dur="${t}s" repeatCount="indefinite"/></g>`;
  const pulsa = (h, x, y, k, t, eje) => `<g transform="translate(${x} ${y})"><g>${G(`translate(${-x} ${-y})`, h)}<animateTransform attributeName="transform" type="scale" values="1 1;${eje ? `1 ${k}` : `${k} ${k}`};1 1" dur="${t}s" repeatCount="indefinite"/></g></g>`;
  const nuc = (x, y, a, b, g) => P(x, y, 1, E(0, 0, a, b, '#8A4FD0', st(NU, .7)) + E(-a * .3, -b * .35, a * .35, b * .25, '#fff', ' fill-opacity=".45"'), g || 0);
  const halo = d => lis(8, i => TR(d, '#7FA6FF', 96 - i * 12, ' stroke-linejoin="round" stroke-opacity=".045"'));
  // fondo: azul noche liso con luz suave al centro y puntos finos, sin movimiento
  const fonC = (w, h, x, y) => {
    const i = `dgfo${w}x${h}`, k = Math.min(w, h) / 440, p = f1(13 * k);
    return `<defs><radialGradient id="${i}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${f1(Math.hypot(w, h) * .6)}"><stop offset="0" stop-color="#2C3E7C"/><stop offset=".5" stop-color="#1E2A5A"/><stop offset="1" stop-color="#1A244E"/></radialGradient><pattern id="${i}p" width="${p}" height="${p}" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="${f1(.9 * k)}" fill="#fff"/></pattern></defs>` + R(-1, -1, w + 2, h + 2, 0, `url(#${i})`) + `<rect width="${w}" height="${h}" fill="url(#${i}p)" fill-opacity=".13"/>`;
  };
  const noche = (h, x, y) => fonC(440, h, x || 220, y || h * .45);
  const hoja = (s, h, d) => recorta(svg(DF + s, h, d));
  const cel = (h, n, w, hh, bg) => meCel(DF + `<clipPath id="dgm${w}x${hh}"><rect width="${w}" height="${hh}"/></clipPath><g clip-path="url(#dgm${w}x${hh})">${h}</g>`, w, hh, n).replace('<svg ', bg ? `<svg style="background:${bg}" ` : '<svg ');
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
    s += D('M122 354C180 356 250 356 296 352C302 356 300 364 292 366C240 364 176 366 138 380C124 384 118 366 122 354Z', u('hue'), '#8A6A34', 1.500) + D(op.deg ? 'M290 351C316 346 342 344 366 346C378 348 378 362 366 364C340 366 314 368 290 367Z' : 'M290 351C316 350 338 366 346 388C350 402 344 410 338 404C330 386 312 370 290 367Z', '#E88A86', '#7A2A2A', 1.600);
    s += D('M150 440C148 404 186 380 236 380C292 380 328 408 326 448C324 484 300 508 262 510C206 510 156 486 150 440Z', u('mus'), '#7A2A2A', 1.800) + lis(7, i => TR(`M${176 + i * 20} 494C${180 + i * 18} 456 ${180 + i * 20} 420 ${186 + i * 19} ${392 - 6 * Math.sin(i / 6 * Math.PI)}`, '#FFC4B4', 1.500, ' stroke-opacity=".7"')) + TR('M160 424C176 396 210 388 240 388C280 388 308 404 318 430', '#FFC9BE', 3, ' stroke-linecap="round" stroke-opacity=".7"');
    s += D('M134 378C130 390 132 402 136 408C142 406 146 392 146 378Z', '#fff', '#8A8A9A', 1.200) + D('M138 440C132 428 134 418 140 412C146 418 150 430 150 440Z', '#fff', '#8A8A9A', 1.200) + D('M136 440C130 462 134 490 152 498C168 500 172 484 164 470C156 458 152 450 152 440Z', u('hue'), '#8A6A34', 1.500);
    s += E(250, 526, 14, 8, u('hue'), st('#8A6A34', 1.500));
    // laringe: epiglotis, tiroides, cricoides, cuerdas y tráquea
    s += D('M262 540C254 556 256 584 268 598L278 592C274 576 274 556 278 544Z', u('car'), '#3A6A8A', 1.600) + E(280, 612, 6, 9, u('car'), st('#3A6A8A', 1.500)) + D('M342 574C352 574 356 588 354 616H342Z', u('car'), '#3A6A8A', 1.500) + D('M340 556C344 540 348 526 352 520C358 532 358 554 354 568L342 570Z', u('car'), '#3A6A8A', 1.400);
    s += TR('M292 566C306 562 324 562 338 566', '#FFB0A6', 6, ' stroke-linecap="round"') + TR('M291 580C306 576 324 576 338 580', '#fff', 6, ' stroke-linecap="round"');
    const EP = 'M286 536C292 512 300 486 310 462C314 452 324 454 324 464C322 486 312 508 304 528C298 542 288 546 286 536Z';
    const ep = D(EP, '#FFE08A', '#8A5A10', 2) + TR('M294 532C300 508 308 486 316 464', '#FFF6D0', 2.600, ' stroke-linecap="round"');
    s += op.deg ? G('rotate(52 290 536)', ep) : ep;
    s += lis(3, i => R(279, 628 + i * 14, 11, 9, 4, u('car'), st('#3A6A8A', 1.300))) + TR('M341 620V664', '#D8645C', 6);
    // amígdalas y trompa
    s += D('M344 292C350 286 358 290 360 296C368 294 374 302 372 310C380 314 380 326 374 330C366 318 354 304 344 292Z', '#F4A6B8', '#8A2A4A', 1.500) + E(334, 330, 11, 7, '#FFC9C0', st('#8A3A44', 1.600), 0) + E(334, 331, 6, 3.500, '#4A0E1A') + E(334, 424, 8, 14, '#F4A6B8', st('#8A2A4A', 1.500)) + lis(3, i => C(333 + i % 2 * 3, 417 + i * 6, 1.300, '#8A2A4A'));
    if (op.air) s += aire('M70 350C100 336 130 318 190 304S300 300 330 316C362 340 366 400 358 450C350 480 330 500 322 530C314 560 314 600 314 660', 7, 4.200, 6);
    return s;
  };

  // ---- curvas por puntos: Catmull-Rom con paso parejo
  const lin3 = (N, S) => (s => (i, x, y, a, b) => L(s, i, x, y, a, b))(corto(S, N));
  const cam = (p, n) => {
    const q = []; for (let i = 0; i < p.length - 1; i++) { const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c; for (let j = 0; j < 20; j++) { const t = j / 20; q.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); } } q.push(p[p.length - 1]);
    const l = [0]; for (let i = 1; i < q.length; i++) l.push(l[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
    let k = 0; return Array.from({ length: n + 1 }, (_, i) => { const m = l[l.length - 1] * i / n; while (k < l.length - 2 && l[k + 1] < m) k++; const t = (m - l[k]) / (l[k + 1] - l[k] || 1); return [q[k][0] + (q[k + 1][0] - q[k][0]) * t, q[k][1] + (q[k + 1][1] - q[k][1]) * t]; });
  };
  const pol = (p, z) => 'M' + p.map(a => f1(a[0]) + ' ' + f1(a[1])).join('L') + (z ? 'Z' : '');
  // colon: bolsas (haustras) seguidas y una tenia
  const CO = { n: ['#7E2F2A', '#D98268', '#EFA98A', '#FBD0B4'], g: ['#6E6A8A', '#8C88A8', '#A5A2BE', '#C0BDD4'] };
  const haus = (p, r, paso, t, ten) => { const c = CO[t || 'n'], n = Math.round(cam(p, 200).reduce((s, a, i, v) => i ? s + Math.hypot(a[0] - v[i - 1][0], a[1] - v[i - 1][1]) : 0, 0) / paso), q = cam(p, n), g = i => { const a = q[Math.max(0, i - 1)], b = q[Math.min(n, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; }, el = (k, f, dx) => q.map((a, i) => P(a[0] + (dx || 0), a[1] + (dx || 0), 1, E(0, 0, f1(paso * .72 * k), f1(r * k * (i % 2 ? 1 : .94)), f), g(i))).join('');
    return q.map((a, i) => P(a[0], a[1], 1, E(0, 0, f1(paso * .72 + 1.800), f1(r + 1.800), c[0]), g(i))).join('') + q.map((a, i) => P(a[0], a[1], 1, E(0, 0, f1(paso * .72), f1(r), c[1]) + E(0, 0, f1(paso * .56), f1(r * .84), c[2]) + E(-paso * .1, -r * .2, f1(paso * .34), f1(r * .5), c[3], ' fill-opacity=".75"') + (i < n ? TR(`M${f1(paso * .52)} ${f1(-r * .86)}Q${f1(paso * .34)} 0 ${f1(paso * .52)} ${f1(r * .86)}`, c[0], 1.300, ' stroke-opacity=".7"') : ''), g(i))).join('') + (ten === 0 ? '' : TR(pol(cam(p, 60)), '#FFE9DC', f1(r * .26), ' stroke-linecap="round" stroke-opacity=".9"') + TR(pol(cam(p, 60)), c[0], .8, ' stroke-opacity=".45"')); };
  TON.d = ['#8A4A10', '#E09A4A', '#F0B468', '#F8CC8C', '#FCE0B2', '#FFF2DC']; TON.y = ['#8E3550', '#E07C98', '#EE98AE', '#F6B4C4', '#FBD0DA', '#FFEAF0']; TON.i = ['#6A2F6E', '#B878C4', '#CB94D4', '#DCB0E2', '#EACBEE', '#F7E8FA']; TON.g = ['#1E5A22', '#4E9A3A', '#6EB850', '#94D070', '#BCE698', '#E2F8CC']; TON.e = ['#7A2A2A', '#CC5E58', '#DE7C72', '#EC9A8E', '#F6B8AC', '#FFDAD2']; TON.o = ['#5A5874', '#8C88A8', '#A09DBA', '#B4B1CA', '#C8C6DA', '#DEDCEA'];
  // ---- órganos del abdomen, lienzo de 400 × 460 ----------------------------------------
  const HI = 'M36 84C40 36 104 8 172 12C232 16 286 30 306 50C298 76 268 90 240 98C216 122 192 132 168 142C138 160 92 184 58 190C32 172 30 126 36 84Z';
  const ES = 'M220 0H240C240 24 243 40 250 48C258 28 288 20 308 36C338 60 338 112 322 146C304 182 262 198 226 192C212 190 204 186 194 182L196 158C212 164 230 162 239 150C250 134 247 112 238 94C226 72 220 36 220 0Z';
  const PA = 'M166 194C184 180 214 198 250 190C284 182 314 166 336 146C350 152 346 172 328 188C292 216 244 224 208 224C198 242 176 250 168 232C162 216 160 202 166 194Z';
  const DU = [[196, 170], [172, 164], [154, 180], [150, 214], [156, 248], [180, 262], [214, 258], [240, 240]];
  const CC = [[78, 384], [74, 340], [74, 290], [80, 240], [112, 236], [160, 252], [212, 256], [262, 242], [310, 208], [342, 196], [348, 236], [348, 300], [344, 352], [322, 392], [284, 384], [254, 372], [226, 392], [214, 420]];
  const fila = (y, a, b, m) => cam([[a, y], [a + (b - a) * .25, y - m], [a + (b - a) * .5, y], [a + (b - a) * .75, y + m], [b, y]], 12);
  const DL = (() => { const v = [[240, 240], [262, 256]]; for (let i = 0; i < 6; i++) { const y = 278 + i * 20, a = 118 + (i % 2) * 6, b = 308 - (i > 3 ? 14 : 0), f = fila(y, i % 2 ? a : b, i % 2 ? b : a, i % 2 ? 4 : -4); v.push(...f.filter((_, j) => j % 3 === 0)); } v.push([122, 392], [100, 372]); return v; })();
  const ORG = {
    higado: () => D(HI, u('hig'), '#4E1410', 2.200) + sm(HI, '#4E1410', 30, .08) + TR('M52 74C70 40 120 26 170 28', '#fff', 6, ' stroke-opacity=".28" stroke-linecap="round"') + TR('M214 15C206 50 204 90 206 126', '#F6D9A8', 3.500, ' stroke-linecap="round"'),
    estom: () => D(ES, u('est'), '#7A2A2A', 2.200) + sm(ES, '#7A2A2A', 22, .08) + lis(5, i => TR(`M${246 + i * 4} ${60 + i * 2}C${268 + i * 11} ${70 + i * 2} ${262 + i * 13} ${130 + i * 6} ${212 + i * 3} ${168 + i * 5}`, '#B8544E', 1.300, ' stroke-opacity=".6"')) + TR('M268 42C292 34 318 56 322 92', '#fff', 6, ' stroke-opacity=".5" stroke-linecap="round"'),
    panc: () => D(PA, u('pan'), '#8A5A10', 2) + lis(42, i => { const p = cam([[176, 212], [214, 208], [260, 200], [306, 182], [334, 162]], 13)[Math.floor(i / 3)]; return C(f1(p[0]), f1(p[1] - 9 + (i % 3) * 9), 5.500, '#FBD98A', st('#C08A2A', .9)); }) + TR(pol(cam([[180, 214], [230, 208], [290, 190], [328, 166]], 20)), '#8A5A10', 1.500),
    duod: t => tubo(pol(cam(DU, 40)), 27, t || 'd', 'round'),
    delg: (w, t1, t2) => { const q = cam(DL, 260), n = 122; return tubo(pol(q.slice(n)), w || 23, t2 || 'y', 'round') + tubo(pol(q.slice(0, n + 1)), w || 23, t1 || 'y', 'round'); },
    colon: (t, ten) => TR('M70 392C52 400 54 420 66 424', '#7E2F2A', 11, ' stroke-linecap="round"') + TR('M70 392C52 400 54 420 66 424', t === 'g' ? '#A5A2BE' : '#EFA98A', 7.500, ' stroke-linecap="round"') + haus(CC, 19, 20, t, ten) + D('M198 412C196 430 200 444 205 452H223C228 444 232 430 230 412C222 404 206 404 198 412Z', t === 'g' ? '#A5A2BE' : '#E39A80', '#7E2F2A', 1.800) + D('M203 448H225V462H203Z', '#A8443E', '#5E1A16', 1.500)
  };
  // ---- 1 Recorrido y capas
  LAM.tubodig = function (N) {
    const h = 640, l = lin3(N, ['Boca', 'Faringe', 'Esófago', 'Estómago', 'Hígado', 'Páncreas', 'I. delgado', 'I. grueso']);
    const T = 'M196 214C190 236 140 246 96 258C46 270 18 290 10 340L6 650H434L430 340C422 290 392 270 338 258C300 246 292 236 286 214Z';
    let s = noche(h, 220, 300) + D(T, '#F8CDAE', '#8A5432', 2.200) + sm(T, '#C27A4E', 40, .06) + P(98, -4, .35, cabS()) + D('M196 212H284V236H196Z', '#F8CDAE', 'none');
    s += tubo('M227 196C226 230 221 250 221 284', 13, 'e') + P(28, 268, .84, ORG.panc() + ORG.duod('y') + ORG.delg() + G('translate(0 0)', ORG.colon()) + ORG.higado() + ORG.estom() + D('M128 158C118 172 118 188 130 192C142 192 146 176 142 160Z', '#6EB850', '#1E5A22', 1.800));
    s += lis(4, i => flu('M136 150C170 146 212 150 224 172C230 210 236 250 226 284C244 330 262 350 262 396C250 424 216 428 196 418', C(0, 0, 6.500, '#E8A03A', st('#7A4A00', 1.600)), 5, i * 1.250));
    return hoja(s + l(0, 56, 118, 146, 148) + l(1, 354, 118, 226, 160) + l(2, 376, 196, 229, 214) + l(3, 376, 322, 292, 340) + l(4, 58, 300, 92, 344) + l(5, 376, 388, 306, 410) + l(6, 220, 620, 214, 560) + l(7, 376, 560, 322, 510), h, 'Recorrido del alimento');
  };
  LAM.capasdig = function (N) {
    const h = 380, Y = 196, l = lin3(N, ['Mucosa', 'Submucosa', 'Muscular', 'P. de Auerbach', 'Serosa']), a = az(17);
    const cap = (x, r, f, o, tex) => { const k = .3, d = `M${x} ${Y - r}H460V${Y + r}H${x}A${f1(r * k)} ${r} 0 0 1 ${x} ${Y - r}Z`; return D(d, f, o, 2) + clip('cp' + x, d) + en('cp' + x, tex + `<rect x="0" y="${Y - r}" width="460" height="${r * .5}" fill="#fff" fill-opacity=".16"/><rect x="0" y="${Y + r * .45}" width="460" height="${r * .6}" fill="#3A0A14" fill-opacity=".14"/>`); };
    const red = (x0, x1, r, n) => lis(n, i => { const x = x0 + (i % 3) * (x1 - x0) / 2.500 + 6, y = Y - r + 14 + Math.floor(i / 3) * 26 + (i % 2) * 9; return TR(`M${f1(x)} ${f1(y)}l${f1(20 + a() * 8)} ${f1(10 - a() * 24)}M${f1(x)} ${f1(y)}l${f1(8 - a() * 12)} 24M${f1(x)} ${f1(y)}l${f1(20)} ${f1(14)}`, '#FFC61A', 2.400, ' stroke-linecap="round"') + C(f1(x), f1(y), 4.600, '#FFD84A', st('#8A5A00', 1.200)); });
    let s = noche(h, 180, 190);
    s += cap(74, 96, '#F49A9A', '#7A2230', lis(26, i => TR(`M60 ${100 + i * 8}C140 ${96 + i * 8} 220 ${104 + i * 8} 460 ${100 + i * 8}`, '#C85A66', 1.400, ' stroke-opacity=".6"')));
    // boca del tubo con pliegues y luz
    const pz = r => lis(12, i => { const g = i * 30 * Math.PI / 180, g2 = (i + 1) * 30 * Math.PI / 180, m = (g + g2) / 2, k = .3; return `${i ? '' : `M${f1(74 + r * k)} ${Y}`}Q${f1(74 + r * k * .56 * Math.cos(m))} ${f1(Y + r * .56 * Math.sin(m))} ${f1(74 + r * k * Math.cos(g2))} ${f1(Y + r * Math.sin(g2))}`; }) + 'Z';
    s += E(74, Y, 29, 96, '#FBC4BC', st('#7A2230', 2)) + `<path d="${pz(78)}" fill="#5A0E1C" stroke="#C85A66" stroke-width="4"><animate attributeName="d" values="${pz(78)};${pz(58)};${pz(78)}" dur="5s" repeatCount="indefinite"/></path>`;
    s += cap(146, 114, '#FCE3C0', '#A8703A', lis(5, i => TR(`M120 ${110 + i * 42}C190 ${92 + i * 42} 230 ${130 + i * 42} 300 ${108 + i * 42}`, i % 2 ? '#3A56B4' : '#C8202E', 4.500, ' stroke-linecap="round"')) + red(126, 176, 114, 24));
    s += cap(214, 132, '#D8645C', '#6E1E1E', lis(26, i => TR(`M${200 + i * 7} ${Y - 134}A40 134 0 0 0 ${200 + i * 7} ${Y + 134}`, i % 2 ? '#F0988A' : '#A83A38', 2.200)) + red(212, 246, 132, 27));
    s += cap(294, 150, '#E07A6C', '#6E1E1E', lis(38, i => TR(`M240 ${46 + i * 8}H460`, i % 2 ? '#F6B0A2' : '#B04A42', 2.200)));
    s += cap(368, 160, '#DCE8F4', '#5A7A9A', lis(30, i => TR(`M${330 + (i * 37) % 130} ${40 + i * 11}q14 6 28 0`, '#A8C2DA', 1.600)) + TR('M330 90C380 110 400 80 460 100M340 280C390 300 410 270 460 290', '#C8202E', 3));
    return hoja(s + l(0, 58, 350, 100, 268) + l(1, 118, 32, 166, 104) + l(2, 330, 24, 318, 78) + l(3, 208, 356, 262, 288) + l(4, 384, 356, 402, 312), h, 'Capas del tubo digestivo');
  };

  // ---- 2 Boca, dientes y lengua
  LAM.boca = function (N) {
    const h = 420, l = lin3(N, ['Labios', 'P. duro', 'P. blando', 'Úvula', 'Amígdala', 'Istmo', 'Lengua']);
    const LE = 'M220 40C250 24 288 30 324 62C372 106 396 160 396 214C396 298 330 384 220 390C110 384 44 298 44 214C44 160 68 106 116 62C152 30 190 24 220 40Z', LI2 = 'M220 74C252 60 292 72 320 104C348 138 360 176 358 214C352 288 300 350 220 354C140 350 88 288 82 214C80 176 92 138 120 104C148 72 188 60 220 74Z';
    const di = (x, y, w, hh, g, c) => P(x, y, 1, D(`M${-w / 2} 0C${-w / 2 - 1} ${hh * .7} ${-w * .4} ${hh} 0 ${hh}C${w * .4} ${hh} ${w / 2 + 1} ${hh * .7} ${w / 2} 0Z`, '#FFFDF4', '#A8A08A', 1.400) + TR(`M${-w * .25} ${hh * .2}V${hh * .7}`, '#fff', 2.500), g);
    let s = R(0, 0, 440, h, 0, '#F4C4A0') + sm('M0 0H440V420H0Z', '#C27A4E', 60, .05) + D(LE, u('lab'), '#8A2A34', 2.500) + sm(LE, '#8A2A34', 26, .07) + lis(26, i => { const g = i * 13.800 * Math.PI / 180; return TR(`M${f1(220 + 152 * Math.cos(g))} ${f1(212 + 156 * Math.sin(g))}L${f1(220 + 166 * Math.cos(g))} ${f1(212 + 170 * Math.sin(g))}`, '#B0444E', 1.300, ' stroke-opacity=".5" stroke-linecap="round"'); }) + D(LI2, '#8E2A38', '#5A0E1C', 2) + clip('bo', LI2);
    let b = D('M82 214C80 120 150 64 220 66C290 64 360 120 358 214C330 160 280 150 220 150C160 150 110 160 82 214Z', '#F8B4A8', '#B0545A', 1.500) + TR('M220 82V148', '#D87A7A', 2.500) + lis(4, i => TR(`M212 ${98 + i * 13}Q${176 - i * 5} ${92 + i * 13} ${146 - i * 4} ${112 + i * 14}M228 ${98 + i * 13}Q${264 + i * 5} ${92 + i * 13} ${294 + i * 4} ${112 + i * 14}`, '#E08A86', 2.200, ' stroke-linecap="round"'));
    b += D('M96 196C130 156 176 148 220 148C264 148 310 156 344 196C330 220 300 214 280 208C258 200 238 200 220 200C202 200 182 200 160 208C140 214 110 220 96 196Z', '#EC8A86', '#A8404A', 1.600);
    b += D('M160 206C182 198 202 198 220 200C238 198 258 198 280 206C296 236 294 276 284 300H156C146 276 144 236 160 206Z', '#4A0A18', '#2E0410', 2) + D('M150 208C136 236 134 276 146 306L166 300C154 270 156 236 168 210Z', '#E07A7A', '#8E2A38', 1.500) + D('M290 208C304 236 306 276 294 306L274 300C286 270 284 236 272 210Z', '#E07A7A', '#8E2A38', 1.500) + E(166, 252, 13, 24, '#F9A6B6', st('#A8304E', 1.800)) + E(274, 252, 13, 24, '#F9A6B6', st('#A8304E', 1.800)) + lis(10, i => C(i < 5 ? 163 + i % 2 * 6 : 271 + i % 2 * 6, 236 + (i % 5) * 8, 1.800, '#A8304E'));
    b += `<g>${D('M208 198C208 214 210 226 214 234C218 240 222 240 226 234C230 226 232 214 232 198Z', '#F07A80', '#A8303E', 1.800)}<animateTransform attributeName="transform" type="rotate" values="-3 220 198;3 220 198;-3 220 198" dur="3s" repeatCount="indefinite"/></g>`;
    b += pulsa(D('M118 300C130 262 176 250 220 254C264 250 310 262 322 300C330 340 290 372 220 374C150 372 110 340 118 300Z', u('mus'), '#8E2A38', 2) + TR('M220 262C218 300 220 330 220 362', '#A83A44', 3, ' stroke-linecap="round"') + lis(60, i => C(f1(140 + (i * 53) % 162), f1(274 + (i * 31) % 80), 1.900, '#FFC9BE', ' fill-opacity=".75"')) + TR('M140 290C156 270 184 264 204 266', '#fff', 5, ' stroke-opacity=".4" stroke-linecap="round"'), 220, 370, 1.030, 4, 1);
    const ar = [[220 - 14, 72, 26, 34, 2], [220 + 14, 72, 26, 34, -2], [180, 76, 23, 30, 8], [260, 76, 23, 30, -8], [156, 88, 22, 34, 20], [284, 88, 22, 34, -20], [136, 106, 22, 26, 36], [304, 106, 22, 26, -36], [120, 128, 23, 24, 50], [320, 128, 23, 24, -50], [106, 154, 26, 24, 62], [334, 154, 26, 24, -62]], ab = [[208, 356, 21, 28, 180], [232, 356, 21, 28, 180], [185, 353, 21, 28, 188], [255, 353, 21, 28, 172], [162, 345, 21, 30, 202], [278, 345, 21, 30, 158], [140, 331, 22, 24, 216], [300, 331, 22, 24, 144], [121, 312, 23, 22, 230], [319, 312, 23, 22, 130], [105, 288, 25, 22, 242], [335, 288, 25, 22, 118]];
    b += TR('M88 176C104 118 160 74 220 70C280 74 336 118 352 176', '#E8707A', 15) + TR('M90 262C106 324 160 356 220 358C280 356 334 324 350 262', '#E8707A', 15) + ar.map(q => di(...q)).join('') + ab.map(q => di(...q)).join('');
    s += en('bo', b) + TR('M92 116C116 78 150 54 186 48', '#fff', 6, ' stroke-opacity=".45" stroke-linecap="round"');
    return hoja(s + l(0, 50, 384, 92, 336) + l(1, 70, 34, 184, 120) + l(2, 380, 60, 266, 180) + l(3, 384, 200, 224, 224) + l(4, 54, 246, 160, 256) + l(5, 388, 268, 240, 244) + l(6, 372, 388, 262, 320), h, 'Boca abierta');
  };
  LAM.diente = function (N) {
    const h = 460, l = lin3(N, ['Esmalte', 'Dentina', 'Pulpa', 'Encía', 'Cemento', 'Ligamento']), a = az(5);
    const DT = 'M128 96C122 50 150 34 178 48C196 58 206 62 220 58C236 62 246 58 264 48C292 34 318 50 312 96C308 140 304 160 300 190C300 250 294 330 274 406C268 424 256 420 254 402C250 340 244 288 220 268C196 288 190 340 186 402C184 420 172 424 166 406C146 330 140 250 140 190C136 160 132 140 128 96Z';
    const PU = 'M168 126C168 104 184 98 194 112C204 124 210 126 220 124C230 126 236 124 246 112C256 98 272 104 272 126C274 170 274 210 272 250C268 310 266 360 264 404C258 360 256 300 246 262C238 234 202 234 194 262C184 300 182 360 176 404C174 360 172 310 168 250C166 210 166 170 168 126Z';
    let s = noche(h, 220, 120) + D('M-10 262C40 244 90 252 130 262H310C350 252 400 244 450 262V480H-10Z', '#EBC98E', '#8A6A34', 2) + lis(120, i => { const x = a() * 440, y = 270 + a() * 190; return x > 126 && x < 314 && y < 440 ? '' : E(f1(x), f1(y), f1(4 + a() * 7), f1(3 + a() * 4), '#F9E6BE', st('#C09A58', 1)); });
    s += D('M-10 222C40 188 96 176 138 190C142 210 142 240 138 268C90 254 40 250 -10 268ZM450 222C400 188 344 176 302 190C298 210 298 240 302 268C350 254 400 250 450 268Z', u('enc'), '#A8404A', 2) + TR('M-6 226C40 196 92 184 132 194M446 226C400 196 348 184 308 194', '#FFD6D2', 4, ' stroke-linecap="round" stroke-opacity=".8"');
    s += `<clipPath id="dglip"><rect x="90" y="196" width="260" height="280"/></clipPath><g clip-path="url(#dglip)">${TR(DT, '#A8443E', 26) + TR(DT, '#F2A08C', 22)}</g>` + lis(34, i => { const z = i < 17, y = 206 + (i % 17) * 11, x = z ? 140 + (y - 190) * .1 : 300 - (y - 190) * .1; return TR(`M${f1(x)} ${y}l${z ? -11 : 11} -5`, '#8E2A38', 1.500); });
    s += D(DT, '#FBE3AC', '#8A6A34', 2) + clip('dt', DT) + en('dt', TR(DT, '#C9A25E', 13) + lis(50, i => { const g = (180 + i * 7.300) * Math.PI / 180; return TR(`M${f1(220 + 46 * Math.cos(g))} ${f1(130 + 30 * Math.sin(g))}L${f1(220 + 130 * Math.cos(g))} ${f1(130 + 110 * Math.sin(g))}`, '#E2BC74', 1.200); }) + R(100, 20, 240, 168, 0, 'none')) + `<clipPath id="dgcor"><path d="M100 0H340V186C320 178 312 176 302 182C270 204 170 204 138 182C126 176 120 178 100 186Z"/></clipPath><g clip-path="url(#dgcor)"><g clip-path="url(#dgdt)">${TR(DT, '#C9D8EC', 48) + TR(DT, '#FEFEFA', 36)}</g></g>` + D(DT, 'none', '#6E5426', 2.500);
    s += D(PU, u('pul'), '#A8303E', 2) + TR('M214 134C190 134 184 160 184 200C184 260 180 320 175 402M226 134C252 134 258 160 258 200C258 260 260 320 265 402', '#C8202E', 4, ' stroke-linecap="round"') + TR('M206 146C196 160 194 190 192 220M234 146C246 160 248 190 248 220C254 270 260 330 264 402M192 220C184 270 180 330 177 402', '#3A56B4', 3, ' stroke-linecap="round"') + TR('M220 140C216 170 214 200 204 226C190 270 182 330 176 402M220 140C224 170 226 200 236 226C250 270 258 330 264 402M220 170L200 160M220 170L240 158', '#FFD23A', 2.600, ' stroke-linecap="round"') + TR('M176 400C178 430 200 446 230 448H450M264 400C264 430 280 436 300 436H450', '#8A5A00', 6) + TR('M176 400C178 430 200 446 230 448H450M264 400C264 430 280 436 300 436H450', '#FFD23A', 4);
    s += lis(3, i => flu('M220 140C216 170 214 200 204 226C190 270 182 330 176 402C178 430 200 446 230 448H450', C(0, 0, 5, '#fff', st('#FFB400', 2.500)), 3, i));
    return hoja(s + l(0, 62, 44, 152, 74) + l(1, 382, 176, 281, 204) + l(2, 378, 116, 240, 150) + l(3, 58, 164, 84, 206) + l(4, 60, 398, 156, 348) + l(5, 378, 318, 302, 300), h, 'Corte de un diente');
  };
  LAM.dentadura = function (N) {
    const h = 430, l = lin3(N, ['Incisivos', 'Caninos', 'Premolares', 'Molares']), T = ['m', 'm', 'm', 'p', 'p', 'c', 'i', 'i'], K = { i: ['#BFE6FF', '#1F6FA8', 27, 15], c: ['#FFD9A0', '#A85A00', 23, 20], p: ['#D6F09A', '#4A7A1A', 27, 23], m: ['#F6C0E0', '#9A2A6A', 37, 34] }, W = T.map(t => K[t][2]);
    const arco = (y0, sg) => { const p = cam([[92, y0], [98, y0 - sg * 70], [134, y0 - sg * 128], [220, y0 - sg * 158], [306, y0 - sg * 128], [342, y0 - sg * 70], [348, y0]], 400), tot = 2 * W.reduce((a, b) => a + b, 0); let m = 0, o = TR(pol(p), '#A8404A', 54, ' stroke-linecap="round"') + TR(pol(p), '#F09A9A', 50, ' stroke-linecap="round"') + TR(pol(p), '#FBC0BC', 40, ' stroke-linecap="round" stroke-opacity=".5"');
      T.concat(T.slice().reverse()).forEach((t, i) => { const k = K[t], c = m + k[2] / 2, j = Math.round(c / tot * 400), a = p[Math.max(0, j - 3)], b = p[Math.min(400, j + 3)], g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, x = p[j]; m += k[2]; const w = k[2] * .47 * 1.050, v = k[3] * .5;
        o += P(x[0], x[1], 1, D(t === 'i' ? `M${-w} ${-v * .6}C${-w * .5} ${-v} ${w * .5} ${-v} ${w} ${-v * .6}C${w} ${v * .7} ${w * .6} ${v} 0 ${v}C${-w * .6} ${v} ${-w} ${v * .7} ${-w} ${-v * .6}Z` : t === 'c' ? `M${-w} 0C${-w} ${-v} 0 ${-v * 1.200} 0 ${-v * 1.200}S${w} ${-v} ${w} 0S${w * .6} ${v} 0 ${v}S${-w} ${v} ${-w} 0Z` : `M${-w} ${-v * .6}Q${-w} ${-v} ${-w * .5} ${-v}Q0 ${-v * .8} ${w * .5} ${-v}Q${w} ${-v} ${w} ${-v * .5}Q${w * .86} 0 ${w} ${v * .5}Q${w} ${v} ${w * .5} ${v}Q0 ${v * .8} ${-w * .5} ${v}Q${-w} ${v} ${-w} ${v * .5}Q${-w * .86} 0 ${-w} ${-v * .6}Z`, k[0], k[1], 1.800) + (t === 'm' ? TR(`M${-w * .6} 0Q0 -4 ${w * .6} 0M0 ${-v * .6}Q3 0 0 ${v * .6}`, k[1], 1.600, ' stroke-linecap="round"') + [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(q => C(q[0] * w * .48, q[1] * v * .48, 3.600, '#fff', ' fill-opacity=".85"')).join('') : t === 'p' ? TR(`M${-w * .5} 0H${w * .5}`, k[1], 1.500, ' stroke-linecap="round"') + C(0, -v * .5, 3.200, '#fff', ' fill-opacity=".85"') + C(0, v * .5, 3.200, '#fff', ' fill-opacity=".85"') : TR(`M${-w * .5} ${-v * .1}H${w * .5}`, '#fff', 3, ' stroke-linecap="round" stroke-opacity=".9"')), g); }); return o; };
    let s = noche(h, 220, 215) + arco(196, 1) + arco(236, -1) + eti(220, 104, 'arriba', '#fff', 14) + eti(220, 330, 'abajo', '#fff', 14) + eti(220, 216, '32 dientes', '#FFF3C4', 16);
    return hoja(s + l(0, 378, 20, 240, 38) + l(1, 376, 66, 290, 60) + l(2, 60, 60, 122, 88) + l(3, 220, 160, 118, 160), h, 'Tipos de dientes');
  };
  LAM.lengua = function (N) {
    const h = 470, l = lin3(N, ['Caliciformes', 'Foliadas', 'Fungiformes', 'Filiformes']), a = az(11);
    const LG = 'M116 96C96 130 92 190 96 250C100 340 140 430 220 440C300 430 340 340 344 250C348 190 344 130 324 96C290 70 150 70 116 96Z';
    let s = noche(h, 220, 240) + D('M60 0H380C376 60 356 100 324 110H116C84 100 64 60 60 0Z', '#C8505C', '#6E1420', 2) + D('M176 34C180 4 260 4 264 34C270 66 244 78 220 78S170 66 176 34Z', '#FFE08A', '#8A5A10', 2.200) + TR('M190 34C196 20 214 14 230 16', '#fff', 4, ' stroke-linecap="round" stroke-opacity=".7"') + E(96, 70, 19, 34, '#F9A6B6', st('#A8304E', 2)) + E(344, 70, 19, 34, '#F9A6B6', st('#A8304E', 2)) + lis(12, i => C(i < 6 ? 91 + i % 2 * 9 : 339 + i % 2 * 9, 50 + (i % 6) * 8, 2.200, '#A8304E'));
    s += D(LG, u('mus'), '#7A1E2A', 2.500) + clip('lg', LG) + en('lg', lis(18, i => E(f1(134 + (i % 9) * 21 + a() * 6), f1(96 + Math.floor(i / 9) * 20 + a() * 6), 11, 9, '#F0908E', st('#A8404A', 1.400)) ) + lis(520, i => { const x = 100 + a() * 240, y = 150 + a() * 286; return y < 168 + 42 - Math.abs(x - 220) * .55 + 8 ? '' : TR(`M${f1(x)} ${f1(y)}l0 -5`, '#FFD9D2', 1.900, ' stroke-linecap="round" stroke-opacity=".8"'); }) + TR('M220 216V420', '#A83A44', 3.500, ' stroke-linecap="round" stroke-opacity=".7"')) + sm(LG, '#7A1E2A', 26, .07);
    const cal = lis(9, i => { const x = 220 + (i - 4) * 23, y = 200 - Math.abs(i - 4) * 14; return P(x, y, 1, C(0, 0, 11.500, '#8E2A38') + C(0, 0, 8, '#FFC4B4', st('#8E2A38', 1)) + C(-2, -2, 3, '#fff', ' fill-opacity=".8"')); });
    s += cal + lis(2, z => lis(6, i => D(`M${z ? 340 - i * .5 : 100 + i * .5} ${196 + i * 10}q${z ? -20 : 20} 2 ${z ? -24 : 24} 0q${z ? -2 : 2} 6 0 6q${z ? 10 : -10} 2 ${z ? 24 : -24} 0Z`, '#FFB0A6', '#A8304E', 1.300))) + lis(26, i => { const g = i * 2.400, r = 26 + i * 3.300; return `<g>${P(220 + Math.cos(g) * r * .92, 324 + Math.sin(g) * r, 1, C(0, 0, 5.200, '#E8303E', st('#7A0A1C', 1)) + C(-1.500, -1.500, 1.700, '#fff', ' fill-opacity=".8"'))}<animate attributeName="opacity" values="1;.45;1" dur="${2 + i % 3}s" repeatCount="indefinite"/></g>`; });
    return hoja(s + l(0, 372, 134, 288, 160) + l(1, 52, 172, 112, 214) + l(2, 382, 330, 281, 309) + l(3, 62, 410, 146, 356), h, 'Papilas de la lengua');
  };
  // ---- 3 Deglución y esófago
  const bolo = (x, y, a, b, g) => P(x, y, 1, D(`M${-a} 0C${-a} ${-b} ${-a * .3} ${-b * 1.150} ${a * .2} ${-b}C${a * .9} ${-b * .9} ${a * 1.050} ${-b * .2} ${a} ${b * .3}C${a * .8} ${b} ${-a * .2} ${b * 1.100} ${-a * .6} ${b * .8}C${-a} ${b * .6} ${-a} ${b * .3} ${-a} 0Z`, '#E8A03A', '#7A4A00', 2) + C(-a * .3, -b * .3, a * .16, '#B8701A') + C(a * .3, b * .2, a * .14, '#B8701A') + E(-a * .2, -b * .6, a * .4, b * .16, '#FFE0A0'), g || 0);
  LAM.deglucion = function (N, _h, k) {
    const w = 300, h = 300; let s;
    if (k < 2) {
      const ruta = k ? 'M336 404C352 430 362 470 366 510C370 550 370 610 370 670' : 'M176 384C210 372 262 370 300 384C318 392 332 402 338 414';
      s = noche(700, 300, 300).replace(/440/g, '700') + cabS({ deg: k }) + (k ? '' : TR('M160 424C176 400 210 386 250 384C290 384 316 400 326 432', '#FFE0D8', 5, ' stroke-linecap="round"')) + `<g><g>${bolo(0, 0, k ? 17 : 20, k ? 24 : 14)}</g><animateMotion path="${ruta}" dur="3s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .6 1"/></g>`;
      s = `<g transform="translate(-58 -178) scale(.68)">${s}</g>`;
      s += k ? eti(92, 24, 'nariz cerrada', '#fff', 15) + TR('M132 36L176 58', '#fff', 2.200) + eti(66, 278, 'laringe tapada', '#fff', 15) + TR('M112 266L148 206', '#fff', 2.200) : eti(150, 24, 'la lengua empuja', '#fff', 15) + fle(92, 128, 150, 112, '#FFD23A', 5);
    } else {
      const pa = q => { const y = q; return `M118 -10V${y - 44}C118 ${y - 24} 132 ${y - 26} 132 ${y - 12}C132 ${y + 2} 104 ${y + 4} 104 ${y + 28}C104 ${y + 52} 118 ${y + 56} 118 ${y + 76}V240C116 258 106 262 90 276L210 276C194 262 184 258 182 240V${y + 76}C182 ${y + 56} 196 ${y + 52} 196 ${y + 28}C196 ${y + 4} 168 ${y + 2} 168 ${y - 12}C168 ${y - 26} 182 ${y - 24} 182 ${y - 44}V-10Z`; }, V = [30, 90, 150].map(pa).join(';');
      s = fonC(w, h, 150, 130) + D('M60 310C66 270 100 262 120 258H180C230 250 280 262 300 310Z', u('est'), '#7A2A2A', 2.200) + `<path d="${pa(30)}" fill="#EC9A8E" stroke="#7A2A2A" stroke-width="16" stroke-linejoin="round"><animate attributeName="d" values="${V}" dur="3s" repeatCount="indefinite"/></path><path d="${pa(30)}" fill="#8E2A38" stroke="#FFC4B8" stroke-width="7" stroke-linejoin="round"><animate attributeName="d" values="${V}" dur="3s" repeatCount="indefinite"/></path><g><g>${bolo(150, 28, 34, 25)}${fle(74, -14, 116, -14, '#FFD23A', 5)}${fle(226, -14, 184, -14, '#FFD23A', 5)}</g><animateTransform attributeName="transform" type="translate" values="0 30;0 90;0 150" dur="3s" repeatCount="indefinite"/></g>`;
      s += eti(48, 130, 'esófago', '#fff', 15) + eti(238, 280, 'estómago', '#fff', 15);
    }
    return cel(s, N[k], w, h, '#1E2A5A');
  };
  LAM.deglucion.rejilla = 3;
  LAM.esofago = function (N) {
    const h = 560, l = lin3(N, ['Esf. superior', 'Tráquea', 'Aorta', 'Diafragma', 'Esf. inferior']);
    const X = y => 224 + 14 * Math.sin((y - 60) / 170) + (y > 380 ? (y - 380) * .1 : 0), Q = Array.from({ length: 44 }, (_, i) => [X(26 + i * 10), 26 + i * 10]), eje = pol(Q);
    let s = noche(h, 220, 240);
    // vértebras detrás
    s += `<g opacity=".34">${lis(9, i => D(`M190 ${20 + i * 44}Q224 ${26 + i * 44} 258 ${20 + i * 44}Q252 ${36 + i * 44} 258 ${54 + i * 44}Q224 ${48 + i * 44} 190 ${54 + i * 44}Q196 ${36 + i * 44} 190 ${20 + i * 44}Z`, '#F4E2B8', '#8A6A34', 1.500))}</g>`;
    s += tubo('M286 216V392C284 440 270 500 262 570', 34, 'r') + D('M258 440C258 462 264 472 272 466C302 440 362 450 386 490C402 530 392 580 382 610H176C178 560 196 524 214 504C224 490 226 466 226 440Z', u('est'), '#7A2A2A', 2.400) + TR('M292 476C322 464 358 480 368 516', '#fff', 7, ' stroke-opacity=".5" stroke-linecap="round"') + tubo(eje, 40, 'e');
    s += clip('eso', `M${Q.slice(6).map(p => f1(p[0] - 11) + ' ' + p[1]).join('L')}L${Q.slice(6).reverse().map(p => f1(p[0] + 11) + ' ' + p[1]).join('L')}Z`) + D(`M${Q.slice(6).map(p => f1(p[0] - 11) + ' ' + p[1]).join('L')}L${Q.slice(6).reverse().map(p => f1(p[0] + 11) + ' ' + p[1]).join('L')}Z`, '#7E1E2E', '#FFD0C4', 3) + lis(3, i => TR(pol(Q.slice(6).map(p => [p[0] - 5 + i * 5, p[1]])), '#C8606A', 1.600));
    // esfínteres
    const esf = (y, t) => { const x = X(y); return `<g>${lis(4, i => TR(`M${f1(x - 23)} ${y - 9 + i * 6}Q${f1(x)} ${y - 3 + i * 6} ${f1(x + 23)} ${y - 9 + i * 6}`, i % 2 ? '#F0988A' : '#8E1E2A', 6, ' stroke-linecap="round"'))}<animateTransform attributeName="transform" type="translate" values="0 0;0 2;0 0" dur="${t}s" repeatCount="indefinite"/></g>`; };
    // diafragma con su hiato
    s += D('M-10 452C60 388 150 384 206 398C202 410 202 418 206 430C150 412 60 424 -10 486ZM450 452C400 392 320 382 254 396C260 410 260 420 256 430C320 412 400 428 450 486Z', u('mus'), '#6E1E1E', 2.200) + lis(7, i => TR(`M${10 + i * 28} ${446 - i * 5}L${20 + i * 28} ${424 - i * 4}M${430 - i * 25} ${442 - i * 4}L${422 - i * 25} ${422 - i * 4}`, '#FFC4B4', 1.800, ' stroke-opacity=".7"'));
    // bolo que baja y ensancha el tubo
    s += lis(2, i => flu(pol(Q.slice(5)), E(0, 0, 25, 24, '#EC9A8E', st('#7A2A2A', 2.200)) + E(0, 0, 18, 19, '#8E2A38') + bolo(0, 0, 15, 15), 6, i * 3)) + esf(78, 3) + esf(446, 3);
    // tráquea abierta hacia adelante, bronquios y cayado
    s += tubo('M178 60V196', 34, 'b') + lis(13, i => TR(`M162 ${64 + i * 10.500}Q178 ${70 + i * 10.500} 194 ${64 + i * 10.500}`, '#5E86A0', 6.400, ' stroke-linecap="round"') + TR(`M162 ${64 + i * 10.500}Q178 ${70 + i * 10.500} 194 ${64 + i * 10.500}`, '#D2E8F4', 4.400, ' stroke-linecap="round"')) + tubo('M172 190C160 214 140 230 112 244', 23, 'b') + tubo('M184 190C200 212 236 226 262 240', 21, 'b') + lis(5, i => P(165 - i * 11, 208 + i * 8, 1, TR('M0 -10Q4 0 0 10', '#D2E8F4', 4, ' stroke-linecap="round"'), 148) + P(196 + i * 13, 206 + i * 7, 1, TR('M0 -9Q-4 0 0 9', '#D2E8F4', 4, ' stroke-linecap="round"'), 28));
    s += tubo('M150 300C142 240 160 164 220 158C268 154 286 186 286 236', 36, 'r') + boca(150, 300, 18, 7, 'r');
    return hoja(s + l(0, 376, 52, 246, 76) + l(1, 66, 96, 166, 116) + l(2, 380, 176, 282, 190) + l(3, 66, 372, 92, 416) + l(4, 384, 500, 258, 448), h, 'Esófago');
  };

  // ---- 4 Estómago
  LAM.estomago = function (N) {
    const h = 440, l = lin3(N, ['Cardias', 'Fundus', 'Cuerpo', 'Antro', 'Píloro', 'C. mayor', 'C. menor', 'Oblicua']), n = 60;
    const A = cam([[184, 84], [190, 130], [194, 176], [184, 216], [158, 240], [120, 246], [96, 244]], n), B = cam([[218, 84], [240, 48], [296, 34], [350, 74], [364, 150], [346, 236], [286, 310], [204, 330], [140, 312], [98, 288]], n);
    const pt = (t, q) => { const i = Math.min(n, Math.max(0, t * n)), a = Math.floor(i), f = i - a, b = Math.min(n, a + 1), m = v => [v[a][0] + (v[b][0] - v[a][0]) * f, v[a][1] + (v[b][1] - v[a][1]) * f], x = m(A), y = m(B); return [x[0] + (y[0] - x[0]) * q, x[1] + (y[1] - x[1]) * q]; };
    const lar = (q, a, b) => pol(Array.from({ length: 25 }, (_, i) => pt(a + (b - a) * i / 24, q))), cru = (t, a, b, d) => pol(Array.from({ length: 13 }, (_, i) => pt(t + (d || 0) * (i / 12 - .5), a + (b - a) * i / 12)));
    const vent = (a, b, q0, q1) => { const z = []; for (let i = 0; i <= 20; i++) z.push(pt(a + (b - a) * i / 20, q0 + .025 * Math.sin(i * 1.900))); for (let i = 0; i <= 10; i++) z.push(pt(b + .012 * Math.sin(i * 2), q0 + (q1 - q0) * i / 10)); for (let i = 20; i >= 0; i--) z.push(pt(a + (b - a) * i / 20, q1 + .025 * Math.sin(i * 2.300))); for (let i = 10; i >= 0; i--) z.push(pt(a + .012 * Math.sin(i * 2), q0 + (q1 - q0) * i / 10)); return pol(z, 1); };
    const S = pol(A) + 'L' + pol(B.slice().reverse()).slice(1) + 'Z';
    let s = tubo('M201 -10V92', 36, 'e') + lis(5, i => TR(`M${190 + i * 5.500} -4V80`, '#A83A38', 1.400, ' stroke-opacity=".6"')) + tubo('M104 266C76 262 48 272 44 306C42 350 48 400 56 450', 46, 'd') + D(S, u('est'), '#6E1E1E', 2.600) + clip('es', S);
    let f = lis(24, i => TR(lar((i + .5) / 24, 0, 1), i % 2 ? '#FFD0C4' : '#C0564E', 2.200, ' stroke-opacity=".75"'));
    const V1 = vent(.2, .56, .16, 1.100), V2 = vent(.28, .48, .3, .86), V3 = vent(.64, .9, .16, .86);
    f += clip('v1', V1) + clip('v2', V2) + clip('v3', V3) + D(V1, '#D8645C', '#FFE9DC', 6) + en('v1', lis(30, i => TR(cru(.19 + i * .0128, 0, 1.100), i % 2 ? '#F6A89A' : '#A83A38', 2.800)));
    f += D(V2, '#C8504A', '#FFE9DC', 6) + en('v2', lis(34, i => TR(cru(.08 + i * .019, .1, 1, .34), i % 2 ? '#FFC4B4' : '#8E2A30', 3)));
    f += D(V3, '#F6A4A0', '#FFE9DC', 6) + en('v3', lis(7, i => TR(pol(Array.from({ length: 25 }, (_, j) => pt(.62 + .3 * j / 24, .1 + i * .13 + .03 * Math.sin(j * .9 + i)))), '#A8404A', 8, ' stroke-linecap="round"') + TR(pol(Array.from({ length: 25 }, (_, j) => pt(.62 + .3 * j / 24, .085 + i * .13 + .03 * Math.sin(j * .9 + i)))), '#FFD2CC', 4.500, ' stroke-linecap="round"')));
    s += pulsa(en('es', f) + sm(S, '#6E1E1E', 24, .07) + D(S, 'none', '#6E1E1E', 2.600) + TR('M262 58C300 48 334 76 342 116', '#fff', 7, ' stroke-opacity=".5" stroke-linecap="round"'), 200, 170, 1.018, 4);
    s += lis(3, i => TR(`M${108 - i * 7} ${240 + i}Q${100 - i * 7} 266 ${108 - i * 7} 292`, i % 2 ? '#F6A89A' : '#8E1E2A', 7, ' stroke-linecap="round"'));
    s += lis(3, i => flu('M250 200C246 250 200 290 150 280C110 268 70 262 48 300V440', C(0, 0, 7, '#D8C04A', st('#6A5A0A', 1.600)), 5, i * 1.700));
    return hoja(noche(h, 220, 180) + s + l(0, 78, 60, 196, 88) + l(1, 368, 24, 300, 58) + l(2, 384, 330, 300, 250) + l(3, 176, 414, 170, 304) + l(4, 48, 226, 100, 262) + l(5, 386, 90, 360, 118) + l(6, 76, 150, 192, 176) + l(7, 386, 200, 288, 160), h, 'Estómago por capas');
  };
  LAM.glandgas = function (N) {
    const h = 560, l = lin3(N, ['Mucosa', 'Parietal', 'Principal', 'Célula ECL', 'Célula G']);
    const K = { m: ['#BFE0FF', '#2A6AA8'], p: ['#FFB0B8', '#A8203A'], c: ['#CDB8F4', '#4A2A9A'], e: ['#FFE07A', '#8A6A00'], g: ['#8EE0B0', '#0E6A3A'] };
    const luz = y => y < 90 ? 46 - y * .28 : y < 420 ? 15 : 15 * Math.sqrt(Math.max(0, 1 - ((y - 420) / 60) ** 2));
    let s = R(0, 0, 440, h, 0, '#FBD9CC') + lis(60, i => TR(`M${(i * 71) % 440} ${70 + (i * 43) % 480}q10 -5 20 0`, '#EBAE9A', 1.500, ' stroke-linecap="round"')) + lis(9, i => nuc(20 + (i * 97) % 400, 90 + (i * 131) % 440, 7, 3.500, i * 40));
    s += tubo('M34 580V60C34 40 60 36 76 44', 10, 'r') + tubo('M406 580V60C406 40 380 36 364 44', 10, 'a');
    const cel1 = (x, y, z, t, w, hh, x0) => { const k = K[t]; let q = t === 'p' ? D(`M0 0C${w * .3} ${-hh * .62} ${w} ${-hh * .7} ${w} 0C${w} ${hh * .7} ${w * .3} ${hh * .62} 0 0Z`, k[0], k[1], 1.800) + D(`M2 0C${w * .3} -7 ${w * .4} -12 ${w * .5} -10M2 0C${w * .3} 7 ${w * .4} 12 ${w * .5} 10`, 'none', '#fff', 3) + nuc(w * .68, 0, 7.500, 7.500) : D(`M0 ${-hh / 2 + 3}Q0 ${-hh / 2} 4 ${-hh / 2}H${w - 4}Q${w} ${-hh / 2} ${w} ${-hh / 2 + 4}V${hh / 2 - 4}Q${w} ${hh / 2} ${w - 4} ${hh / 2}H4Q0 ${hh / 2} 0 ${hh / 2 - 3}Z`, k[0], k[1], 1.500) + nuc(w * .74, 0, 7, t === 'm' ? 5 : 6) + lis(t === 'e' || t === 'g' ? 8 : 7, i => C(f1((t === 'e' || t === 'g' ? w * .82 : 6) + (i % 3) * 6 * (t === 'e' || t === 'g' ? .7 : 1)), f1(-hh * .28 + (i % 4) * hh * .19), 2.400, { m: '#fff', c: '#6A3AC8', e: '#B8860A', g: '#0E8A4A' }[t], st(k[1], .5))); return `<g transform="translate(${f1(x)} ${f1(y)})${z < 0 ? ' scale(-1 1)' : ''}">${q}</g>`; };
    const seq = [['m', 52], ['m', 74], ['m', 96], ['m', 118], ['m', 140], ['p', 168], ['p', 204], ['c', 236], ['p', 266], ['c', 298], ['e', 322], ['c', 346], ['c', 370], ['p', 398]];
    // superficie
    s += lis(7, i => [0, 1].map(z => `<g transform="translate(${z ? 296 + i * 21 : 144 - i * 21} 34) rotate(90)">${cel1(0, 0, 1, 'm', 36, 20)}</g>`).join(''));
    s += D('M172 -10V30C182 60 204 90 205 130V420C206 460 210 478 220 480C230 478 234 460 235 420V130C236 90 258 60 268 30V-10Z', '#FFF7D6', '#C8A85A', 1.500);
    s += seq.map(([t, y], i) => [-1, 1].map(z => { const T = i === 10 && z > 0 ? 'c' : i === 7 && z > 0 ? 'p' : t; return cel1(220 + z * luz(y), y, z, T, T === 'p' ? 62 : 50, T === 'p' ? 42 : T === 'm' ? 21 : 25); }).join('')).join('') + lis(5, i => { const g = (20 + i * 35) * Math.PI / 180, t = 'c'; return `<g transform="translate(${f1(220 + 15 * Math.cos(g))} ${f1(424 + 40 * Math.sin(g))}) rotate(${20 + i * 35})">${cel1(0, 0, 1, t, 46, 28)}</g>`; });
    // moco y ácido que suben
    s += D('M-10 -10H450V14C400 24 360 8 310 18C270 26 240 40 220 36C200 40 170 26 130 18C80 8 40 24 -10 14Z', '#CFF0B8', '#6A9A3A', 1.500, ' fill-opacity=".9"') + lis(4, i => flu(`M${220 + (i % 2 ? 40 : -40)} ${204 + i * 40}C220 ${200 + i * 40} 220 180 220 -4`, C(0, 0, 9, '#FFF06A', st('#8A7A00', 1.200)) + txt(0, 3, 'H⁺', 9, '#3A3000', 800), 4, i)) + lis(4, i => flu(`M${220 + (i % 2 ? 26 : -26)} ${300 + i * 30}C220 ${296 + i * 30} 220 200 220 60`, P(0, 0, 1, D('M-7 0A7 7 0 1 1 5 5L0 0L5 -5', '#8A5AE0', '#3A1A8A', 1.200)), 5, .6 + i));
    s += `<g transform="translate(356 470)">${R(-58, -40, 126, 96, 14, '#FFF3EA', st('#C27A4E', 1.500))}${cel1(-24, 0, 1, 'g', 60, 40)}${txt(6, 44, 'en el antro', 12)}</g>`;
    return hoja(s + l(0, 78, 150, 176, 118) + l(1, 80, 220, 164, 206) + l(2, 82, 372, 172, 346) + l(3, 80, 300, 160, 322) + l(4, 356, 400, 352, 462), h, 'Glándula gástrica');
  };
  LAM.hclpar = function (N) {
    const h = 400, l = lin3(N, ['A. carbónica', 'Bomba', 'Canal Cl⁻', 'Cambiador']);
    const ion = (t, f, c, r) => C(0, 0, r || 13, f, st(c, 1.400)) + txt(0, 4, t, t.length > 3 ? 8.500 : 11, '#14233F', 800), H = ion('H⁺', '#FFF06A', '#8A7A00'), Kk = ion('K⁺', '#E6C8FF', '#6A2A9A'), Cl = ion('Cl⁻', '#B8F0C8', '#1A7A3A'), HC = E(0, 0, 21, 13, '#D6F09A', st('#4A7A1A', 1.400)) + txt(0, 4, 'HCO₃⁻', 11, '#14233F', 800);
    const CEL = 'M96 30C150 16 270 14 316 34C330 60 326 96 322 120C300 126 268 128 252 146C236 166 240 190 256 206C280 222 306 226 322 234C330 270 326 330 312 362C250 384 150 384 100 366C84 300 84 100 96 30Z';
    let s = R(0, 0, 440, h, 0, '#FBD9CC') + R(-4, -4, 62, h + 8, 0, '#F4A6A6') + lis(8, i => D(`M58 ${i * 54 - 20}C48 ${i * 54} 48 ${i * 54 + 18} 58 ${i * 54 + 34}C68 ${i * 54 + 18} 68 ${i * 54} 58 ${i * 54 - 20}Z`, '#FFD0B0', '#A8503A', 1.300) + E(58, i * 54 + 6, 3, 8, '#8A4FD0')) + corre(lis(4, i => G(`translate(24 ${i * 110 + 40}) rotate(90)`, rbc(0, 0, 1.100))), 0, 9).replace('to="0 0"', 'to="0 0"');
    s += R(312, -4, 140, h + 8, 0, '#FFF3C0') + D('M318 116C300 122 266 124 248 142C230 164 234 192 252 210C276 226 304 230 320 240H450V116Z', '#FFF3C0', 'none') + D(CEL, u('par'), '#A8203A', 2.600) + D('M322 120C300 126 268 128 252 146C236 166 240 190 256 206C280 222 306 226 322 234', 'none', '#A8203A', 4) + lis(11, i => { const p = cam([[322, 121], [286, 126], [254, 144], [243, 176], [256, 206], [286, 223], [322, 234]], 10)[i]; return TR(`M${f1(p[0])} ${f1(p[1])}l10 ${i < 4 ? 8 : i > 6 ? -8 : 0}`, '#E8707A', 6, ' stroke-linecap="round"'); });
    s += C(150, 312, 34, '#B892E8', st(NU, 2)) + C(144, 304, 12, '#8A4FD0') + lis(4, i => P([260, 226, 280, 214][i], [330, 352, 296, 300][i], 1, E(0, 0, 16, 8, '#F8A85A', st('#8A4A0A', 1.300)) + TR('M-10 0q3 -6 6 0t6 0t6 0', '#8A4A0A', 1.300), [20, -20, 40, 10][i]));
    // reacción
    s += R(110, 92, 122, 30, 15, '#fff', st('#A8203A', 1.200)) + txt(171, 112, 'CO₂ + H₂O', 14, '#1B2238', 800) + D('M171 124V146', 'none', '#1B2238', 2) + D('M165 143H177L171 153Z', '#1B2238') + P(171, 166, 1, D('M-30 0C-30 -14 -12 -18 0 -12C14 -18 32 -12 30 2C28 16 10 14 0 12C-12 16 -30 14 -30 0Z', '#7AC8F0', '#0E4A7A', 1.800)) ;
    // transportadores
    const tr = (x, y, g, c) => P(x, y, 1, D('M-16 -14C-4 -20 -4 20 -16 14C-26 8 -26 -8 -16 -14ZM16 -14C4 -20 4 20 16 14C26 8 26 -8 16 -14Z', c, '#2A3350', 1.800), g);
    s += tr(242, 176, 90, '#FF9A3A') + tr(286, 225, 0, '#5AC87A') + tr(91, 240, 90, '#B48AF0') + eti(196, 206, 'ATP', '#FFE07A', 13);
    s += lis(2, i => flu('M171 178C196 178 214 172 242 172C280 170 320 168 420 168', H, 4, i * 2)) + lis(2, i => flu('M330 188C300 190 270 184 242 182C224 182 214 190 204 196', Kk, 4, 1 + i * 2)) + lis(2, i => flu('M26 262C60 252 80 246 96 244C160 262 240 262 284 246C290 220 300 200 330 194L420 192', Cl, 5, i * 2.500)) + lis(2, i => flu('M171 178C160 200 130 222 92 234C70 240 40 244 26 300V420', HC, 5, .7 + i * 2.500));
    s += eti(30, 18, 'sangre', '#fff', 13) + eti(396, 18, 'luz', '#fff', 13) + eti(392, 150, 'HCl', '#FFD23A', 17);
    return hoja(s + l(0, 202, 246, 166, 176) + l(1, 384, 92, 246, 168) + l(2, 384, 286, 290, 232) + l(3, 76, 372, 91, 250), h, 'Secreción de HCl');
  };

  // ---- 5 y 6 Intestinos
  LAM.intdelg = function (N) {
    const h = 470, l = lin3(N, ['Duodeno', 'Á. de Treitz', 'Yeyuno', 'Íleon', 'V. ileocecal']), q = cam(DL, 260);
    let s = G('translate(22 4)', `<g opacity=".95">${ORG.colon('g', 0)}</g>` + ORG.panc() + `<g opacity=".5">${ORG.estom()}</g>` + ORG.duod('d') + tubo(pol(q.slice(110)), 23, 'i', 'round') + tubo(pol(q.slice(0, 112)), 23, 'y', 'round') + lis(26, i => { const p = q[114 + i * 5]; return C(f1(p[0]), f1(p[1] + 3), 2.800, '#fff', st('#8A3A9A', 1)); }) + C(256, 250, 8, '#C6E200', st('#1B2238', 2)) + E(98, 372, 9, 13, '#C81F6E', st('#5A0E3A', 2)));
    s += G('translate(22 4)', lis(6, i => flu(pol(cam(DU, 40)) + 'L' + pol(q).slice(1), C(0, 0, 5.500, '#E8C23A', st('#6A5A0A', 1.400)), 12, i * 2)));
    return hoja(noche(h, 220, 250) + s + l(0, 62, 170, 172, 214) + l(1, 376, 262, 280, 253) + l(2, 384, 332, 314, 306) + l(3, 376, 440, 262, 382) + l(4, 62, 448, 118, 378), h, 'Intestino delgado');
  };
  LAM.vellosidad = function (N) {
    const h = 380, l = lin3(N, ['V. conniventes', 'Vellosidades', 'Microvellosidades']);
    const ve = (x, y, k, w, hh) => P(x, y, k, D(`M${-w} 0C${-w} ${-hh * .6} ${-w * .9} ${-hh} 0 ${-hh}C${w * .9} ${-hh} ${w} ${-hh * .6} ${w} 0Z`, '#F9A8A0', '#A8404A', 1.600) + TR(`M0 0V${-hh * .75}`, '#C8E08A', w * .4, ' stroke-linecap="round"'));
    let s = noche(h, 220, 170);
    // conos de aumento
    s += D('M88 96L196 34V336L88 122Z', '#fff', 'none', 0, ' fill-opacity=".12"') + D('M262 86L330 60V320L262 112Z', '#fff', 'none', 0, ' fill-opacity=".12"');
    // 1: pared con válvulas conniventes
    const VC = 'M16 60H46C70 58 92 66 96 78C98 90 74 96 50 96C46 104 46 110 50 118C76 116 100 124 102 138C102 150 76 156 50 156C46 164 46 172 50 178C76 176 98 186 98 198C96 212 74 216 50 216C46 224 46 232 50 238C76 236 100 246 100 258C98 272 74 276 50 276C44 284 44 296 46 306H16Z';
    s += R(12, 52, 14, 262, 5, '#C8504A', st('#6E1E1E', 1.500)) + D(VC, '#F6B4AA', '#A8404A', 2) + lis(4, i => lis(9, j => P(52 + j * 5.500, 68 + i * 60 - Math.sin(j / 8 * 2.600) * 5 - 2, .16, ve(0, 0, 1, 14, 60)) + P(52 + j * 5.500, 90 + i * 60 + Math.sin(j / 8 * 2.600) * 5 + 2, .16, G('rotate(180)', ve(0, 0, 1, 14, 60)))));
    s += C(90, 108, 0, 'none');
    // 2: vellosidad con capilares y quilífero
    const VE = 'M172 340V310C188 306 196 296 196 280C194 200 192 110 200 76C206 40 254 40 260 76C268 110 266 200 264 280C264 296 272 306 288 310V340Z';
    s += D(VE, '#FFD9CC', '#8E3A4A', 2) + clip('ve', VE) + en('ve', TR('M196 316C192 200 190 110 200 76C206 40 254 40 260 76C270 110 268 200 264 316', '#8E3A4A', 38) + TR('M196 316C192 200 190 110 200 76C206 40 254 40 260 76C270 110 268 200 264 316', '#F9B0A6', 34) + lis(22, i => { const z = i < 11, y = 84 + (i % 11) * 20, x = z ? 197 : 263; return TR(`M${x - 18} ${y}H${x + 18}`, '#8E3A4A', 1.200) + nuc(z ? 205 : 255, y + 10, 4.500, 3.500) + (i % 4 === 1 ? E(z ? 200 : 260, y + 10, 7, 8, '#BFE6FF', st('#2A6AA8', 1.200)) : ''); }));
    s += TR('M230 330V96', '#4A7A1A', 13, ' stroke-linecap="round"') + TR('M230 330V96', '#D6F09A', 9.500, ' stroke-linecap="round"') + TR('M218 330V110C218 78 242 78 242 110V330', '#6E0A18', 6) + TR('M218 330V110C218 90 224 84 230 84', '#E8303E', 4.200) + TR('M230 84C238 84 242 92 242 110V330', '#4F6FCC', 4.200) + lis(5, i => TR(`M218 ${130 + i * 36}L242 ${144 + i * 36}`, '#9A4A9A', 2.600));
    s += lis(3, i => flu('M218 330V110C218 78 242 78 242 110V330', C(0, 0, 3.600, '#fff', st('#8E1022', 1.200)), 5, i * 1.700)) + lis(2, i => flu('M230 110V330', C(0, 0, 4, '#FFE07A', st('#8A6A00', 1.200)), 5, i * 2.500));
    // 3: enterocito con borde en cepillo
    s += lis(3, i => D(`M${348} ${82 + i * 80}H428Q434 ${82 + i * 80} 434 ${88 + i * 80}V${154 + i * 80}Q434 ${160 + i * 80} 428 ${160 + i * 80}H348Z`, '#F9B0A6', '#8E3A4A', 2) + nuc(410, 122 + i * 80, 13, 11) + E(372, 104 + i * 80, 10, 5, '#F8A85A', st('#8A4A0A', 1.200)) + E(376, 140 + i * 80, 10, 5, '#F8A85A', st('#8A4A0A', 1.200)) + lis(9, j => R(326, 85 + i * 80 + j * 8.200, 24, 5.600, 2.800, '#FFD9CC', st('#8E3A4A', 1.300)))) + lis(5, i => flu(`M300 ${100 + i * 50}C316 ${104 + i * 50} 336 ${106 + i * 50} 404 ${108 + i * 50}`, C(0, 0, 5.500, i % 2 ? '#8AE0A0' : '#fff', st(i % 2 ? '#1A7A3A' : '#1F6FA8', 1.400)), 3, i * .6));
    s += eti(56, 340, '×3', '#C6E200', 16) + eti(230, 358, '×10', '#7FD0FF', 16) + eti(384, 342, '×20', '#FF9AD0', 16);
    return hoja(s + l(0, 82, 20, 76, 72) + l(1, 246, 20, 230, 58) + l(2, 354, 54, 338, 96), h, 'Vellosidades');
  };
  LAM.mueveint = function (N, _h, k) {
    const w = 360, h = 170, Y = 85, n = 60, r = (x, t) => k ? 40 + 9 * Math.cos((x - t * 120) / 120 * 2 * Math.PI) - 15 * Math.exp(-Math.pow((((x - t * 120 + 600) % 120) - 60) / 16, 2)) : 38 - 21 * Math.pow(Math.abs(Math.sin((x / 60 + (t % 1 < .5 ? 0 : .5)) * Math.PI)), 6) * Math.abs(Math.cos(t * 2 * Math.PI));
    const F = [0, .125, .25, .375, .5, .625, .75, .875, 1], pa = (t, d) => 'M' + Array.from({ length: n + 1 }, (_, i) => `${f1(i * (w + 20) / n - 10)} ${f1(Y - r(i * 6.300 - 10, t) - d)}`).join('L') + 'L' + Array.from({ length: n + 1 }, (_, i) => `${f1(w + 10 - i * (w + 20) / n)} ${f1(Y + r(w + 10 - i * 6.300, t) + d)}`).join('L') + 'Z', an = (d, f, c, g) => `<path d="${pa(0, d)}" fill="${f}" stroke="${c}" stroke-width="${g}"><animate attributeName="d" values="${F.map(t => pa(t, d)).join(';')}" dur="${k ? 3 : 4}s" repeatCount="indefinite"/></path>`;
    let s = fonC(w, h, 180, 85) + an(15, '#EE98AE', '#8E3550', 2.500) + an(6, '#D8647E', '#FBD0DA', 2) + an(-1, '#8E2A48', '#FFEAF0', 2.500);
    const a = az(k ? 9 : 4);
    s += k ? lis(3, j => `<g>${lis(7, i => C(f1(-150 + j * 120 + 34 + a() * 50), f1(Y - 18 + a() * 36), f1(6 + a() * 3), i % 2 ? '#E8C23A' : '#F0A04A', st('#6A4A0A', 1.300)))}<animateTransform attributeName="transform" type="translate" from="0 0" to="120 0" dur="3s" repeatCount="indefinite"/></g>`) + `<g>${lis(7, i => C(f1(210 + 34 + a() * 50), f1(Y - 18 + a() * 36), 7, i % 2 ? '#E8C23A' : '#F0A04A', st('#6A4A0A', 1.300)))}<animateTransform attributeName="transform" type="translate" from="0 0" to="120 0" dur="3s" repeatCount="indefinite"/></g>` + fle(130, 22, 230, 22, '#FFD23A', 6)
      : lis(24, i => { const x = 12 + (i % 12) * 30, y = Y + (i < 12 ? -11 : 11), d = i % 2 ? 26 : -26; return `<g>${C(x, y, 6.500, i % 2 ? '#E8C23A' : '#F0A04A', st('#6A4A0A', 1.300))}<animateTransform attributeName="transform" type="translate" values="0 0;${d} ${i % 3 ? 6 : -6};0 0" dur="4s" repeatCount="indefinite"/></g>`; }) + fle(150, 22, 110, 22, '#FFD23A', 6) + fle(210, 22, 250, 22, '#FFD23A', 6);
    return cel(s, N[k], w, h, '#1E2A5A');
  };
  LAM.mueveint.rejilla = 2;
  LAM.grueso = function (N) {
    const h = 506, l = lin3(N, ['Apéndice', 'Ciego', 'C. ascendente', 'C. transverso', 'C. descendente', 'C. sigmoides', 'Recto', 'Ano']), q = cam(DL, 200);
    const S = [[74, 372], [70, 326], [70, 270], [76, 176], [96, 130], [142, 138], [200, 158], [258, 150], [312, 112], [352, 98], [366, 140], [366, 230], [362, 306], [340, 350], [296, 350], [258, 334], [226, 348], [214, 380]];
    let s = `<g opacity=".42">${G('translate(22 -34)', tubo(pol(q.slice(20)), 23, 'y', 'round'))}</g>` + TR('M64 386C42 394 40 422 58 432', '#7E2F2A', 15, ' stroke-linecap="round"') + TR('M64 386C42 394 40 422 58 432', '#EFA98A', 11, ' stroke-linecap="round"') + TR('M62 388C44 396 42 420 57 430', '#FBD0B4', 4, ' stroke-linecap="round"');
    s += haus(S, 27, 26) + lis(12, i => { const p = cam(S, 26)[2 + i * 2]; return P(p[0] + (i % 2 ? 22 : -22), p[1] + 14, 1, D('M-3 -6C-8 0 -7 10 0 11C7 10 8 0 3 -6Z', '#FFE07A', '#A87A14', 1.200)); });
    s += D('M190 372C186 398 194 424 204 436H226C238 424 244 396 238 372C226 360 202 360 190 372Z', '#E39A80', '#7E2F2A', 2.200) + TR('M202 376C200 398 206 418 210 432M226 376C228 398 224 418 220 432', '#FFD9C8', 3, ' stroke-linecap="round"') + D('M196 432H234L228 462H202Z', '#A8303A', '#5E1A16', 2) + lis(4, i => TR(`M${198 + i} ${437 + i * 6.500}Q215 ${442 + i * 6.500} ${232 - i} ${437 + i * 6.500}`, i % 2 ? '#F0988A' : '#6E0A18', 3.500, ' stroke-linecap="round"'));
    s += E(88, 340, 9, 13, '#C81F6E', st('#5A0E3A', 2));
    s += lis(5, i => flu(pol(cam(S, 60)) + 'L215 400L215 456', C(0, 0, 8.500 - 0, '#9A6A2A', st('#4A2A0A', 1.800)) + C(-2.500, -2.500, 2.500, '#D8AC6A'), 13, i * 2.600));
    s += lis(9, i => `<g>${P([120, 170, 250, 300, 366, 366, 330, 70, 72][i], [136, 150, 150, 118, 190, 260, 350, 220, 300][i], 1, R(-7, -3, 14, 6, 3, '#6AE08A', st('#0E5A2A', 1.300)) + TR('M7 0q4 -4 7 0', '#0E5A2A', 1.300), i * 40)}<animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 5 : -5} 4;0 0" dur="${2 + i % 3}s" repeatCount="indefinite"/></g>`);
    return hoja(noche(h, 220, 240) + s + l(0, 66, 486, 50, 424) + l(1, 136, 392, 76, 360) + l(2, 150, 236, 74, 226) + l(3, 212, 60, 214, 150) + l(4, 372, 414, 366, 268) + l(5, 330, 462, 292, 352) + l(6, 132, 438, 200, 404) + l(7, 216, 486, 215, 452), h, 'Intestino grueso');
  };
  // ---- 7 Glándulas salivales
  const racimo = (id, d, x, y, w, hh, r, c, o, f) => { const a = az(id.length * 7 + w), n = Math.ceil(w / r), m = Math.ceil(hh / r); return D(d, c[0], o, 2.400) + clip(id, d) + en(id, lis(n * m, i => { const X = x + (i % n) * r * 1.050 + (Math.floor(i / n) % 2) * r * .5 + a() * 3, Y = y + Math.floor(i / n) * r + a() * 3; return C(f1(X), f1(Y), f1(r * .6), c[1], st(o, .9)) + C(f1(X - r * .16), f1(Y - r * .18), f1(r * .28), c[2], ' fill-opacity=".85"'); })) + D(d, 'none', o, 2.400); };
  LAM.salivales = function (N) {
    const h = 420, l = lin3(N, ['Parótida', 'C. de Stenon', 'Submandibular', 'C. de Wharton', 'Sublingual']);
    let s = D(PIEL, '#F8CDAE', '#8A5432', 3) + sm(PIEL, '#C27A4E', 60, .06);
    s += D('M104 60C160 0 260 -10 340 10C470 20 560 120 544 240C540 310 510 350 496 380C470 372 462 330 466 300C470 260 440 236 410 240C390 200 396 170 380 150C300 170 180 150 124 110Z', '#3A2418', '#1E1008', 2) + lis(9, i => TR(`M${200 + i * 30} 20C${300 + i * 22} 60 ${400 + i * 12} 140 ${420 + i * 13} ${230 + i * 8}`, '#6A4630', 3, ' stroke-opacity=".6" stroke-linecap="round"'));
    s += D('M128 232C146 214 172 214 190 226C176 242 146 246 128 232Z', '#fff', '#5A3420', 2) + C(148, 229, 10, '#5A3A1E') + C(147, 228, 5, '#120A06') + C(144, 225, 2.200, '#fff') + TR('M126 230C146 210 174 210 194 226', '#2A1608', 4.500, ' stroke-linecap="round"') + TR('M124 196C146 180 176 180 200 192', '#3A2418', 9, ' stroke-linecap="round"') + TR('M92 338C104 326 118 330 120 344', '#A8643E', 3.500, ' stroke-linecap="round"') + D('M118 377C106 386 104 396 114 406C104 404 104 384 118 377Z', '#D86A6A', '#8A3038', 1.500);
    // oreja
    s += D('M404 262C420 236 462 240 466 276C468 306 446 322 440 346C434 362 412 358 410 340C408 316 392 288 404 262Z', '#F2B890', '#8A5432', 2.500) + TR('M418 272C430 256 452 262 452 282C452 302 434 308 430 328M424 292C434 288 440 296 434 306', '#A8643E', 3.500, ' stroke-linecap="round"');
    // ventana de la mejilla: dientes, lengua y mandíbula
    const V = 'M124 380C160 356 240 352 300 372C316 384 318 420 312 452C300 486 250 500 196 498C156 496 126 478 122 452C130 440 128 420 122 410C128 400 128 390 124 380Z';
    s += D(V, '#7E2030', '#5A1A2A', 3) + clip('vm', V) + en('vm', D('M110 370C170 356 260 358 330 380V398C260 384 170 380 110 394Z', '#F09A9A', '#A8404A', 1.500) + D('M150 446C166 412 214 398 256 408C300 418 322 446 318 474H150Z', u('mus'), '#7A2A2A', 2) + TR('M168 436C186 416 220 412 250 418', '#FFC9BE', 5, ' stroke-linecap="round" stroke-opacity=".6"') + D('M110 470C170 462 260 474 330 462V510H110Z', '#F09A9A', '#A8404A', 1.500));
    s += lis(8, i => { const x = 136 + i * 22, w = i < 3 ? 9 : 11; return D(`M${x - w} ${390 - i * .5}V${404 + (i < 3 ? 8 : 4)}Q${x} ${414 + (i < 3 ? 8 : 3)} ${x + w} ${404 + (i < 3 ? 8 : 4)}V${390 - i * .5}Z`, '#FFFDF4', '#A8A08A', 1.500); });
    const MA = 'M130 470C126 500 142 522 176 522C250 530 330 512 372 470C392 440 398 400 402 360L374 352C368 390 356 424 332 446C290 480 200 492 130 470Z';
    s += D(MA, u('hue'), '#8A6A34', 2.200) + lis(8, i => D(`M${132 + i * 23} ${470 + i * 1.500 - (i > 5 ? (i - 5) * 6 : 0)}l2 -22q9 -7 18 0l2 22Z`, '#FFFDF4', '#A8A08A', 1.500));
    // masetero, glándulas y conductos
    s += D('M330 350C360 344 386 350 392 364C392 410 380 450 356 480C336 486 322 478 320 466C332 430 332 390 330 350Z', u('mus'), '#7A2A2A', 2) + lis(6, i => TR(`M${340 + i * 9} 356C${344 + i * 8} 400 ${336 + i * 6} 440 ${328 + i * 6} 470`, '#FFC4B4', 1.600, ' stroke-opacity=".7"'));
    const duc = (d, w) => TR(d, '#1E5A22', w + 3, ' stroke-linecap="round"') + TR(d, '#8AD85A', w, ' stroke-linecap="round"') + TR(d, '#E2F8CC', w * .35, ' stroke-linecap="round"'), DS = 'M396 384C360 372 320 374 292 384C278 390 270 394 262 402', DW = 'M300 498C290 470 250 466 210 462C184 460 166 456 152 448';
    s += racimo('sl', 'M168 470C190 460 236 462 262 474C268 486 250 496 220 496C190 496 164 488 168 470Z', 160, 462, 112, 40, 11, ['#F08AB8', '#FAB8D6', '#FFE4F0'], '#8A1E5A') + lis(5, i => duc(`M${184 + i * 16} 470v-13`, 2.600)) + duc(DW, 5);
    s += racimo('sb', 'M282 494C300 482 344 486 362 500C370 520 350 546 318 548C288 548 268 524 282 494Z', 270, 480, 104, 74, 13, ['#4FA8E8', '#9AD2F8', '#E4F4FF'], '#0E4A7A');
    s += racimo('pr', 'M386 340C402 350 420 362 440 362C452 390 448 440 428 470C414 486 396 480 392 460C386 444 364 430 362 400C360 372 370 348 386 340Z', 354, 336, 104, 146, 14, ['#F0A03A', '#FBCB82', '#FFF0D0'], '#8A4A00') + duc(DS, 6);
    s += lis(3, i => flu(DS + 'V420', C(0, 0, 6, u('air'), st('#1F6FA8', 1.300)), 3, i)) + lis(3, i => flu(DW, C(0, 0, 6, u('air'), st('#1F6FA8', 1.300)), 3, i)) + lis(3, i => flu(`M${184 + i * 32} 470v-34`, C(0, 0, 4, u('air'), st('#1F6FA8', 1.100)), 2.500, i * .8));
    return hoja(noche(h, 220, 200) + G('translate(-26 -148) scale(.94)', s) + l(0, 382, 326, 372, 270) + l(1, 218, 178, 274, 206) + l(2, 356, 392, 278, 336) + l(3, 62, 236, 130, 280) + l(4, 74, 388, 176, 304), h, 'Glándulas salivales');
  };

  // ---- 8 Hígado y vías biliares
  LAM.higado = function (N) {
    const h = 400, l = lin3(N, ['L. derecho', 'L. izquierdo', 'L. falciforme', 'L. redondo', 'Vesícula']);
    const K = 'M22 190C26 110 96 48 196 44C286 42 376 66 418 104C410 138 372 158 330 172C300 206 262 222 230 234C190 262 110 312 58 322C24 300 16 250 22 190Z';
    let s = noche(h, 220, 180) + D('M-10 150C40 20 170 4 230 14C330 12 420 40 450 120V60C400 -10 40 -30 -10 60Z', u('mus'), '#6E1E1E', 2) + lis(12, i => TR(`M${20 + i * 38} ${64 - 46 * Math.sin((i + 1) / 13 * Math.PI)}l4 26`, '#FFC4B4', 2, ' stroke-opacity=".6" stroke-linecap="round"'));
    s += tubo('M206 400C210 340 216 290 226 232', 22, 'a') + tubo('M250 400C244 340 238 290 236 232', 10, 'r') + tubo('M190 400C194 340 196 300 206 250', 9, 'g');
    s += D('M140 270C120 290 112 330 128 350C146 362 166 344 168 316C170 296 172 280 182 262Z', '#7CC45A', '#1E5A22', 2.400) + TR('M136 290C126 310 126 330 134 340', '#E2F8CC', 5, ' stroke-linecap="round" stroke-opacity=".8"');
    let b = D(K, u('hig'), '#4E1410', 2.600) + clip('hi', K) + en('hi', lis(150, i => C(f1((i * 67) % 440), f1(40 + (i * 41) % 290), 1.700, '#F0A088', ' fill-opacity=".4"')) + D('M262 30C250 90 246 160 250 240H460V30Z', '#F0B090', 'none', 0, ' fill-opacity=".22"')) + sm(K, '#4E1410', 40, .07) + TR('M50 160C70 100 130 68 200 64', '#fff', 9, ' stroke-opacity=".3" stroke-linecap="round"') + TR('M300 66C340 70 376 84 396 104', '#fff', 7, ' stroke-opacity=".25" stroke-linecap="round"');
    b += TR('M262 43C250 90 246 160 250 224', '#8A5A2A', 10, ' stroke-linecap="round"') + TR('M262 43C250 90 246 160 250 224', '#FBE3B0', 7, ' stroke-linecap="round"') + D('M250 214C240 232 246 262 256 300C262 270 266 240 260 214Z', '#FBE3B0', '#8A5A2A', 2);
    s += pulsa(b, 220, 60, 1.015, 5) + lis(3, i => flu('M206 400C210 340 216 290 226 240', C(0, 0, 6, '#8EABF0', st('#141F56', 1.500)), 3, i)) + lis(2, i => flu('M250 400C244 340 238 290 236 240', C(0, 0, 4.500, '#FF9A9A', st('#5E0812', 1.400)), 3, i * 1.500)) + lis(2, i => flu('M206 250C196 300 194 340 190 400', C(0, 0, 4, '#F4FF9A', st('#4A6A00', 1.300)), 3, .5 + i * 1.500));
    s += eti(318, 330, 'vena porta y arteria hepática', '#fff', 11) ;
    return hoja(s + l(0, 96, 206, 130, 160) + l(1, 372, 200, 340, 112) + l(2, 330, 24, 256, 74) + l(3, 326, 270, 257, 262) + l(4, 62, 368, 130, 330), h, 'Hígado');
  };
  LAM.lobulillo = function (N) {
    const h = 440, X = 220, Y = 220, l = lin3(N, ['V. central', 'Hepatocitos', 'Sinusoide', 'V. porta', 'A. hepática', 'C. biliar']);
    const hx = (r, g) => { const a = (g + 360) % 60 - 30; return r * Math.cos(Math.PI / 6) / Math.cos(a * Math.PI / 180); }, V = g => [X + 176 * Math.cos(g * Math.PI / 180), Y + 176 * Math.sin(g * Math.PI / 180)], q = (r, g) => [X + r * Math.cos(g * Math.PI / 180), Y + r * Math.sin(g * Math.PI / 180)];
    const HX = 'M' + lis(6, i => { const p = V(i * 60); return `${i ? 'L' : ''}${f1(p[0])} ${f1(p[1])}`; }) + 'Z';
    let s = R(0, 0, 440, h, 0, '#F2C2B0') + lis(6, i => { const p = [X + 310 * Math.cos((i * 60 + 30) * Math.PI / 180), Y + 310 * Math.sin((i * 60 + 30) * Math.PI / 180)]; return G(`translate(${f1(p[0] - X)} ${f1(p[1] - Y)})`, D(HX, '#E8A892', '#C27A64', 3)); }) + D(HX, '#D8283A', '#7A2A1E', 5);
    s += lis(24, i => { const g = i * 15 + 7.500, m = hx(168, g); return lis(9, j => { const r = 38 + j * 14.500, w = 6 + r * .052; if (r > m - 4) return ''; const p = q(r, g); return P(p[0], p[1], 1, R(-6.800, f1(-w), 13.600, f1(w * 2), 3, j % 2 ? '#E8A06A' : '#F0B07C', st('#8A4A1A', 1.200)) + C(0, 0, 3.200, '#8A4FD0', st(NU, .7)), g); }) + (m > 60 ? TR(`M${q(36, g).map(f1).join(' ')}L${q(m - 6, g).map(f1).join(' ')}`, '#3E8A2A', 1.800, ' stroke-opacity=".75"') : ''); });
    s += lis(12, i => { const g = i * 30 + 15, p = q(96 + (i % 3) * 22, g); return P(p[0], p[1], 1, D('M-9 0L-3 -3L0 -6L3 -3L10 0L3 3L0 6L-3 3Z', '#7AE0FF', '#0E4A7A', 1.200) + C(0, 0, 1.800, '#0E4A7A'), g); });
    s += C(X, Y, 29, '#28409C', st('#141F56', 3)) + C(X, Y, 23, '#3A0A18') + C(X, Y, 23, '#4F6FCC', ' fill-opacity=".75"') + lis(4, i => rbc(X - 10 + (i % 2) * 18, Y - 8 + Math.floor(i / 2) * 15, .6, 1, i * 40));
    s += lis(12, i => flu(`M${q(hx(160, i * 30) - 4, i * 30).map(f1).join(' ')}L${q(26, i * 30).map(f1).join(' ')}`, C(0, 0, 4.500, '#FF6A74', st('#5E0812', 1.200)), 3.500, (i * .7) % 3.500)) + lis(8, i => { const g = i * 45 + 7.500; return flu(`M${q(44, g).map(f1).join(' ')}L${q(hx(164, g) - 4, g).map(f1).join(' ')}`, C(0, 0, 3.800, '#C6F03A', st('#2E5A0A', 1.200)), 4.500, i * .55); });
    s += lis(6, i => { const p = V(i * 60); return C(p[0], p[1], 32, '#FCE8D0', st('#C08A5A', 1.800)) + C(p[0] - 9, p[1] - 6, 14, '#4F6FCC', st('#141F56', 3)) + C(p[0] - 9, p[1] - 6, 8, '#1B2A66') + C(p[0] + 14, p[1] - 9, 8, '#E8303E', st('#5E0812', 2.500)) + C(p[0] + 14, p[1] - 9, 3.500, '#5E0812') + C(p[0] + 8, p[1] + 14, 8, '#94D070', st('#1E5A22', 2.500)) + C(p[0] + 8, p[1] + 14, 3.500, '#1E5A22'); });
    return hoja(s + l(0, 220, 292, 220, 238) + l(1, 220, 122, 240, 148) + l(2, 86, 170, 142, 218) + l(3, 74, 24, 122, 60) + l(4, 384, 24, 324, 58) + l(5, 372, 410, 316, 388), h, 'Lobulillo hepático');
  };
  LAM.biliar = function (N) {
    const h = 540, l = lin3(N, ['Hepáticos', 'H. común', 'Vesícula', 'Cístico', 'Colédoco', 'Wirsung', 'Ampolla de Vater', 'Duodeno']);
    let s = noche(h, 220, 280) + `<g opacity=".62">${G('translate(-22 -60) scale(1.42)', D(HI, u('hig'), '#4E1410', 2))}</g>`;
    const PN = 'M170 330C200 300 250 316 300 296C350 280 390 244 424 218C446 226 446 262 426 290C390 336 320 366 254 376C236 420 200 430 184 398C172 374 164 350 170 330Z';
    s += D(PN, u('pan'), '#8A5A10', 2.400) + clip('pn', PN) + en('pn', lis(130, i => { const x = 164 + (i % 20) * 14, y = 216 + Math.floor(i / 20) * 34 + (i % 2) * 15; return C(x, y, 9.500, '#FBD98A', st('#C08A2A', 1)) + C(x - 3, y - 3, 3, '#FFF3CC'); }) + sm(PN, '#8A5A10', 22, .07));
    s += tubo('M270 236C236 218 190 220 160 246C130 274 124 330 130 390C136 450 170 476 230 478C280 480 320 474 352 456', 58, 'd');
    // ventana del duodeno con pliegues
    const VD = 'M112 312C126 304 146 306 154 316C158 346 158 386 160 414C150 426 130 428 118 420C110 390 108 340 112 312Z';
    s += D(VD, '#F6A4A0', '#FFF2DC', 5) + clip('vd', VD) + en('vd', lis(9, i => TR(`M104 ${314 + i * 13}Q134 ${322 + i * 13} 164 ${312 + i * 13}`, '#A8404A', 5) + TR(`M104 ${312 + i * 13}Q134 ${320 + i * 13} 164 ${310 + i * 13}`, '#FFD2CC', 3)));
    const cir = (d, w) => tubo(d, w, 'g', 'round');
    s += cir('M118 60C150 80 190 100 214 134', 13) + cir('M88 96C110 98 134 96 158 88', 7) + cir('M320 56C286 80 244 100 222 134', 13) + cir('M352 86C330 88 306 84 288 80', 7);
    s += D('M154 160C140 146 116 150 98 172C76 200 58 236 66 262C78 284 112 276 130 250C146 226 158 190 162 176Z', u('ves'), '#1E5A22', 2.600) + TR('M112 172C92 196 80 222 80 246', '#F0FFD8', 7, ' stroke-linecap="round" stroke-opacity=".7"');
    s += cir('M156 168C170 158 176 180 188 172C198 166 204 184 216 194', 10) + cir('M218 130V196', 15) + cir('M217 194C216 250 212 300 190 346C184 358 174 364 162 366', 15);
    const WI = 'M418 246C370 296 320 326 260 338C224 346 196 362 162 370';
    s += TR(WI, '#8A3A00', 12, ' stroke-linecap="round"') + TR(WI, '#FFB45A', 9, ' stroke-linecap="round"') + TR(WI, '#FFE8C4', 3, ' stroke-linecap="round"') + lis(7, i => TR(`M${388 - i * 30} ${272 + i * 12 - (i > 4 ? 6 : 0)}l${i % 2 ? 10 : -6} ${i % 2 ? 18 : -22}`, '#E8862A', 4, ' stroke-linecap="round"')) + TR('M236 344C210 330 186 318 160 322', '#E8862A', 4.500, ' stroke-linecap="round"');
    s += E(160, 368, 13, 12, '#F0787A', st('#7A1E2A', 2.500)) + `<ellipse cx="156" cy="368" rx="5" ry="5" fill="#4A0A18"><animate attributeName="ry" values="1.500;6;6;1.500" dur="4s" repeatCount="indefinite"/></ellipse>` + TR('M172 356Q180 368 172 380', '#A8303A', 5, ' stroke-linecap="round"');
    const bi = C(0, 0, 6, '#D8F03A', st('#4A6A00', 1.500));
    s += lis(2, i => flu('M118 60C150 80 190 100 217 134V194C216 250 212 300 190 346C184 358 174 364 150 368L130 410', bi, 6, i * 3)) + lis(2, i => flu('M320 56C286 80 244 100 219 134V194C204 184 198 166 188 172C176 180 170 158 156 168C130 190 100 220 90 244', bi, 6, 1 + i * 3)) + lis(2, i => flu('M90 244C100 220 130 190 156 168C170 158 176 180 188 172C198 166 204 184 216 194C216 250 212 300 190 346C184 358 174 364 150 368L130 410', bi, 6, 2 + i * 3)) + lis(3, i => flu(WI + 'L136 420', C(0, 0, 5.500, '#fff', st('#A85A00', 2)), 5, i * 1.700));
    return hoja(s + l(0, 220, 30, 268, 92) + l(1, 330, 142, 219, 158) + l(2, 62, 316, 78, 262) + l(3, 66, 128, 178, 172) + l(4, 330, 200, 214, 250) + l(5, 366, 372, 330, 316) + l(6, 300, 424, 164, 372) + l(7, 230, 512, 200, 478), h, 'Vías biliares');
  };

  // ---- 9 Páncreas
  LAM.acinopan = function (N) {
    const h = 440, l = lin3(N, ['Acino', 'Zimógeno', 'Conducto', 'Islote', 'Capilar']), a = az(21);
    const acin = (x, y, r, n) => P(x, y, 1, lis(n, i => { const g = i * 360 / n, w = Math.PI / n, q = (R0, t) => `${f1(R0 * Math.cos(t))} ${f1(R0 * Math.sin(t))}`; return `<g transform="rotate(${f1(g)})">${D(`M${q(r * .2, -w * .8)}L${q(r * .92, -w * .96)}Q${f1(r * 1.120)} 0 ${q(r * .92, w * .96)}L${q(r * .2, w * .8)}Z`, u('aci'), '#8A2A5A', 1.500) + C(f1(r * .76), 0, f1(r * .12), '#6A3AC0', st(NU, 1)) + lis(6, j => C(f1(r * (.3 + (j % 3) * .11)), f1((j < 3 ? -1 : 1) * r * (.05 + (j % 3) * .026)), f1(r * .04), '#FFD23A', st('#8A5A00', .7)))}</g>`; }) + C(0, 0, r * .17, '#FFF7D6', st('#8A5A10', 1.300)));
    const du = 'M112 128C150 190 190 214 220 262C240 300 240 360 240 450';
    let s = R(0, 0, 440, h, 0, '#FBE6D4') + lis(70, i => TR(`M${f1(a() * 430)} ${f1(a() * h)}q12 -7 24 0`, '#E8C2A4', 1.600, ' stroke-linecap="round"'));
    const co = d => TR(d, '#8A5A10', 17, ' stroke-linecap="round"') + TR(d, '#FFE3A8', 13, ' stroke-linecap="round"') + TR(d, '#FFF7DE', 6, ' stroke-linecap="round"');
    s += co(du) + co('M70 262C120 262 170 262 222 268') + co('M96 380C140 370 190 350 236 330');
    s += acin(108, 112, 78, 9) + acin(62, 262, 62, 8) + acin(88, 386, 60, 8) + acin(232, 60, 54, 8) + acin(376, 410, 48, 7) + acin(314, 424, 38, 7);
    // islote con sus células y capilar que lo atraviesa
    const IS = 'M236 176C250 120 330 104 384 132C430 160 436 240 400 286C362 326 290 318 258 280C234 250 228 210 236 176Z';
    s += D(IS, '#FFF0C8', '#B8860A', 2.600) + clip('is', IS) + en('is', lis(64, i => { const x = 244 + (i % 8) * 25 + (Math.floor(i / 8) % 2) * 12, y = 124 + Math.floor(i / 8) * 25, d = Math.hypot(x - 334, (y - 214)), t = d > 78 ? (i % 3 ? 1 : 0) : i % 13 === 4 ? 2 : 0; return C(x, y, 13.500, ['#BFE0FF', '#FFB8A8', '#C8F0B0'][t], st(['#2A6AA8', '#A83A20', '#3A8A1A'][t], 1.400)) + C(x, y, 5, '#8A4FD0', st(NU, .7)); }));
    const CA = 'M450 190C400 170 372 200 340 196C300 190 290 232 320 244C350 256 384 240 404 262C424 284 436 300 450 304';
    s += tubo(CA, 20, 'r') + lis(4, i => flu(CA, rbc(0, 0, .55), 6, i * 1.500));
    s += lis(6, i => flu(`M${[300, 270, 360, 300, 370, 390][i]} ${[160, 220, 150, 280, 285, 220][i]}L${[330, 304, 350, 330, 376, 392][i]} ${[196, 220, 196, 246, 246, 256][i]}`, C(0, 0, 4.500, i % 2 ? '#FF6A3A' : '#2A8AF0', st('#fff', 1.300)), 3, i * .5));
    s += lis(4, i => flu(i % 2 ? 'M70 262C120 262 170 262 222 268C240 300 240 360 240 450' : du, C(0, 0, 5, '#FFD23A', st('#8A5A00', 1.400)), 4, i));
    return hoja(s + l(0, 64, 26, 84, 66) + l(1, 178, 176, 128, 124) + l(2, 178, 418, 240, 396) + l(3, 360, 96, 340, 136) + l(4, 376, 346, 400, 262), h, 'Acinos e islote');
  };

  // ---- 10 Digestión y absorción
  LAM.digquim = function (N, _h, k) {
    const w = 270, h = 330, s0 = fonC(w, h, 135, 150), pac = (c, o, z) => P(0, 0, z || 1, `<path d="M0 0L16 -11A19 19 0 1 0 16 11Z" fill="${c}" stroke="${o}" stroke-width="2"><animate attributeName="d" values="M0 0L16 -11A19 19 0 1 0 16 11Z;M0 0L19 -2A19 19 0 1 0 19 2Z;M0 0L16 -11A19 19 0 1 0 16 11Z" dur=".7s" repeatCount="indefinite"/></path>` + C(-3, -10, 2.600, '#14233F'));
    const va = (hh, x, t) => `<g>${hh}<animateTransform attributeName="transform" type="translate" values="0 0;${x} 0;0 0" dur="${t}s" repeatCount="indefinite"/></g>`, bai = (hh, i) => `<g>${hh}<animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 4 : -4} ${i % 3 ? 4 : -4};0 0" dur="${2.500 + i % 3 * .6}s" repeatCount="indefinite"/></g>`;
    const hex = (x, y) => D(`M${x - 13} ${y}L${x - 6.500} ${y - 11}H${x + 6.500}L${x + 13} ${y}L${x + 6.500} ${y + 11}H${x - 6.500}Z`, '#FFC24A', '#8A5200', 1.800) + C(x + 6.500, y - 11, 3, '#E83A3A', st('#7A0A0A', .8)), AA = ['#FF8AB0', '#7AC8F0', '#B0E06A', '#C8A0F0', '#FFC24A'], am = (x, y, i) => C(x, y, 11, AA[i % 5], st('#2A3350', 1.700)) + C(x - 3.500, y - 3.500, 3, '#fff', ' fill-opacity=".8"');
    const baja = y => D(`M130 ${y}h10v12h7l-12 13l-12 -13h7Z`, '#fff', 'none');
    let s = s0;
    if (k === 0) {
      s += TR('M28 78H242', '#fff', 4) + lis(8, i => hex(30 + i * 30, 78)) + va(P(120, 78, .95, pac('#5AD0C0', '#0A5A50')), 60, 3) + baja(102) + lis(3, i => TR(`M${40 + i * 80} 170h30`, '#fff', 4) + hex(40 + i * 80, 170) + hex(70 + i * 80, 170)) + va(P(96, 170, .8, pac('#B892F0', '#3A1A8A')), 70, 3) + baja(194) + lis(8, i => bai(hex(36 + (i % 4) * 66, 262 + Math.floor(i / 4) * 34), i));
      s += eti(135, 42, 'ptialina y amilasa', '#D8FFF6', 14) + eti(135, 138, 'maltasa', '#EADCFF', 14) + eti(135, 316, 'glucosa', '#FFE8B0', 14);
    } else if (k === 1) {
      const p = i => [30 + i * 19, 78 + 11 * Math.sin(i * 1.100)];
      s += TR(pol(Array.from({ length: 12 }, (_, i) => p(i))), '#fff', 4) + lis(12, i => am(...p(i), i * 3)) + va(P(120, 76, .95, pac('#FF9A6A', '#8A2A00')), 60, 3) + baja(102) + lis(4, i => TR(`M${32 + i * 60} 170h22`, '#fff', 4) + am(32 + i * 60, 170, i) + am(54 + i * 60, 170, i + 2)) + va(P(80, 170, .8, pac('#7AE07A', '#0E5A1A')), 80, 3) + baja(194) + lis(10, i => bai(am(34 + (i % 5) * 50, 260 + Math.floor(i / 5) * 32, i * 2), i));
      s += eti(135, 42, 'pepsina (estómago)', '#FFE0D0', 14) + eti(135, 138, 'tripsina y peptidasas', '#DCFFDC', 14) + eti(135, 316, 'aminoácidos', '#FFDCE8', 14);
    } else {
      const go = (x, y, r) => C(x, y, r, '#FFE07A', st('#A87A00', 2)) + E(x - r * .3, y - r * .35, r * .3, r * .18, '#fff', ' fill-opacity=".8"'), sal = (x, y, r, n) => lis(n, i => { const g = i * 360 / n; return P(x, y, 1, G(`rotate(${f1(g)})`, TR(`M${r + 1} 0h7`, '#3E8A2A', 2.200) + C(r + 9, 0, 3.200, '#94D070', st('#1E5A22', 1)))); });
      s += pulsa(go(135, 78, 25), 135, 78, 1.050, 3) + baja(108) + lis(5, i => bai(go(36 + i * 50, 170, 10) + sal(36 + i * 50, 170, 10, 7), i)) + va(P(86, 174, .75, pac('#FF8AB0', '#8A0E4A')), 90, 3) + baja(196);
      s += lis(5, i => bai(TR(`M${20 + i * 48} 252q5 -7 10 0t10 0t10 0`, '#FFE07A', 4, ' stroke-linecap="round"') + C(18 + i * 48, 252, 5.500, '#FF8A5A', st('#7A2A00', 1.300)), i)) + lis(3, i => bai(TR(`M${58 + i * 70} 284q5 -7 10 0t10 0t10 0`, '#FFE07A', 4, ' stroke-linecap="round"') + R(42 + i * 70, 274, 14, 20, 4, '#7AC8F0', st('#0E4A7A', 1.500)), i + 1));
      s += eti(135, 34, 'gota de grasa', '#FFF3C4', 14) + eti(135, 138, 'bilis y lipasa', '#E2F8CC', 14) + eti(135, 316, 'ácidos grasos y monoglicéridos', '#FFF3C4', 13);
    }
    return cel(s, N[k], w, h, '#1E2A5A');
  };
  LAM.digquim.rejilla = 3;
  LAM.absorbe = function (N) {
    const h = 500, l = lin3(N, ['Glucosa', 'Aminoácidos', 'Micela', 'Quilomicrón', 'Capilar', 'Quilífero']);
    const glu = (z = 1) => P(0, 0, z, D('M-12 0L-6 -10.500H6L12 0L6 10.500H-6Z', '#FFC24A', '#8A5200', 1.800)), aa = C(0, 0, 9.500, '#FF8AB0', st('#7A1E4A', 1.700)) + C(-3, -3, 2.600, '#fff', ' fill-opacity=".8"'), na = C(0, 0, 9.500, '#C8A0F0', st('#4A1A8A', 1.500)) + txt(-1.500, 3.500, 'Na', 9, '#1B1040', 800) + txt(6.200, 1.500, '⁺', 9, '#1B1040', 800), mi = z => P(0, 0, z, lis(12, i => G(`rotate(${i * 30})`, TR('M6 0H17', '#FFE07A', 3) + C(19, 0, 4.200, '#94D070', st('#1E5A22', 1.200)))) + C(0, 0, 7, '#FFD23A', st('#A87A00', 1))), qm = z => P(0, 0, z, C(0, 0, 17, '#FFE07A', st('#A87A00', 2)) + lis(9, i => C(15 * Math.cos(i * .7), 15 * Math.sin(i * .7), 4.500, '#7AC8F0', st('#0E4A7A', 1.200))) + E(-4, -5, 5, 3, '#fff', ' fill-opacity=".8"')), gra = TR('M-10 0q4 -6 8 0t8 0', '#FFD23A', 4, ' stroke-linecap="round"') + C(-11, 0, 4, '#FF8A5A', st('#7A2A00', 1.200));
    let s = R(0, 0, 440, h, 0, '#FFF3C8') + R(0, 330, 440, 180, 0, '#FBD9CC') + lis(40, i => TR(`M${(i * 71) % 440} ${340 + (i * 43) % 160}q10 -5 20 0`, '#EBAE9A', 1.500, ' stroke-linecap="round"'));
    const ent = (x, w) => D(`M${x} 126H${x + w}V322Q${x + w} 332 ${x + w - 10} 332H${x + 10}Q${x} 332 ${x} 322Z`, u('par'), '#A8203A', 2.400) + lis(Math.floor(w / 11), i => R(f1(x + 3 + i * 11), 96, 7.500, 34, 3.700, '#FFD0D6', st('#A8203A', 1.400))) + C(x + w / 2, 286, 26, '#B892E8', st(NU, 2)) + C(x + w / 2 - 6, 280, 9, '#8A4FD0');
    s += ent(-20, 40) + ent(22, 188) + ent(214, 188) + ent(406, 60);
    // retículo que rearma la grasa
    s += lis(3, i => TR(`M${262} ${196 + i * 15}C${290} ${186 + i * 15} ${330} ${206 + i * 15} ${362} ${194 + i * 15}`, '#7A3AA8', 9, ' stroke-linecap="round"') + TR(`M${262} ${196 + i * 15}C${290} ${186 + i * 15} ${330} ${206 + i * 15} ${362} ${194 + i * 15}`, '#DCC0F4', 5.500, ' stroke-linecap="round"'));
    const tr = (x, y, c) => P(x, y, 1, D('M-15 -16C-4 -22 -4 22 -15 16C-24 8 -24 -8 -15 -16ZM15 -16C4 -22 4 22 15 16C24 8 24 -8 15 -16Z', c, '#2A3350', 1.800));
    s += tr(72, 116, '#5AC8F0') + tr(158, 116, '#5AE0A0') + tr(72, 332, '#5AC8F0') + tr(158, 332, '#5AE0A0');
    // vasos
    s += tubo('M-20 408C60 396 140 404 206 398C214 420 200 470 190 520', 50, 'r') + lis(4, i => flu('M-20 408C60 396 140 404 206 398C214 420 200 470 190 520', rbc(0, 0, .85), 7, i * 1.750));
    s += TR('M326 520V396', '#4A7A1A', 82, ' stroke-linecap="round"') + TR('M326 520V396', '#D6F09A', 74, ' stroke-linecap="round"') + TR('M326 520V396', '#F2FFD4', 40, ' stroke-linecap="round" stroke-opacity=".7"') + lis(4, i => nuc(i % 2 ? 364 : 288, 400 + i * 28, 3.500, 8));
    s += lis(3, i => flu('M50 26C60 60 72 80 72 116V332C74 360 80 380 96 400', glu(), 6, i * 2)) + lis(3, i => flu('M96 40C84 70 80 90 80 116C84 150 96 170 110 190', na, 6, .4 + i * 2)) + lis(3, i => flu('M146 26C152 60 158 80 158 116V332C156 360 150 380 140 400', aa, 6, 1 + i * 2)) + lis(3, i => flu('M184 44C172 70 166 90 166 116C160 150 148 170 134 190', na, 6, 1.400 + i * 2));
    s += lis(3, i => flu('M300 60C296 90 300 130 306 180', gra, 4, i * 1.300)) + lis(3, i => flu('M330 206C356 230 372 262 366 310C360 350 340 380 328 420V500', qm(.8), 6, i * 2));
    s += P(50, 40, 1, glu()) + P(140, 34, 1, aa) + pulsa(P(292, 48, 1, mi(1.150)), 292, 48, 1.050, 3) + P(376, 46, 1, mi(.8)) + P(346, 300, 1, qm(1)) + eti(400, 116, 'luz', '#fff', 13) + eti(112, 220, 'enterocito', '#fff', 13);
    return hoja(s + l(0, 62, 76, 54, 46) + l(1, 176, 74, 146, 42) + l(2, 224, 22, 278, 44) + l(3, 376, 262, 352, 292) + l(4, 70, 456, 86, 412) + l(5, 390, 470, 344, 440), h, 'Absorción');
  };
})();
