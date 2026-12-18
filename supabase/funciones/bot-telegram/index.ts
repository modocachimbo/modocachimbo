// =========================================================
// Modo Cachimbo · Edge Function «bot-telegram»
// Bot de Telegram para alumnos, GRATIS: valida pagos con la IA (como la web),
// responde dudas con Gemini y cuida el grupo (bienvenida, reglas, borra enlaces).
// Necesita supabase/207-bot-telegram.sql ya corrido.
//
// Cómo ponerlo (una sola vez):
// 1) Telegram → @BotFather → /newbot → nombre «Modo Cachimbo» y usuario (ej. ModoCachimboBot).
//    Copia el token que te da (NO lo mandes por chat a nadie).
// 2) Supabase → Edge Functions → Deploy a new function → Via Editor → nombre: bot-telegram
//    → borra lo que trae, pega todo este archivo → Deploy.
//    Luego en la función → Details → apaga «Verify JWT with legacy secret» (Enforce JWT) → Save.
// 3) Edge Functions → Secrets → Add new secret:
//      TELEGRAM_BOT_TOKEN = el token de @BotFather
//      TELEGRAM_SECRETO   = una clave inventada larga (solo letras y números, ej. mc7Hq2pLx9…)
//      TELEGRAM_GRUPO     = (opcional) el enlace de invitación del grupo, ej. https://t.me/+AbCd…
//    GEMINI_API_KEY ya existe (la usa leer-yape).
// 4) Abre en tu navegador (una vez):
//      https://tvcrhogybfxphpzpjnis.supabase.co/functions/v1/bot-telegram?instalar=TU_TELEGRAM_SECRETO
//    Debe decir «listo». Ya puedes escribirle al bot.
// 5) Grupo: en Telegram → Nuevo grupo → agrega al bot → hazlo administrador
//    (permiso «Eliminar mensajes»). En @BotFather → /setjoingroups → Enable.
// =========================================================
import { createClient } from 'npm:@supabase/supabase-js@2.49.4';

// ---------- Lo que sabe el bot (edítalo si algo cambia; los PRECIOS salen solos de Supabase) ----------
const SABER = `
Eres «Nova 360», el búho asistente de Modo Cachimbo en Telegram. Hablas en español de Perú, cercano y breve (máximo 6 líneas), con 1 emoji como mucho. Tuteas.

QUÉ ES MODO CACHIMBO
- Web y app (modocachimbo.com) para prepararse para el examen de admisión de la Universidad Nacional José Faustino Sánchez Carrión (UNJFSC, Huacho): CEPRE/CPU y Ordinario.
- Tiene: cursos por área con teoría, práctica y repaso; simulacros con nota y puesto; flashcards; duelos con amigos; clanes; laboratorio con simuladores; música para estudiar (Cachimbo Music); racha, XP, diamantes y tienda de skins.
- Áreas: Matemática, Ciencia y Tecnología, Comunicación, Ciencias Sociales.

PLANES
- Gratis: los ciclos pasados de cada curso.
- Plan Amatista: un área completa (incluye el ciclo actual) + Biblioteca.
- Plan Leyenda: TODO (todas las áreas) + descargas para estudiar sin internet.
- Descargas PDF: paquetes de PDF al día por 30 días.
- Duraciones: 2 semanas, 1 mes o 3 meses (ciclo).

CÓMO PAGAR
- Por Yape, Plin u otro banco al 928 030 708.
- Se puede pagar aquí mismo con el botón «💳 Pagar un plan» (o /pagar), o en la web: Tienda → Planes.
- Después del pago llega al Correo de la web; el alumno toca «Obtener» y desde ahí cuentan los días.
- El ID de 5 números del alumno está en su perfil de la web.

REGLAS PARA TI
- Si te preguntan precios, usa SOLO la lista de PRECIOS DE HOY que te paso. No inventes descuentos.
- Si te piden ayuda con un curso (una duda de biología, un problema de matemática, etc.), explica claro y corto, paso a paso.
- Si no sabes algo de Modo Cachimbo, o es un reclamo, un pago con problemas o algo de su cuenta, di que escriba /persona.
- Nunca pidas contraseñas ni datos de tarjeta. Nunca digas que un pago está aprobado: eso lo dice el sistema.
`;

