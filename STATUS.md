# Hikari — Estado actual

**V2, checkpoint 1 · El cuarto y el deseo:** prototipo local implementado.
Pendiente de revisión visual y aprobación de César. La entrega 1.0.0
aprobada sigue en `v1` (`efde50f`).

- **Ejecutable:** cuarto ilustrado para laptop con mesa, ventana y lámpara;
  pastel de 23 con encendido, reflejo, soplido y guirnalda. El sobre abre la
  carta desde la entrada. Volver devuelve el foco al sobre y conserva el estado
  del pastel durante la visita. En móvil, la dedicatoria queda sobre la mesa.
- **Ejecución:** `npm run dev` para desarrollo, o `npm run build` y
  `npm run preview` para producción local. Abrir la URL que indique Vite.
- **Verificado:** compilación correcta. En Chrome local headless, capturas e
  interacción a 1280×720, 1366×768, 390×844 y 320×568: ambos objetos accesibles
  en el primer encuadre y sin desbordamiento horizontal. Comprobados el ciclo
  por teclado, estados intermedios del encendido, resultado del soplido,
  apertura y regreso de la carta, foco y movimiento reducido. Comparado el
  texto completo de la carta con `v1`: idéntico. Sin excepciones JS en el recorrido.
- **Límites:** tamaños móviles emulados; no probado en dispositivo físico,
  Safari ni lector de pantalla.
- **Revisión de César:** abrir en su laptop y valorar si reconoce los dos
  objetos sin ayuda, si el tiempo y la luz del deseo le gustan y si quiere
  quedarse en ese cuarto. Afinar la muestra antes de incorporar el abrazo
  con Saga (checkpoint 2). Minijuego y distribución siguen pendientes.
