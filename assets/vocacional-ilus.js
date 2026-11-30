// Modo Cachimbo · Test vocacional: una ilustración por pregunta (mismo orden que
// MCVocacional.PREGUNTAS). SVG de 120×120 pintado con el color del tipo (--c):
//   trazo = color del tipo · .f = relleno suave · .s = relleno lleno · .t = detalle claro · .g = trazo tenue
(function () {
  var I = [
    // 0 R · Reparar una bicicleta o una moto
    '<path class="g" d="M8 98h104"/><circle class="f" cx="32" cy="76" r="20"/><circle cx="32" cy="76" r="20"/><circle class="f" cx="88" cy="76" r="20"/><circle cx="88" cy="76" r="20"/>' +
    '<path class="g" d="M32 56v40M12 76h40M88 56v40M68 76h40"/><path d="M32 76l18-26h26l12 26M50 50l10 26 16-26M44 42h14M74 38l4 12M70 38h10"/><circle class="s" cx="60" cy="76" r="4"/>' +
    '<path class="t" d="M96 18l-8 8m0 0l-5-1-3 3 4 4 3-3zM96 18l3-3 4 4-3 3"/>',
    // 1 I · Experimentos en un laboratorio
    '<path class="g" d="M10 102h100"/><path class="f" d="M30 70h28l10 22a6 6 0 0 1-5 8H25a6 6 0 0 1-5-8z"/><path d="M36 30v28L20 92a6 6 0 0 0 5 8h38a6 6 0 0 0 5-8L52 58V30M32 30h24"/>' +
    '<circle class="t" cx="38" cy="84" r="3"/><circle class="t" cx="50" cy="78" r="2"/><path class="f" d="M80 64h18v34a4 4 0 0 1-4 4H84a4 4 0 0 1-4-4z"/><path d="M80 44v54a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V44M76 44h26"/>' +
    '<circle class="s" cx="44" cy="18" r="3"/><circle class="s" cx="54" cy="10" r="2"/><circle class="t" cx="90" cy="30" r="3"/>',
    // 2 A · Dibujar, pintar o diseñar afiches
    '<path d="M24 100l12-30M76 100L64 70M50 70v30"/><rect class="f" x="18" y="14" width="64" height="56" rx="4"/><rect x="18" y="14" width="64" height="56" rx="4"/>' +
    '<path class="t" d="M28 58l14-18 10 12 8-8 12 14z"/><circle class="s" cx="66" cy="28" r="6"/><path d="M104 22L84 62l-4 10 8-7 20-40z"/><path class="t" d="M98 34l6 3"/>',
    // 3 S · Enseñar a niños a leer y escribir
    '<rect class="f" x="10" y="14" width="74" height="48" rx="4"/><rect x="10" y="14" width="74" height="48" rx="4"/><path class="t" d="M22 30l6-10 6 10M24 26h8M42 20v10h6M58 20h-6v10h6M52 25h5"/><path class="g" d="M22 44h48M22 52h34"/>' +
    '<circle cx="96" cy="38" r="9"/><path d="M80 80c0-12 7-22 16-22s16 10 16 22M88 64l-16-12"/><circle class="f" cx="34" cy="84" r="7"/><circle cx="34" cy="84" r="7"/><path d="M22 106c0-8 5-13 12-13s12 5 12 13"/>' +
    '<circle class="f" cx="62" cy="86" r="6"/><circle cx="62" cy="86" r="6"/><path d="M52 106c0-7 4-11 10-11s10 4 10 11"/>',
    // 4 E · Vender productos y convencer a los clientes
    '<path class="f" d="M14 40h92l-6 14H20z"/><path d="M14 40h92M20 54v46M100 54v46M14 40l8-20h76l8 20M10 100h100"/><path class="g" d="M34 20l-4 20M60 20v20M86 20l4 20"/>' +
    '<rect class="f" x="30" y="66" width="22" height="26" rx="3"/><rect x="30" y="66" width="22" height="26" rx="3"/><path class="t" d="M36 74h10"/>' +
    '<path d="M66 80h30v12H66z"/><path class="s" d="M74 70a7 7 0 1 1 14 0 7 7 0 0 1-14 0z"/><path class="t" d="M81 66v8M78 68h6"/>',
    // 5 C · Cuentas de ingresos y gastos
    '<rect class="f" x="18" y="12" width="56" height="84" rx="6"/><rect x="18" y="12" width="56" height="84" rx="6"/><rect class="t" x="26" y="20" width="40" height="16" rx="2"/>' +
    '<path d="M28 48h8M42 48h8M56 48h8M28 60h8M42 60h8M56 60h8M28 72h8M42 72h8M28 84h8M42 84h8"/><path class="s" d="M56 70h8v18h-8z"/>' +
    '<circle class="f" cx="92" cy="80" r="16"/><circle cx="92" cy="80" r="16"/><path class="t" d="M97 72h-7a4 4 0 0 0 0 8h4a4 4 0 0 1 0 8h-8M92 68v4M92 88v4"/><path class="g" d="M84 30l8 10 8-14 8 6"/>',
    // 6 R · Armar o arreglar un aparato eléctrico
    '<rect class="f" x="16" y="40" width="64" height="50" rx="6"/><rect x="16" y="40" width="64" height="50" rx="6"/><circle cx="36" cy="65" r="10"/><path class="t" d="M36 58v7l5 3"/><path d="M56 56h14M56 66h14M56 76h8"/>' +
    '<path d="M80 72c14 0 14 18 26 18M106 84v12M110 84v12"/><path class="s" d="M44 14l-8 16h10l-6 16 16-20H46l6-12z"/><path class="t" d="M92 22l14 14M96 18l14 14-4 4-14-14z"/>',
    // 7 I · Investigar por qué aparece una enfermedad
    '<circle class="f" cx="50" cy="52" r="30"/><circle cx="50" cy="52" r="30"/><path d="M72 74l26 26" stroke-width="7"/>' +
    '<circle class="s" cx="50" cy="52" r="9"/><path class="t" d="M50 37v6M50 61v6M35 52h6M59 52h6M40 42l4 4M56 58l4 4M60 42l-4 4M44 58l-4 4"/><circle class="g" cx="96" cy="26" r="8"/><circle class="g" cx="18" cy="96" r="6"/>',
    // 8 A · Tocar un instrumento o cantar
    '<path class="f" d="M46 64c-10-4-24 0-24 16s14 24 26 20c8-3 8-10 14-12 8-2 10-10 4-16-5-5-12-4-20-8z"/><path d="M46 64c-10-4-24 0-24 16s14 24 26 20c8-3 8-10 14-12 8-2 10-10 4-16-5-5-12-4-20-8z"/>' +
    '<circle class="t" cx="42" cy="82" r="6"/><path d="M48 76l46-46M88 24l12 12M90 30l-6-6"/><path class="g" d="M38 90l18-18"/>' +
    '<path class="s" d="M84 70a5 5 0 1 0 0 .1zM100 64a5 5 0 1 0 0 .1z"/><path d="M89 70V52l16-4v16"/><path class="t" d="M18 30c4-6 10-6 14 0M14 22c7-10 15-10 22 0"/>',
    // 9 S · Escuchar y aconsejar a un amigo
    '<circle class="f" cx="32" cy="64" r="11"/><circle cx="32" cy="64" r="11"/><path d="M12 106c0-14 9-24 20-24s20 10 20 24"/><circle class="f" cx="88" cy="64" r="11"/><circle cx="88" cy="64" r="11"/><path d="M68 106c0-14 9-24 20-24s20 10 20 24"/>' +
    '<path class="f" d="M14 16h40a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H32l-8 8v-8h-4a6 6 0 0 1-6-6V22a6 6 0 0 1 6-6z"/><path d="M20 16h34a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H32l-8 8v-8h-4a6 6 0 0 1-6-6V22a6 6 0 0 1 6-6z"/>' +
    '<path class="s" d="M88 30c-4-6-14-2-10 6l10 9 10-9c4-8-6-12-10-6z"/><path class="t" d="M26 29h24"/>',
    // 10 E · Poner tu propio negocio
    '<path class="g" d="M8 104h104"/><path class="f" d="M20 52h80v52H20z"/><path d="M20 52v52M100 52v52M14 52h92L98 30H22z"/><path class="t" d="M34 30l-4 22M50 30l-2 22M70 30l2 22M86 30l4 22"/>' +
    '<rect x="30" y="66" width="22" height="38"/><rect class="t" x="62" y="64" width="28" height="20" rx="2"/><circle class="s" cx="47" cy="86" r="2"/>' +
    '<path class="s" d="M60 6l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
    // 11 C · Ordenar documentos y archivos
    '<rect class="f" x="22" y="24" width="76" height="80" rx="4"/><rect x="22" y="24" width="76" height="80" rx="4"/><path d="M22 51h76M22 78h76"/>' +
    '<path class="t" d="M52 36h16M52 63h16M52 90h16"/><path class="s" d="M44 16h32v10H44z"/><path d="M80 10l10 10M86 6h10v10"/><path class="g" d="M30 16h-6M100 40h10M100 70h10"/>',
    // 12 R · Manejar maquinaria en una obra
    '<path class="g" d="M6 104h108"/><rect class="f" x="14" y="80" width="62" height="20" rx="10"/><rect x="14" y="80" width="62" height="20" rx="10"/><circle cx="24" cy="90" r="4"/><circle cx="45" cy="90" r="4"/><circle cx="66" cy="90" r="4"/>' +
    '<path class="f" d="M22 80V56h26l10 12v12z"/><path d="M22 80V56h26l10 12v12M34 56v-14h14v14"/><path class="t" d="M38 60v10h14"/>' +
    '<path d="M58 66l26-34 16 18"/><path class="s" d="M96 50l12 6-6 16-14-4z"/><path class="g" d="M84 32l4-12"/>',
    // 13 I · Observar células con un microscopio
    '<path class="g" d="M14 104h70"/><path d="M24 104h52M50 104V88M34 88h32M58 30l-18 32M52 24l14 8-6 10-14-8zM40 62a20 20 0 0 0 26 18"/><path class="f" d="M34 70h22v8H34z"/><path d="M30 74h30"/>' +
    '<circle class="f" cx="92" cy="36" r="22"/><circle cx="92" cy="36" r="22"/><circle class="t" cx="84" cy="30" r="6"/><circle class="s" cx="84" cy="30" r="2"/><circle class="t" cx="100" cy="44" r="5"/><circle class="s" cx="100" cy="44" r="1.6"/><path class="g" d="M74 52l-10 8"/>',
    // 14 A · Actuar en una obra o video
    '<path class="f" d="M10 12c14 14 14 70 0 92M110 12c-14 14-14 70 0 92"/><path d="M10 12h100M10 12c14 14 14 70 0 92M110 12c-14 14-14 70 0 92"/>' +
    '<path class="f" d="M38 40h26v14c0 10-6 16-13 16s-13-6-13-16z"/><path d="M38 40h26v14c0 10-6 16-13 16s-13-6-13-16z"/><path class="t" d="M44 50h4M54 50h4M46 60c3 3 7 3 10 0"/>' +
    '<path class="s" d="M60 58h24v14c0 9-5 14-12 14s-12-5-12-14z"/><path class="t" d="M66 66h3M75 66h3M67 79c3-3 7-3 10 0"/><path class="g" d="M30 96h60"/>',
    // 15 S · Cuidar a personas enfermas o mayores
    '<path class="g" d="M8 104h104"/><path class="f" d="M14 72h70v14H14z"/><path d="M14 56v48M84 72v32M14 86h70M14 72h70"/><circle cx="30" cy="62" r="8"/><path class="t" d="M42 64h36"/>' +
    '<circle class="f" cx="98" cy="40" r="9"/><circle cx="98" cy="40" r="9"/><path d="M86 104V64c0-8 5-12 12-12s12 4 12 12v40"/><path d="M86 70l-16 6"/>' +
    '<path class="s" d="M52 18h8v8h8v8h-8v8h-8v-8h-8v-8h8z"/>',
    // 16 E · Dirigir a un equipo
    '<circle class="s" cx="60" cy="24" r="10"/><path d="M42 62c0-12 8-22 18-22s18 10 18 22"/><path class="t" d="M58 40l2 8 2-8"/>' +
    '<circle class="f" cx="24" cy="78" r="8"/><circle cx="24" cy="78" r="8"/><path d="M10 106c0-10 6-18 14-18s14 8 14 18"/><circle class="f" cx="60" cy="82" r="8"/><circle cx="60" cy="82" r="8"/><path d="M46 110c0-10 6-18 14-18s14 8 14 18"/>' +
    '<circle class="f" cx="96" cy="78" r="8"/><circle cx="96" cy="78" r="8"/><path d="M82 106c0-10 6-18 14-18s14 8 14 18"/><path class="g" d="M48 58L30 70M72 58l18 12M60 62v10"/>',
    // 17 C · Tablas y cuadros en Excel
    '<rect class="f" x="10" y="16" width="100" height="78" rx="6"/><rect x="10" y="16" width="100" height="78" rx="6"/><path d="M10 32h100M10 50h100M10 68h100M38 16v78M66 16v78"/>' +
    '<path class="s" d="M10 22a6 6 0 0 1 6-6h94v16H10z"/><rect class="t" x="66" y="50" width="22" height="18"/><path class="t" d="M18 42h12M18 60h12M18 78h12"/><path class="g" d="M46 42h12M46 60h12M74 42h12M46 78h12"/>',
    // 18 R · Construir un mueble
    '<path class="g" d="M8 104h104"/><path class="f" d="M16 58h62v10H16z"/><path d="M16 58h62v10H16zM22 68v36M72 68v36M22 86h50"/>' +
    '<path d="M90 26l-26 26M84 20l12 12-6 6-12-12z"/><path class="s" d="M84 20l12 12 6-6-12-12z"/><path class="t" d="M30 44h28M30 44l-4-6M58 44l4-6"/><path class="g" d="M96 70l10 10M100 84v10"/>',
    // 19 I · Problemas de matemática o física
    '<rect class="f" x="10" y="14" width="100" height="70" rx="6"/><rect x="10" y="14" width="100" height="70" rx="6"/>' +
    '<path class="t" d="M22 34c4-10 10-10 12 0s8 10 12 0M56 30h10M56 36h10M74 28l10 12M84 28L74 40"/><path class="t" d="M22 60h14M29 53v14M46 54h10l-10 12h10M66 60h10M86 52c-6 0-8 4-8 8s2 8 8 8"/>' +
    '<path d="M40 84l-6 22M80 84l6 22"/><circle class="s" cx="98" cy="96" r="4"/><path class="g" d="M98 92V78"/>',
    // 20 A · Escribir cuentos, poemas o canciones
    '<path class="f" d="M14 30c14-6 30-6 46 2v70c-16-8-32-8-46-2z"/><path d="M14 30c14-6 30-6 46 2v70c-16-8-32-8-46-2zM60 32c12-8 26-8 38-2v32"/><path class="t" d="M22 46c10-3 20-3 30 1M22 58c10-3 20-3 30 1M22 70c10-3 20-3 26 1"/>' +
    '<path d="M108 34L76 88l-4 14 10-10 32-54z"/><path class="s" d="M108 34l6 4-4 6-6-4z"/><path class="g" d="M66 72c4 4 8 4 12 0"/>',
    // 21 S · Voluntariado en tu comunidad
    '<path class="g" d="M8 104h104"/><path class="f" d="M30 52l30-22 30 22v52H30z"/><path d="M22 58l38-30 38 30M30 52v52M90 52v52"/><path class="s" d="M60 92c-6-9-20-7-18 4 1 6 8 10 18 16 10-6 17-10 18-16 2-11-12-13-18-4z" transform="translate(0 -26)"/>' +
    '<path d="M16 96c6-4 12-4 18 0l12-6M104 96c-6-4-12-4-18 0l-12-6"/><path class="t" d="M50 104V86h20v18"/>',
    // 22 E · Delegado o líder del salón
    '<path class="f" d="M40 50h40v30c0 10-9 18-20 18s-20-8-20-18z"/><path d="M40 50h40v30c0 10-9 18-20 18s-20-8-20-18z"/><path class="t" d="M52 66h16M60 58v16"/>' +
    '<path d="M60 98v8M46 108h28"/><path class="s" d="M60 14l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"/><path class="g" d="M20 30l8 6M100 30l-8 6M16 60h10M94 60h10"/>',
    // 23 C · Revisar que los datos no tengan errores
    '<rect class="f" x="14" y="12" width="66" height="88" rx="6"/><rect x="14" y="12" width="66" height="88" rx="6"/>' +
    '<path class="t" d="M24 30l4 4 8-8M24 52l4 4 8-8M24 74l4 4 8-8"/><path d="M44 30h26M44 52h26M44 74h18"/><circle class="f" cx="86" cy="80" r="16"/><circle cx="86" cy="80" r="16"/><path d="M98 92l12 12" stroke-width="6"/><path class="s" d="M80 76l12 8M92 76l-12 8"/>',
    // 24 R · Sembrar y cuidar cultivos
    '<circle class="s" cx="94" cy="22" r="10"/><path class="g" d="M94 4v4M94 36v4M76 22h4M108 22h4"/><path class="f" d="M6 92c20-8 88-8 108 0v14H6z"/><path d="M6 92c20-8 88-8 108 0"/>' +
    '<path d="M30 88V64M30 72c-8 0-12-6-12-12 8 0 12 6 12 12zM30 66c8 0 12-6 12-12-8 0-12 6-12 12zM60 86V54M60 64c-10 0-14-8-14-14 10 0 14 8 14 14zM60 58c10 0 14-8 14-14-10 0-14 8-14 14zM90 88V68M90 74c-7 0-10-5-10-10 7 0 10 5 10 10z"/>' +
    '<path class="t" d="M22 100h10M54 100h12M84 100h10"/>',
    // 25 I · Cómo se contaminan los ríos y el mar
    '<path class="f" d="M6 70c12-8 22 8 34 0s22 8 34 0 22 8 34 0v36H6z"/><path d="M6 70c12-8 22 8 34 0s22 8 34 0 22 8 34 0M6 88c12-8 22 8 34 0s22 8 34 0 22 8 34 0"/>' +
    '<path d="M22 64V30h20l10 14v20"/><path class="g" d="M30 30l-2-14M44 44h-6"/><path class="s" d="M70 52c-4-6 0-12 6-16 0 6 8 10 4 16-2 4-8 4-10 0z"/>' +
    '<circle class="f" cx="92" cy="38" r="12"/><circle cx="92" cy="38" r="12"/><path d="M100 46l10 10"/><circle class="t" cx="44" cy="96" r="2"/><circle class="t" cx="72" cy="94" r="3"/>',
    // 26 A · Grabar y editar videos para redes
    '<rect class="f" x="36" y="10" width="48" height="84" rx="8"/><rect x="36" y="10" width="48" height="84" rx="8"/><path class="s" d="M54 40v20l16-10z"/><path class="t" d="M44 76h32M44 76h18"/>' +
    '<circle class="s" cx="60" cy="86" r="0"/><path d="M14 30h14M14 30v10M106 30H92M106 30v10M14 80h14M14 80V70M106 80H92M106 80V70"/><path class="t" d="M30 104h60M50 98v12M70 98v12"/><path class="s" d="M98 14c-3-4-10-1-7 4l7 6 7-6c3-5-4-8-7-4z"/>',
    // 27 S · Explicar un tema a un compañero
    '<circle class="f" cx="30" cy="54" r="10"/><circle cx="30" cy="54" r="10"/><path d="M12 102c0-14 8-24 18-24s18 10 18 24M40 84l18-10"/><circle class="f" cx="90" cy="54" r="10"/><circle cx="90" cy="54" r="10"/><path d="M72 102c0-14 8-24 18-24s18 10 18 24"/>' +
    '<rect class="f" x="40" y="82" width="40" height="22" rx="2"/><rect x="40" y="82" width="40" height="22" rx="2"/><path class="t" d="M60 82v22"/>' +
    '<path class="s" d="M60 14a12 12 0 0 1 7 22v6H53v-6a12 12 0 0 1 7-22z"/><path class="t" d="M54 48h12"/><path class="g" d="M40 22l-8-4M80 22l8-4M60 4V0"/>',
    // 28 E · Negociar precios con proveedores
    '<path class="f" d="M8 60l22-16 18 6 14-8 26 4 24 18-18 22-26-14-30 4z"/><path d="M8 60l18 20M112 64L94 86M30 44l-22 16M88 46l24 18"/>' +
    '<path d="M48 50l-14 14c-3 3 1 8 5 6l16-10 22 20c3 3 8-1 5-5L70 62M56 58l16 14M62 52l14 12M44 76l6 6M38 82l6 6"/>' +
    '<circle class="s" cx="60" cy="20" r="11"/><path class="t" d="M64 15h-5a3 3 0 0 0 0 6h3a3 3 0 0 1 0 6h-6M60 12v3M60 27v3"/>',
    // 29 C · Controlar el inventario de una tienda
    '<path class="g" d="M8 104h104"/><path d="M12 20v84M108 20v84M12 46h96M12 74h96"/>' +
    '<rect class="f" x="20" y="28" width="18" height="18"/><rect x="20" y="28" width="18" height="18"/><rect class="f" x="42" y="32" width="14" height="14"/><rect x="42" y="32" width="14" height="14"/><rect class="s" x="22" y="56" width="22" height="18"/><rect x="50" y="60" width="16" height="14"/>' +
    '<rect class="f" x="70" y="28" width="30" height="42" rx="4"/><rect x="70" y="28" width="30" height="42" rx="4"/><path class="t" d="M76 38h4M76 48h4M76 58h4M84 38h10M84 48h10M84 58h6"/><path d="M20 82h20v22M46 86h18v18"/>',
    // 30 R · Instalar cables de luz o tuberías
    '<path class="f" d="M14 22h44v30H14z"/><path d="M14 22h44v30H14zM36 52v22c0 8 6 14 14 14h20"/><path class="t" d="M28 30v14M44 30v14"/><path class="s" d="M70 80h16v16H70z"/>' +
    '<path d="M86 88h18M100 20v18c0 6-4 10-10 10H80v12"/><path class="g" d="M96 14h8v6h-8z"/><circle class="f" cx="80" cy="66" r="6"/><circle cx="80" cy="66" r="6"/><path class="t" d="M18 92l12-12M24 98l12-12"/>',
    // 31 I · Cómo funciona el cuerpo humano
    '<circle class="f" cx="60" cy="20" r="11"/><circle cx="60" cy="20" r="11"/><path class="f" d="M42 38h36l-4 34H46z"/><path d="M42 38h36l-4 34H46zM42 38l-14 30M78 38l14 30M50 72l-4 36M70 72l4 36"/>' +
    '<path class="s" d="M66 48c-2-4-8-2-6 2l6 6 6-6c2-4-4-6-6-2z" transform="translate(-6 0)"/><path class="t" d="M54 62h12M60 56v14" opacity=".0"/><path class="t" d="M14 92c8-8 12 8 20 0M86 92c8-8 12 8 20 0"/>',
    // 32 A · Tomar fotos artísticas
    '<rect class="f" x="12" y="32" width="96" height="64" rx="10"/><rect x="12" y="32" width="96" height="64" rx="10"/><path d="M38 32l6-12h32l6 12"/>' +
    '<circle cx="60" cy="64" r="20"/><circle class="s" cx="60" cy="64" r="11"/><circle class="t" cx="55" cy="59" r="3"/><rect class="t" x="88" y="42" width="10" height="6" rx="2"/><path class="g" d="M22 42h8"/>',
    // 33 S · Juegos y actividades para niños
    '<circle class="f" cx="34" cy="70" r="22"/><circle cx="34" cy="70" r="22"/><path class="t" d="M14 64c12 6 28 6 40 0M34 48c-8 14-8 30 0 44"/>' +
    '<path class="f" d="M74 20h30l-15 26z"/><path d="M74 20h30l-15 26zM89 46v14"/><path class="g" d="M89 60c-8 8-4 18 4 22"/>' +
    '<rect class="s" x="70" y="82" width="16" height="16" rx="2"/><rect x="88" y="82" width="16" height="16" rx="2"/><rect class="f" x="79" y="66" width="16" height="16" rx="2"/><rect x="79" y="66" width="16" height="16" rx="2"/><path class="t" d="M10 20l4 4M18 14v6M24 22l-4 4"/>',
    // 34 E · Hablar en público para presentar una idea
    '<path class="f" d="M30 74h44l-6 32H36z"/><path d="M30 74h44l-6 32H36zM24 74h56"/><circle cx="52" cy="38" r="10"/><path d="M36 74c0-12 7-20 16-20s16 8 16 20"/>' +
    '<path d="M66 58l10-8"/><circle class="s" cx="79" cy="47" r="5"/><path class="t" d="M88 36c6 4 6 14 0 18M96 30c10 8 10 22 0 30"/><path class="g" d="M14 40h10M18 26l8 6M18 54l8-6"/>',
    // 35 C · Hacer trámites y llenar formularios
    '<rect class="f" x="18" y="14" width="64" height="88" rx="6"/><rect x="18" y="14" width="64" height="88" rx="6"/><rect class="s" x="36" y="8" width="28" height="12" rx="3"/>' +
    '<rect class="t" x="28" y="34" width="8" height="8"/><path d="M42 38h28"/><rect class="t" x="28" y="52" width="8" height="8"/><path d="M42 56h28"/><rect class="t" x="28" y="70" width="8" height="8"/><path d="M42 74h18"/>' +
    '<path d="M106 56L76 96l-4 10 9-6 30-40z"/><path class="g" d="M30 90c6-4 10 4 16 0"/>',
    // 36 R · Criar y cuidar animales en una granja
    '<path class="g" d="M6 104h108"/><path class="f" d="M62 46l24-18 24 18v58H62z"/><path d="M56 50l30-24 30 24M62 46v58M110 46v58M76 104V76h20v28M76 76l20 28M96 76l-20 28"/>' +
    '<path class="f" d="M14 70c0-8 6-12 14-12h12c8 0 12 4 12 10v12c0 6-4 8-10 8H24c-6 0-10-4-10-10z"/><path d="M14 70c0-8 6-12 14-12h12c8 0 12 4 12 10v12c0 6-4 8-10 8H24c-6 0-10-4-10-10zM20 88v16M44 88v16M46 58l4-8M52 62h-6"/>' +
    '<circle class="s" cx="30" cy="70" r="4"/><circle class="t" cx="42" cy="74" r="3"/>',
    // 37 I · Analizar datos para descubrir algo nuevo
    '<path d="M14 14v90h92"/><path class="f" d="M14 92l20-22 18 10 20-28 22-16 12 8v60H14z"/><path d="M14 92l20-22 18 10 20-28 22-16 12 8"/>' +
    '<circle class="s" cx="34" cy="70" r="3.5"/><circle class="s" cx="52" cy="80" r="3.5"/><circle class="s" cx="72" cy="52" r="3.5"/><circle class="s" cx="94" cy="36" r="3.5"/>' +
    '<path class="t" d="M94 14l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path class="g" d="M14 60h92M14 36h92"/>',
    // 38 A · Decorar el interior de una casa
    '<path class="g" d="M6 104h108"/><path class="f" d="M20 76c0-6 4-10 10-10h60c6 0 10 4 10 10v14H20z"/><path d="M20 76c0-6 4-10 10-10h60c6 0 10 4 10 10v14H20zM14 80h12v20M106 80H94v20M26 90h68"/>' +
    '<rect x="44" y="22" width="32" height="24" rx="2"/><path class="t" d="M48 42l8-10 6 6 4-4 6 8"/><path d="M16 66V44M10 44h12l-2-12h-8z"/><path class="s" d="M100 52c-6-4-4-14 4-16 2 8-2 14-4 16zM104 66V52"/>',
    // 39 S · Entrenar a un equipo deportivo
    '<rect class="f" x="10" y="20" width="100" height="70" rx="4"/><rect x="10" y="20" width="100" height="70" rx="4"/><path class="g" d="M60 20v70"/><circle class="g" cx="60" cy="55" r="12"/>' +
    '<path class="t" d="M26 40l6 6M32 40l-6 6M26 66l6 6M32 66l-6 6"/><circle class="s" cx="86" cy="42" r="4"/><circle class="s" cx="86" cy="70" r="4"/><path d="M34 46c14 2 22 8 26 20s16 6 22 4"/><path d="M78 66l4 4-6 2"/>' +
    '<path class="s" d="M44 100h22l6 6H38z"/><path d="M52 100v-6"/>',
    // 40 E · Administrar un hotel o un restaurante
    '<path class="f" d="M20 74a40 40 0 0 1 80 0z"/><path d="M20 74a40 40 0 0 1 80 0zM12 74h96M60 34v-6"/><circle class="s" cx="60" cy="24" r="5"/>' +
    '<path d="M24 86h72"/><path class="t" d="M30 98h60"/><path class="g" d="M40 60c4-10 12-16 20-16"/>',
    // 41 C · Calcular sueldos y pagos de impuestos
    '<rect class="f" x="10" y="28" width="72" height="44" rx="6"/><rect x="10" y="28" width="72" height="44" rx="6"/><circle cx="46" cy="50" r="10"/><path class="t" d="M49 45h-4a2.5 2.5 0 0 0 0 5h2a2.5 2.5 0 0 1 0 5h-5M46 42v3M46 55v3"/>' +
    '<path class="g" d="M18 36h8M66 64h8"/><rect class="f" x="66" y="52" width="44" height="56" rx="6"/><rect x="66" y="52" width="44" height="56" rx="6"/><rect class="s" x="72" y="58" width="32" height="10" rx="2"/>' +
    '<path class="t" d="M76 78h4M88 78h4M100 78h0M76 88h4M88 88h4M76 98h4M88 98h4"/><path d="M98 76v4M96 78h4M96 92l4 4M100 92l-4 4"/>',
    // 42 R · Trabajar en un barco pesquero o en el puerto
    '<path class="f" d="M6 84c12-6 22 6 34 0s22 6 34 0 22 6 34 0v22H6z"/><path d="M6 96c12-6 22 6 34 0s22 6 34 0 22 6 34 0"/>' +
    '<path class="f" d="M18 66h84l-12 18H30z"/><path d="M18 66h84l-12 18H30zM44 66V38h22v28M72 66V20M72 20l26 30"/><rect class="t" x="50" y="44" width="10" height="8"/><path class="s" d="M98 50v12l-6-4"/><path class="g" d="M14 30c4-4 8 0 12-4M88 16c4-4 8 0 12-4"/>',
    // 43 I · El universo, los planetas y las estrellas
    '<circle class="f" cx="52" cy="62" r="24"/><circle cx="52" cy="62" r="24"/><ellipse cx="52" cy="62" rx="44" ry="12" transform="rotate(-18 52 62)"/><path class="t" d="M36 54c6-4 14-4 20 0"/>' +
    '<circle class="s" cx="96" cy="24" r="7"/><path class="t" d="M22 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM100 88l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/><circle class="g" cx="80" cy="102" r="2"/><circle class="g" cx="14" cy="96" r="2"/>',
    // 44 A · Diseñar ropa o accesorios
    '<path class="f" d="M42 18c0 8 8 14 18 14s18-6 18-14l18 10 12 24-16 6v48H28V58l-16-6 12-24z"/><path d="M42 18c0 8 8 14 18 14s18-6 18-14l18 10 12 24-16 6v48H28V58l-16-6 12-24z"/>' +
    '<path class="t" d="M60 32v74"/><circle class="s" cx="68" cy="50" r="3"/><circle class="s" cx="68" cy="66" r="3"/><circle class="s" cx="68" cy="82" r="3"/><path class="g" d="M28 70h64"/><path d="M100 100l10-30"/>',
    // 45 S · Orientar a jóvenes sobre su futuro
    '<path class="g" d="M6 104h108"/><path class="f" d="M24 104L54 50h12l30 54z"/><path d="M24 104L54 50h12l30 54M60 56v8M60 74v10M60 92v8"/>' +
    '<path d="M60 50V22"/><path class="s" d="M60 22h26l-6 8 6 8H60z"/><circle class="t" cx="24" cy="26" r="10"/><path class="t" d="M24 16v-4M24 40v-4M14 26h-4M38 26h-4"/>',
    // 46 E · Hacer campaña para ganar una elección
    '<rect class="f" x="24" y="56" width="72" height="50" rx="4"/><rect x="24" y="56" width="72" height="50" rx="4"/><path d="M44 56h32"/><path class="t" d="M48 80h24"/>' +
    '<path class="s" d="M50 22h20v34H50z"/><path class="t" d="M54 38l4 4 8-8"/><path d="M18 30l10 6M102 30l-10 6M14 52h12M94 52h12"/><path class="g" d="M60 8v6"/>',
    // 47 C · Seguir un procedimiento paso a paso
    '<rect class="f" x="10" y="14" width="34" height="22" rx="6"/><rect x="10" y="14" width="34" height="22" rx="6"/><path class="t" d="M20 25h14"/>' +
    '<path d="M27 36v12h33"/><rect class="f" x="60" y="40" width="34" height="22" rx="6"/><rect x="60" y="40" width="34" height="22" rx="6"/><path class="t" d="M70 51h14"/>' +
    '<path d="M77 62v12H44"/><rect class="s" x="10" y="74" width="34" height="22" rx="6"/><path d="M27 96v10h66"/><path class="t" d="M20 85l4 4 8-8"/><path class="s" d="M93 100l12 6-12 6z" transform="translate(0 -6)"/>'
  ];
  window.MCVocIlus = function (i) { return I[i] ? '<svg class="esc" viewBox="0 0 120 120" aria-hidden="true">' + I[i] + '</svg>' : ''; };
})();
