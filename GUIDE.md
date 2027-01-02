# Contenido diario de Libreta — guía para cada corrida

Este repo genera y publica **un posteo por día** sobre Libreta (libretaapp.com) en
**Instagram @maxis.news, la página de Facebook y TikTok @maxi.bustamanteok**, vía Metricool.
Las imágenes y videos se suben acá porque Instagram necesita una URL pública:
`https://raw.githubusercontent.com/autosrafaela/libreta-redes/main/posts/<id>/<archivo>`.

## Qué es Libreta (lo que se puede afirmar)
- Historial de mantenimiento del auto o moto **por patente**. Lo cargan **los profesionales** (mecánica, gomería,
  lubricentro, frenos, electricidad, chapa y pintura, tapicería, lavadero, GNC, motos…). El dueño no puede inventar trabajos.
- Los trabajos **no se borran ni se editan**; los **km solo van para adelante**. Los talleres se verifican (CUIT o DNI + fotos del local) y llevan tilde azul.
- Avisos al celular (y por email) antes de que venzan **VTV, seguro, patente, licencia, matafuegos**. Checklist de equipamiento (balizas, botiquín, chaleco…).
- Mantenimiento: cuándo toca aceite, filtros, alineación, cubiertas, según km y tiempo.
- Turnos entre usuario y taller, con botón para Google Calendar.
- Al vender: **informe para el comprador** con un link y **transferencia** del historial al nuevo dueño.
- Profesionales: buscan la patente, cargan el trabajo en segundos con sugerencia de repuestos, le mandan el link al cliente por WhatsApp; la app les dice a qué cliente llamar cuando le toca el próximo service.
- Órdenes de trabajo para talleres (nuevo): **recepción del vehículo** (km, combustible, qué pidió el cliente, cómo vino + fotos; el cliente lo confirma desde el celular "así nadie discute después un rayón"),
  **presupuesto por WhatsApp** que el cliente **aprueba o rechaza con un toque**, estados Recibido → Presupuesto → En trabajo → Listo → Entregado,
  **cobros y señas** (efectivo, transferencia, tarjeta), recordarle el saldo por WhatsApp, comprobante para el cliente (no es factura).
- **Números del taller**: facturado, cobrado, lo que te deben, ticket promedio, lo que más hacés y **clientes para recuperar** (vinieron hace 6–18 meses y no volvieron).
- **Perfil público y directorio** de talleres con opiniones de clientes que tuvieron un trabajo real; filtros por rubro y ciudad.
- Precio hoy: **gratis** para usuarios y profesionales, sin tarjeta. (Plan completo opcional: no lo promocionar salvo que Maxi lo pida.)
- Nunca inventar números de usuarios, testimonios, premios, alianzas ni descuentos. Los talleres y patentes de ejemplo son ficticios (AB 123 CD, "Taller Don Pepe").
- Libreta y Mikiosco son proyectos distintos: nunca mezclarlos.

## Público y tono
- Cuenta de noticias de Rafaela (~4.000 seguidores): gente local con auto o moto, y talleres de la zona.
- Español rioplatense con voseo, directo, cero tecnicismos. Frases cortas. Nada de "revolucionario" ni "potenciá".
- Alternar ángulos: dueño (vencimientos, multas, vender mejor, mantenimiento) ~70% y profesionales/talleres ~30%.

## Antes de publicar: revisar
Mirar SIEMPRE las láminas (o 4–5 fotogramas del reel con ffmpeg) con la herramienta de lectura de imágenes: texto que no se corta ni se superpone, nada fuera de la pantalla, sin errores de ortografía. Si algo falla, corregir el spec y volver a generar.

## Preparar la sesión
`sh tools/setup.sh` (instala dependencias). Generar con `node tools/render.mjs posts/<id>/spec.json`. La primera vez descarga la voz (~115 MB) sola.

## FORMATO DIARIO (desde el 29/12/2026): "Historias sobre ruedas"
Pedido de Maxi: el posteo automático de cada día es una **historia animada con muñequitos, narrada**, y Libreta aparece como auspiciante. Reemplaza la rotación de más abajo
(reel/carrusel/imagen), que queda solo como **plan B** si la historia no se puede terminar bien ese día.

