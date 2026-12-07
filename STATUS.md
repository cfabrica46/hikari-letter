# Hikari — Estado actual

**V2, checkpoint 2 · Habitar el cuarto:** implementado y verificado localmente;
pendiente de revisión de César. César dio el visto bueno al checkpoint 1
(`5eb0a4f`). La V1 aprobada permanece en la rama `v1` (`efde50f`).

- **Ejecutable:** el sillón se puede elegir desde la mesa, en cualquier orden
  con el pastel y la carta. Al acercarse, «Acurrucarnos» reúne a Mochi y a
  Hikari, con sus rulos; Saga se arrima e inclina la cabeza de su lado.
  La misma ilustración conserva la pose al volver al cuarto. Se puede repetir
  el abrazo, abrir la carta o salir incluso durante la animación.
- **Cómo abrirlo:** `npm run dev`, o `npm run build` y `npm run preview` para
  producción local. Abrir en la laptop la dirección que indique Vite.
- **Verificado:** producción compilada y probada en Chrome headless a
  1280×720, 1366×768, 390×844 y 320×568. Capturas, acercamiento y regreso,
  teclado, foco, toque emulado, repetición rápida, salida a mitad del abrazo
  y cambio a movimiento reducido. Los tres objetos entran en el primer
  encuadre; velas y abrazo mantienen su estado durante la visita. Carta
  íntegra frente a `v1`. Sin excepciones JS en los recorridos probados.
- **Límites:** sin prueba en teléfono físico, Safari ni lector de pantalla.
- **Revisión de César:** valorar en su laptop el parecido simbólico de Hikari
  y Saga y el ritmo del abrazo. Si aprueba el checkpoint 2, acordar una pista
  y su remate antes de construir el misterio opcional. Distribución pendiente.