const REGLAS_GRUPO = `📌 Reglas del grupo Modo Cachimbo
1. Respeto siempre. Nada de insultos ni burlas.
2. Solo temas de estudio y admisión UNJFSC.
3. Sin enlaces ni publicidad (el bot los borra).
4. Pagos y datos personales, por privado con el bot.
5. ¿Una duda? Menciona al bot o respóndele a su mensaje.`;


const TOKEN = Deno.env.get('TELEGRAM_BOT_TOKEN') || '';
const SECRETO = Deno.env.get('TELEGRAM_SECRETO') || '';
const GRUPO = Deno.env.get('TELEGRAM_GRUPO') || '';
const GEMINI = Deno.env.get('GEMINI_API_KEY') || '';
const MODELOS = [Deno.env.get('GEMINI_MODELO') || '', 'gemini-flash-lite-latest', 'gemini-flash-latest', 'gemini-2.5-flash'].filter(Boolean);
const PREGUNTAS_DIA = 25;            // preguntas a la IA por persona al día (cuida la cuota gratis)
const YAPE = '928 030 708';
const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });

// ---------- Telegram ----------
type Btn = { text: string; callback_data?: string; url?: string };
async function tg(metodo: string, datos: Record<string, unknown>) {
  const r = await fetch(`https://api.telegram.org/bot${TOKEN}/${metodo}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos),
  });
  return r.json();
}
let hilo: number | undefined;   // tema del grupo (Temas) donde escribió el alumno
const enviar = (chat: number, texto: string, botones?: Btn[][], responder?: number) =>
  tg('sendMessage', {
    chat_id: chat, text: texto, parse_mode: 'HTML', disable_web_page_preview: true,
    ...(hilo ? { message_thread_id: hilo } : {}),
    ...(botones ? { reply_markup: { inline_keyboard: botones } } : {}),
    ...(responder ? { reply_parameters: { message_id: responder, allow_sending_without_reply: true } } : {}),
  });
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const sol = (m: number) => 'S/ ' + (Number.isInteger(m) ? String(m) : m.toFixed(2));

const MENU: Btn[][] = [
  [{ text: '💳 Pagar un plan', callback_data: 'pagar' }, { text: '📦 Mi pago', callback_data: 'mipago' }],
  [{ text: '❓ Hacer una pregunta', callback_data: 'preguntar' }, { text: '🙋 Hablar con una persona', callback_data: 'persona' }],
  ...(GRUPO ? [[{ text: '👥 Entrar al grupo', url: GRUPO }]] : []),
  [{ text: '🌐 Abrir Modo Cachimbo', url: 'https://modocachimbo.com' }],
];

// ---------- Estado del chat ----------
type Chat = { chat: number; usuario: string | null; paso: string | null; datos: Record<string, unknown>; historial: { r: string; t: string }[]; dia: string | null; preguntas: number };
async function leerChat(chat: number): Promise<Chat> {
  const { data } = await sb.from('bot_tg_chats').select('*').eq('chat', chat).maybeSingle();
  return (data as Chat) || { chat, usuario: null, paso: null, datos: {}, historial: [], dia: null, preguntas: 0 };
}
const guardar = (c: Chat) => sb.from('bot_tg_chats').upsert(c);

// ---------- Planes y precios (en vivo, los mismos de la web) ----------
const AREAS: [string, string][] = [['matematica', 'Matemática'], ['ciencia-tecnologia', 'Ciencia y Tecnología'], ['comunicacion', 'Comunicación'], ['ciencias-sociales', 'Ciencias Sociales']];
const PERIODOS: [string, string][] = [['quince', '2 semanas'], ['mes', '1 mes'], ['ciclo', '3 meses']];
const PDF: [string, string][] = [['p3', '3 PDF al día'], ['p7', '7 PDF al día'], ['p12', '12 PDF al día']];
async function precio(plan: string, periodo: string, area: string | null) {
  const { data } = await sb.rpc('yape_plan_precio', { p_plan: plan, p_periodo: periodo, p_area: area });
  const x = Array.isArray(data) ? data[0] : null;
  return x ? { monto: Number(x.monto), detalle: String(x.detalle), antes: x.antes ? Number(x.antes) : null } : null;
}
async function preciosDeHoy(): Promise<string> {
  const l: string[] = [];
  for (const [p, n] of PERIODOS) {
    const a = await precio('area', p, 'matematica'), t = await precio('total', p, null);
    if (a) l.push(`Amatista (1 área) ${n}: ${sol(a.monto)}`);
    if (t) l.push(`Leyenda (todo) ${n}: ${sol(t.monto)}`);
  }
  for (const [p, n] of PDF) { const d = await precio('descarga', p, null); if (d) l.push(`Descargas PDF ${n} por 30 días: ${sol(d.monto)}`); }
  return l.join('\n');
}

// ---------- IA (Gemini gratis) ----------
async function gemini(partes: unknown[], sistema?: string, json?: unknown) {
  let ultimo = '';
  for (const modelo of MODELOS) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': GEMINI },
      body: JSON.stringify({
        ...(sistema ? { system_instruction: { parts: [{ text: sistema }] } } : {}),
        contents: partes,
        generationConfig: json ? { temperature: 0, responseMimeType: 'application/json', responseSchema: json } : { temperature: 0.4, maxOutputTokens: 700 },
      }),
      signal: AbortSignal.timeout(40000),
    });
    if (r.status === 404 || r.status === 400 && /not found|not supported/i.test(await r.clone().text())) { ultimo = modelo + ' no existe'; continue; }
    if (!r.ok) throw new Error('Gemini ' + r.status);
    const d = await r.json();
    return { texto: d?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || '').join('') || '', modelo };
  }
  throw new Error(ultimo || 'sin modelo');
}

async function responderIA(c: Chat, chat: number, pregunta: string, quien: string, responder?: number) {
  const hoy = new Date(Date.now() - 5 * 3600e3).toISOString().slice(0, 10);   // hora de Lima
  if (c.dia !== hoy) { c.dia = hoy; c.preguntas = 0; }
  if (c.preguntas >= PREGUNTAS_DIA) { await enviar(chat, 'Por hoy ya usaste tus preguntas 🙈 Mañana seguimos. Si es urgente, escribe /persona.', undefined, responder); return; }
  if (!GEMINI) { await enviar(chat, 'La IA no está activa todavía. Escribe /persona y te ayudamos.', undefined, responder); return; }
  await tg('sendChatAction', { chat_id: chat, action: 'typing', ...(hilo ? { message_thread_id: hilo } : {}) });
  const sistema = SABER + '\nPRECIOS DE HOY (los únicos válidos):\n' + await preciosDeHoy();
  const hist = (c.historial || []).slice(-6).map((h) => ({ role: h.r, parts: [{ text: h.t }] }));
  let texto = '';
  try {
    texto = (await gemini([...hist, { role: 'user', parts: [{ text: `${quien}: ${pregunta.slice(0, 1500)}` }] }], sistema)).texto.trim();
  } catch (_) { texto = ''; }
  if (!texto) { await enviar(chat, 'Uy, no pude pensar la respuesta ahora 😅 Inténtalo en un ratito o escribe /persona.', undefined, responder); return; }
  c.preguntas++;
  c.historial = [...(c.historial || []), { r: 'user', t: pregunta.slice(0, 500) }, { r: 'model', t: texto.slice(0, 800) }].slice(-8);
  await guardar(c);
  await tg('sendMessage', { chat_id: chat, text: texto.slice(0, 3900), disable_web_page_preview: true, ...(hilo ? { message_thread_id: hilo } : {}),
    ...(responder ? { reply_parameters: { message_id: responder, allow_sending_without_reply: true } } : {}) });
}

// Lee la captura con la IA (mismo pedido que leer-yape)
const PROMPT_PAGO = `Esta imagen debería ser la constancia de un pago hecho en Perú con Yape, Plin, Lemon o la app de un banco a un celular.
Lee SOLO lo que se ve y responde en JSON: es_pago, es_yape, medio ("yape"|"plin"|"lemon"|"banco"|""), banco, monto (solo número con punto), codigo (3 dígitos del «Código de seguridad», solo Yape), fecha (YYYY-MM-DD), hora (HH:MM), destinatario (quien RECIBIÓ), destino_digitos (dígitos visibles del celular destino), operacion (n.º de operación completo, solo dígitos), editada (true solo si hay señales claras de edición), senales. Si un dato no se ve, "". No inventes.`;
const ESQUEMA_PAGO = {
  type: 'OBJECT',
  properties: Object.fromEntries(['es_pago', 'es_yape', 'medio', 'banco', 'monto', 'codigo', 'fecha', 'hora', 'destinatario', 'destino_digitos', 'operacion', 'editada', 'senales']
    .map((k) => [k, { type: ['es_pago', 'es_yape', 'editada'].includes(k) ? 'BOOLEAN' : 'STRING' }])),
};
function b64(buf: Uint8Array) { let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000)); return btoa(s); }

// ---------- Pagar ----------
async function pedirID(c: Chat, chat: number, otro = false) {
  if (c.usuario && !otro) {
    await enviar(chat, '¿Pagas para la misma cuenta de la vez pasada?', [[{ text: '✅ Sí, la misma', callback_data: 'misma' }, { text: '✏️ Otro ID', callback_data: 'otroid' }]]);
    return;
  }
  c.paso = 'id'; c.datos = {}; await guardar(c);
  await enviar(chat, '🧾 Escribe tu <b>ID de 5 números</b> de Modo Cachimbo.\nLo ves en tu perfil de la web (modocachimbo.com → tu foto).');
}
async function elegirPlan(chat: number) {
  await enviar(chat, '¿Qué plan quieres?', [
    [{ text: '💜 Amatista · 1 área', callback_data: 'plan:area' }],
    [{ text: '🏆 Leyenda · todo', callback_data: 'plan:total' }],
    [{ text: '📄 Descargas PDF', callback_data: 'plan:descarga' }],
  ]);
}
async function elegirPeriodo(chat: number, plan: string, area: string | null) {
  const filas: Btn[][] = [];
  for (const [p, n] of plan === 'descarga' ? PDF : PERIODOS) {
    const x = await precio(plan, p, area);
    if (x) filas.push([{ text: `${n} · ${sol(x.monto)}${x.antes ? ` (antes ${sol(x.antes)})` : ''}`, callback_data: `per:${plan}:${p}:${area || ''}` }]);
  }
  await enviar(chat, filas.length ? '¿Por cuánto tiempo?' : 'Ese plan no está disponible ahora.', filas);
}

async function recibirCaptura(c: Chat, chat: number, fileId: string) {
  const d = c.datos as { plan: string; periodo: string; area: string | null; monto: number };
  if (!c.usuario || !d.plan) { await pedirID(c, chat); return; }
  await enviar(chat, '🔎 Recibí tu captura. La estoy revisando…');
  try {
    const f = await tg('getFile', { file_id: fileId });
    const img = new Uint8Array(await (await fetch(`https://api.telegram.org/file/bot${TOKEN}/${f.result.file_path}`)).arrayBuffer());
    const ruta = `${c.usuario}/tg-${Date.now()}.jpg`;
    const sube = await sb.storage.from('yape').upload(ruta, img, { contentType: 'image/jpeg' });
    if (sube.error) throw new Error('subir');

    let lect: Record<string, unknown>;
    try {
      const r = await gemini([{ role: 'user', parts: [{ inline_data: { mime_type: 'image/jpeg', data: b64(img) } }, { text: PROMPT_PAGO }] }], undefined, ESQUEMA_PAGO);
      lect = { ...JSON.parse(r.texto.replace(/^```(?:json)?\s*|\s*```$/g, '')), modelo: r.modelo };
    } catch (e) { lect = { error: String((e as Error).message || e).slice(0, 100) }; }

    const medio = ['plin', 'lemon', 'banco'].includes(String(lect.medio)) ? String(lect.medio) : 'yape';
    const op = String(lect.operacion || '').replace(/\D/g, '');
    const cod = medio === 'yape' ? String(lect.codigo || '').replace(/\D/g, '') : op.slice(-3);
    if (!/^\d{3}$/.test(cod)) {
      await enviar(chat, '😕 No logro leer bien tu captura. Mándame una <b>captura completa y nítida</b> de la constancia (donde se vea el monto y el código o n.º de operación).');
      return;
    }
    const { data: pedido, error } = await sb.rpc('bot_tg_pedir', {
      p_chat: chat, p_usuario: c.usuario, p_plan: d.plan, p_periodo: d.periodo, p_area: d.area, p_codigo: cod, p_captura: ruta, p_medio: medio,
    });
    if (error) {
      const m = error.message;
      const txt = /yape_muchas/.test(m) ? 'Ya tienes 3 pagos esperando revisión. Espera a que te respondamos 🙏'
        : /yape_dia/.test(m) ? 'Llegaste al límite de pagos de hoy. Intenta mañana o escribe /persona.'
        : /yape_ejemplo/.test(m) ? 'Esa es la captura de ejemplo 😅 Manda la de tu pago.'
        : 'No pude registrar tu pago. Escribe /persona y lo vemos.';
      await enviar(chat, '⚠️ ' + txt);
      return;
    }
    const id = Number((pedido as { id: number }).id);
    c.paso = null; c.datos = {}; await guardar(c);
    let v = pedido as Record<string, unknown>;
    if (v.leer) { await sb.rpc('yape_lectura', { p_id: id, p_usuario: c.usuario, p_datos: lect }); v = (await sb.rpc('bot_tg_ver', { p_chat: chat, p_id: id })).data || v; }
    if (v.estado === 'aprobada') {
      // Aprobada al instante (antes de anotar el chat): avisa aquí. Si la aprobó la IA recién, el aviso llega solo (disparador de 207)
      if ((pedido as Record<string, unknown>).estado === 'aprobada')
        await enviar(chat, `✅ ¡Pago aprobado! ${esc(String(v.detalle || ''))}.\n\nTu plan te espera en tu <b>Correo</b> 📩: entra a modocachimbo.com, abre el Correo y toca «Obtener».`, [[{ text: '🌐 Abrir Modo Cachimbo', url: 'https://modocachimbo.com' }]]);
    } else if (v.estado === 'revision') {
      await enviar(chat, `🕐 Tu pago #${id} pasó a <b>revisión</b>. Una persona lo verá pronto y te aviso aquí mismo.` + (v.prueba ? '\n🎁 Mientras tanto ya puedes estudiar: te activamos el plan de prueba hasta mañana.' : ''));
    } else {
      await enviar(chat, `🕐 Tu pago #${id} se está verificando. Te aviso aquí apenas esté.`);
    }
  } catch (_) {
    await enviar(chat, '⚠️ Algo falló al revisar tu captura. Mándala otra vez o escribe /persona.');
  }
}

