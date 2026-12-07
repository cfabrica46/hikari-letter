# Hikari

Regalo web de cumpleaños de César (Mochi) para Jenci (Hikari).
**Versión final local 1.0.0**, con diseño, carta y textos aprobados por César.
Sin publicar; la forma de entrega se decidirá después.

La rama `v1` conserva esa entrega y su documentación. Ejecutar `v2` abre
el telón de cumpleaños. «Abrir mi regalo» descubre el cuarto, diseñado para
laptop con adaptación móvil. El telón reaparece al recargar o al confirmar
«Volver a empezar». Toca el
pastel para encender o soplar las velas, el sobre para leer o el sillón para
acercarte a Hikari, Mochi y Saga. El abrazo y las velas conservan su estado
al cambiar de lugar durante la visita.
El paquete junto a los libros abre un misterio opcional: una cinta conecta a
los seis gatos de Hikari. Cada entrada al paquete comienza con la primera
pista, sin reiniciar el abrazo ni las velas. Al abrir el sobre, la solapa
se levanta y sale la carta; «Leer ahora» permite saltar la transición.
Ruta: [`PATH.md`](PATH.md). Pruebas y aprobación pendiente: [`STATUS.md`](STATUS.md).

## La experiencia guardada en `v1`

Una página de cinco momentos: bienvenida y encendido, mundo de Hikari,
carta, rincón con «Acurrucarnos» y cierre sobre la vida cotidiana juntos.
Lectura sin bloqueos ni esperas; abrazo opcional, celebración breve y
alternativa completa de movimiento reducido.

Vite + JavaScript, HTML semántico, CSS, SVG y GSAP, sin framework ni backend.
Fuentes del sistema e ilustraciones originales locales; sin audio,
analítica, cuentas, almacenamiento remoto ni recursos personales externos.

## Desarrollo

### Copia portátil para Jenci

El archivo `portable/Abrir mi regalo.html` contiene el regalo completo y
se abre con doble clic en un navegador moderno, sin Internet ni servidor.
Solo enviar ese HTML, no el proyecto ni los documentos personales.
Si el medio de envío bloquea HTML, enviarlo dentro de un ZIP y pedirle
que lo extraiga antes de abrirlo.

Para regenerarlo después de editar el regalo: `npm run build:portable`.
La carpeta `portable/` es una salida generada, excluida de Git.
Probado con `file://` y red deshabilitada en Chrome de macOS; pendiente
comprobar en Chrome o Edge de Windows.

```sh
npm ci
npm run dev
```

Abrir la dirección que indique Vite (si el puerto está ocupado, elegirá otro).

Para probar desde un celular en la misma red de confianza:

```sh
npm run dev -- --host
```

Abrir en el celular la dirección **Network** indicada por Vite, no `localhost`.
Esto expone el contenido personal a la red local mientras el servidor esté funcionando;
detenerlo con `Ctrl+C` al terminar. No es una publicación en Internet.

```sh
npm run build
npm run preview
```

La compilación queda en `dist/`. Debe servirse mediante HTTP; abrir
`dist/index.html` con doble clic no es el modo de ejecución previsto.
`preview` sirve para revisión local, no como alojamiento de producción.

## Archivos principales

- `index.html`: estructura, carta, dedicatorias y textos aprobados.
- `src/style.css`: paleta, tipografía del sistema y composición responsive.
- `src/main.js`: velas, acercamiento al sillón, abrazo y foco al cambiar de vista.
- `src/cuarto.svg` y `src/pastel.svg`: escenario y pastel de la V2.
- `src/refugio.svg`: ilustración original y simbólica, no una habitación ni un gato real.
- `src/rincon.svg`: Hikari y Mochi simbólicos, gato y hogar compartido;
  se anima inline en el rincón y se muestra en calma al cierre.
- `PATH.md` y `STATUS.md`: ruta acordada y estado real del trabajo.

## Aprobación y entrega pendiente

César aprobó los checkpoints 1–4 y el contenido final, incluidas las
expresiones temporales del regalo de cumpleaños de diciembre de 2026.
La carta conserva esa voz del momento; no se actualiza automáticamente.

Quedan por decidir privacidad, alojamiento y forma de compartirlo.
César desea que Jenci pueda conservarlo y explorar más adelante algo como
un acceso directo. **No hay PWA, manifest, service worker, instalación ni
soporte offline implementados.** Un acceso directo no implica funcionamiento offline.

No se ha subido el proyecto a un servicio externo ni configurado un remoto.
`noindex` no protege la carta. No publicar `dist/`, los documentos personales
ni el repositorio sin autorización explícita. La aprobación del contenido
no es autorización para publicarlo.

## Documentación

- `AGENTS.md`: reglas de colaboración, privacidad y calidad.
- `PATH.md`: ruta y alcance; separa cierre local de distribución posterior.
- `STATUS.md`: estado real, aprobaciones, verificaciones y límites.
- `HIKARI_CONTEXTO_MAESTRO.md`: datos personales confirmados.
- `HIKARI_VISION_CREATIVA.md`: referencia histórica, no lista de pendientes.

## Revisión en dispositivo real de la V1

- Encender, leer y regresar a la carta desde el cierre.
- Activar «Acurrucarnos», pulsar repetidamente y repetir al terminar.
- Revisar vertical/horizontal, texto ampliado y movimiento reducido.
- Confirmar que no hay recortes, desplazamiento horizontal ni saltos molestos.

La revisión automatizada local se hizo en Chrome, no en Safari ni en un
teléfono físico. El detalle histórico se conserva en `git show v1:STATUS.md`.
