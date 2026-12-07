# Hikari — Estado actual

## Experimento sonoro

- Rama `experimento/ambiente-sonoro`, creada desde `main` (`4d60eff`).
  Música ambiental procedural, efectos para acciones y navegación, maullidos
  estilizados en las seis paradas, campanitas al soplar y acorde al abrazo.
  Corazón breve en el abrazo, omitido con movimiento reducido.
- Controles independientes para música y efectos, también accesibles en los
  diálogos de entrada y carta. Inicio tras gesto, música atenuada al leer,
  suspensión al ocultar la pestaña y efectos anteriores cortados al repetir.
- Build y pruebas automatizadas en Chrome: señal de audio no nula tras un
  clic real, ausencia de contexto antes del gesto, controles de silencio,
  atenuación, seis gatos, corazón y movimiento reducido. Sin excepciones JS;
  ancho de 320 px sin desbordamiento horizontal. Capturas revisadas.
- Falta la escucha de César para validar timbre, volumen y personalidad:
  verificar una señal no sustituye una revisión auditiva. Sin prueba física
  de Windows/Safari. No integrado en `main` ni regenerado el HTML portátil.

**Versión 2.0.0:** checkpoint 3 revisado por César. Ajustes de bienvenida, carta y
reinicio implementados en local; pendientes de su visto bueno antes de la
revisión final. La entrega V1 permanece en la rama `v1`.

- **Ejecutable:** el telón se abre una vez por carga y no se repite al volver.
  El sobre se abre, la hoja sale y pasa a ser la carta; se puede saltar la
  secuencia. Cada entrada al paquete reinicia el misterio y su caja, sin
  cambiar las velas ni el abrazo. «Volver a empezar» pide confirmación y
  restablece la visita completa.
- **Ejecución:** `npm run dev`; para producción local, `npm run build` y
  `npm run preview`. Abrir la dirección que indique Vite.
- **Verificado:** compilación y Chrome headless a 1280×720, 390×844 y 320×568.
  Capturas e interacción por teclado y toque emulado: apertura del telón,
  salida de la hoja, lectura inmediata, foco al volver, paquete abandonado y
  resuelto, reentrada por historial, velas y abrazo conservados, cancelación
  y confirmación del reinicio general. Recarga y movimiento reducido probados;
  sin excepciones JS en esos recorridos.
- **Límites:** sin prueba en dispositivo físico, Safari ni lector de pantalla.
- **Revisión de César:** valorar el ritmo al abrir el regalo y al pasar del
  sobre a la carta. Queda el checkpoint 4 de revisión local completa.
  Sin publicación autorizada.

- Versión sincronizada en `package.json` y lockfile; README orientado a
  visitantes de GitHub, con stack, arquitectura, builds y límites de verificación.

## Copia portátil

- Creado `portable/Abrir mi regalo.html` (138 KB), autocontenido. Se abre con
  doble clic, sin comandos ni servidor. Regenerar con `npm run build:portable`.
  Sin nuevas dependencias; salida excluida de Git.
- Verificado en Chrome de macOS por `file://`, con red deshabilitada:
  telón, imágenes, pastel, transición a la carta, abrazo, seis gatos,
  reentrada al paquete y reinicio general. Sin excepciones JS ni solicitudes
  HTTP. Windows/Edge pendiente de prueba real.