**Contenido**
- Historias de vehículos, inventos, evoluciones, recomendaciones y soluciones para el auto. Temas en `content/temas.md` → "Historias sobre ruedas".
- **Todo dato se verifica antes en al menos 2 fuentes confiables** (búsqueda web). Lo dudoso o discutido no va, o se dice "se cuenta que". Nada inventado. Anotar las fuentes en el log.
- Duración 60–75 s (≈130–165 palabras). Si la historia cierra antes, mejor más corta. Tema grande = 2 partes en días seguidos.
- Estructura: **gancho** (dato que sorprende en los primeros 3 s, sin presentación) → problema tras problema, algo nuevo en pantalla cada 4–5 s → remate →
  **cierre que une la historia con Libreta** ("Ella tenía un alfiler. Vos tenés Libreta: …"; es lo que más le gusta a Maxi) → "Gratis, en libretaapp.com" → pregunta final en pantalla para comentar.
- Rioplatense con voseo, frases cortas. Cuidar los tiempos verbales: hipótesis sobre el pasado = "¿Te hubieses animado…?", nunca "¿Te animabas…?".
- En Libreta, solo afirmar lo que dice esta guía.

**Imagen**: 1080×1920, 30 fps. El zócalo de Libreta va durante todo el video (lo pone `pagina.html`). Lo importante entre y=200 y y=1200; nada clave por debajo de y=1500 ni pegado al borde derecho (botones de TikTok/Shorts/Reels).
Personajes propios: no dibujar personajes conocidos ni logos de marcas.

**Cómo se hace** (`tools/historias/`, ejemplo completo en `posts/2026-12-29/`)
1. `posts/<fecha>/guion.json`: `{id, titulo, voz: 5, voiceSpeed: 1.05, pronunciar: {"1888":"mil ochocientos…"}, scenes:[{id, say}]}`. Escribir en `pronunciar` los números y nombres extranjeros como suenan.
   La voz es Supertonic 3, hablante 5 (masculina, elegida por Maxi): no cambiarla.
2. `python3 tools/historias/voz.py posts/<fecha>` → `voz.wav` y `tiempos.json` (inicio de cada palabra).
3. `posts/<fecha>/escenas.js`: `const ESC={<id de escena>(t,D,w){ return '<svg…>' }}`; `t` = segundos en la escena, `D` = duración, `w('palabra')` = momento en que se dice (así se sincroniza).
   Usar `lib.js`: `person`, `head`, `benz`, `riders`, `wheel`, `house`, `sign` (cartel, ajusta el ancho solo), `burst`, `smoke`, `cloud`, `hills`, `cobbles`, `stars`, `limb`, y las curvas `seg`, `pop`, `lerp`.
   Si hace falta un vehículo u objeto nuevo reutilizable, sumarlo a `lib.js`. Variar escenarios, colores y personajes entre historias.
4. `posts/<fecha>/efectos.json`: `[{escena, palabra?, mas?, fx, vol}]`, con fx: pop, golpe, ding, chispa, bocina, corcho, telegrafo, motor.
5. Revisar ANTES de renderizar: `node tools/historias/render.mjs posts/<fecha> --fotos 0.1,3,7,…` (2 cuadros por escena, quedan en `.tmp/`), mirarlos y corregir textos cortados, tapados o encimados.
6. `sh tools/historias/hacer.sh posts/<fecha> <segundo de la portada>` → `reel.mp4` y `cover.jpg`. Mirar 5–6 cuadros del final.
7. Publicar como Reel/video en **instagram, facebook y tiktok** (ver "Publicar"). **YouTube NO se programa: lo sube Maxi a mano** (pedido del 2/1/2027, porque Metricool llega a su límite diario de subidas). Dejarle siempre el video para descargar y los textos de YouTube: título (≤90 caracteres), descripción con libretaapp.com y 3 a 5 hashtags, etiquetas separadas por coma, y aclarar: "No es contenido para niños" y categoría Autos y vehículos.
Texto: gancho, 2 líneas de historia, la pregunta final, `👉 … gratis en libretaapp.com`, 5–8 hashtags con #HistoriasSobreRuedas.

