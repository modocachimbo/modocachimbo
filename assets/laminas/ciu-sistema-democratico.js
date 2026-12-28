/* Láminas de Ciudadanía 05 «Sistema Democrático». Necesita hu-kit.js, eco-kit.js y ciu-kit.js, que teoria.js baja antes. */
(function () {
  const { C, CA, D, D0, E, FO, G, L, LAM, NE, OS, P, PM, PT, T, abue, abuo, afro, andi, bala, bar3, barr, calle, calleC, camp, campo, campoC, cand, casc, cbar, cedu, chul, cieloC, come, cong, conta, cora, cruz, cto, cuar, dam, dni, docu, edP, escd, escena, esco, eti, flec, glob, hemi, juez, lent, letC, ley, libM, lupa, malE, male, mar4, mazo, meda, mega, mili, munE, obr, pala, per, pien, piz, pres, reja, relo, sell, sen, som, st, suP, temp, tira, trj, urna, vb, zz } = window.MCCiu;
  const cabina = (x, y, k) => P(x, y, k, som(0, 1, 24, 3) + D('M-24 -58H24V0H-24Z', '#2F6FD4', OS, 1.8) + D0('M-18 -52H18V0H-18Z', '#1E3A7E') + D('M-20 -46H20V-14Q10 -10 0 -14Q-10 -10 -20 -14Z', '#EAF2FA', OS, 1.3) + D0('M-10 -45V-14M0 -45V-14M10 -45V-14', 0, '#A8B8CC', 1.2));   // cámara secreta
  const grie = (x, y, k, c, q) => munE(x, y, k, { r: c || '#fff', c: '#F2E4C4', p: '#4A2A18', s: PM, ...(q || {}), z: D('M-11 -13L12 24H-13Z', '#E8DCC0', OS, 1.1) + D0('M-8 -13L10 10', 0, '#C9402E', 2) });
  const muro5 = (t, c) => D(`M126 12H230V32H126Z`, c || '#2F6FD4', OS, 1.5) + letC(178, 26.500, t, 11, '#fff');
  // ── Parte 1
  tira('cddemohis', () => [
    escena('Ciudadanos de Atenas votan en la plaza', '#8ACDF4', '#EFF9FF', campo(FO.mont(92, '#C2B89A', 40), '#E4D2AA') + temp(176, 98, .82, '', 1, '#F4EEDC') + grie(38, 86, 1.02, '#fff', { b: [[-13, 9], [16, -22]] }) + grie(76, 86, 1.02, '#F2D27A', { b: [[-13, 9], [16, -22]] }) + grie(114, 88, 1.02, '#CFE0F4')),
    escena('Un hombre rico vota y otro queda fuera', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + trj(52, 84, 1.06, { r: '#5E3A2E', b: [[-13, 9], [22, -4]], z: D('M-15 -33H15V-30H-15Z', '#23202E', OS, 1.2) + D('M-10 -33L-11 -52H11L10 -33Z', '#23202E', OS, 1.3) }) + urna(104, 122, 1.1) + D0('M146 24V118', 0, '#7A4A20', 5) + D0('M146 58H232', 0, '#7A4A20', 5) + dam(174, 86, 1, { r: '#8A5AB4', m: 't' }) + obr(212, 86, 1, { m: 't' })),
    escena('Personas diversas votan hoy', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + urna(120, 122, 1.2) + andi(38, 84, 1) + abuo(76, 84, 1, { b: [[-13, 9], [20, 0]] }) + dam(164, 84, 1, { r: '#2FAE6E', b: [[-20, 0], [13, 9]] }) + afro(202, 84, 1))]);
  LAM.cdprinci = N => vb(345, '#E4EEF8', '#F7FAFD', 'cdpr', mar4(N, [[8, 24, '#D9ECFF'], [236, 24, '#FFE9C0'], [8, 188, '#DDF2DC'], [236, 188, '#F6DCEC']],
    G('translate(8 24)', suP() + dam(52, 82, 1.02, { r: '#D9567E', b: [[-13, 9], [16, -4]] }) + mega(78, 66, .9) + glob(104, 20, 76, 26, 'yo opino…', -1, 12)) +
    G('translate(236 24)', suP('#B98A5E') + urna(98, 116, 1.1) + trj(40, 80, 1, { b: [[-13, 9], [22, 0]] }) + camp(158, 80, 1, { b: [[-22, 0], [13, 9]] })) +
    G('translate(8 188)', suP() + per(62, 80, 1.02, { r: '#2F6FD4', b: [[-13, 9], [22, 2]] }) + afro(126, 80, 1.02, { b: [[-22, 2], [13, 9]] }) + glob(18, 14, 60, 22, 'azul', -1, 11) + glob(120, 14, 60, 22, 'rojo', 1, 11)) +
    G('translate(236 188)', suP('#B98A5E') + trj(56, 80, 1.02, { b: [[-13, 9], [24, -2]] }) + pres(140, 80, 1.02, { p: CA, b: [[-24, -2], [13, 9]] }) + D0('M84 72q14 -10 28 0', 0, '#D9202C', 5) + D0('M84 72q14 -10 28 0', 0, '#fff', 1.6))) +
    L(N, 0, 106, 22, null) + L(N, 1, 334, 22, null) + L(N, 2, 106, 186, null) + L(N, 3, 334, 186, null), 'Cuatro principios: libertad, igualdad, tolerancia y alternancia');

  // ── Parte 2
  zz('cdtipodem', 'Tres formas de decidir: votar una consulta, elegir representantes y vigilar', [
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + docu(26, 46, 66, 60, 'CONSULTA', 10) + eti(46, 88, 'SÍ', '#D9F5B8', 24) + eti(74, 88, 'NO', '#FFD0C8', 26) + urna(146, 164, 1.2) + andi(108, 132, 1.04) + per(188, 132, 1.04, { r: '#2F6FD4' })),
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#E4C08A', '#8A4A2A') + hemi(146, 138, 120, 5) + eti(146, 60, 'CONGRESO', '#FFE45A', 74) + dam(46, 130, 1.1, { r: '#2FAE6E', b: [[-13, 9], [20, -8]] })),
    () => cieloC('#8ACDF4', '#EFF9FF', campoC() + D('M120 146V96H200V146Z', '#D9A06A', OS, 1.8) + D0('M120 112H200M120 130H200M146 96V146M174 96V146', 0, '#8A5230', 1.8) + eti(160, 78, 'OBRA', '#FFE45A', 48) + dam(48, 132, 1.08, { r: '#D9567E', b: [[-13, 9], [20, -2]] }) + docu(66, 94, 36, 42, 'S/', 12) + chul(26, 136, .8))]);
  tira('cdperudem', () => [
    escena('Una cédula y una urna', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + cedu(52, 66, 1.6) + urna(116, 122, 1.2) + dam(184, 82, 1.08, { r: '#2FAE6E', b: [[-24, -2], [13, 9]] })),
    escena('Un joven marca Sí o No', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + docu(122, 24, 92, 74, 'REFERÉNDUM', 11) + eti(146, 74, 'SÍ', '#D9F5B8', 32) + eti(190, 74, 'NO', '#FFD0C8', 34) + per(64, 82, 1.1, { r: '#F2A02A', b: [[-13, 9], [22, -6]] }) + D0('M86 78L122 76', 0, '#2F6FD4', 4)),
    escena('Una vecina pide cuentas a su alcalde', '#8ACDF4', '#EFF9FF', calle() + casc(182, 104, 1.06, 'MUNICIPIO', '#F2D27A') + trj(140, 88, 1, { z: meda('#2F6FD4'), m: 'o' }) + andi(60, 88, 1.04, { b: [[-13, 9], [22, 0]] }) + glob(62, 8, 84, 24, '¿y el dinero?', -1, 11))]);

  // ── Parte 3
  tira('cdestder', () => [
    escena('Un funcionario ante una jueza', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + juez(60, 72, 1.08, { l: 1, p: CA }) + come(20, 92, 84, 32) + mazo(84, 80, .66) + trj(168, 82, 1.08, { m: 't', b: [[-13, 9], [13, 9]] }) + bala(208, 122, .72)),
    escena('Tres edificios que se vigilan', '#8ACDF4', '#EFF9FF', calle() + pala(48, 104, .56) + casc(124, 104, .8, 'CONGRESO', '#F2D27A') + temp(198, 104, .58, 'JUSTICIA', 13) + D0('M50 34q36 -22 70 0M128 34q34 -22 68 0', 0, '#2FAE4E', 3.6) + D0('M120 34l-3 -9M120 34l-9 -2M196 34l-3 -9M196 34l-9 -2', 0, '#2FAE4E', 3.6)),
    escena('Una mujer protegida por la ley', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + escd(72, 62, 1.9, '#2F6FD4', '') + ley(72, 58, .9) + dam(158, 82, 1.1, { r: '#2FAE6E', b: [[-13, 9], [18, -16]] })),
    escena('Una periodista investiga', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + dam(54, 82, 1.08, { r: '#C9202C', z: lent, b: [[-13, 9], [22, 0]] }) + lupa(98, 74, 1) + docu(134, 26, 86, 78, 'EL DIARIO', 12))]);
  zz('cdautorit', 'Un militar cierra el Congreso y un régimen vigila todo', [
    () => cieloC('#C9CEDC', '#EEF0F6', calleC(0, '#A8AEBA') + casc(138, 142, 1.5, 'CONGRESO', '#D4C49A') + D0('M84 104L192 140M84 140L192 104', 0, '#7A4A20', 6) + mili(50, 132, 1.14, { b: [[-13, 9], [20, -18]] })),
    () => cieloC('#8A8EA0', '#C9CCD8', cto('#6E7488', '#4A4E5E') + D('M36 46H184V100H36Z', '#8E1420', OS, 2) + E(110, 73, 38, 19, '#fff', st(OS, 2)) + C(110, 73, 13, '#4A5262', st(OS, 1.6)) + C(110, 73, 5.500, '#14181E') + [40, 75, 110, 145, 180].map(x => munE(x, 136, .92, { r: '#7E8494', c: '#5E6474', p: NE, s: PT, m: 'n' })).join(''))]);

  // ── Parte 4
  LAM.cdvoto = N => vb(330, '#E4EEF8', '#F7FAFD', 'cdvo', D0('M0 246H440V330H0Z', '#B98A5E') + D0('M0 246H440', 0, '#7A4A20', 3) + urna(220, 268, 2) + dam(52, 214, 1.3, { r: '#D9567E' }) + dni(82, 200, .8) + bala(132, 252, 1.02, 0) + per(118, 190, .4) + obr(145, 190, .4) + per(316, 214, 1.2, { r: '#2FAE6E', b: [[-18, -16], [18, -16]] }) + cabina(392, 252, 1.5) + relo(220, 78, 1.3) + T(268, 84, '18 a 70', 15, '#1B1426') +
    L(N, 0, 60, 130, null) + L(N, 1, 136, 152, null) + L(N, 2, 312, 130, null) + L(N, 3, 384, 152, null) + L(N, 4, 220, 24, null), 'Cinco características del voto alrededor de una urna');
  tira('cdsuspen', () => [
    escena('Un juez firma una interdicción', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + juez(84, 74, 1.08) + come(38, 92, 96, 32) + docu(156, 34, 62, 70, 'SENTENCIA', 9) + mazo(112, 80, .66)),
    escena('Un preso no puede votar', '#C9CEDC', '#EEF0F6', cuar('#B8BECC', '#7E8698') + reja(24, 18, 100, 102) + per(74, 84, 1, { r: '#F2A02A', m: 't' }) + barr(24, 18, 100, 102) + urna(182, 122, 1.16) + malE(208, 66, 12)),
    escena('Un exalcalde inhabilitado', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + trj(66, 82, 1.08, { m: 't', z: meda('#2F6FD4') }) + docu(120, 26, 84, 78, 'CANDIDATO', 11) + malE(162, 72, 17))]);

  // ── Parte 5
  zz('cdpartici', 'Referéndum, iniciativa, revocatoria y rendición de cuentas', [
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + docu(22, 46, 74, 66, '¿APRUEBAS?', 9.6) + eti(42, 94, 'SÍ', '#D9F5B8', 28) + eti(76, 94, 'NO', '#FFD0C8', 30) + urna(150, 164, 1.25) + dam(112, 134, 1, { r: '#D9567E' }) + afro(190, 134, 1)),
    () => cieloC('#FFE4B8', '#FFF6E2', calleC() + come(56, 134, 108, 30) + docu(84, 88, 52, 46, 'PROYECTO', 8.4) + dam(34, 130, 1.06, { r: '#2FAE6E', b: [[-13, 9], [22, 2]] }) + chul(186, 130, 1.06, { b: [[-22, 2], [13, 9]] })),
    () => cieloC('#8ACDF4', '#EFF9FF', calleC() + casc(56, 142, 1.06, 'MUNI', '#F2D27A') + trj(120, 132, 1.08, { m: 't', z: meda('#2F6FD4') }) + male(148, 168, .8) + flec(150, 104, 0, 34, '#E3323E')),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + trj(48, 130, 1.08, { z: meda('#2F6FD4'), b: [[-13, 9], [22, -4]] }) + piz(80, 44, 84, 58, '') + bar3(90, 96, 66, 44, ['#2FAE6E', '#F2A02A', '#2F6FD4']) + andi(142, 138, .9) + per(184, 136, .94, { r: '#E3323E' }))]);
  tira('cdnorefe', () => [
    escena('Derechos bajo candado', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + cora(76, 60, 2.6) + cand(76, 66, 1.1) + andi(150, 84, 1.04) + esco(198, 92, .88)),
    escena('Una boleta con impuesto fuera de consulta', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + docu(34, 24, 72, 80, 'BOLETA', 12) + T(70, 78, 'IGV 18 %', 13, '#1B1426') + urna(172, 122, 1.2) + malE(200, 62, 13)),
    escena('Dos países con un tratado firmado', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + trj(46, 82, 1.06, { b: [[-13, 9], [22, 0]] }) + dam(194, 82, 1.06, { r: '#2F4A8E', b: [[-22, 0], [13, 9]] }) + docu(88, 30, 64, 70, 'TRATADO', 11) + sell(136, 88, 9, '', '#C9202C'))]);

  // ── Parte 6
  zz('cdorgele', 'El JNE entrega credenciales, la ONPE prepara la votación y el RENIEC da el DNI', [
    () => cieloC('#FFE4B8', '#FFF6E2', cto('#F2D8A8') + eti(110, 50, 'JNE', '#FFE45A', 50) + juez(54, 128, 1.12, { b: [[-13, 9], [22, -2]] }) + docu(82, 84, 50, 44, 'GANADOR', 8.6) + cong(170, 130, 1.1, { p: CA, b: [[-22, -2], [13, 9]] })),
    () => cieloC('#DDEBFA', '#F6FBFF', cto('#D6E4F4') + eti(110, 50, 'ONPE', '#FFE45A', 58) + urna(48, 164, 1.1) + cedu(102, 104, 1.2) + dam(162, 130, 1.12, { r: '#2F6FD4', b: [[-24, -4], [13, 9]] })),
    () => cieloC('#E8DCF6', '#FAF6FE', cto('#DDD0F0') + eti(110, 50, 'RENIEC', '#FFE45A', 70) + sen(44, 130, 1.08, { b: [[-13, 9], [22, 0]] }) + dni(100, 96, 1.5) + conta(130, 164, 82, 34, '#8A9AC4') + trj(174, 124, .98))]);
  tira('cdpleno', () => [
    escena('Una jueza suprema que preside', '#FFE4B8', '#FFF6E2', cuar('#F2D8A8') + temp(60, 104, .74, 'SUPREMA', 13) + juez(166, 80, 1.12, { l: 1, p: CA, b: [[-13, 9], [16, -18]] }) + eti(166, 18, 'preside', '#FFE45A', 58)),
    escena('Un fiscal supremo', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + trj(74, 82, 1.1, { p: '#A8ACB8', z: lent, b: [[-13, 9], [22, 0]] }) + docu(102, 40, 58, 62, 'FISCALÍA', 10) + bala(200, 122, .82)),
    escena('Una abogada de Lima', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + dam(70, 82, 1.1, { r: '#23202E', b: [[-13, 9], [22, 0]] }) + male(108, 118, 1) + docu(140, 30, 78, 72, 'ABOGADOS', 11)),
    escena('Dos decanos de universidad', '#8ACDF4', '#EFF9FF', calle() + edP(66, 108, 108, 84, '#F4E4B8', 'UNIVERSIDAD', 11) + trj(38, 88, 1.02, { p: '#A8ACB8' }) + dam(204, 88, 1.02, { r: '#5E3A5E' }))]);

  // ── Parte 7
  LAM.cdqueelige = N => vb(300, '#8ACDF4', '#F3FAFF', 'cdqu', D0('M0 210H440V300H0Z', '#C9C4B8') + D0('M0 210H440', 0, '#F2EEE2', 3) + pala(82, 212, 1.02) + casc(224, 212, 1.3, 'REGIÓN', '#F2D27A') + casc(362, 212, 1.3, 'MUNICIPIO', '#E4A87A') + pres(60, 232, 1.12) + cong(110, 232, 1.12, { p: CA }) + chul(224, 232, 1.12, { z: meda('#2FAE4E') }) + trj(340, 232, 1.12, { z: meda('#2F6FD4') }) + dam(386, 232, 1.12, { r: '#D9567E' }) + L(N, 0, 82, 88, null) + L(N, 1, 224, 104, null) + L(N, 2, 362, 88, null) + T(82, 52, '5 años', 17, '#1B1426') + T(224, 68, '4 años', 17, '#1B1426') + T(362, 52, '4 años', 17, '#1B1426'), 'Elecciones generales, regionales y municipales');
  tira('cddiavot', () => [
    escena('Tres miembros de mesa', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + eti(120, 18, 'MESA 0245', '#FFE45A', 74) + dam(70, 78, 1, { r: '#D9567E' }) + per(120, 78, 1, { r: '#2FAE6E' }) + sen(170, 78, 1, { r: '#33507E' }) + come(32, 94, 176, 32) + docu(104, 70, 30, 26, 'PADRÓN', 6)),
    escena('Una joven entra a la cámara secreta', '#E8DCF6', '#FAF6FE', cuar('#DDD0F0') + cabina(166, 122, 1.62) + dam(72, 82, 1.1, { r: '#F2A02A', b: [[-13, 9], [20, 0]] }) + cedu(98, 72, .7)),
    escena('Se cuentan los votos', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + piz(130, 14, 92, 60, D0('M142 28V46M147 28V46M152 28V46M157 28V46M139 44L160 30M142 52V66M147 52V66M152 52V66', 0, '#2F6FD4', 2.4) + T(196, 42, 'A', 13, '#1B1426') + T(196, 64, 'B', 13, '#1B1426')) + per(46, 78, 1.02, { r: '#2F6FD4', b: [[-13, 9], [20, 2]] }) + dam(92, 78, 1.02, { r: '#8A5AB4' }) + come(18, 94, 104, 30) + D('M56 84h22v10h-22Z', '#fff', OS, 1.2) + D('M60 78h22v10h-22Z', '#fff', OS, 1.2))]);

  // ── Parte 8
  tira('cdotrasp', () => [
    escena('Vecinos priorizan obras', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + piz(116, 12, 108, 66, T(170, 32, '1. desagüe', 12, '#1B1426') + T(166, 50, '2. parque', 12, '#1B1426') + T(165, 68, '3. pistas', 12, '#1B1426')) + dam(24, 86, .94, { r: '#2FAE6E', b: [[-13, 9], [14, -20]] }) + per(60, 86, .94, { r: '#E3323E' }) + abue(94, 86, .94)),
    escena('Una asamblea con el alcalde en la plaza', '#8ACDF4', '#EFF9FF', calle() + casc(186, 102, 1, 'MUNICIPIO', '#F2D27A') + trj(150, 86, 1, { z: meda('#2F6FD4'), b: [[-18, -4], [13, 9]] }) + mega(128, 70, -.8) + andi(30, 90, .94) + chul(64, 90, .94) + dam(98, 92, .9, { r: '#8A5AB4' })),
    escena('Una junta vecinal vigila su barrio', '#8ACDF4', '#EFF9FF', calle() + cbar(150, 104, 80, 70, '#8AC4A0') + per(44, 86, 1.02, { r: '#F2A02A', z: D('M-10 -10H10V14H-10Z', '#D9F53A', OS, 1.1) + D0('M-10 2H10', 0, '#8A92A8', 3) }) + dam(84, 86, 1.02, { r: '#F2A02A', z: D('M-10 -10H10V14H-10Z', '#D9F53A', OS, 1.1) + D0('M-10 2H10', 0, '#8A92A8', 3) }) + D('M118 98H142L139 122H121Z', '#2FAE6E', OS, 1.6) + D('M115 92H145V98H115Z', '#1F7A46', OS, 1.5))]);
  tira('cdpartido', () => [
    escena('Ideas de un partido', '#DDEBFA', '#F6FBFF', cuar('#D6E4F4') + pien(120, 46, 32, 80, 60, cora(120, 46, 1.3)) + per(58, 84, 1.08, { r: '#2F6FD4' }) + dam(196, 84, 1.08, { r: '#2F6FD4' })),
    escena('Un plan de gobierno', '#FFE4B8', '#FFF6E2', cuar('#F6DDB0') + docu(120, 20, 92, 86, 'PLAN', 15) + cruz(148, 74, 8) + libM(184, 72, .5, '#D9202C', '') + cong(62, 82, 1.08, { p: CA, b: [[-13, 9], [24, -6]] })),
    escena('Militantes con sus banderas', '#8ACDF4', '#EFF9FF', calle() + [[26, per], [80, dam], [134, afro], [188, chul]].map(q => D0(`M${q[0] + 18} 92V20`, 0, '#7A4A20', 3) + D(`M${q[0] + 18} 20h28v18h-28Z`, '#2F6FD4', OS, 1.4) + q[1](q[0], 88, 1, { r: '#2F6FD4', b: [[-13, 9], [18, -2]] })).join(''))]);
})();