async function miPago(chat: number) {
  const { data } = await sb.rpc('bot_tg_mias', { p_chat: chat });
  const l = (data as Record<string, unknown>[] || []).map((r) => {
    const e = r.estado === 'aprobada' ? (r.activado ? '✅ Activado' : '📩 Aprobado · en tu Correo') : r.estado === 'rechazada' ? '❌ Rechazado' : '🕐 En revisión';
    return `#${r.id} · ${esc(String(r.detalle || ''))} · ${sol(Number(r.monto))}\n${e}`;
  });
  await enviar(chat, l.length ? '📦 Tus últimos pagos por aquí:\n\n' + l.join('\n\n') : 'Todavía no hiciste pagos por Telegram.', [[{ text: '💳 Pagar un plan', callback_data: 'pagar' }]]);
}

async function persona(chat: number, de: { first_name?: string; username?: string }, texto: string) {
  await sb.rpc('yape_wsp', { p_texto: `🙋 Alumno pide ayuda por el bot\n${de.first_name || ''}${de.username ? ' (@' + de.username + ')' : ''} · chat ${chat}\n«${texto.slice(0, 400)}»` });
  await enviar(chat, '🙋 Listo, avisé a una persona del equipo. Te escribirán pronto' + (de.username ? '' : ' (pon un @usuario en tu Telegram para que puedan escribirte)') + '.');
}