## CALIDAD 3D (desde el 31/12/2026)
Pedido de Maxi: desde la tercera historia, **todas en 3D**, con la calidad de `posts/2026-12-31/` (El primer auto) o mejor.
Todo lo de "FORMATO DIARIO" sigue igual (guion, voz, zócalo, subtítulos, cierre, sonido); cambia cómo se hace la imagen. El 2D de `tools/historias/` queda como plan B, y los carruseles como plan C.
1. `guion.json` + `python3 tools/historias/voz.py posts/<fecha>` y `efectos.json`, igual que en 2D.
2. `posts/<fecha>/mundo.js`: las escenas 3D. `import * as L from 'lib3d'` y `L.registrar({<id>(t,D,w){…}})`. Leer entero `tools/historias3d/lib3d.js` y `posts/2026-12-31/mundo.js` antes de empezar.
   La biblioteca trae: `persona({saco|vestido, sombrero, bigote, barba, anteojos, delantal…})` con `.brazos(der,izq)`, `.cara(boca,ceja,mirada)`, `.parado()`, `.tick(t)`; `benz()`, `autoModerno()`, `celular()`, `calle()`, `taller()`, `estudio()`, `murito()`, `humo`, `polvo`, `luz('dia'|'taller'|'estudio')`, `camara(de,a,mira,mira2,p,fov)`, `lienzo` (texturas dibujadas), `torno`, `tubo`, `rb`.
   Lo nuevo que sirva para otras historias (vehículos, personajes, lugares) se suma a `lib3d.js`. Hacer los escenarios y personajes propios de cada historia; no repetir los mismos.
3. `posts/<fecha>/escenas.js`: solo los carteles 2D y la placa final, por encima del 3D. Los carteles van arriba (y≈190–240) y no pueden tapar caras.
4. Cada escena con 2 planos como mínimo (general y primer plano), cámara siempre en movimiento suave, un gesto claro del personaje.
5. Fotos: `node tools/historias3d/render3d.mjs posts/<fecha> --fotos 0.3,2,…` (2 por escena), mirarlas y corregir: manos que no agarran, cabezas cortadas, carteles sobre caras, objetos que flotan o se atraviesan.
6. Render por tandas (24 cuadros/s, unos 30–40 minutos en total): correr `node tools/historias3d/render3d.mjs posts/<fecha> --segundos 470` en primer plano con 10 minutos de límite, y **repetir el mismo comando hasta que diga VIDEO LISTO** (sigue donde quedó). No dejarlo en segundo plano.
   Si va a más de 1,5 s por cuadro, bajar geometría (menos segmentos, menos instancias), no la resolución.
7. `sh tools/historias3d/hacer.sh posts/<fecha> <segundo de la portada>` → `reel.mp4` y `cover.jpg`. Mirar 20 cuadros del final y transcribir o escuchar la voz.
**El estilo visual queda como está** (decisión de Maxi, 2/1/2027): el look de `posts/2026-12-31/` y `posts/2027-01-01/` es el que le gusta. NO sumar efectos ni cambiar el acabado (desenfoque de fondo, oclusión, viñeta, brillos, texturas nuevas, caras distintas) sin su OK.
- Probado y descartado por Maxi: desenfoque de fondo + N8AO + viñeta (repos `postprocessing` y `n8ao`).
- Meta a futuro: videos realistas, tipo filmados. Él va a avisar cuándo. Opciones ya averiguadas: Figma Weave (pago) o modelos abiertos como Wan 2.2 / LTX-2, que necesitan una placa de video de 24 GB o más.

## Revisión semanal de abandono (lunes)
Objetivo: ver en qué momento se van y ajustar **solo si hace falta**. Se suma al resumen semanal y se registra en `content/aprendizajes.md`.
- Datos: Instagram `IGRE30` (% que saltea en los primeros 3 s), `IGRE24` (segundos vistos en promedio), `IGRE23`, `IGRE11`, `IGRE21`, `IGRE12`; YouTube `YTVP06`, `YTVP08` (segundos promedio); Facebook `FBRE10`, `FBRE13`;
  TikTok `TKPO07` (hoy `TKPO13` y `TKPO15` vienen vacíos: probar igual).
