/* Láminas de Ciudadanía 07 «El Poder Ejecutivo y Poder Legislativo». Necesita hu-kit.js, eco-kit.js y ciu-kit.js, que teoria.js baja antes. */
(function () {
  const { C, CA, D, D0, E, FO, L, LAM, NE, OS, P, PT, T, abue, abuo, afro, andi, bala, band, barr, bcr, bien, calle, cama, campoC, cand, casc, cbar, cel, chul, cieloC, come, cong, cons, cruz, cto, cuar, dam, docu, edP, escena, esco, eti, fil, flec, glob, hemi, juez, lent, letC, ley, libA, lupa, malE, male, mazo, meda, mili, mone, munE, pala, per, pien, piz, pres, reja, relo, st, temp, tira, trj, urna, vb, zz } = window.MCCiu;
  const camr = (x, y, k, t, n) => P(x, y, k, D('M-96 -132H96V0H-96Z', '#F0E2C4', '#6E5A38', 2) + D('M-104 -132L0 -166L104 -132Z', '#E4D2AA', '#6E5A38', 2) + D('M-84 -118H84V-8H-84Z', '#8A4A2A', OS, 1.6) + hemi(0, -20, 150, n) + letC(0, -138, t, 15, '#5E2A14'));   // una cámara vista por dentro
  const mic = (x, y, k) => P(x, y, k, D0('M0 0V-20', 0, '#23202E', 2.6) + E(0, -23, 4, 6, '#5E6474', st(OS, 1.2)));
  const presa = (x, y, k, q) => munE(x, y, k, { l: 1, r: '#33507E', c: '#33507E', p: NE, s: PT, m: 's', ...(q || {}), z: D0('M-9.500 -11L9 11', 0, '#D9202C', 7) + D0('M-9.500 -11L9 11', 0, '#fff', 2.4) + ((q || {}).z || '') });
  const diput = (x, y, k, q) => dam(x, y, k, { r: '#5E3A5E', ...(q || {}), z: meda() + ((q || {}).z || '') });
  // ── Parte 1
  zz('cddoscam', 'La Cámara de Diputados pregunta y el Senado revisa', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#E4C08A', '#8A4A2A') + eti(110, 48, 'DIPUTADOS', '#FFE45A', 86) + hemi(74, 138, 126, 6) + diput(172, 130, 1.06, { b: [[-13, 9], [16, -18]] })),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#D4C0EA', '#5E3A5E') + eti(110, 48, 'SENADO', '#FFE45A', 66) + hemi(66, 138, 100, 4, '#5E3A7E') + cong(144, 130, 1.08, { p: '#A8ACB8', b: [[-13, 9], [20, 0]] }) + ley(184, 102, 1, 'LEY') + lupa(184, 104, .7))]);
  tira('cdregcong', () => [
    escena('Una diputada vota según su conciencia', '#FFE4B8', '#FFF6E2', cuar('#E4C08A', '#8A4A2A') + diput(70, 82, 1.1, { b: [[-13, 9], [18, -18]] }) + pien(126, 34, 22, 90, 50, T(126, 39, 'yo decido', 9.6, '#1B1426')) + trj(196, 84, 1.04, { m: 'n' }) + malE(162, 74, 11)),
    escena('Un congresista no puede dejar el cargo', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + cong(64, 82, 1.1, { m: 'o', b: [[-13, 9], [22, -2]] }) + docu(88, 32, 72, 66, 'RENUNCIA', 11) + malE(124, 68, 15) + pala(204, 106, .4)),
    escena('Una congresista trabaja en su despacho', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + eti(186, 24, 'todo el día', '#FFE45A', 72) + relo(56, 48, 1.1) + diput(120, 78, 1.1, { b: [[-13, 9], [16, 5]] }) + come(74, 96, 146, 28) + libA(152, 94, .9) + ley(196, 74, .9))]);

  // ── Parte 2
  tira('cdelige', () => [
    escena('El defensor del Pueblo atiende a una familia', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + D('M118 10H230V30H118Z', '#C9202C', OS, 1.5) + letC(174, 24.500, 'DEFENSORÍA', 12, '#fff') + trj(180, 82, 1.06, { p: '#A8ACB8', b: [[-22, 0], [13, 9]] }) + andi(56, 84, 1.04) + esco(98, 94, .8)),
    escena('Magistrados del Tribunal Constitucional', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + [36, 78, 120, 162, 204].map((x, i) => juez(x, 80, .98, { l: i % 2, p: ['#23202E', CA, '#A8ACB8', '#23202E', '#D4D8E0'][i] })).join('') + come(12, 94, 216, 32) + cons(120, 82, .6)),
    escena('La contralora revisa gastos', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + dam(66, 82, 1.1, { r: '#33507E', z: lent, b: [[-13, 9], [22, 0]] }) + docu(124, 24, 82, 80, 'GASTOS', 13) + mone(186, 84, 11) + lupa(110, 74, 1)),
    escena('El Banco Central', '#8ACDF4', '#EFF9FF', calle() + bcr(144, 108, 1.1) + trj(48, 86, 1.06, { p: '#A8ACB8' }) + mone(214, 104, 12, 'S/'))]);
  LAM.cdorganos = N => vb(300, '#E4EEF8', '#F7FAFD', 'cdor', D0('M0 244H440V300H0Z', '#B98A5E') + D0('M0 244H440', 0, '#7A4A20', 3) + camr(118, 240, 1.02, '', 6) + D('M242 70H430V150H242Z', '#D6E4F4', OS, 1.8) + [270, 304, 368, 402].map((x, i) => [cong, diput, trj, diput][i](x, 108, .66)).join('') + come(258, 120, 156, 22) + docu(320, 92, 30, 30, 'SALUD', 7) + D('M242 182H430V262H242Z', '#E8DCF6', OS, 1.8) + [286, 336, 386].map((x, i) => [diput, cong, diput][i](x, 220, .7, i === 1 ? { p: '#A8ACB8' } : {})).join('') + come(266, 234, 140, 22) + eti(404, 196, 'receso', '#FFE45A', 44) + L(N, 0, 118, 40, null) + L(N, 1, 336, 62, null) + L(N, 2, 336, 172, null), 'Pleno, comisiones y Comisión Permanente');

  // ── Parte 3
  tira('cdinileg', () => [
    escena('La presidenta y un diputado con sus proyectos', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + presa(52, 82, 1.08, { b: [[-13, 9], [20, 0]] }) + docu(74, 46, 38, 44, 'PROY.', 9) + cong(188, 82, 1.08, { p: CA, b: [[-20, 0], [13, 9]] }) + docu(128, 46, 38, 44, 'PROY.', 9)),
    escena('Un juez, un gobernador y una médica', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + juez(50, 82, 1.06) + chul(120, 84, 1.06, { z: meda('#2FAE4E') }) + munE(190, 82, 1.06, { l: 1, r: '#fff', c: '#8AB4D4', p: NE, s: PT, m: 's', z: D0('M-6 -12Q-8 4 0 4T6 -12', 0, '#33507E', 1.8) })),
    escena('Ciudadanos juntan firmas', '#8ACDF4', '#EFF9FF', calle() + come(78, 92, 90, 30) + docu(98, 48, 50, 42, '0,3 %', 13) + dam(50, 86, 1.02, { r: '#2FAE6E', b: [[-13, 9], [24, 2]] }) + afro(196, 86, 1.02, { b: [[-24, 2], [13, 9]] }) + abue(222, 90, .86))]);
  zz('cdpromulga', 'La presidenta firma una ley y luego devuelve otra', [
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + band(34, 124, .9) + presa(104, 116, 1.12, { b: [[-13, 9], [18, 4]] }) + come(56, 136, 126, 28) + ley(150, 112, 1.1) + D0('M124 124l10 -18', 0, '#C9202C', 3.4) + bien(184, 72, 11)),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + presa(46, 130, 1.12, { m: 'n', b: [[-13, 9], [22, -2]] }) + ley(84, 100, 1.05) + flec(108, 100, 0, 28, '#E3323E') + casc(172, 142, .96, 'CONGRESO', '#F2D27A') + glob(20, 40, 84, 24, 'no estoy segura', -1, 10))]);

  // ── Parte 4
  zz('cdcontrolp', 'Interpelación, censura, confianza e investigación', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#E4C08A', '#8A4A2A') + hemi(68, 138, 114, 5) + dam(172, 120, 1.08, { r: '#33507E', m: 'o' }) + D('M150 132H196V170H150Z', '#A8683A', OS, 1.6) + mic(164, 134, .9) + T(104, 66, '¿?', 22, '#E3323E')),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + casc(56, 142, .96, 'CONGRESO', '#F2D27A') + dam(126, 132, 1.1, { r: '#33507E', m: 't' }) + male(158, 166, .8) + flec(156, 98, 0, 34, '#E3323E')),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + trj(60, 118, 1.1, { b: [[-16, -16], [16, -16]] }) + D('M38 132H84V170H38Z', '#A8683A', OS, 1.6) + mic(52, 134, .9) + glob(76, 44, 72, 26, 'apóyenme', -1, 11) + hemi(156, 138, 100, 4)),
    () => cieloC('#8ACDF4', '#EFF9FF', D0('M4 112H216V174H4Z', '#4AA4E4') + D('M4 104H78L88 126L74 122L70 130H4ZM216 104H150L138 124L152 122L154 130H216Z', '#A8B0C0', OS, 1.8) + D('M94 140L128 128L134 142L100 152Z', '#A8B0C0', OS, 1.6) + cong(38, 74, .9, { b: [[-13, 9], [18, 0]] }) + diput(184, 74, .9, { b: [[-18, 0], [13, 9]] }) + lupa(66, 78, .8))]);
  tira('cdpremier', () => [
    escena('El premier expone su plan', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + piz(114, 14, 112, 76, T(170, 36, 'PLAN', 15, '#C9202C') + D0('M128 50h70M128 62h84M128 74h56', 0, '#5E6A84', 3)) + trj(62, 82, 1.12, { p: '#A8ACB8', b: [[-13, 9], [22, -8]] })),
    escena('Los diputados opinan', '#FFE4B8', '#FFF6E2', cuar('#E4C08A', '#8A4A2A') + hemi(80, 110, 132, 5) + diput(184, 82, 1.06, { m: 'o', b: [[-13, 9], [16, -18]] }) + glob(122, 10, 64, 24, '¿cómo?', 1, 11.5))]);

  // ── Parte 5
  LAM.cdacusa = N => vb(300, '#E4EEF8', '#F7FAFD', 'cdac', D0('M0 236H440V300H0Z', '#B98A5E') + D0('M0 236H440', 0, '#7A4A20', 3) + camr(74, 234, .62, '', 5) + camr(222, 234, .62, '', 3) + temp(368, 236, 1, 'SUPREMA', 12) + D0('M142 188h16M158 188l-7 -5M158 188l-7 5M290 188h14M304 188l-7 -5M304 188l-7 5', 0, '#E3323E', 3.4) + diput(74, 252, .84, { b: [[-13, 9], [18, -14]] }) + cong(222, 252, .84, { p: '#A8ACB8' }) + mazo(256, 266, .6) + juez(394, 252, .84) + trj(346, 252, .84, { z: lent }) + L(N, 0, 74, 110, null) + L(N, 1, 222, 86, null) + L(N, 2, 330, 40, null) + D0('M360 54L366 144', 0, '#5E6A84', 1.4), 'La acusación pasa de Diputados al Senado y, si hay delito, a la Corte Suprema');
  tira('cdpermanente', () => [
    escena('Senadores y diputados en igual número', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + [30, 66, 102].map(x => cong(x, 84, .94, { p: '#A8ACB8' })).join('') + D0('M120 24V118', 0, '#8A92A8', 2.4, ' stroke-dasharray="6 5"') + [140, 176, 212].map(x => diput(x, 84, .94)).join('') + T(66, 26, '10', 18, '#5E3A7E') + T(176, 26, '10', 18, '#5E3A7E')),
    escena('Un grupo pequeño del Congreso', '#FFE4B8', '#FFF6E2', cuar('#E4C08A', '#8A4A2A') + hemi(78, 112, 140, 6) + flec(156, 60, 0, 22, '#8A5AB4') + C(206, 62, 28, '#FFE45A', st(OS, 2)) + T(206, 70, '20 %', 19, '#1B1426')),
    escena('No puede reformar la Constitución', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + diput(56, 82, 1.08, { m: 'o', b: [[-13, 9], [22, 0]] }) + cons(136, 68, 1.6) + cand(136, 78, 1.1) + malE(196, 60, 17))]);

  // ── Parte 6
  tira('cdatribu', () => [
    escena('La presidenta con la Constitución', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + band(44, 112, 1.2) + presa(126, 82, 1.12, { b: [[-13, 9], [20, 0]] }) + cons(166, 82, 1)),
    escena('El presidente visita una posta', '#8ACDF4', '#EFF9FF', calle() + edP(130, 108, 100, 78, '#F4F8FC', 'POSTA', 13) + cruz(180, 58, 8) + pres(60, 86, 1.1, { b: [[-13, 9], [18, 2]] }) + esco(96, 96, .78, { l: 1 })),
    escena('Dos presidentes firman un tratado', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + band(16, 104, .9) + D0('M216 104V34', 0, '#7A4A20', 3) + D0('M186 36H216V58H186Z', '#2F8FD4', OS, 1.3) + pres(82, 80, 1.04, { b: [[-13, 9], [18, 4]] }) + trj(158, 80, 1.04, { p: CA, b: [[-18, 4], [13, 9]] }) + come(56, 94, 128, 32) + docu(106, 70, 30, 26, 'TRATADO', 5.4)),
    escena('Un preso enfermo recibe el indulto', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + reja(16, 20, 78, 100) + barr(16, 20, 78, 100) + flec(100, 66, 0, 24, '#2FAE4E') + abuo(150, 82, 1.06, { r: '#8A92A8' }) + D0('M168 92V118', 0, '#6E4424', 3.4) + docu(184, 40, 44, 48, 'INDULTO', 8.6))]);
  LAM.cdvacan = N => vb(290, '#E4EEF8', '#F7FAFD', 'cdva', D0('M0 230H440V290H0Z', '#B98A5E') + D0('M0 230H440', 0, '#7A4A20', 3) + camr(82, 228, .74, '', 5) + camr(242, 228, .74, '', 3) + letC(82, 168, '2/3', 19, '#FFE9A0') + letC(242, 168, '2/3', 19, '#FFE9A0') + flec(322, 176, 0, 24, '#2FAE4E') + D('M368 176H420V232H368Z', '#8E1420', OS, 1.8) + dam(394, 210, 1.14, { r: '#33507E', p: CA }) + D0('M366 246H424', 0, '#5E3A20', 5) + L(N, 0, 82, 66, null) + L(N, 1, 242, 66, null) + L(N, 2, 360, 96, null), 'La vacancia: Diputados propone, el Senado decide y asume el vicepresidente');

  // ── Parte 7
  zz('cdminist', 'El premier habla ante la prensa y una ministra visita un hospital', [
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + band(34, 126, .9) + trj(112, 116, 1.14, { p: '#A8ACB8', b: [[-16, -12], [16, -12]] }) + D('M86 130H138V172H86Z', '#A8683A', OS, 1.7) + mic(100, 132, .9) + mic(112, 132, .9) + mic(124, 132, .9) + per(184, 138, .94, { r: '#F2A02A', b: [[-18, -10], [12, 9]] }) + cel(163, 128, .7)),
    () => cieloC('#FFE4EE', '#FFF6FA', cto('#F6D4E2') + D('M118 44H206V64H118Z', '#2F6FD4', OS, 1.5) + letC(162, 58.500, 'SALUD', 12, '#fff') + dam(56, 130, 1.12, { r: '#33507E', b: [[-13, 9], [20, 0]] }) + munE(104, 130, 1.1, { r: '#fff', c: '#8AB4D4', p: NE, s: PT, m: 's', b: [[-18, 0], [13, 9]], z: D0('M-6 -12Q-8 4 0 4T6 -12', 0, '#33507E', 1.8) }) + cama(174, 160, .74, ''))]);
  tira('cdrefren', () => [
    escena('Un decreto con dos firmas', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + pres(40, 82, 1.06, { b: [[-13, 9], [20, 0]] }) + docu(76, 22, 88, 84, 'DECRETO', 13) + D0('M86 88q6 -10 10 -2t12 -4M124 88q8 -12 12 -2t14 -2', 0, '#2F6FD4', 2.4) + dam(202, 82, 1.06, { r: '#33507E', b: [[-20, 0], [13, 9]] })),
    escena('Un ministro responde ante un juez', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + trj(60, 82, 1.08, { m: 'o' }) + juez(180, 74, 1.06) + come(136, 92, 90, 32) + mazo(156, 80, .66) + bala(110, 118, .7)),
    escena('Un ministro se encarga de dos carteras', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + trj(120, 82, 1.14, { b: [[-20, 4], [20, 4]] }) + male(74, 104, .9) + male(166, 104, .9) + eti(52, 60, 'Educación', '#FFE45A', 68) + eti(190, 60, 'Cultura', '#D9F5B8', 56))]);

  // ── Parte 8
  zz('cdexcepc', 'Un huaico en un pueblo y tanques en la frontera', [
    () => cieloC('#A8B8CC', '#E4EAF2', campoC(FO.mont(134, '#8A7A5E', 76, 216), '#9A7A4A') + D('M100 60Q122 86 104 110T60 174H176Q150 140 136 116T132 60Z', '#7A4A24', '#4A2A10', 1.8) + C(112, 128, 6, '#A89A84', st(OS, 1.2)) + C(126, 150, 8, '#A89A84', st(OS, 1.2)) + C(96, 158, 6, '#A89A84', st(OS, 1.2)) + cbar(160, 150, 46, 40, '#E4A87A') + mili(38, 134, 1, { b: [[-13, 9], [18, 0]] }) + esco(66, 144, .7, { m: 'o' })),
    () => cieloC('#E8A86A', '#FFE4B8', campoC(FO.mont(134, '#A8885E', 50, 216), '#C9A86A') + D('M112 150H196L188 166H120Z', '#3E4A2A', OS, 1.7) + fil(5, i => C(126 + i * 14, 158, 5.500, '#7E8A5A', st(OS, 1.2))) + D('M122 134H186L194 150H114Z', '#5E6E3A', OS, 1.7) + D('M136 118H168L174 134H132Z', '#6E7E4A', OS, 1.6) + D('M134 122H86V128H133Z', '#5E6E3A', OS, 1.4) + mili(44, 134, 1.04) + band(16, 126, .7))]);
  tira('cddisolu', () => [
    escena('Un calendario de cuatro meses y una urna', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + ['MAR', 'ABR', 'MAY', 'JUN'].map((m, i) => D(`M${14 + i * 34} 36h30v40h-30Z`, '#fff', OS, 1.5) + D0(`M${14 + i * 34} 36h30v12h-30Z`, '#D9202C') + T(29 + i * 34, 67, m, 10, '#1B1426')).join('') + urna(192, 122, 1.24)),
    escena('El Senado sigue abierto', '#E8DCF6', '#FAF6FE', cuar('#D4C0EA', '#5E3A5E') + hemi(82, 106, 132, 4, '#5E3A7E') + cong(188, 82, 1.08, { p: '#A8ACB8', b: [[-18, -14], [13, 9]] }) + eti(82, 30, 'SENADO', '#FFE45A', 66)),
    escena('No se puede en el último año', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + presa(56, 82, 1.1, { m: 'o', b: [[-13, 9], [22, -2]] }) + docu(100, 28, 74, 72, 'DISOLVER', 11) + malE(137, 70, 16) + relo(206, 62, 1.1))]);
})();
