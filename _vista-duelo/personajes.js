// Cartas como personajes (propuesta 2). Cada una: fondo con rayos del color de su grupo + personaje dibujado en SVG.
(function () {
  const O = '#1b1030';                         // contorno
  const sw = 'stroke="' + O + '" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"';
  const ojo = (x, y, r, dx, dy) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${sw}/><circle cx="${x + (dx || 0)}" cy="${y + (dy || 0)}" r="${r * .52}" fill="${O}"/><circle cx="${x + (dx || 0) - r * .2}" cy="${y + (dy || 0) - r * .22}" r="${r * .18}" fill="#fff"/>`;
  const ceja = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${O}" stroke-width="4.2" stroke-linecap="round"/>`;
  const brillo = (x, y, s) => `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}z" fill="#fff" opacity=".9"/>`;
  const sombra = (cy, rx) => `<ellipse cx="60" cy="${cy}" rx="${rx}" ry="5" fill="#000" opacity=".28"/>`;
  const FONDO = {
    sabiduria: ['#5fd3ff', '#1CB0F6', '#0a3d7a'],
    fortuna: ['#ffe680', '#FFC800', '#8a4b00'],
    guardia: ['#ecc4ff', '#CE82FF', '#3d1470'],
    asalto: ['#ffb089', '#FF4B4B', '#5c0b1c']
  };
  let n = 0;
  const fondo = g => {
    const c = FONDO[g], id = 'f' + (++n);
    let rayos = '';
    for (let i = 0; i < 12; i++) rayos += `<path d="M60 62L${60 + 120 * Math.cos(i * Math.PI / 6 - .13)} ${62 + 120 * Math.sin(i * Math.PI / 6 - .13)}L${60 + 120 * Math.cos(i * Math.PI / 6 + .13)} ${62 + 120 * Math.sin(i * Math.PI / 6 + .13)}z" fill="#fff" opacity=".09"/>`;
    return `<defs><radialGradient id="${id}" cx="50%" cy="48%" r="70%"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient></defs>
      <rect width="120" height="120" fill="url(#${id})"/>${rayos}${brillo(18, 20, 5)}${brillo(102, 30, 3.5)}${brillo(96, 98, 4)}`;
  };
  const P = {
    // ---------- Sabiduría ----------
    mitad: ['sabiduria', // Oráculo: búho mago con su bola de cristal
      sombra(104, 30) +
      `<path d="M36 50 31 30 46 41z" fill="#6b3fb8" ${sw}/><path d="M84 50 89 30 74 41z" fill="#6b3fb8" ${sw}/>
       <path d="M32 72c0-22 12-34 28-34s28 12 28 34-12 30-28 30-28-8-28-30z" fill="#8a5ad6" ${sw}/>
       <path d="M44 82c4 10 28 10 32 0" fill="#c9a7ff" opacity=".6"/>
       <path d="M42 30 60 6l18 24z" fill="#3b2b9a" ${sw}/><path d="M38 31h44" ${sw} fill="none"/>${brillo(56, 20, 4)}
       ${ojo(49, 56, 10, 1, 2)}${ojo(71, 56, 10, -1, 2)}<path d="M57 64 60 70 63 64z" fill="#FFC800" ${sw}/>
       <circle cx="60" cy="92" r="14" fill="#9ff0ff" ${sw}/><circle cx="56" cy="88" r="4" fill="#fff" opacity=".9"/>
       <path d="M44 92c-4 0-6 6-2 8M76 92c4 0 6 6 2 8" ${sw} fill="#8a5ad6"/>`],
    espia: ['sabiduria', // Ojo de halcón: halcón con catalejo
      sombra(104, 28) +
      `<path d="M30 76c0-24 13-40 30-40s30 16 30 40-13 26-30 26-30-2-30-26z" fill="#3a7bd5" ${sw}/>
       <path d="M42 84c6 12 30 12 36 0-6 4-30 4-36 0z" fill="#d7ecff" ${sw}/>
       <path d="M46 42c4-10 24-10 28 0-8-4-20-4-28 0z" fill="#25549c"/>
       ${ceja(40, 52, 54, 56)}${ceja(80, 52, 66, 56)}
       ${ojo(50, 64, 8, 1, 1)}
       <path d="M60 70l-6 10 12-2z" fill="#FFC800" ${sw}/>
       <rect x="64" y="56" width="34" height="14" rx="5" transform="rotate(-18 64 63)" fill="#c58b3a" ${sw}/>
       <circle cx="70" cy="64" r="9" fill="#9ff0ff" ${sw}/><circle cx="68" cy="62" r="3" fill="#fff"/>`],
    reloj: ['sabiduria', // Reloj de arena con cara
      sombra(108, 28) +
      `<rect x="30" y="12" width="60" height="10" rx="4" fill="#c58b3a" ${sw}/><rect x="30" y="96" width="60" height="10" rx="4" fill="#c58b3a" ${sw}/>
       <path d="M38 22c0 22 18 24 18 37s-18 15-18 37h44c0-22-18-24-18-37s18-15 18-37z" fill="#d6f4ff" ${sw}/>
       <path d="M44 28h32c-2 10-10 16-16 20-6-4-14-10-16-20z" fill="#FFC800"/>
       <path d="M42 94c2-12 10-18 18-20 8 2 16 8 18 20z" fill="#FFC800"/><path d="M60 58v14" stroke="#FFC800" stroke-width="3"/>
       ${ojo(51, 36, 6.5, 0, 1)}${ojo(69, 36, 6.5, 0, 1)}<path d="M55 45q5 4 10 0" stroke="${O}" stroke-width="3" fill="none" stroke-linecap="round"/>
       <path d="M92 44h14M99 37v14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
    // ---------- Fortuna ----------
    doble: ['fortuna', // Corona doble: rey chiquito
      sombra(106, 30) +
      `<path d="M28 80c0-20 14-32 32-32s32 12 32 32-14 24-32 24-32-4-32-24z" fill="#C6E000" ${sw}/>
       <path d="M30 46 38 18l12 16 10-20 10 20 12-16 8 28z" fill="#FFC800" ${sw}/>
       <circle cx="60" cy="36" r="6" fill="#FF4B4B" ${sw}/>${brillo(46, 30, 3)}
       ${ojo(48, 72, 9, 0, 1)}${ojo(72, 72, 9, 0, 1)}
       <path d="M50 88q10 9 20 0z" fill="#5a1a1a" ${sw}/>
       <rect x="78" y="86" width="26" height="18" rx="6" fill="#fff" ${sw}/><text x="91" y="100" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="14" fill="${O}">x2</text>`],
    apuesta: ['fortuna', // Dado de oro con cara
      sombra(108, 32) +
      `<path d="M60 14 98 34v44L60 100 22 78V34z" fill="#FFC800" ${sw}/>
       <path d="M22 34 60 54 98 34" fill="none" ${sw}/><path d="M60 54v46" ${sw}/>
       <path d="M60 14 98 34 60 54 22 34z" fill="#ffe680"/><path d="M60 14 98 34 60 54 22 34z" fill="none" ${sw}/>
       <path d="M60 54 98 34v44L60 100z" fill="#e0a000"/><path d="M60 54 98 34v44L60 100z" fill="none" ${sw}/>
       <ellipse cx="60" cy="34" rx="6" ry="3.5" fill="${O}"/><circle cx="80" cy="56" r="3.6" fill="${O}"/><circle cx="88" cy="70" r="3.6" fill="${O}"/><circle cx="72" cy="78" r="3.6" fill="${O}"/>
       ${ojo(34, 62, 7, 1, 0)}${ojo(50, 70, 7, 1, 0)}<path d="M36 80q8 8 16 4" stroke="${O}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`],
    ladron: ['fortuna', // Botín: costal ladrón con antifaz
      sombra(108, 32) +
      `<path d="M46 22h28l-6 12H52z" fill="#a8743a" ${sw}/>
       <path d="M50 34c-18 8-26 24-26 40 0 18 14 30 36 30s36-12 36-30c0-16-8-32-26-40z" fill="#c68f4e" ${sw}/>
       <path d="M48 34h24" stroke="#FFC800" stroke-width="5" stroke-linecap="round"/>
       <path d="M32 60c10-6 46-6 56 0l-4 12c-10-4-38-4-48 0z" fill="${O}"/>
       ${ojo(48, 64, 6, 1, 0)}${ojo(72, 64, 6, 1, 0)}
       <path d="M52 84q8 6 16 0" stroke="${O}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
       <circle cx="92" cy="94" r="12" fill="#FFC800" ${sw}/><text x="92" y="99" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="14" fill="#8a4b00">$</text>`],
    // ---------- Guardia ----------
    escudo: ['guardia', // Fénix
      sombra(106, 28) +
      `<path d="M30 60C14 50 10 32 14 22c8 10 18 14 26 14z" fill="#FF9600" ${sw}/><path d="M90 60c16-10 20-28 16-38-8 10-18 14-26 14z" fill="#FF9600" ${sw}/>
       <path d="M48 46c-6-8-4-18 2-24 0 8 4 10 6 12 0-10 4-18 10-22-2 8 2 14 6 18 2-4 2-8 0-12 8 6 10 18 4 28z" fill="#FFC800" ${sw}/>
       <path d="M34 74c0-20 12-32 26-32s26 12 26 32-12 28-26 28-26-8-26-28z" fill="#FF4B4B" ${sw}/>
       <path d="M46 86c4 8 24 8 28 0" fill="#ffd0a0" opacity=".7"/>
       ${ojo(50, 66, 8, 0, 1)}${ojo(70, 66, 8, 0, 1)}<path d="M55 76 60 84 65 76z" fill="#FFC800" ${sw}/>
       <path d="M48 102l-4 8M72 102l4 8" ${sw}/>`],
    espejo: ['guardia', // Espejo con cara
      sombra(110, 22) +
      `<rect x="54" y="82" width="12" height="24" rx="5" fill="#c58b3a" ${sw}/>
       <ellipse cx="60" cy="50" rx="32" ry="38" fill="#e8b4ff" ${sw}/>
       <ellipse cx="60" cy="50" rx="24" ry="30" fill="#d6f4ff" ${sw}/>
       <path d="M44 34l10-10M44 46l20-20" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>
       ${ojo(51, 52, 7, 0, 1)}${ojo(69, 52, 7, 0, 1)}<path d="M53 64q7 6 14 0" stroke="${O}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
       <path d="M98 30a34 34 0 0 1 4 32" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M96 56l6 8 6-9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],
    elixir: ['guardia', // Elixir: poción con cara
      sombra(108, 30) +
      `<rect x="50" y="10" width="20" height="12" rx="3" fill="#c58b3a" ${sw}/>
       <path d="M52 22v16C36 44 28 58 28 72c0 20 14 32 32 32s32-12 32-32c0-14-8-28-24-34V22z" fill="#e9f8ff" ${sw}/>
       <path d="M30 70c8-6 52-6 60 0 1 18-12 30-30 30S29 88 30 70z" fill="#b36bff"/>
       <path d="M52 22v16C36 44 28 58 28 72c0 20 14 32 32 32s32-12 32-32c0-14-8-28-24-34V22z" fill="none" ${sw}/>
       ${ojo(50, 78, 7, 0, 1)}${ojo(70, 78, 7, 0, 1)}<path d="M54 90q6 5 12 0" stroke="${O}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
       <circle cx="40" cy="64" r="3" fill="#fff"/><circle cx="78" cy="88" r="2.5" fill="#fff" opacity=".8"/>
       <path d="M96 26v14M89 33h14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
    // ---------- Asalto ----------
    hielo: ['asalto', // Glaciar: cubo de hielo travieso
      sombra(106, 32) +
      `<rect x="26" y="34" width="68" height="68" rx="14" fill="#bdf0ff" ${sw}/>
       <path d="M32 46c0-6 4-8 8-8h16" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>
       <path d="M26 46l-6-14 14 4zM94 46l6-14-14 4z" fill="#e8fbff" ${sw}/>
       ${ceja(40, 58, 54, 63)}${ceja(80, 58, 66, 63)}
       ${ojo(48, 70, 7, 1, 1)}${ojo(72, 70, 7, -1, 1)}
       <path d="M48 86q12 -6 24 0" stroke="${O}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
       <path d="M40 102l4 8 4-8M70 102l4 10 4-10" fill="#bdf0ff" ${sw}/>`],
    terremoto: ['asalto', // Sismo: roca con grietas de lava
      sombra(108, 36) +
      `<path d="M22 92c-4-22 6-46 22-54 10-12 30-10 40-2 14 6 20 28 16 56z" fill="#7d6a8f" ${sw}/>
       <path d="M30 62l10 6-4 10M88 58l-8 10 6 8M60 92l-4-10 6-6" stroke="#FF9600" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
       ${ceja(40, 52, 54, 58)}${ceja(80, 52, 66, 58)}
       ${ojo(48, 64, 7, 1, 1)}${ojo(72, 64, 7, -1, 1)}
       <path d="M48 80h24l-3 6H51z" fill="#5a1a1a" ${sw}/>
       <path d="M10 108l10-8 8 6 10-10M110 108l-10-8-8 6-10-10" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`],
    robar: ['asalto', // Arenas del tiempo: despertador ladrón
      sombra(108, 30) +
      `<path d="M34 30a10 10 0 0 1 14-10M86 30a10 10 0 0 0-14-10" stroke="${O}" stroke-width="10" stroke-linecap="round" fill="none"/>
       <path d="M34 30a10 10 0 0 1 14-10M86 30a10 10 0 0 0-14-10" stroke="#FFC800" stroke-width="5" stroke-linecap="round" fill="none"/>
       <circle cx="60" cy="64" r="36" fill="#FF9600" ${sw}/><circle cx="60" cy="64" r="27" fill="#fff4e0" ${sw}/>
       <path d="M60 64V46M60 64l12 6" stroke="${O}" stroke-width="4" stroke-linecap="round"/>
       ${ceja(42, 50, 52, 56)}${ceja(78, 50, 68, 56)}
       ${ojo(48, 62, 5.5, 1, 0)}${ojo(72, 62, 5.5, 1, 0)}
       <path d="M48 78q12 8 24 -2" stroke="${O}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
       <path d="M40 98l-6 10M80 98l6 10" ${sw}/>
       <rect x="84" y="86" width="28" height="16" rx="6" fill="#fff" ${sw}/><text x="98" y="99" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="12" fill="#FF4B4B">-8s</text>`],
    furia: ['asalto', // Furia: llama con vincha
      sombra(108, 28) +
      `<path d="M60 8c4 14 16 18 14 32 8-6 8-16 6-22 14 14 18 30 18 44 0 22-16 38-38 38S22 84 22 62c0-12 6-24 16-30-2 8 0 14 4 18-2-18 8-30 18-42z" fill="#FF9600" ${sw}/>
       <path d="M60 40c6 10 22 18 22 34 0 14-10 24-22 24S38 88 38 74c0-10 8-16 12-20 0 6 2 10 6 12-2-10 0-18 4-26z" fill="#FFC800"/>
       <path d="M30 60c18-6 42-6 60 0l-2 9c-18-5-38-5-56 0z" fill="#FF4B4B" ${sw}/><path d="M90 62l12-4-4 10" fill="#FF4B4B" ${sw}/>
       ${ceja(42, 74, 54, 79)}${ceja(78, 74, 66, 79)}
       ${ojo(49, 84, 6.5, 0, 1)}${ojo(71, 84, 6.5, 0, 1)}
       <path d="M53 96q7 -4 14 0" stroke="${O}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`]
  };
  window.PERSONAJE = k => `<svg viewBox="0 0 120 120" aria-hidden="true">${fondo(P[k][0])}${P[k][1]}</svg>`;
})();