- **No hay curva segundo a segundo**: el promedio de segundos vistos es una aproximación. Cruzarlo con `tiempos.json` para decir en qué escena cae. Si Maxi pasa capturas de la curva de retención, valen más que el promedio.
- Usar solo videos con más de 48 h. Comparar contra la base de `content/aprendizajes.md` y contra las historias anteriores.
- **Cuándo cambiar**: recién con 5 historias o más, y solo si el mismo problema se repite en al menos 3. Con pocos datos, escribir "sin cambios, falta información". Un solo cambio por semana, para saber qué funcionó.
- Qué tocar: saltean antes de los 3 s → gancho, primer cuadro, portada. Se van entre 3 y 15 s → acortar la introducción, adelantar el primer problema. Se van en el medio → escenas más cortas. Se van en el cierre → cierre más breve. Promedio bajo en los largos y mejor en los cortos → bajar la duración.
- La semana siguiente, decir si el cambio mejoró, empeoró o no se sabe; si empeoró, volver atrás. Escribir la regla nueva en "Reglas vigentes" de `content/aprendizajes.md`, que se lee en cada corrida.
- Comparar también contra los carruseles viejos (190–544 vistas en IG) y avisarle a Maxi si las historias rinden claramente menos. No cambiar de formato, voz ni zócalo sin su OK.

## Rotación de formatos (plan B)
Seguir el ciclo por número de posteo (ver `content/log.json`): **reel, carrusel, reel, imagen, carrusel, reel, carrusel**.
- **Reel** (1080×1920, 18–35 s, 5–8 escenas): SIEMPRE con voz en off. Cada escena lleva `say` (lo que dice la voz, 1 o 2 frases cortas);
  el texto en pantalla resume con palabras clave en `*ámbar*`. Primera escena = gancho en menos de 2 s. Última = CTA a libretaapp.com.
- **Carrusel** (1080×1350, 5–7 láminas): lámina 1 gancho fuerte, después desarrollo, la última siempre `cta`.
- **Imagen** (1 lámina 1080×1350): un dato o consejo concreto + libretaapp.com en el pie (ya va en todas las láminas).

## Cómo se arma un spec (`posts/<YYYY-MM-DD>/spec.json`)
```json
{ "id": "2026-10-20", "theme": "<clave del tema>", "format": "reel|carousel|image",
  "slides": [ ... ]   // carrusel o imagen
  "scenes": [ { ...lámina, "dur": 3, "say": "texto de la voz" } ]  // reel
}
```
Tipos de lámina/escena (en textos: `*palabra*` = ámbar, `**palabra**` = negrita, `\n` = salto):
- `hook` {kicker?, title, sub?, plate?}
- `list` {kicker?, title, mark: "num"|"check"|"x", items: [{t, d?}]} — máximo 4 ítems
- `quote` {text, by?}
- `plate` {plate, title, sub?, kicker?}
- `phone` {title?, sub?, screen: {kind, plate?, vehicle?, km?, items?}} — kinds: `vencimientos`, `historial`, `patente`, `trabajo`,
  `mantenimiento`, `informe`, `turno`, `aviso` (notificaciones en pantalla bloqueada), `captura` ({src: ruta desde la raíz del repo a una captura real de 390 px de ancho, top?: px donde empieza}). Sin `items` usa datos de ejemplo coherentes.
- `cta` {title?, sub?, pill?}
Títulos: máximo ~7 palabras. Si un título queda en más de 4 renglones, acortarlo.

## Texto del posteo (caption)
- Primera línea = gancho (se ve antes del "ver más"). 3–8 líneas cortas, algún emoji puntual (🚗 🔧 📅 ✅).
- SIEMPRE cerrar con el llamado: `👉 Entrá gratis a libretaapp.com` (+ "link en la bio" en Instagram).
- 5–8 hashtags al final, mezclando: #Rafaela #Santafe #Autos #Motos #VTV #Mecanica #Taller #Libreta + los del tema.
- TikTok: el mismo texto acortado (máx. ~150 caracteres + 3 hashtags) en `tiktokData.title` solo para carruseles de fotos.

