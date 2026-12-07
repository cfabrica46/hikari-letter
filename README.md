# Hikari

![Vista de la habitación interactiva de Hikari](docs/images/portada.jpeg)

Experiencia web interactiva construida con **JavaScript, SVG y GSAP**, sin
framework de UI ni backend. Explora una habitación ilustrada mediante objetos
interactivos, transiciones animadas y navegación nativa del navegador.

El proyecto nació como un regalo de cumpleaños. Su desarrollo combina
ilustración vectorial, animación coordinada, diseño responsive y una distribución
alternativa en un único HTML que funciona sin conexión.

**Versión actual: 2.0.0.** La primera versión se conserva en la rama `v1`.

### Prueba de sonido

En `experimento/ambiente-sonoro` se prueba una melodía ambiental original
con Web Audio, efectos sintetizados para las acciones y maullidos estilizados
al visitar a los gatos. La música comienza con una interacción y baja durante
la carta; música y efectos se pueden silenciar por separado. El abrazo
incluye un corazón breve. Sin recursos externos ni nuevas dependencias.
Esta prueba aún no está integrada en `main`; la copia portátil no se regeneró.

## Aspectos técnicos

- **Escena SVG interactiva:** ilustraciones locales con elementos animables
  de forma independiente y acercamientos mediante interpolación del `viewBox`.
- **Animaciones con GSAP:** timelines para la entrada, la apertura del sobre,
  las velas y los personajes. Las secuencias se completan o revierten al
  navegar para evitar estados visuales intermedios.
- **Navegación sin router:** fragmentos de URL, enlaces nativos y eventos
  `hashchange`, compatibles con el historial del navegador.
- **Estado en memoria:** las interacciones conservan su estado durante la
  visita; el recorrido opcional del paquete se reinicia al entrar. El reinicio
  global requiere confirmación y recarga el documento.
- **Diseño responsive:** composición orientada a laptop y redistribución de
  la escena en móvil, en lugar de reducir toda la ilustración.
- **Accesibilidad:** HTML semántico, diálogos nativos, gestión del foco,
  controles por teclado y adaptación a `prefers-reduced-motion`. La lectura
  es accesible sin completar las demás interacciones y permite omitir la
  transición de entrada.
- **Distribución portátil:** un script reutiliza el build de Vite para
  incorporar JavaScript, CSS e ilustraciones en un HTML autocontenido,
  ejecutable mediante `file://`.

## Stack

| Tecnología | Uso |
| --- | --- |
| JavaScript (ES modules) | Lógica de interacción, navegación y estado |
| HTML y CSS | Estructura semántica, composición responsive y estados visuales |
| SVG | Ilustraciones y elementos de la escena |
| GSAP 3 | Secuencias coordinadas y transiciones |
| Vite 8 | Desarrollo local y compilación de producción |
| Node.js | Script de generación de la versión portátil |

Sin backend, cuentas, analítica, fuentes remotas ni servicios necesarios en
tiempo de ejecución.

## Desarrollo local

Requiere **Node.js 22.12+** y npm.

```sh
npm ci
npm run dev
```

Abrir la dirección que indique Vite.

### Scripts

| Comando | Resultado |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con Vite |
| `npm run build` | Compilación web en `dist/` |
| `npm run preview` | Servidor local para revisar la compilación web |
| `npm run build:portable` | HTML autocontenido en `portable/Abrir mi regalo.html` |

Para revisar el build web:

```sh
npm run build
npm run preview
```

Para probar desde otro dispositivo en la misma red:

```sh
npm run dev -- --host
```

Usar la dirección **Network** que muestra Vite. Esta opción expone el servidor
a la red local; utilizarla solo en una red de confianza y detenerlo al terminar.

## Build web y versión portátil

La salida estándar de `npm run build` se sirve por **HTTP**. No está pensada
para abrir `dist/index.html` directamente desde el sistema de archivos.

Para generar la alternativa sin servidor:

```sh
npm run build:portable
```

El script [`scripts/portable.mjs`](scripts/portable.mjs):

1. Ejecuta Vite con `write: false`, recursos inline y sin precarga de módulos.
2. Genera JavaScript en formato **IIFE**, sin carga de módulos por `file://`.
3. Inserta CSS y JavaScript dentro del HTML y comprueba que no queden archivos
   de salida sin incorporar.
4. Escribe `portable/Abrir mi regalo.html`.

Incluye el estado actual del código, también la música y los efectos de
Web Audio; no requiere archivos de audio externos. Puedo ejecutar
`node /ruta/al/proyecto/scripts/portable.mjs` desde otro directorio:
las rutas se resuelven respecto al propio script.

El archivo resultante se abre en un navegador moderno sin instalación,
conexión ni servidor. No es una PWA ni un ejecutable nativo. Tanto `dist/`
como `portable/` están excluidos de Git.

## Estructura

```text
index.html              Estructura, contenido y controles
src/
  main.js               Escena, velas, cámara SVG y personajes
  presentacion.js       Entrada, apertura del sobre y reinicio
  paquete.js            Recorrido interactivo opcional
  style.css             Composición, estados visuales y responsive
  cuarto.svg            Ilustración principal
  pastel.svg            Ilustración del pastel
  gatos.svg             Ilustraciones del recorrido
  paquete.svg           Ilustración del paquete
  refugio.svg           Recurso conservado de la V1
  rincon.svg            Recurso conservado de la V1
scripts/
  portable.mjs          Generador del HTML autocontenido
```

## Verificación y límites

Las verificaciones registradas incluyen compilación y recorridos en Chrome
headless a **1280 × 720**, **390 × 844** y **320 × 568**, con teclado, toque
emulado, navegación de regreso, reinicio y movimiento reducido.

La versión portátil se verificó en Chrome de macOS mediante `file://`, con
la red deshabilitada y sin solicitudes HTTP ni excepciones JavaScript en los
recorridos probados.

**Pendiente:** revisión local completa, dispositivos físicos, Windows/Edge,
Safari y lector de pantalla. Estas comprobaciones no constituyen una suite
automatizada de regresión; el proyecto no incluye un comando `test`.

El detalle de avances y verificaciones está en [`STATUS.md`](STATUS.md).

## Privacidad

El proyecto contiene contenido personal. El build portátil facilita su
distribución, pero no lo cifra: cualquier persona con acceso al HTML puede
leerlo. Antes de publicar el código o los artefactos, revisar el contenido
y los documentos incluidos. `noindex` no es un mecanismo de control de acceso.
