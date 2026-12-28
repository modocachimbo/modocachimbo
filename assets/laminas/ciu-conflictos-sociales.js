/* Láminas de Ciudadanía 10 «Conflictos Sociales En El Perú». Necesita hu-kit.js, eco-kit.js y ciu-kit.js, que teoria.js baja antes. */
(function () {
  const { C, CA, D, D0, E, FO, G, L, LAM, OS, P, PT, T, abuo, andi, auto, bar3, bebe, bill, calle, calleC, cam, camp, campo, campoC, cart, cbar, cel, chul, cieloC, come, cora, cto, cuar, dam, docu, edP, escena, esco, eti, fab, glob, lent, letC, lupa, malE, male, mar4, marco, mazo, meda, mone, munE, obr, per, piz, poli, relo, sen, sill, st, suP, tien, tira, trj, vb, zz } = window.MCCiu;
  const gorro = (x, y, k) => per(x, y, k, { r: '#fff', c: '#2F4A8E', b: [[-20, -4], [13, 9]], z: D('M-12 -30Q-14 -46 2 -47Q14 -48 15 -36Q8 -38 12 -30Q0 -35 -12 -30Z', '#D9202C', OS, 1.3) + C(-9, -35, 3, '#2F6FD4', st('#fff', 1.2)) });   // revolucionario con gorro frigio
  const huaq = (x, y, k, q) => per(x, y, k, { r: '#3E3E4A', c: '#23202E', m: 'n', ...(q || {}), z: D('M-13 -30Q-14 -46 0 -46Q14 -46 13 -30Z', '#23202E', OS, 1.2) + D('M-12 -26H12V-19H-12Z', '#23202E', OS, .8) });
  const roc = (x, y, k) => P(x, y, k, D('M-14 0Q-16 -14 -4 -16Q12 -18 14 0Z', '#A89C88', '#5E5444', 1.5));
  const llam = (x, y, k) => P(x, y, k, D('M-14 0Q-18 -16 -6 -24Q-6 -34 2 -42Q4 -28 12 -22Q18 -10 12 0Z', '#F2801E', '#A83A08', 1.4) + D('M-6 0Q-8 -10 0 -18Q8 -8 6 0Z', '#FFE45A'));
  const mina = (x, y, k) => P(x, y, k, D('M-60 0L-44 -30H-14L-6 -44H22L34 -26H46L60 0Z', '#B8906A', '#6E4A2E', 1.7) + D0('M-50 -14H54M-28 -30H36', 0, '#8A6440', 2.4) + D('M-10 0V-14Q0 -24 10 -14V0Z', '#2A1C10', OS, 1.5));
  const rampa = (x, y, k) => P(x, y, k, C(0, -11, 11, 'none', st('#23202E', 3)) + D0('M-10 -30V-14H12L18 -2', 0, '#5E6474', 3.4) + C(17, -3, 4, '#23202E'));
  const pist = (x, y, k) => P(x, y, k, D('M0 0H24V7H9L6 16H0Z', '#3A3E4A', OS, 1.3));

  const vela = (x, y) => P(x, y, 1, D('M-5 0H5V-18H-5Z', '#FFF6DC', OS, 1.3) + D('M0 -18Q-6 -24 0 -33Q6 -24 0 -18Z', '#FFB02A', '#C8501A', 1.1));
  // ── Parte 1
  LAM.cdactores = N => vb(330, '#8ACDF4', '#F3FAFF', 'cdac', FO.mont(236, '#C2A78A', 90, 440) + D0('M0 232H440V330H0Z', '#C9B06A') + mina(362, 236, 1.1) + chul(116, 250, 1.24, { b: [[-13, 9], [18, -14]] }) + andi(76, 252, 1.24) + obr(322, 252, 1.24, { b: [[-18, -14], [13, 9]] }) + trj(362, 252, 1.24, { m: 'n' }) + [22, 44].map((x, i) => per(x, 214, .86, { r: ['#2FAE6E', '#F2A02A'][i] })).join('') + camp(18, 256, 1) + trj(418, 222, .86) + D('M176 262H264V274H176Z', '#A8683A', OS, 1.6) + dam(220, 246, 1.26, { r: '#8A5AB4', b: [[-20, -4], [20, -4]] }) + D('M176 262H264V274H176ZM184 274V298M256 274V298', '#A8683A', OS, 1.6) +
    L(N, 0, 104, 176, null) + L(N, 1, 66, 130, null) + L(N, 2, 220, 172, null), 'Comunidad y mina frente a frente, vecinos que apoyan y una mediadora al centro');
  tira('cdcausacon', () => [
    escena('Dos pueblos frente a una laguna', '#8ACDF4', '#EFF9FF', campo() + D('M72 112Q120 94 168 112Q150 128 120 128Q88 128 72 112Z', '#4AB4F0', '#2A78B4', 1.5) + chul(40, 86, 1.04, { m: 'n', b: [[-13, 9], [20, 0]] }) + camp(204, 86, 1.04, { m: 'n', b: [[-20, 0], [13, 9]] })),
    escena('Una madre con su bebé ante una posta cerrada', '#8ACDF4', '#EFF9FF', campo() + D('M110 108V52H214V108Z', '#F4E4C0', OS, 1.8) + D('M104 52L162 28L220 52Z', '#C9502C', OS, 1.7) + T(162, 68, 'POSTA', 13, '#C9202C') + D('M148 108V76H176V108Z', '#7A4A20', OS, 1.4) + D0('M140 80L184 104M140 104L184 80', 0, '#B88A5A', 5) + andi(58, 86, 1.1, { m: 't' }) + bebe(72, 88, .54)),
    escena('Una comunera ofrenda a un cerro sagrado', '#FFD9A0', '#FFF6E2', campo(D('M70 98L150 14L232 98Z', '#8E7A9A', '#5A4A6A', 1.7) + D('M150 14L132 34l8 -2l8 8l8 -8l8 4Z', '#fff'), '#C9B06A') + andi(56, 86, 1.1, { b: [[-16, -14], [18, -14]] }) + trj(208, 88, 1, { m: 'n' }) + docu(174, 82, 20, 24, '', 5)),
    escena('Vecinos confundidos por un rumor', '#E8DCF6', '#FAF6FE', calle(D0('M0 0H240V98H0Z', '#DDD0F0')) + dam(50, 86, 1.06, { r: '#F2A02A', m: 'o', b: [[-13, 9], [16, -12]] }) + glob(62, 10, 82, 24, '¿es cierto?', 1, 11) + per(116, 86, 1.06, { r: '#2F6FD4', m: 'n' }) + sen(184, 86, 1.06, { m: 't' }) + T(214, 40, '?', 28, '#E3323E'))]);

  // ── Parte 2
  zz('cdtiposcon', 'Un río contaminado, un hospital sin terminar, obreros en huelga y dos distritos con su límite', [
    () => cieloC('#8ACDF4', '#EFF9FF', campoC(FO.mont(134, '#B8A48A', 60, 216), '#8CBA5A') + mina(166, 138, .84) + D('M124 140Q96 148 74 156Q40 164 4 160V174H140Q150 156 140 140Z', '#8A5A2A', '#4E3010', 1.6) + D0('M20 166q8 -4 16 0M70 164q8 -4 16 0M112 154q6 -3 12 0', 0, '#C99A5A', 2) + andi(48, 126, 1.04, { m: 't' }) + chul(88, 124, 1.04, { m: 'n', b: [[-13, 9], [20, 0]] })),
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + D('M112 142V74H202V142Z', '#D9A06A', OS, 1.8) + D0('M112 96H202M112 118H202M140 74V142M172 74V142', 0, '#8A5230', 1.8) + D0('M112 74V58M140 74V60M172 74V56M202 74V60', 0, '#5E6474', 3) + cart(66, 126, 1, 'HOSPITAL', 'YA') + dam(40, 134, 1.06, { r: '#E3323E', m: 'o' }) + per(92, 136, 1, { r: '#2FAE6E', m: 'n' })),
    () => cieloC('#FFE4B8', '#FFF6E2', calleC() + fab(160, 142, .78, '#A86A5A') + obr(44, 134, 1.08, { m: 'o', b: [[-16, -14], [16, -14]] }) + obr(88, 134, 1.08, { m: 'n', b: [[-13, 9], [16, -18]] }) + D('M22 78H112V98H22Z', '#fff', OS, 1.4) + T(67, 92.500, 'HUELGA', 12.500, '#C9202C')),
    () => cieloC('#8ACDF4', '#EFF9FF', campoC() + D0('M110 60V170', 0, '#E3323E', 3.6, ' stroke-dasharray="8 6"') + cbar(20, 134, 36, 32, '#F2C27A') + cbar(164, 134, 36, 32, '#8AC4A0') + trj(72, 134, 1.04, { m: 'n', z: meda('#2FAE4E'), b: [[-13, 9], [18, -4]] }) + dam(148, 134, 1.04, { m: 'n', r: '#33507E', z: meda('#F2B82A'), b: [[-18, -4], [13, 9]] }))]);

  // ── Parte 3
  LAM.cdfases = N => vb(350, '#E4EEF8', '#F7FAFD', 'cdfa', D('M0 300Q50 292 90 258Q140 214 170 166Q196 120 220 116Q246 120 268 172Q300 236 350 262Q400 280 440 284V350H0Z', '#F2B04A', '#A8661A', 2) + D0('M0 300Q50 292 90 258Q140 214 170 166Q196 120 220 116Q246 120 268 172Q300 236 350 262Q400 280 440 284', 0, '#E3323E', 4) +
    chul(34, 256, .9, { m: 'n' }) + docu(48, 246, 22, 26, '', 5) + per(110, 206, .9, { r: '#2F6FD4', m: 'o', b: [[-16, -14], [16, -14]] }) + dam(138, 172, .84, { r: '#E3323E', m: 'o' }) + llam(204, 120, 1) + llam(236, 122, .9) + llam(220, 116, 1.4) +
    per(296, 196, .9, { r: '#2FAE6E' }) + D0('M308 204V166', 0, '#7A4A20', 2.6) + D('M308 166h26l-5 8l5 8h-26Z', '#fff', OS, 1.3) + trj(368, 236, .86, { b: [[-13, 9], [18, 2]] }) + andi(414, 240, .86, { b: [[-18, 2], [13, 9]] }) + D('M380 256H402V262H380Z', '#A8683A', OS, 1.2) +
    L(N, 0, 66, 326, null) + L(N, 1, 74, 142, null) + L(N, 2, 220, 48, null) + L(N, 3, 344, 142, null) + L(N, 4, 382, 326, null), 'Curva de un conflicto: sube hasta la crisis y baja hacia el diálogo');
  tira('cdescala', () => [
    escena('Cartas sin respuesta', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + sill(60, 124, 1) + D('M74 104V38H122V104Z', '#C98A4A', OS, 1.6) + T(98, 58, 'ALCALDÍA', 8.500, '#23202E') + [0, 1, 2].map(i => D(`M${132 + i * 3} ${98 - i * 9}h40v-9h-40Z`, '#FFF6DC', OS, 1.2)).join('') + sen(206, 82, 1.06, { m: 't', b: [[-22, 0], [13, 9]] }) + relo(34, 40, .9)),
    escena('Un acta rota', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + D('M70 22H112L106 40L114 58L104 78L112 100H70Z', '#fff', OS, 1.6) + D('M122 22H164V100H122L130 78L118 58L128 40Z', '#fff', OS, 1.6) + T(90, 40, 'AC', 14, '#33507E') + T(146, 40, 'TA', 14, '#33507E') + D0('M78 54h20M78 66h20M136 54h20M136 66h20M78 78h18M138 78h18', 0, '#A8B4C8', 2.4) + chul(34, 84, 1.06, { m: 't' }) + trj(202, 82, 1.06, { m: 'n' })),
    escena('Una autoridad insulta a los vecinos', '#FFD9C0', '#FFF4EA', calle(D0('M0 0H240V98H0Z', '#E4C0AA')) + trj(56, 84, 1.1, { m: 'o', b: [[-13, 9], [22, -6]] }) + glob(66, 10, 88, 24, '¡ignorantes!', -1, 11.500) + andi(154, 88, 1.04, { m: 't' }) + camp(200, 88, 1.04, { m: 'n' }))]);

  // ── Parte 4
  zz('cdmedios', 'Dos vecinos conversan, una profesora media, una conciliadora propone y un árbitro decide', [
    () => cieloC('#8ACDF4', '#EFF9FF', campoC() + D0('M4 158Q60 148 110 158T216 154', 0, '#4AB4F0', 7) + camp(66, 130, 1.1, { b: [[-13, 9], [22, 0]] }) + chul(154, 130, 1.1, { b: [[-22, 0], [13, 9]] })),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + esco(46, 136, .98) + dam(110, 126, 1.1, { r: '#8A5AB4', b: [[-20, -4], [20, -4]] }) + esco(174, 136, .98, { l: 1 })),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + sen(36, 128, 1.04) + dam(110, 118, 1.04, { r: '#33507E', b: [[-13, 9], [16, -14]] }) + per(184, 128, 1.04, { r: '#2FAE6E' }) + come(58, 136, 104, 26) + glob(118, 42, 78, 24, '4 cuotas', 1, 12) + D('M74 126h20v12h-20Z', '#fff', OS, 1.2)),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + trj(36, 128, 1.04, { m: 'n' }) + abuo(110, 116, 1.06, { r: '#5E3A5E' }) + dam(184, 128, 1.04, { r: '#33507E', m: 'n' }) + come(58, 134, 104, 28) + mazo(110, 124, .62) + docu(136, 44, 56, 50, 'LAUDO', 9.500))]);
  tira('cdhabil', () => [
    escena('Una joven escucha con atención', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + chul(68, 84, 1.12, { m: 'o', b: [[-13, 9], [16, -8]] }) + dam(168, 82, 1.12, { r: '#2FAE6E', b: [[-14, -26], [13, 9]] }) + D0('M98 52q8 6 0 14M106 46q14 12 0 26M114 40q20 18 0 38', 0, '#2F6FD4', 2.6)),
    escena('Un joven se imagina en el lugar de otra', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + per(62, 84, 1.12, { r: '#2F6FD4', b: [[-13, 9], [8, -10]] }) + C(92, 42, 3, '#fff', st(OS, 1.2)) + C(102, 34, 5, '#fff', st(OS, 1.2)) + E(164, 42, 54, 32, '#fff', st(OS, 1.6)) + P(140, 50, .46, andi(0, 0, 1, { m: 't' })) + cbar(156, 64, 32, 26, '#F2C27A') + cora(200, 42, .6)),
    escena('Una alumna habla con respeto', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + esco(70, 90, 1.02, { l: 1, b: [[-12, 9], [16, -4]] }) + glob(78, 12, 132, 28, 'no estoy de acuerdo…', -1, 11.500) + per(176, 84, 1.08, { r: '#F2A02A' }))]);

  // ── Parte 5
  zz('cdtiposdis', 'Burlas a una escolar andina, pago desigual, un banco sin rampa y un rechazo por el barrio', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + andi(160, 130, 1.06, { m: 't' }) + esco(46, 134, 1, { b: [[-12, 9], [16, -6]], m: 'o' }) + esco(84, 134, 1, { l: 1, m: 'o' }) + glob(48, 42, 66, 24, 'ja, ja', 1, 12)),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + obr(62, 130, 1.1) + munE(158, 130, 1.1, { l: 1, r: '#F2A02A', c: '#33507E', p: CA, m: 't', b: [[-13, 9], [13, 9]], z: D('M-12 -28H12Q12 -44 0 -44Q-12 -44 -12 -28Z', '#FFD21A', OS, 1.3) }) + [0, 1, 2, 3].map(i => mone(98, 158 - i * 8, 9)).join('') + mone(122, 158, 9) + mone(122, 150, 9)),
    () => cieloC('#C9DCF0', '#F2F8FF', calleC() + edP(110, 142, 96, 84, '#D4DCE8', 'BANCO', 13) + D('M100 170H206V160H110V150H120V142H206' + 'V170Z', '#A8B0C0', OS, 1.5) + per(52, 122, 1.04, { r: '#2F6FD4', m: 't', c: '#3E3E4A' }) + rampa(52, 164, 1.1)),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + trj(166, 122, 1.06, { m: 'n', b: [[-18, -14], [13, 9]] }) + come(120, 138, 90, 24) + per(50, 130, 1.06, { r: '#2FAE6E', m: 't', b: [[-13, 9], [20, 2]] }) + docu(76, 104, 26, 32, 'CV', 8) + malE(124, 74, 12))]);
  tira('cddenudis', () => [
    escena('Una joven reclama en una tienda', '#8ACDF4', '#EFF9FF', calle() + tien(128, 108, 96, 82, '#8A5AB4', 'TIENDA', 12) + dam(56, 86, 1.1, { r: '#F2A02A', m: 'n', b: [[-13, 9], [22, 0]] }) + docu(80, 60, 34, 38, 'RECLAMO', 6)),
    escena('Una oficina pública que se burla', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + D('M122 42H228V122H122Z', '#C98A4A', OS, 1.8) + D('M136 50H214V92H136Z', '#EAF6FF', OS, 1.5) + P(174, 92, 1, G('translate(0 -8)', C(0, 0, 0, '#fff'))) + per(176, 70, .6, { r: '#33507E', m: 'o' }) + D('M122 92H228V122H122Z', '#B87A3A', OS, 1.6) + T(175, 34, 'ATENCIÓN', 12, '#23202E') + andi(62, 84, 1.08, { m: 't' })),
    escena('Una denuncia en la comisaría', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + D('M124 10H226V30H124Z', '#1E6A3E', OS, 1.5) + letC(175, 24.500, 'POLICÍA', 12.500, '#fff') + poli(186, 80, 1.08, { b: [[-20, 2], [13, 9]] }) + come(104, 98, 118, 26) + per(56, 84, 1.08, { r: '#F2A02A', b: [[-13, 9], [20, -8]] }) + cel(80, 70, .9))]);

  // ── Parte 6
  zz('cdcorrup', 'Una coima, una camioneta municipal en la playa, un trato con una empresa y una amenaza', [
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + per(54, 130, 1.08, { r: '#2FAE6E', b: [[-13, 9], [22, 2]] }) + trj(162, 122, 1.08, { b: [[-22, 4], [13, 9]] }) + come(120, 140, 90, 24) + D('M80 122h32v18h-32Z', '#E4C88A', OS, 1.4) + bill(96, 118, .7)),
    () => cieloC('#8ACDF4', '#EFF9FF', D0('M4 96H216V130H4Z', '#2F8FD4') + D0('M4 128H216V174H4Z', '#E4C88A') + cam(134, 160, .94) + trj(44, 128, 1.08, { z: meda('#2FAE4E'), b: [[-13, 9], [16, -14]] }) + D0('M196 160V84', 0, '#7A4A20', 3) + D('M168 92Q196 58 214 92Z', '#E3323E', OS, 1.5)),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + trj(66, 130, 1.1, { z: meda('#2FAE4E'), b: [[-13, 9], [22, 2]] }) + per(154, 130, 1.1, { r: '#8A2E8E', b: [[-22, 2], [13, 9]] }) + eti(110, 60, 'precio x 3', '#FFE45A', 78) + male(110, 166, .8)),
    () => cieloC('#FFD9C0', '#FFF4EA', calleC() + tien(128, 142, 84, 78, '#2F6FD4', 'BODEGA', 12) + trj(46, 132, 1.08, { m: 'o', b: [[-13, 9], [22, -4]] }) + glob(14, 40, 88, 24, 'paga o cierro', -1, 11) + sen(104, 132, 1.04, { m: 't' }))]);
  tira('cdpreveni', () => [
    escena('Cuentas a la vista', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + piz(100, 14, 124, 82, T(162, 34, 'GASTOS', 14, '#C9202C') + bar3(120, 86, 84, 40)) + per(52, 84, 1.1, { r: '#2F6FD4', b: [[-13, 9], [20, -8]] })),
    escena('Una auditora en una obra', '#8ACDF4', '#EFF9FF', calle() + D('M130 108V52H224V108Z', '#D9A06A', OS, 1.8) + D0('M130 70H224M130 90H224M162 52V108M194 52V108', 0, '#8A5230', 1.8) + dam(56, 86, 1.1, { r: '#33507E', z: lent, b: [[-13, 9], [22, 0]] }) + lupa(100, 80, .94)),
    escena('Vecinos preguntan a su alcalde', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + trj(200, 78, 1.06, { z: meda('#2FAE4E'), m: 'o' }) + D('M180 92H220V122H180Z', '#A8683A', OS, 1.6) + sen(44, 84, 1.04, { b: [[-13, 9], [14, -22]] }) + glob(56, 10, 104, 24, '¿y las cuentas?', -1, 11.500) + camp(94, 88, 1) + chul(138, 88, 1))]);

  // ── Parte 7
  tira('cddelitos', () => [
    escena('Un carterista saca un celular', '#DDEBFA', '#F6FBFF', calle() + dam(100, 86, 1.08, { r: '#F2A02A' }) + D('M108 88h18v20h-18Z', '#8A2E8E', OS, 1.3) + per(160, 86, 1.08, { r: '#5E6474', m: 'n', b: [[-22, 4], [13, 9]] }) + cel(132, 84, .7)),
    escena('Un asaltante amenaza', '#1E2748', '#46558C', C(30, 22, 10, '#FFF2B8') + D0('M0 104H240V135H0Z', '#5E6474') + huaq(70, 84, 1.08, { b: [[-13, 9], [22, -4]] }) + pist(94, 74, .9) + esco(168, 90, 1, { l: 1, m: 'o', b: [[-14, -18], [14, -18]] })),
    escena('Una nota de extorsión', '#FFD9C0', '#FFF4EA', calle() + P(172, 108, .9, auto(0, 0, 1, '#E3323E')) + per(56, 86, 1.08, { r: '#2FAE6E', m: 't', b: [[-13, 9], [20, -4]] }) + docu(82, 40, 48, 50, 'PAGA O…', 8.500)),
    escena('Un falso alquiler por internet', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + sen(52, 84, 1.08, { b: [[-13, 9], [20, 0]] }) + bill(90, 82, .9) + D('M116 16H222V96H116Z', '#23202E', OS, 1.8) + D('M122 22H216V90H122Z', '#EAF6FF') + cbar(130, 80, 34, 32, '#F2C27A') + T(192, 48, 'SE', 11, '#C9202C') + T(192, 62, 'ALQUILA', 9.500, '#C9202C') + malE(206, 92, 11)),
    escena('Dos hombres intercambian un sobre', '#1E2748', '#46558C', C(206, 22, 10, '#FFF2B8') + D0('M0 104H240V135H0Z', '#5E6474') + huaq(84, 84, 1.08, { b: [[-13, 9], [20, 2]] }) + trj(156, 84, 1.08, { m: 'n', b: [[-20, 2], [13, 9]] }) + D('M106 80h28v16h-28Z', '#E4C88A', OS, 1.3) + bill(120, 78, .56))]);
  LAM.cdsegur = N => vb(345, '#E4EEF8', '#F7FAFD', 'cdse', mar4(N, [[8, 24, '#D4E8F8'], [236, 24, '#D4DCF0'], [8, 188, '#FFE9C0'], [236, 188, '#DDF2DC']],
    G('translate(8 24)', suP() + poli(54, 82, 1.02, { b: [[-13, 9], [13, 9]] }) + auto(136, 110, .96, '#2FAE4E')) +
    G('translate(236 24)', suP() + D0('M150 114V36H128', 0, '#5E6474', 4) + D('M116 34h16v8h-16Z', '#FFE45A', OS, 1.2) + D0('M118 42L96 112H150L132 42Z', 'rgba(255,240,150,.55)') + gorro(56, 82, 1.02)) +
    G('translate(8 188)', suP('#B98A5E') + sen(38, 84, .94) + camp(82, 84, .94) + per(126, 84, .94, { r: '#2F6FD4', b: [[-13, 9], [14, -20]] }) + cel(140, 62, .7) + andi(170, 84, .94)) +
    G('translate(236 188)', suP('#7EBE62') + esco(50, 86, .92, { b: [[-14, -16], [14, -16]] }) + esco(144, 86, .92, { l: 1 }) + C(98, 108, 9, '#fff', st(OS, 1.6)) + D('M98 104l4 3l-1.500 5h-5l-1.500 -5Z', OS)) +
    L(N, 0, 106, 22, null) + L(N, 1, 334, 22, null) + L(N, 2, 106, 186, null) + L(N, 3, 334, 186, null)), 'Quiénes cuidan la seguridad: policía, municipio, vecinos y escuela');

  // ── Parte 8
  LAM.cdpazdia = N => vb(345, '#E4EEF8', '#F7FAFD', 'cdpz', mar4(N, [[8, 24, '#FFE9C0'], [236, 24, '#D9ECFF'], [8, 188, '#DDF2DC'], [236, 188, '#E8DCF6']],
    G('translate(8 24)', suP('#B98A5E') + sen(48, 82, .98) + per(150, 82, .98, { r: '#2F6FD4' }) + come(70, 92, 58, 24) + esco(100, 74, .8) + D('M70 92H128V100H70Z', '#A8683A', OS, 1.5)) +
    G('translate(236 24)', suP('#B98A5E') + esco(48, 86, .92, { m: 't' }) + esco(94, 86, .96, { l: 1, b: [[-12, 9], [18, -8]] }) + esco(158, 86, .92, { m: 'n' }) + malE(130, 44, 10)) +
    G('translate(8 188)', suP() + camp(58, 82, 1, { b: [[-13, 9], [22, 2]] }) + andi(138, 82, 1, { b: [[-22, 2], [13, 9]] }) + docu(88, 28, 22, 28, '', 5)) +
    G('translate(236 188)', suP('#B98A5E') + marco(74, 16, 104, 58, [0, 1, 2, 3].map(i => P(92 + i * 23, 46, .5, D('M-14 22Q-14 6 0 6Q14 6 14 22Z', '#5E6474', OS, 1.6) + C(0, -4, 11, PT, st(OS, 1.6)))).join('')) + vela(108, 112) + vela(146, 112) + andi(40, 84, .96, { p: '#D4D8E0' })) +
    L(N, 0, 106, 22, null) + L(N, 1, 334, 22, null) + L(N, 2, 106, 186, null) + L(N, 3, 334, 186, null)), 'La paz de cada día: en casa, en el colegio, en el barrio y en el país');
})();