// ---------- Grupo ----------
async function enGrupo(m: Record<string, any>, yo: string) {
  const chat = m.chat.id as number;
  hilo = m.is_topic_message ? m.message_thread_id : undefined;
  if (m.new_chat_members) {
    const n = (m.new_chat_members as { first_name: string; is_bot: boolean }[]).filter((x) => !x.is_bot).map((x) => esc(x.first_name)).join(', ');
    if (n) await enviar(chat, `👋 ¡Bienvenid@ ${n} a Modo Cachimbo! Lee las reglas con /reglas. Para pagos o dudas de tu cuenta, escríbeme por privado.`, [[{ text: '💬 Escribirme por privado', url: `https://t.me/${yo}?start=grupo` }]]);
    return;
  }
  const texto = String(m.text || m.caption || '');
  const ents = [...(m.entities || []), ...(m.caption_entities || [])] as { type: string }[];
  const tieneEnlace = ents.some((e) => e.type === 'url' || e.type === 'text_link') || /t\.me\/|chat\.whatsapp|https?:\/\//i.test(texto);
  if (tieneEnlace && m.from && !m.sender_chat) {
    const quien = await tg('getChatMember', { chat_id: chat, user_id: m.from.id });
    if (!['administrator', 'creator'].includes(quien?.result?.status)) {
      await tg('deleteMessage', { chat_id: chat, message_id: m.message_id });
      await enviar(chat, `🚫 ${esc(m.from.first_name || '')}, en el grupo no se permiten enlaces.`);
      return;
    }
  }
  if (/^\/reglas/.test(texto)) { await enviar(chat, REGLAS_GRUPO); return; }
  if (/^\/(pagar|start)/.test(texto)) { await enviar(chat, 'Los pagos van por privado 🔒', [[{ text: '💳 Pagar por privado', url: `https://t.me/${yo}?start=pagar` }]], m.message_id); return; }
  const mencion = texto.toLowerCase().includes('@' + yo.toLowerCase()) || m.reply_to_message?.from?.username === yo;
  if (mencion && texto.trim()) {
    const c = await leerChat(m.from.id);          // la cuota de preguntas es por persona
    await responderIA(c, chat, texto.replace(new RegExp('@' + yo, 'ig'), '').trim(), m.from.first_name || 'Alumno', m.message_id);
  }
}

