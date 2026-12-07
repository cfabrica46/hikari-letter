# Hikari — Un deseo para tus 23

Preparé este regalo de cumpleaños para mi novia Jenci, mi Hikari.
Yo soy César, aunque para ella soy Mochi. Quise regalarle un pequeño
cuarto donde pudiera celebrar, leer lo que le escribí y quedarse un ratito.

**Versión 2.0.0.** Conservo la primera versión en la rama `v1`.
La revisión local completa y la prueba en Windows siguen pendientes;
registro las verificaciones reales en [`STATUS.md`](STATUS.md).

## El regalo

Al entrar, un telón le desea feliz cumpleaños. Desde ahí puede descubrir
el cuarto o ir directamente a la carta, sin esperas obligatorias.

- Preparé un pastel con velitas **2 y 3** para que pida un deseo y las apague.
- Guardé la carta en un sobre: al abrirlo, la hoja sale y ocupa la pantalla.
- Dibujé a Hikari con sus rulos y a nosotros dos en el sillón, listos para
  acurrucarnos con Saga a su lado.
- Dejé un paquete con una cinta que pasa por sus seis gatos: Nicolás, Mimin,
  Hechi, Iris, Salem y Saga. Es un recorrido opcional que empieza de nuevo
  cada vez que entra, sin cambiar las velas ni el abrazo.
- Incluí «Volver a empezar», con confirmación, para regresar al telón y
  reiniciar todo el regalo.

Diseñé primero para su laptop y adapté la composición a móvil. Mantuve
la lectura tranquila y una alternativa para movimiento reducido.

## La copia que puedo entregarle

`portable/Abrir mi regalo.html` contiene todo el regalo en un único archivo.
Jenci puede guardarlo en su escritorio y abrirlo con doble clic en un
navegador moderno: no necesita Internet, comandos, instalaciones ni Vercel.

Si el medio de envío bloquea HTML, puedo enviárselo dentro de un ZIP para
que lo extraiga antes de abrirlo. Solo necesito compartir ese archivo,
no el código fuente ni los documentos personales.

Para regenerar la copia después de hacer cambios, ejecuto:

```sh
npm run build:portable
```

La salida `portable/` está excluida de Git. La copia se verificó en Chrome
de macOS mediante `file://`, con la red deshabilitada. Todavía necesito
comprobarla en Chrome o Edge de Windows.

## Cómo trabajo en el proyecto

Uso Vite, JavaScript, HTML semántico, CSS, SVG y GSAP, sin framework ni
backend. El regalo no necesita cuentas, analítica, fuentes remotas ni audio.

Para instalar las dependencias y abrir el entorno de desarrollo:

```sh
npm ci
npm run dev
```

Abro la dirección que indique Vite. Para revisar la compilación web local:

```sh
npm run build
npm run preview
```

Esta compilación queda en `dist/` y necesita servirse por HTTP. Si quiero
abrir el regalo directamente como archivo, uso la **copia portátil**, no
`dist/index.html`.

Para probarlo desde un celular en mi misma red de confianza:

```sh
npm run dev -- --host
```

En el celular abro la dirección **Network**, no `localhost`. Mientras el
servidor esté activo, expongo el contenido a esa red local; lo detengo con
`Ctrl+C` al terminar.

## Dónde encuentro cada cosa

- `index.html`: estructura, carta y dedicatorias.
- `src/style.css`: composición, colores, tipografía y adaptación móvil.
- `src/main.js`: velas, acercamiento al sillón y abrazo.
- `src/presentacion.js`: telón, apertura del sobre y reinicio general.
- `src/paquete.js`: recorrido y textos de los seis gatos.
- `src/cuarto.svg`, `src/pastel.svg`, `src/gatos.svg` y `src/paquete.svg`:
  ilustraciones del cuarto y sus interacciones.
- `src/refugio.svg` y `src/rincon.svg`: ilustraciones conservadas de la V1.
- `scripts/portable.mjs`: generación del HTML autocontenido.

## Privacidad y conservación

La carta conserva mi voz y las expresiones del cumpleaños de diciembre
de 2026; no se actualiza automáticamente.

Prefiero que Jenci pueda conservar el regalo sin depender de un alojamiento.
La copia portátil funciona sin conexión, pero no es una PWA ni un ejecutable
de Windows. Cualquier persona que reciba el HTML podrá leer su contenido,
así que debo enviarlo por un canal privado.

Publicarlo en Internet sigue siendo una decisión aparte. `noindex` no
protege la carta y no debo subir los documentos personales ni el regalo
sin revisar antes la privacidad.

## Mi documentación

- [`PATH.md`](PATH.md): dirección del regalo y ruta acordada.
- [`STATUS.md`](STATUS.md): avances, verificaciones y pendientes.
- `HIKARI_CONTEXTO_MAESTRO.md`: datos confirmados de nuestra historia.
- `HIKARI_VISION_CREATIVA.md`: exploración original, no lista de pendientes.
- `AGENTS.md`: criterios de colaboración, cuidado y privacidad.
