# DocumentReaderORO

App web gratuita que lee documentos en voz alta. Está pensada para el móvil (Chrome en Android), aunque también funciona en el ordenador.

**Abrir la app:** https://oscaronrubia.github.io/myApps/DocumentReaderORO/

## Qué puede leer

| Origen | Cómo | Notas |
|---|---|---|
| PDF | Botón «Archivo» | Solo PDF con texto. Los escaneados (fotos de páginas) no se pueden leer. Se saltan los números de página y los encabezados y pies que se repiten. |
| Word (.docx) | Botón «Archivo» | El formato antiguo .doc no es compatible: guárdalo antes como .docx o PDF. |
| Libros EPUB | Botón «Archivo» | Lee los capítulos en orden, con el título del libro, y se salta el índice y las llamadas a notas. Los libros con DRM (comprados en tiendas que los protegen) no se pueden abrir. |
| Markdown (.md) y texto (.txt) | Botón «Archivo» | El Markdown se lee limpio, sin símbolos. |
| Texto pegado | Pestaña «Pegar texto» | Cualquier texto copiado de otra app. |
| Página web | Pestaña «Enlace web» | Pega el enlace y pulsa «Cargar». El texto se descarga a través de [r.jina.ai](https://jina.ai/reader/), un servicio externo gratuito: no lo uses con enlaces privados. Las webs que piden iniciar sesión, como LinkedIn, no se pueden descargar. |

Los archivos se procesan en el propio móvil: no se suben a ningún servidor.

## Funcionalidades

- **Voces:** elige entre las voces del sistema y las voces descargables, y ajusta la velocidad de 0,5× a 2,5×.
- **Voces descargables (Piper):** voces neuronales en español (Sharvard mujer y hombre, Dave, Claude de México y Carl, la versión ligera). Se descargan una sola vez (entre 28 y 77 MB), se guardan en el móvil y **siguen leyendo con la pantalla apagada o con otra app abierta**, con controles en las notificaciones y en la pantalla de bloqueo. Se pueden borrar desde la propia app.
- **Navegación:** reproducir y pausar, saltar al párrafo o al título anterior o siguiente, o tocar cualquier párrafo para empezar a leer desde ahí.
- **Tablas:** se leen fila a fila, con el nombre de cada columna delante de su valor («Producto: Café. Enero: 10»).
- **Memoria:** recuerda el último documento y por dónde ibas en cada uno.
- **Limpiar:** borra el documento actual para cargar otro.
- **Instalable:** se instala como una app, con su icono, y abre sin conexión.

## Cómo instalarla en el móvil (Android)

1. Abre https://oscaronrubia.github.io/myApps/DocumentReaderORO/ en **Chrome**.
2. Toca el menú **⋮** (arriba a la derecha).
3. Elige **«Instalar aplicación»** o **«Añadir a pantalla de inicio»** y confirma.
4. Te aparecerá el icono rojo de DocumentReaderORO junto al resto de tus apps.

Para recibir una versión nueva no hace falta reinstalar nada: basta con cerrar la app del todo y volver a abrirla con conexión.

En iPhone, ábrela en Safari, toca «Compartir» y luego «Añadir a pantalla de inicio». Está probada sobre todo en Android.

## Consejos

- **Para que lea con la pantalla apagada,** usa una voz descargable. Las voces del sistema se detienen cuando Chrome pasa a segundo plano.
- **Para que empiece a hablar antes,** usa la voz Carl (ligera). Las demás suenan mejor, pero tardan algo más en arrancar.
- **Para cambiar las voces del sistema,** en Android ve a Ajustes → Sistema → Idiomas → Salida de texto a voz → Google → Instalar datos de voz → Español.
- **Para leer webs con sesión iniciada,** como LinkedIn, usa la función de Chrome: menú ⋮ → «Escuchar esta página».

## Tecnología

Un solo `index.html`, sin servidor propio:

- Lectura: [pdf.js](https://mozilla.github.io/pdf.js/), [mammoth](https://github.com/mwilliamson/mammoth.js), [JSZip](https://stuk.github.io/jszip/) (EPUB) y [marked](https://marked.js.org/).
- Voz: Web Speech API (voces del sistema) y [Piper](https://github.com/rhasspy/piper) mediante [piper-tts-web](https://github.com/Mintplex-Labs/piper-tts-web) y ONNX Runtime Web, en un worker (`tts-worker.js`, `piper-bundle.js`).
- Instalación y uso sin conexión: `manifest.webmanifest` y `sw.js`.