## Publicar en Metricool
- blogId `7490896`, zona `America/Cordoba`. Proveedores: instagram, facebook, tiktok.
- Horario: `getBestTimeToPostByNetwork` (instagram) para hoy; elegir la mejor hora que esté al menos 40 min en el futuro (si Metricool todavía no tiene datos —todos los valores en 0— usar 20:12 de lunes a viernes y 18:52 sábados y domingos; si ya pasó, la próxima hora con al menos 40 min de margen, nunca después de las 22:30).
- Reel: instagramData.type `REEL` (showReelOnFeed true), facebookData.type `REEL`, video `reel.mp4`, `videoThumbnailUrl` = `cover.jpg`. TikTok exige `tiktokData.title` también en reels (texto corto + 3 hashtags).
  Marcar `isAiGenerated: true` (Instagram) e `isAigc: true` (TikTok) porque la voz es sintética.
- Carrusel/imagen: instagramData.type `POST`, facebookData.type `POST`, media = las láminas en orden; tiktokData con `title` y `autoAddMusic: true`.
- autoPublish true, draft false. Antes de programar, revisar con `getScheduledPosts` que no haya ya un posteo de Libreta ese día (no duplicar).
- Si Metricool rechaza una red (por ejemplo TikTok), volver a programar sin esa red y anotarlo en el log.

## Registro
Agregar una entrada a `content/log.json` y hacer commit + push de todo (spec, imágenes/video, log) a `main` ANTES de programar en Metricool (las URLs tienen que existir). Metricool copia los archivos a su servidor al programar.
Agregar una entrada a `content/log.json` por posteo: `{id, theme, format, hook, scheduled_at, networks, planner_url, notes}`.
No repetir un `theme` usado en los últimos 21 días. Lista de temas en `content/temas.md` (se puede ampliar).

## Resumen semanal (lunes)
Con `getAnalyticsDataByMetrics` (Instagram: alcance, reproducciones, interacciones, guardados, seguidores) de los últimos 7 días:
escribir `content/semanas/<fecha>.md` con qué posteos funcionaron mejor y por qué, y 2–3 ajustes concretos para la semana
(temas, ganchos, horarios). Aplicar esos ajustes en las corridas siguientes.

## Guion para grabar (Maxi a cámara, uno por día)
Maxi sube todos los días un video propio hablando a cámara (tiene buena llegada, ya lo hace). Cada corrida le deja un guion:
- 25–40 segundos hablado (≈70–100 palabras), en primera persona, voseo, como lo diría él: es mandatario del automotor en Rafaela y creador de Libreta.
- **Gancho** en la primera frase (pregunta o situación real: "Ayer vino uno a transferir un auto y…").
- **Desarrollo**: un solo problema y cómo lo resuelve Libreta. Sin inventar casos con nombres, cifras ni testimonios; las anécdotas se plantean como situaciones típicas ("pasa mucho que…").
- **Cierre**: "Entrá gratis a libretaapp.com, el link está en mi perfil".
- Sumar: 2–3 palabras clave para poner en pantalla, lugar sugerido para grabar (taller, auto, oficina), texto para el posteo con hashtags, y hora sugerida (al menos 4 h antes o después del posteo automático).
- Registrar en `content/guiones.json`: `{fecha, tema, gancho, guion, caption}`. Su experiencia como mandatario es el mejor ángulo: transferencias, compra de usados, papeles, VTV.

## Capturas reales de la app (`assets/app/`)
Pantallas del celular (390 px de ancho, página completa) de las funciones para talleres: recepcion-form, presupuesto-enviado,
cliente-presupuesto, orden-lista-cobro, cliente-listo, taller-cobros, taller-numeros, taller-perfil, perfil-publico, directorio.
Los datos son de prueba (nombres y patentes inventados). Se pueden usar en reels y carruseles recortando la parte que interesa
(por ejemplo con PIL, ancho 390 escalado al teléfono del template) para mostrar la app de verdad en lugar del celular dibujado.
Ojo: recortar siempre las cajas de link (muestran `http://127.0.0.1:8080/...`) y no presentar los montos de `taller-numeros` como datos reales
(son de prueba: si se muestran, que se lea como ejemplo).

## Hora
El servidor está en UTC: para saber la hora de Rafaela usar `TZ=America/Argentina/Cordoba date` (UTC−3). `America/Cordoba` sin "Argentina" no la reconoce el sistema.

## Videos que graba Maxi
Cuando Maxi manda un video crudo: fondo neón + edición con gancho, cortes, subtítulos y cierre. Ver `tools/video-maxi/README.md`. No generar videos con su cara o voz sintética.