// ---------- Privado ----------
async function enPrivado(m: Record<string, any>) {
  const chat = m.chat.id as number;
  const texto = String(m.text || '').trim();
  const c = await leerChat(chat);
  if (/^\/start/.test(texto)) {
    if (/pagar/.test(texto)) { await pedirID(c, chat); return; }
    await enviar(chat, `¡Hola ${esc(m.from?.first_name || '')}! 🦉 Soy <b>Nova 360</b>, el asistente de Modo Cachimbo.\n\nAquí puedes pagar tu plan con Yape o Plin, ver cómo va tu pago y preguntarme lo que quieras (de la app o de tus cursos).`, MENU);
    return;
  }
  if (/^\/(menu|ayuda|help)/.test(texto)) { await enviar(chat, '¿Qué necesitas?', MENU); return; }
  if (/^\/pagar/.test(texto)) { await pedirID(c, chat); return; }
  if (/^\/(mipago|estado)/.test(texto)) { await miPago(chat); return; }
  if (/^\/persona/.test(texto)) { await persona(chat, m.from || {}, texto.replace(/^\/persona\s*/, '') || '(sin mensaje)'); return; }
  if (/^\/reglas/.test(texto)) { await enviar(chat, REGLAS_GRUPO); return; }

  const foto = m.photo ? m.photo[m.photo.length - 1].file_id : (m.document && /^image\//.test(m.document.mime_type || '') ? m.document.file_id : null);
  if (foto) {
    if (c.paso === 'captura') await recibirCaptura(c, chat, foto);
    else await enviar(chat, '¿Es la captura de un pago? Primero elige tu plan 👇', [[{ text: '💳 Pagar un plan', callback_data: 'pagar' }]]);
    return;
  }
  if (c.paso === 'id') {
    if (!/^\d{5}$/.test(texto)) { await enviar(chat, 'Tu ID son <b>5 números</b> (ej. 12345). Escríbelo otra vez, o /menu para salir.'); return; }
    const { data: al } = await sb.rpc('bot_tg_alumno', { p_jid: Number(texto) });
    if (!al) { await enviar(chat, 'No encuentro ese ID 🤔 Revísalo en tu perfil de la web y escríbelo otra vez.'); return; }
    c.datos = { usuario_pend: al.usuario, jid: texto }; await guardar(c);
    await enviar(chat, `¿Es tu cuenta <b>${esc(al.nombre)}</b> (ID ${texto})?`, [[{ text: '✅ Sí, soy yo', callback_data: 'idok' }, { text: '✏️ Otro ID', callback_data: 'otroid' }]]);
    return;
  }
  if (c.paso === 'captura') { await enviar(chat, 'Estoy esperando la <b>captura</b> de tu pago 📸 (o escribe /menu para salir).'); return; }
  if (texto) await responderIA(c, chat, texto, m.from?.first_name || 'Alumno');
}

async function boton(q: Record<string, any>) {
  const chat = q.message.chat.id as number, dato = String(q.data || '');
  await tg('answerCallbackQuery', { callback_query_id: q.id });
  const c = await leerChat(chat);
  if (dato === 'pagar') return pedirID(c, chat);
  if (dato === 'mipago') return miPago(chat);
  if (dato === 'preguntar') return enviar(chat, '✍️ Escríbeme tu pregunta (de la app o de un curso) y te respondo.');
  if (dato === 'persona') return enviar(chat, 'Escribe /persona y tu mensaje, ej.:\n<code>/persona no me llegó mi plan</code>');
  if (dato === 'otroid') return pedirID(c, chat, true);
  if (dato === 'misma' && c.usuario) return elegirPlan(chat);
  if (dato === 'idok' && c.datos.usuario_pend) { c.usuario = String(c.datos.usuario_pend); c.paso = null; c.datos = {}; await guardar(c); return elegirPlan(chat); }
  if (dato === 'plan:area') return enviar(chat, '¿De qué área?', AREAS.map(([k, n]) => [{ text: n, callback_data: 'area:' + k }]));
  if (dato.startsWith('plan:')) return elegirPeriodo(chat, dato.slice(5), null);
  if (dato.startsWith('area:')) return elegirPeriodo(chat, 'area', dato.slice(5));
  if (dato.startsWith('per:')) {
    const [, plan, periodo, area] = dato.split(':');
    const x = await precio(plan, periodo, area || null);
    if (!x || !c.usuario) return pedirID(c, chat);
    c.paso = 'captura'; c.datos = { plan, periodo, area: area || null, monto: x.monto }; await guardar(c);
    return enviar(chat, `🧾 <b>${esc(x.detalle)}</b>\n💰 Paga <b>${sol(x.monto)}</b> por Yape, Plin u otro banco al <b>${YAPE}</b>.\n\n📸 Luego mándame aquí la <b>captura</b> de tu constancia y la reviso al toque.`);
  }
}

Deno.serve(async (req) => {
  const url = new URL(req.url);
  // Instalar: conecta Telegram con esta función y pone el menú de comandos
  if (url.searchParams.has('instalar')) {
    if (!SECRETO || url.searchParams.get('instalar') !== SECRETO) return new Response('clave incorrecta', { status: 403 });
    const w = await tg('setWebhook', { url: Deno.env.get('SUPABASE_URL')!.replace(/^http:/, 'https:') + '/functions/v1/bot-telegram', secret_token: SECRETO, allowed_updates: ['message', 'callback_query'] });
    await tg('setMyCommands', { commands: [
      { command: 'pagar', description: 'Pagar un plan' }, { command: 'mipago', description: 'Ver cómo va mi pago' },
      { command: 'persona', description: 'Hablar con una persona' }, { command: 'reglas', description: 'Reglas del grupo' },
      { command: 'menu', description: 'Ver el menú' }] });
    return new Response(w.ok ? 'listo ✅ ya puedes escribirle al bot' : 'error: ' + JSON.stringify(w), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  if (req.method !== 'POST') return new Response('ok');
  const cuerpo = await req.json().catch(() => ({}));

  // Aviso desde la base (aprobado / rechazado), ver 207-bot-telegram.sql
  if (cuerpo.aviso) {
    const { data: aj } = await sb.from('yape_ajustes').select('secreto').eq('id', 1).maybeSingle();
    if (!aj?.secreto || req.headers.get('x-mc-aviso') !== aj.secreto) return new Response('no', { status: 403 });
    await enviar(Number(cuerpo.chat), esc(String(cuerpo.texto || '')), [[{ text: '🌐 Abrir Modo Cachimbo', url: 'https://modocachimbo.com' }]]);
    return new Response('ok');
  }
  // Solo Telegram (con la clave del webhook)
  if (!SECRETO || req.headers.get('x-telegram-bot-api-secret-token') !== SECRETO) return new Response('no', { status: 403 });
  try {
    if (cuerpo.callback_query) await boton(cuerpo.callback_query);
    else if (cuerpo.message) {
      const tipo = cuerpo.message.chat.type;
      if (tipo === 'private') await enPrivado(cuerpo.message);
      else if (tipo === 'group' || tipo === 'supergroup') await enGrupo(cuerpo.message, String((await tg('getMe', {}))?.result?.username || ''));
    }
  } catch (e) { console.error(e); }
  return new Response('ok');   // siempre 200 para que Telegram no repita
});
