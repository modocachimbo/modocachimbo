# MAPA del código — Modo Cachimbo

Índice corto para no abrir archivos a ciegas. Web estática (GitHub Pages) + Supabase.
Formato: `ruta — qué hace`. Si cambias un archivo, actualiza su línea aquí.

## Páginas (raíz)
- index.html — Inicio (lógica en assets/inicio.js). Sin sesión: bienvenida en una pantalla (logo + tarjeta de vidrio; PC en 2 mitades) con formulario de correo Entrar / Crear cuenta / Olvidé contraseña
- perfil.html — Mi perfil · amigos.html — Amigos · coleccion.html — Mi colección
- tienda.html — Tienda (diamantes, skins; Mis compras con Mi plan y aviso de renovar) · precios.html — Planes Premium (abre en 1 semana, con «Pagas solo S/ X al día») · yape.html — Recarga Yape
- descargas.html — Descargas PDF · biblioteca.html — Biblioteca
- duelo.html — Duelos (crear, unirse, cartas) · simulacro.html — Simulacro (ranking, escáner de ficha, Ver errores)
- clanes.html — Clanes · sala-clan.html — Sala de clan · guerra.html — Guerra de clanes
- arcade.html — Arcade: lobby hecho con código (lista JUEGOS = tarjetas; búhos Nova/Astra; vertical en celular) · arcade-retos.html — Retos de un nivel
- repaso-mixto.html — Repaso mixto por ciclos (claro: data-area por JS + areas.css :has(#elegir), colores claros del área) · falladas.html — Repasar mis falladas (modo claro vía areas.css)
- tarjetas.html — Flashcards · vocabulario.html — Vocabulario (estilos: voc-estudio = pantalla principal, voc-practica = Practicar y Reto, voc-juegos = entradas y resultados; ?ver=sin|ant abre esa pestaña; ?volver= regresa al tema) · teoria.html — Teoría interactiva (fórmulas KaTeX + mhchem: opcKatex() = window.MCKatex, cabeKatex() achica la ecuación que no entra en su caja (también en el PDF), colores \va…\vf y tabla «Donde» de [FÓRMULA]; enunciadoHtml: en [EJEMPLO], [ENTENDISTE] y [ABIERTA] pone claves y datos (A) I. 1)) debajo del enunciado; barra de arriba: las partes leídas se tocan para ir a ellas; modo claro: mc-modo-beta, bloque al final del <style>; .fin/.fin-b = pantalla final «¡Teoría completa!»; figuras sobre fondo verde noche)
- ordinario.html — Modo Ordinario (beta; modo claro) · tema-ord.html — Tema Ordinario (modo claro; colores de los JSON pasados a la paleta clara) · temas-fijos.html — Temas fijos (formato Premium: barra fija Mis cursos + TEMAS FIJOS + PDF, todo el ancho; modo claro con el color del área elegida vía data-area)
- vocacional.html — Test vocacional · ayuda.html — Ayuda · privacidad.html · creditos.html — Autores y licencias de las fotos de la teoría (en la teoría no se muestran; al usar una foto CC BY nueva, agregarla aquí) · offline.html — Sin conexión
- familia.html — Familia Cachimbo (pestañas: Nuestro CEO (abre primero), El proyecto (ícono cohete), Noticias (assets/familia-noticias.js; #noticia-N abre una publicación; rombo rojo si hay nuevas), Mis cachimbos con podio 1.° y 2.° (si hay un solo 1.° va en la grilla ocupando 2 tarjetas; en celular, toda la fila) y tarjetas coloreadas por bloque vía assets/carreras.js (Ciclo y Puntaje arriba, «General N°» en su propia fila); todo se edita en Panel → Familia y se lee de Supabase, ajustes clave 'familia'; ?borrador=1 = vista previa del panel; sin foto sale un búho; modo claro (mc-modo-beta) con bloque al final del <style>) · assets/familia/ — ceo.webp y buho-nova/buho-astra.webp (salen cuando un cachimbo no tiene foto)
- laboratorio.html — Catálogo del Laboratorio; lab-*.html — un simulador cada uno: atomo, balanceo,
  celula, circuito, funciones, mitosis, mru, optica, parabolico, plano-inclinado, punnett, tabla, triangulos, trigo
- lab-atlas.html — Atlas humano (gratis): sistemas óseo, muscular, órganos (por aparatos) y nervioso con ojo y oído en 3D y Lámina rotulada, zonas, capas, quitar músculo, Reto. Datos (nombres, textos, rótulos, preguntas): assets/laboratorio/atlas-datos.js (óseo) atlas-muscular.js, atlas-organos.js y atlas-nervioso.js (se bajan al elegirlos); atlas-oseo.bin, atlas-muscular.bin, atlas-organos.bin y atlas-nervioso.bin (modelos Z-Anatomy y BodyParts3D, CC BY-SA 4.0); atlas-3d.js (three.js + meshoptimizer empaquetados, no editar); atlas-portada.webp (tarjeta)
- lab-celulas.html — Células (gratis, se entra desde Atlas humano): tarjetas que se voltean, por parte del cuerpo; Repasar / Ya me la sé (localStorage mc_celulas). Textos: assets/laboratorio/celulas-datos.js; dibujos SVG propios: assets/laboratorio/celulas-dibujos.js
- sw.js — Service worker (app instalable, caché)

## Cursos y áreas (generados desde plantilla)
- assets/plantilla/ — PLANTILLA de cada curso ({{AREA}}, {{NOMBRE}}). Un cambio de curso va aquí y en cada <curso>/.
- assets/img/logo-mc-horizontal-oscuro.svg / logo-mc-horizontal-claro.svg — Logo horizontal nuevo (inicio, simulacro, duelo, perfil, yape, panel; oscuro = negativo, claro = positivo). Los PDF siguen con logo-modo-cachimbo-horizontal*.svg
- assets/img/logo-mc-vertical-oscuro.svg / logo-mc-vertical-claro.svg — Logo vertical nuevo (bienvenida sin sesión, uno por modo)
- <curso>/ (algebra, anatomia, aritmetica, biologia, ciudadania, economia, estadistica, filosofia, fisica,
  geografia, geometria, historia-peru, historia-universal, lenguaje, literatura, psicologia, quimica,
  raz-verbal, trigonometria) — copia de la plantilla con nombre/área ya puestos; data/ = preguntas:
  - index.html (portada curso) · repaso.html / repaso-ord.html · fijas.html / fijas-ord.html · ordinario.html (repaso/fijas llevan data-area + areas.css para el modo claro y botón mc-volver)
  - libros/ seminarios/ banqueo/ banqueo-ord/ prospecto/ → index.html, temario.html, tema.html, quiz.html
  - teoria/ → index.json + <código>.json (texto de la Teoría interactiva; el tema lo enlaza con "teoria": "<código>" en libros/data/<ciclo>.json). Hay en biologia (bio-glucidos-lipidos, bio-proteinas-acidos-nucleicos, bio-virus-procariotas, bio-celula-eucariota, bio-metabolismo, bio-ciclo-celular, bio-genetica, bio-taxonomia, bio-ecologia, bio-origen-evolucion), anatomia (ana-epitelial-conectivo, ana-muscular-nervioso, ana-oseo, ana-sangre, ana-cardiovascular, ana-respiratorio, ana-digestivo, ana-excretor, ana-reproductor, ana-endocrino), historia-peru (hp-poblamiento, hp-cultura-andina-1, hp-tahuantinsuyo), lenguaje (len-…), raz-verbal (rv-…), literatura (lit-…), quimica (qui-materia-atomo, qui-configuracion, qui-tabla-periodica, qui-enlace, qui-nomenclatura, qui-gases, qui-reacciones, qui-estequiometria, qui-soluciones, qui-organica) y fisica (fis-…, los 10 temas de 2027-I)
- areas/ — ciencia-tecnologia, ciencias-sociales, comunicacion, matematica (.html): página de cada área (arriba solo Volver y casita; claro: navegación rápida y repaso mixto con color del área + blanco)
- examenes/ordinario|cpu|control-cpu/ — index.html (lista), quiz.html (resolver), ver.html (ver examen)

## JS / CSS (assets/)
- assets/acceso.js — Acceso con código (Repaso y Fijas)
- assets/accesos-perfil.js — "Mis accesos" en el perfil
- assets/agenda-perfil.js — "Mi agenda" en el perfil
- assets/agenda.js — Agenda del alumno
- assets/alertas.js — Alertas (se administran desde el panel)
- assets/amigos.css — Amigos y perfil estilo juego
- assets/amigos.js — Amigos (lo usan amigos.html y perfil.html)
- assets/anuncios.js — Anuncios flotantes (solo en el inicio) · modo claro
- assets/app.js — App instalable
- assets/img/nyxel-osc.png / nyxel-cla.png — Isotipo de Nyxel Studio para «Desarrollado por Nyxel» al pie de la bienvenida (oscuro = blanco, claro = azul)
- assets/img/<curso>/autores/ (lenguaje, literatura, historia-peru, raz-verbal, biologia) — Fotos de autores para [FICHA], [CONCEPTO], [LÍNEA] y la lámina teoriacel de teoría (licencia libre; el crédito va en la línea FOTO: del texto)
- assets/app/icono-32.png — Ícono de la pestaña (favicon): cara del búho del logo. Los otros íconos de assets/app/ son los de la app instalada
- assets/arcade-beta.js — Arcade en beta (supabase/80-arcade-beta.sql)
- assets/arcade/nova-adventure.html — Juego Nova Adventure (se abre en un iframe desde arcade.html); assets/arcade/portada-*.webp = portadas de juegos; assets/lobby-v13/nova.webp y astra.webp = búhos sueltos
- assets/arcade-islas.js — Arcade · Mapa de niveles en islas flotantes (hecho con cód
- assets/arcade-mundo.js — Arcade · Mapa de niveles de un mundo (hecho con código)
- assets/arcade-retos.css — Arcade · Retos (minijuegos de un nivel)
- assets/arcade-retos.js — Arcade · Retos (minijuegos dentro de un nivel)
- assets/arcade-sonido.js — Arcade · Sonido (todo hecho con código, sin archivos)
- assets/arcade-valle.js — Arcade · Mapa de niveles sobre un fondo pintado ("valle")
- assets/area-ordinario.js — Página del área en modo Ordinario (beta): areas/<area>.html?mod=ordinario
- assets/areas.css — color por área en páginas de área y curso; al final, modo claro de la página de cada curso (<curso>/index.html y la plantilla leen mc-modo-beta); en la página de cada curso arriba solo Volver y la casita (sin corazones, racha, Correo ni perfil); claro también en elegir ciclo (.years-grid) y temario (.tema-list) y página del tema en modo estudio (#qlist: teoría, preguntas, claves, reportes, siguiente tema) y práctica (quiz.html, #startScreen: inicio con búho, preguntas, final)
- assets/auth.js — Cuentas de alumnos (Supabase): Google, correo+clave, crearCuenta, recuperarClave/cambiarClave (evento PASSWORD_RECOVERY → mc_nueva_clave)
- assets/avance.js — Avance del temario (Libros)
- assets/familia-noticias.js / familia-noticias.css — Familia → Noticias: publicaciones tipo Facebook (noticia, comunicado, reto con «Termina en», evento con fecha; fijadas arriba; texto con «Ver más», #hashtags y enlaces; hasta 10 imágenes/GIF/videos (una sola = formato de Facebook elegido en el panel: vertical 4:5 o cuadrado 1:1, ajustada al centro; 2-4+ = mosaico; videos se reproducen solos sin sonido mientras se ven; al tocar, «ver en grande» con flechas); botón con enlace), reacciones con íconos propios en SVG (Me gusta, Me encanta, Me divierte, Me asombra, ¡Fuego!: pasar el mouse o dejar apretado), comentarios estilo app (solo la foto en círculo, sin marco ni nivel, con pin, vía assets/tarjeta-perfil.js + rango de la semana vía assets/rango.js; tocar foto o nombre abre su tarjeta de jugador con «Agregar amigo»; sin cuenta pide ingresar; el alumno borra los suyos; los del admin salen como «Modo Cachimbo · Oficial»; a cada comentario se reacciona con las mismas 5 reacciones: «Me gusta» bajo la burbuja (pasar el mouse o dejar apretado) y sus íconos con el total en la esquina de la burbuja, SQL 209), Compartir; filtros a la derecha en PC y fichas arriba en celular; MCNoticias.tarjeta() también la usa la vista previa del panel; SQL 207
- assets/buzon.js — Buzón (estilo correo de juego): sobre siempre cerrado (rombo rojo solo si hay algo sin abrir o por recoger) junto a corazones y XP en todas las páginas con .mcu-user; ventana estilo correo de juego (sobres cerrado/abierto con paquetito si trae premio, rombo rojo de «Nuevo» (como en el inicio) = sin abrir o sin recoger, carta clara con clip y fichas de premio, «Obtener», franja «¡Felicidades!» de lado a lado de la pantalla con el fondo difuminado y bordes con rayas diagonales lima/morado como el papel de la carta que corren (arriba →, abajo ←), como la captura de Liseth (fichas cuadradas con su barrita de color; entra de izquierda a derecha, premios uno tras otro) al recoger; «Vence en X días» en los que tienen premio sin reclamar (rojo los últimos 3; un plan comprado sale «Por activar», no vence y su ficha es un pase tipo tarjeta: Amatista morado, Leyenda negro con lima y oro); pestaña vacía = búho al centro) con pestañas Avisos (Panel → Buzón) y Sistema (regalos, compras, premios); Recoger / Borrar leídos; lo carga auth.js; modo claro (html[data-modo="claro"], bloque al final de css(): blanco, verde hoja, carta con rayas verde/amarillo); SQL 202; la ventana es .mcb[role="dialog"] (el búho también usa la clase .mcb)
- assets/candado.js — Candados de los paquetes
- assets/carreras.js — Carreras de la UNJFSC por bloque
- assets/ciclo-etiqueta.js — Etiqueta «Gratis» / «Con código» en los ciclos
- assets/ciclos.js — Ciclos académicos visibles
- assets/clanes-inicio.js — Clanes en el inicio
- assets/clanes.js — Clanes: escudos dibujados en código y llamadas
- assets/claro.css — ===== Modo claro (mc-modo = claro, se elige en el inicio) ===== 
- assets/claves-verificadas.js — Sello "Clave verificada" en los exámenes (Ordinario, CPU, Control)
- assets/coleccion.js — Mi colección (lo que tienes y te pones); lo que se gana solo (racha, rango, evento, influencer) llega al Correo (alCorreo), ya no sale el cofre en pantalla
- assets/corazones.js — Corazones, misiones del día y XP (los regalos y packs de temporada ya no salen en pantalla: van al Buzón; en claro el globo de Nova va en verde hoja)
- assets/cursos.js — Registro de cursos (assets/cursos.json)
- assets/datos-nuevo.js — «Completa tus datos» (solo en el inicio)
- assets/descarga-pdf-anterior.js — RESPALDO del formato anterior del PDF (antes del 01/12/2026). No se carga en nin
- assets/descarga-pdf.js — Descarga en PDF (con marca de agua y N.º único); ventana en dos columnas en PC (≥860px), sin barra visible, modo claro con colores de área claros; colorArea() da el color del área (claro sin lima) para la ventana y el botón; .mcd-solo en claro igual al botón PDF del tema; tipo «teoria» (teoria.html): 3 formatos, Cuadernillo / Digital / Hoja A4, y portada a elegir; los dibuja assets/teoria-pdf.js
- assets/duelo-invita.js — Invitaciones a duelos de tus amigos
- assets/errores.js — Botón de errores de hoy (modo claro: botón blanco con flecha verde hoja)
- assets/examenes.css — estilos de la página (ver nombre)
- assets/foco.js — Foco antiguo (BETA, admin + influencers) en el escenario del inicio: jalar la cadenita cambia modo claro/oscuro (localStorage mc-modo-beta)
- assets/ficha-optica.js — Lector de la ficha óptica (foto → respuestas)
- assets/frases.js — Frase del día en el saludo del inicio
- assets/guardia.js — Páginas solo para alumnos con sesión
- assets/guerra-emblema.js — Emblema de la Guerra de clanes (dibujo propio)
- assets/inicio.js — Inicio (index.html); bienvenida: pestañas Entrar/Crear cuenta, ojo de contraseña, ventana «Nueva contraseña»
- assets/intro.js — Intro animada al abrir la app (fondo liso, logo con rebote, barra y textos que cambian; sin brillo; ~2 s, 1 vez por apertura, solo en la app; ?intro=1 la fuerza). La carga index.html
- assets/lab-catalogo.js — Catálogo del Laboratorio
- assets/lab-mate.css — Laboratorio · Simuladores de Matemática (lab-funciones, lab-trigo, lab-triangu
- assets/lab-plano.js — Laboratorio · Plano cartesiano en SVG
- assets/lab-rayos.js — Rayos del Laboratorio (supabase/97-laboratorio-rayos.sql)
- assets/lab-reto.js — Laboratorio · Modo Reto (simuladores de Matemática)
- assets/lab-sonido.js — Laboratorio · Sonidos cortos hechos con código (0 KB de audio).
- assets/mantenimiento.js — Web en mantenimiento o actualización · modo claro
- assets/mc-config.js — Configuración compartida
- assets/musica.js — Música para estudiar (DEMO): estaciones, canciones, Mis MP3 locales (IndexedDB), Pomodoro configurable, repetir/azar; modo claro propio (todas las páginas); música continua: al sonar, la página queda de marco y las demás se abren adentro (iframe)
- assets/nav-rapida.js — Ojo «Navegación rápida» (páginas de área)
- assets/novedades.js — Avisos de temas y cursos nuevos (en claro la marca «Nuevo» va con letra blanca; nunca en botones volver)
- assets/ojo-claves.js — Ojo de claves (Modo estudio)
- assets/opticheck-omr.js — Motor OMR de OptiCheck (github.com/opticheck16-a11y/opticheck, index.html)
- assets/pago-medio.js — ¿Con qué pagaste? (Yape · Plin · Otros bancos) · modo claro
- assets/paquetes.js — Paquetes de descarga (descargas.html)
- assets/partida.js — Partida a medias (Repaso y Fijas)
- assets/pase.js — El sobre del acceso («¡Acceso activado!»)
- assets/aviso-plan.js — Aviso en el Inicio (1 vez al día) si el plan vence en 3 días o menos; lleva a Tienda → Mis compras
- assets/planes.js — Planes y precios (página precios.html): 1 semana, 2 semanas, mensual, 3 meses; porDia = cuánto sale al día (se apaga con periodos.dia)
- assets/poder.js — «Poder» de estudio: la estrella de 5 puntas (0 a 100 cada una).
- assets/populares.js — Cursos populares de la semana (solo en el inicio)
- assets/pregunta.js — Cómo se ve el enunciado de una pregunta (y alternativas con gráfico o imagen: figAlt, cuadrícula .mcq-figs)
- assets/progreso.js — Progreso del estudiante
- assets/prospecto-teoria.js — Temas con teoría del Prospecto (Ordinario, beta): en <curso>/prospecto/temario.
- assets/push.js — Notificaciones push
- assets/quiz-ancho.js — Práctica a lo ancho: en tablet y PC la tarjeta del quiz usa casi toda la pantal; final: búho tamaño normal centrado con su globo
- assets/quiz-barra.css — Barra única del quiz (Práctica, Repaso, Fijas): sin título grande ni pie; cor
- assets/racha.js — Racha de estudio
- assets/rango.js — Rangos de la semana
- assets/ranking.js — Ranking semanal del Simulacro
- assets/referidos.js — «Invita a 5» (BETA) · SQL 191
- assets/repaso-dia.js — Tu repaso de hoy (solo en el inicio)
- assets/reportes.js — Reporte de errores en claves; ventana en dos columnas en PC (≥860px), sin barra de desplazamiento visible, modo claro dentro del css
- assets/resenas.css — Reseñas (assets/resenas.js)
- assets/resenas.js — Reseñas de la app
- assets/siguiente-tema.js — «Siguiente tema» al terminar una práctica
- assets/sobre.js — El sobre de regalo (animación que se ve al recoger en el Buzón)
- assets/sonido.js — Sonidos (hechos con código, sin archivos de audio)
- assets/suspension.js — Cuenta suspendida
- assets/tarjeta-jugador.css — Tarjeta de jugador (grande) y fotos de alumnos
- assets/tarjeta-perfil.js — Tarjeta de jugador (estilo juego)
- assets/tarjetas.css — estilos de la página (ver nombre); en PC y tablet echada «mesa de estudio» (panel a la izquierda, tarjeta grande a la derecha) en ambos modos; modo claro con paleta oficial al final
- assets/tema-nav.js — «Siguiente tema» en el modo estudio
- assets/tema.js — Temáticas por fechas (Halloween, …)
- assets/teoria-barra.js — Barra «Teoría» (y «Vocabulario» en los temas de sinónimos y antónimos de Raz. Verbal, lista VOCAB) en el tema de CPU (<curso>/libros/tema.htm
- assets/teoria.js — Teoría interactiva: formato de texto → partes (bloques: concepto, tarjetas, árbol, definición, compara, tabla, cifras, truco, glosario, línea, V/F, pregunta abierta para escribir…; [TEMA] (barra de otro color), viñetas «- »/«-- » (con « > ejemplo»), FUENTE: en preguntas de examen; figuras animadas). teoria.html la muestra como ruta de pasos numerados (mapa de la parte a la izquierda en PC, «Continuar» dice qué sigue); preguntas al final de cada parte de una en una (teoria.html: preguntas/pregHTML/pasarQ); [LÁMINA], [MAPA] (con grupos y ejemplos en viñetas), [NEMOTECNIA], [EJEMPLO], [FICHA], [CAUSAS], [CASO], [TEXTO] `[LÁMINA]` sin título se une al bloque de arriba; `NIVEL:` en las preguntas.
- assets/teoria-anuncios.js — Anuncios de la web para los PDF de la Teoría (MCAnuncios.LISTA: 19 motivos generales × 4 tamaños; máx. 3 por PDF y rotan en cada descarga; `pausa` = no sale; turno() elige 1 del curso y los demás generales). Lo carga teoria-pdf.js
- assets/teoria-anuncios-curso.js — Anuncios de cada curso (MCAnuncios.CURSOS: 27 motivos con su dibujo, al menos 1 por curso; con simulador en Biología, Anatomía, Química, Física y Matemática)
- assets/teoria-pdf.js — PDF de la Teoría (MCTeoriaPDF; letraMate() mete las letras de KaTeX): arma las hojas de todo el tema (si trae varios [TEMA], van todos, seguidos y con su franja; 3 portadas (PORTADAS: búho (por defecto), mural con las láminas de FOCO, un color por tema) y contraportada con QR; «Ejemplar de regalo» solo admin: sin datos; hasta 3 anuncios por PDF (teoria-anuncios.js), partes, preguntas del tema con clave donde sobra espacio, «Mis apuntes», QR, marca de agua), las vuelve imagen y las acomoda en cuadernillo compaginado, digital (2 por A4) o A4. Lo carga descarga-pdf.js; necesita SQL 211
- assets/teoria-laminas.js — tira(): un dibujo por viñeta (escena 240×135); dibujos SVG de [LÁMINA] (planta, celula, osa, anillo, digestion, enlaces, componentes, reacciones, glucemia…; de Lípidos: grasos, adipocito, ceras, membrana, mielina, esteroides, vitaminas, arteria, digegrasa; de Proteínas y ácidos nucleicos: protefunciones, zwitterion, quiral, proteformas, aminoacido, peptidico, niveles, desnatura, falciforme, enzima, factores, inhibidores, nucleotido, bases, fosfodiester, dobleh, arn, replicacion, transcripcion, traduccion; de Virus y procariotas: virus, capsides, cicloviral, vih, viroprion, bacteria, formasbact, baltimore, flagelo, flagelotipos, gram, fision, recombina, arqueas y figuras escalaviral, pruebavih, endospora, bacteutil; de Célula eucariota: historiacel (historia en zigzag, `.eje`), teoriacel (fotos, `.autores`), mosaico, movfosfo, porte, celanimal, celvegetal, paredveg, uniones, transporte, osmosis, vesiculas, citoesq, centrocilio, endomembranas, vacuolas, mitocondria, cloroplasto, endosimbiosis, nucleo, cromatina, cromosomas y figura peroxisoma; de Metabolismo: hojafoto, respira (resumen vertical en movimiento, SMIL), metabol, vias, atp, pigmentos, faseluz, calvin, plantasc, glucolisis, fermenta, krebs, cadenaresp, integra; de Lenguaje: circuito, funciones, organizadores, redes, nivelengua, ciencias, caracteres, triada, variedades, lenguasperu, romances, y de Ortografía: acentos, vocalicas, diacritica, casostilde, mayus, homofonas, comas, puntos, dobles, morfemas, afijos, formacion, otrosproc, tiposigno, propsigno, denota, clasesnom, formanom, generonom, clasesadj, gradosadj, determinat, numerales, personasgram, usosse, clasespron, relaint, accidverbo, modosverbo, verboides, clasesverbo, conjugverbo, actitudhab, partessujeto, complverbo, coordinadas, subordinadas, prefgriegos, sufgriegos, preflatinos, elemlatinos, clasesin, clasesant, homografas, paronimas, nivelesleer, intenciones, sentidoctx, incompat, contenidotx, ubicaidea, argumentos, discontinuos, cuerpogriego; y figuras familiaflor, verbopartes, cambiano, triangulosig, nofumar, dosplanos, transito, nucleosn, plurales, funcionadj, posadj, concordadj, distancias, detpron, reemplaza, cliticos, lelola, tiemposverbo, vozverbo, partesperif, lineaverbo, oracionpartes, arbolsint, concuerdasv, dospredicados, puntofinal, vocativo, atriblo, cambiaye, pruebasub, origenesp, lexicopartes, numciclos, hipotrampa, modusop, relsem, hiperflor, holobici, hojapoli, arboltexto, sombreros, pistas, extrapola, subrayado, titulojusto, temajusto, explimpli, cantidades, verbosinf, ratonera, tresojos, lineacuento, retratogato, trespisos, pasosreceta, dosglobos, mesatesis, discrepa, carastono, ejetrampa, textomarcado, respuestapasos, parrafoarg, modernope, temaschoc, posmoderno, trilcefig, pacofig, indigenafig, ciudadfig, tecnicasnn, vallejoz, emancipa, costumfig, rasgoscost, catitafig, romperu, rasgosromp, tradicionfig, rasgospalma, realismope, melgarz, pradaz, oralidad, rasgosinca, mitoley, ollantafig, tesisoll, cronicafig, coplafig, garcimundo, trescolonia, huevosz, renacol, desastren, rasgosn, nivolafig, simbmachado, unionv, rasgosv, simblorca, conflictol, nivolasz, librosl, trilogiar, dossiglos, puentexv, italiaespana, tiposnov, picarofig, amoslaz, quijsancho, barrocofig, temasbarr, comedianueva, suenofig, ascmist, salidasq, vangfig, causasvang, rasgosvang, simbfig, caligrama, samsafig, temaskafka, rompec, viejomar, dignidad, icebergfig, ismosz, tecnicasz, romneo, sturm, rasgosrom, faustofig, otrosrom, romespana, leyendasfig, espejoreal, rasgosreal, naturalupa, emmafig, burguesfig, bovarismo, raskofig, temascrimen, rimastemas, teoantropo, rasgosren, tresitalia, petrarquismo, arquetipos, veronafig, serono, lineaneo, tresunidades, siforzado, fabulasfig, tragshakes, clasicocar, rasgosclas, rutaodiseo, itacafig, teatrogr, ciegove, romacopia, eneasfig, medievalfig, rasgosmed, donnangel, tresnum, partesodisea, tragicos, trescantares, tresreinos, artepalabra, tresvoces, elemnarr, epicasmen, lirafig, liricasmen, medidaverso, dramasmen, figmapa, metosin, ideajuego, figmueve, epicasmay, liricasmay, dramasmay, simet, figrepite, cajaconcepto, dosmiradas, remolinoimp, tiposimplicada, pruebasin, abuelobaston, escaleraconc, relconcept, puenteana, estructuraana, cogenericosana, ordenana, gatollanta, horvertana, relana1, relana2, trampasana, tijeraoracion, partesoracion, temaenfoque, dosrepetidas, cadenapistas, tapaoracion, cualquieraposicion, criterioselim, trampaselim, trenserie, reglaserie, ordenserie, afinaregla, tresformas, intrusoexc, formatosexc, nivelexc, textoserie, clasesserie, criteriosexc, dosextremos, signocontrario, dosformas, escalatemp, lineadistancia, tachados, ligeroctx, pistapero, pareslibro, clasesantx, criteriosant, trampasant, balanzasin, partespreg, termogrado, pesadoctx, lupapista, piezapalabra, familiasin, calmafuego, preguntasin, clasesinx, distractores, idavuelta, nolinguistica, chat, afiches, simbolos, articulacion, ejes, diglosia y un ejemplo por organizador visual (orgconcep, orgmental, orgpez, orgvenn…), redclases, publico, vocales, preguntas, letrasbv, letrasgj, letrash, letrasz, letrasll e íconos de redes para la línea de tiempo con detalle; ayudas persona(), globo(), paneles(), panel()): cada uno señala sus partes con los nombres que vienen en el texto; y los dibujos de acompañamiento de [FIGURA] (glu…, lipagua, omega, jabon, terpenos, aspirina, sudan…)
- assets/laminas/<código>.js — dibujos de UN tema de teoría (uno por tema, usan `window.MCLamKit` de teoria-laminas.js); teoria.html solo baja el del tema abierto, según `LAM_TEMA` de assets/teoria.js. Los nombres de lámina no se pueden repetir entre archivos: hp-poblamiento: hpbering, hpantart, hprutas, hpalgas, hpchaku, hptalla, hpband, hpcaral, hptrueque, hpkotosh, hprowe; figuras: hprasgos, hprivet, hpsolut, hpclovis, hpvida, hpmaplit, hpsierra, hpcosta, hpmaparc, hpcultivo, hpgana, hpaldea, hptardio · hp-cultura-andina-1 (Origen de la cultura peruana, Chavín, Paracas, Nasca, Moche, Tiahuanaco, Wari y reinos): hcsocied, hcmoche, hcsipan, hcregion, hcwaru, hctiwa, hcpisos, hcsintesis, hcwari, hcwarigob, hcreinos, hcchanchan, hcchincha, hcteorias, hcorigen, hctemplo, hcpiedra, hcchavin, hctumbas, hcfardo, hcparacas, hcpuquio, hclineas, hcnasca · hp-tahuantinsuyo (origen de los incas, gobernantes, expansión, gobierno, sociedad, economía, religión y arte): tiorigen, ticusco, tichanca, tiexpansion, tigobierno, tisuyos, tichasqui, tiinca, tiayllu, tiredis, titierras, timundos, timuro, timachu, tiayar, tihurin, tihanan, tiguerra, tiherra, tinobleza, tipueblo, titrabajo, titecnica, tidioses, tifiestas, tieducar, tiobras, tiartes · bio-ciclo-celular: ciclocel, controlciclo, apopnec, mitosis, citocin, profaseuno, meiosis, gametogen, nodisyun · bio-genetica: locusgen, perrosmendel, guisantes, uniforme, leyuno, leydos, cruceprueba, figconejos (figura), domincompleta, codominancia, conejosalelos, sistemaabo, factorrh, reactivos, eritroblasto, cruceabo, crucerh, donacion, epistasis, poligenia, pleiotropia, letales, ligados, dalmata, ojosgato, gatoblanco, moscamorgan, cariotipo, cromxy, coagula, visiondalt, influida, detsexo, ligadox, daltonismo, pedigri, mutacrom, recombinante, pcr · bio-taxonomia: criteriostax, reinoshist, categorias, cincoreinos, arqueacel, arqueadif, bacteriorrod, arqueagrupos, arqueausos, bactcel, bactformas, bactusos, bactenf, cianocel, cianofil, cianoesp, cianousos, protozoos, ciclomalaria, algas, hongoseta, hongosg, plantasg, ciclomusgo, ciclohelecho, ciclopino, florpartes, cicloflor, monodi, simetrias, celomas, artropodos, cordado; figuras (`f`, van con [FIGURA]): figpori, figcnid, figplat, fignema, figanel, figmolu, figartro, figequi, figcartil, figoseo, figanfi, figrept, figave, figmami · bio-ecologia: nivelesec, zonasmar, crecpob, relaciones, redmar, piramide, magnifica, nitrogeno, carbono, sucesion, biomas, elnino, eutrof · bio-origen-evolucion: hisorigen, cisne, quimicaevo, miller, tiempovida, jirafas, pinzones, fuerzas, seleccion, especiacion, homologos, pruebaevo, homininos · ana-epitelial-conectivo: epicelula, epitelios, glandulas, secrecion, conectivo, tiposconec, cartilagos, adiposo, piel · ana-muscular-nervioso: musculos, fibramus, sarcomero, acopla, neurona, tiponeu, reflejo, neuroglia, impulso, sinapsis · ana-oseo: quimicahueso, celoseas, osteona, huesolargo, tiposhueso, osifica, calciohueso, craneo, columna, vertebras, esqueleto, mano, articul · ana-sangre: tubosangre, eritro, epoaltura, leucos, fagocita, hemostasia, gruposabo, llaveabo, aglutina, rhfetal, vasos, intercambio · ana-cardiovascular: corazon, paredcor, coronarias, conduccion, ciclocar, ecg, circula, cayado, placa · ana-respiratorio: viasresp, laringe, alveolo, ventila, espiro, gasestrans, controlresp · ana-digestivo: tubodig, dientes, capasdig, estomago, glandgas, biliar, vellosidad, grueso · ana-excretor: viasuri, rinoncorte, vejigacorte, nefrona, pasosorina, yuxta, raas, adhagua · ana-reproductor: mascul, testiculo, celtest, femen, ovarioc, ciclomen, viajecig, placenta · ana-endocrino: glandendo, mecanismo, hipofisis, tiroides, retroneg, suprarren, islote, glucosahor · qui-materia-atomo: clasmateria, separa, estadosmat, cambiosest, curvacal, modelosat, laminaoro, nucleido, ionforma, isotopos, ondapartes, espectro, saltoelec · qui-configuracion: nivelsub, orbitales, moeller, reglasconf, anomalas, numcuant, magnetismo · qui-tabla-periodica: tablabloques, tablametal, gruposa, tendencias, radioion, graficaei · qui-enlace: tiposenlace, lewisgrupos, escalaen, covalentes, sigmapi, hibridos, geometrias, polaridad, intermol, ebullhid · qui-nomenclatura: mapafunc, cruceval, especiales, polihidrata, sales4, productosq · qui-gases: variablesgas, barometrot, leyesgas, grafgas, volmolar, presparcial, difusion · qui-reacciones: evidencias, tiposreac, perfilreac, catalizador, redoxflujo, escalared · qui-estequiometria: puentemol, molejemplos, composicion, balanzamasa, sanguche · qui-soluciones: disolucion, saturacion, solubil, dilucionm, titulacion, escalaph · qui-organica: carbonoprop, alotropos, tiposcarb, nombrecad, aromaticos, funcionesorg, isomeros, torrepetro · fis-vectores: elemvector, tiposvector, porescalar, poligono, paralelog, casosres, abanico, compovector, notables, unitarios, sumaejes · fis-cinematica-1: elemmov, velocimetro, mrutira, encuentros, trenpuente, signoacel, galileo, grafmov, areavt · fis-cinematica-2: plumapiedra, lanzavertical, parabola, angulostiro, tirohorizontal, circular, transmision · fis-estatica: fuerzasdcl, hooke, dclplano, semaforo, lamyfig, poleas, friccion, planoangulo, momento, subibaja, palancas · fis-dinamica: segundaley, ascensor, sistemas, planodin, centripeta, gravita · fis-trabajo-energia: signotrabajo, caminospeso, areafd, energias, montana, pendulo, potenciafig, eficiencia · fis-hidrostatica: densidades, ladrillos, chorros, tubou, prensa, flota, iceberg, continuidad · fis-termicos: termometros, dilata, junta, equilibrio, propaga, curvafase · fis-electrostatica: signocarga, electriza, grafcoulomb, lineascampo, campopunto, campounif, equipot, condensador, asociacond · fis-electrodinamica: circuitosimple, factoresres, graficaohm, serieparal, mixto, kirchhoff, medidores, efectojoule
- assets/laminas/fis-kit.js — piezas comunes de los dibujos de Física (flechas de vector, letras con flechita, cotas, ejes y curvas, bloques, muelles, poleas, movimiento con la fórmula real); teoria.js lo baja solo antes de cualquier `fis-*.js` (`CON_KIT`). Cada archivo empieza con `(window.MCFisCola = window.MCFisCola || []).push(function (K) {…})`
- assets/tienda-iconos.js — Dibujos de las tarjetas de la Tienda (generados; ver tienda.html) 
- assets/tutorial.js — Tutorial de primera visita
- assets/vip-grupo.js — «Únete al grupo VIP Leyenda» (WhatsApp)
- assets/voc-tests.js — Los 3 tests vocacionales (vocacional.html?t=…)
- assets/vocab-banco.js — Banco de Vocabulario guardado en el teléfono
- assets/vocacional-ilus.js — Test vocacional: una ilustración por pregunta (mismo orden que
- assets/vocacional.js — Test vocacional (modelo RIASEC de Holland)
- assets/volver.css — Botón «volver» único de toda la web (clases .mc-volver y .c-volver; oscuro/claro/celular)
- assets/volver.js — Botón volver con data-atras: regresa a la pantalla anterior si vienes de la web
- assets/yape-plan.js — Comprar un plan con Yape (solo web; aprobado = «Tu plan te espera en tu Correo», botón Abrir mi Correo) · modo claro
- assets/buho/ — mascota animada: buho-vivo.js (motor), escena.js/.css (pantallas inicio/final),
  buho.css (generado), *-datos.js = capas de cada skin (Nova, Astra y sus aspectos)
- assets/laboratorio/ — datos: celula-animal.js, celula-vegetal.js, tabla-datos.js (118 elementos)
- assets/temas/halloween.js — temática Halloween · assets/temas/neon.js — temática Ciudad Neón (colores neón en toda la web; la ciudad lejana con sol, palmeras, letreros y autos detrás del búho del inicio y muy suave abajo en las páginas interiores (.neo-lejos, clase html.neo-fondo-int); botones inclinados con borde neón e íconos con brillo (clase html.neo-calle); letras Bungee/Permanent Marker; vista previa ?tematica=neon; en beta: solo la ve el admin que la prende en Panel → Temáticas, localStorage mc_tema_beta; botón «Radio» en la azotea = música de fondo propia hecha con Web Audio, guarda mc_tema_amb) · assets/temas-fijos/datos.js — Temas fijos (beta)

## Panel (panel/)
- panel/index.html — Panel admin (menú y permisos; menú agrupado en 16 opciones con pestañas arriba #subTabs: MENU_GRUPOS) · panel/vista-alumno.html — vista previa del alumno
- panel/claro.css — Modo claro del panel (sigue al foco del inicio: localStorage mc-modo-beta; sin botón propio). Reglas generadas desde los colores oscuros del panel: si agregas estilos oscuros nuevos, suma su versión clara aquí. Al cambiarlo, sube el ?v= del enlace en panel/index.html (si no, el navegador usa el viejo)
- panel/claro-guardia.js — Red de seguridad del modo claro del panel: oscurece (mismo tono) cualquier texto con poco contraste sobre fondo claro, también en secciones o estilos nuevos
- agenda-panel.js: Agenda (Alumnos) · alertas-panel.js: Alertas · alumnos-panel.js: Alumnos (cuentas de Supabase)
- anuncios-panel.js: Anuncios flotantes (Web) · avance-panel.js: Avance del ciclo (Contenido) · biblioteca-panel.js: Biblioteca · buzon-panel.js: Correo (menú Alumnos, donde estaba Regalos; al poner el ID de un alumno sale su nombre al lado (regalo_buscar) y la vista previa lo usa en {nombre}; pestañas Mensajes y Regalos, Regalos ya no sale aparte en el menú; ayudantes con permiso Regalos solo ven Regalos): mensaje a todos, un alumno o un clan, pestaña Avisos o Sistema, regalo opcional (los mismos de Regalos: XP, corazones, infinitos, diamantes, rayos, tickets o varios ítems de colección) que el alumno reclama con «Obtener», vence en 7/15/30 días (30 por defecto); vista previa igual a la carta del Correo; lista de enviados con fecha de vencimiento
- ciclos-panel.js: Ciclos académicos (Contenido) · clanes-panel.js: Clanes (solo administradores) · codigos-panel.js: Códigos de acceso
- cursos-panel.js: Cursos (crear, editar, ordenar, ocultar, años, Repaso y Fijas) · descargas-panel.js: Descargas PDF · equipo-panel.js: Ayudantes e Historial (solo el administrador) · noticias-panel.js: Noticias (Páginas, solo admin): publicar/editar con vista previa, formato 4:5 o 1:1, hasta 10 imágenes/GIF/videos (bucket «noticias», 30 MB; fotos a WebP de 1600 px sin recorte; GIF, WebP animado y MP4/WebM tal cual), fijar, ocultar, cerrar comentarios, borrar y moderar comentarios (SQL 207) · familia-panel.js: Familia (Web, solo admin): proyecto, CEO con foto, ciclos académicos, cachimbos con fotos (o Nova/Astra; los ya llenos salen como tarjetas chicas con lápiz para editar, «Agregar cachimbo» arriba junto a los ciclos), vista previa, «Limpiar» por fila y «Cancelar cambios» (vuelve a lo guardado y borra fotos no guardadas); en celular, barra de guardar fija abajo
- examen-panel.js: Subir examen (Ordinario, CPU, Examen de control) y Mover examen (Editar → Examen); «Agregar» ordena por número de pregunta · fecha-panel.js: Calendario propio para los campos de fecha · ficha-panel.js: Ficha del alumno y Por vencer (Alumnos)
- fijas-panel.js: Cursos → "Orden de tarjetas" y "Armar Fijas" · formato-barra.js: Botones de formato: Negrita, Cursiva, Subrayado · frases-panel.js: Frases del día (Sitio)
- imagenes.js: Imágenes de preguntas · influencers-panel.js: Influencers · mantenimiento.js: Revisar archivos subidos a mano
- musica-panel.js: Subir música · notificaciones-panel.js: Notificaciones push (Web) · novedades-panel.js: Avisos de temas y cursos nuevos
- ojo-claves-panel.js: Editar preguntas: caja «Ojo de claves (Modo estudio)» · pausa-panel.js: Mantenimiento de la web · perfil-panel.js: Perfil del alumno
- planes-panel.js: Planes y precios (Web) — solo admin · practica-panel.js: Ajustes de la práctica (Cursos) · prompt-ia.js: "Copiar prompt para IA"
- recursos-panel.js: Recursos · referidos-panel.js: Referidos («Invita a 5», BETA) · regalos-panel.js: Regalos (se abre dentro de Correo → Regalos)
- reporte-descarga.js: Reportes: descargar la lista filtrada (todo o por curso) en PDF o en P · reportes-alumno.js: Estado de los reportes en "Mi perfil" del alumno · resenas-panel.js: Reseñas
- simulacro-panel.js: Top 10 semanal del Simulacro (Alumnos) · subir.js: Subir tema · tarjetas-panel.js: Flashcards del profesor (Editar → tema → Tarjetas)
- temas-fijos-panel.js: Temas fijos · tematicas-panel.js: Temáticas (con «Temáticas en beta (solo admins)»: Probar en mi cuenta) · teoria-panel.js: Teoría interactiva (CPU)
- topxp-panel.js: Top de la semana (Alumnos) · tutorial-panel.js: Tutorial de primera visita · verificar-panel.js: Verificar claves (exámenes Ordinario, CPU, Control)
- vista-alumno-panel.js: Vista del alumno al subir temas y exámenes · vocabulario-panel.js: Vocabulario (Razonamiento Verbal) · yape-panel.js: Recargas Yape («✉ Enviar mensaje al Correo» con mensajes listos para aprobar/rechazar y enlace opcional; al rechazar se elige el motivo; un plan aprobado sale «Le llegó a su Correo» hasta que lo active)

## Supabase (supabase/)
SQL = migraciones que se corren a mano en Supabase, en orden numérico. La nueva usa el siguiente número.
- 01–20: base — perfiles, racha, novedades, progreso, populares, reportes, simulacros(09), duelos(10),
  práctica, tarjetas, vocabulario, equipo(14), códigos(15), corazones, meta-racha, ciclos, top-xp, misiones
- 21–60: agenda, duelos-v2, simulacro (comparar/personalizado/libre/ranking), temáticas, colección,
  escenarios, tarjeta-jugador, XP (reglas y topes 39,49,50,52,58,59,60), recursos, biblioteca, reseñas,
  descargas PDF (53–56), verificar-top10
- 61–99: coronas/pines, regalos, influencers, acceso por id y dispositivos (70,76–78), amigos(71),
  arcade(80), avance-ciclo(82), claves-verificadas(83), anuncios(84–85), ficha(86), clanes(88–91),
  notificaciones(92–93), grupo VIP(93), rangos-premios(96), laboratorio(97–99)
- 100–140: simulacro, clanes (sala, cofres, niveles, guerra 134–138), temporadas(109–110),
  duelos v3/6 jugadores/comodines(111–118), tienda(127–133), xp-sin-internet(139)
- 141–159: Yape (recargas, semiauto, telegram, planes, panel, IA, operación), diamantes-códigos(144),
  planes y paquetes PDF(146–149), partida-en-cuenta(148)
- 160–199: temporadas T3–T5, skins/aspectos (163–165,170,195–198), cupones(169), equipos(171,176),
  yape(168,172–173,178), códigos en supabase(177), música(179–180), devolver-descarga(181),
  duelo(175,182), simulacro(174,183,199 respuestas para Ver errores), diamantes gratis(184), ofertas/precios(185–189),
  referidos(191–193), permisos-ayudantes(194)
- 210: Atlas humano en lab_sims (energía del Reto)
- 200: volver a bajar gratis un simulacro ya descargado (pedir_descarga + descarga_repetible)
- 201: ofertas y preventa de Planes/PDF sin redondeo a .90 (yape_plan_precio)
- 202: Buzón (buzon_mensajes, buzon_estado; regalos y compras dejan su mensaje con triggers; buzon_enviar, buzon_recoger…)
- 203: Correo: todo mensaje vence a los 30 días (o en su «vence» del panel); buzon_mios manda vence
- 204: Correo: el regalo de un mensaje del panel puede ser infinitos, tickets o ítems de colección (p_items); se entregan al «Obtener»
- 205: Yape → Correo: el plan aprobado llega como paquete al Correo y sus días cuentan desde que el alumno toca «Obtener» (yape_plan_activar); el mensaje no vence; buzon_sobre_compra con p_enlace
- 206: quita de Mi colección los perfiles y banners de la mascota antigua (Búho espectral, Genio de la física, Caballero andante, Sabiduría del inca, Geometría áurea) a todos
- 207: Familia → Noticias (bucket «noticias»; familia_noticias con medios jsonb y formato 1:1/4:5, familia_reacciones, familia_comentarios; familia_noticias_lista, familia_reaccionar, familia_comentar, familia_comentarios_ver (con familia_comentario_json: codigo, avatar, marco, pin, xp); panel: familia_noticias_admin, familia_noticia_guardar/borrar)
- 209: Noticias → reaccionar a comentarios (familia_com_reacciones, familia_comentario_reaccionar; familia_comentario_json ahora trae reacciones y mia; correrlo después del 207)
- 208: plan por 1 semana (periodo «semanal», 7 días) en Amatista y Leyenda (yape_plan_precio)
- revisar-funciones.sql — consulta para revisar funciones existentes
- funciones/ — Edge Functions (TypeScript): enviar-push, leer-yape, ordenar-preguntas

## Claude (.claude/, no se publica en la web)
- .claude/skills/crear-teoria/ — skill para crear la Teoría interactiva: SKILL.md (pasos y reglas) · referencias/ (formato del texto, dibujos) · ejemplos/ · scripts/armar.js (valida el texto, escribe <curso>/teoria/<código>.json y lo enlaza en Libros; --revisar solo valida) · scripts/captura.js (capturas PC/celular, claro/oscuro)
