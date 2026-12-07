# Hikari V2 — El cuarto de cumpleaños

## Qué queremos que sienta Hikari

Que al abrir su laptop el 7 de diciembre encuentre un cuarto preparado por
Mochi para celebrar sus 23 años. Desde Lima le llega un regalo a Palmira:
puede pedir un deseo, abrir su carta o quedarse en el sillón con Saga.
Es un lugar imaginado para ella, no una reproducción de su casa.

La rama `v1` conserva la experiencia de cinco momentos y su carta aprobada.
En `v2` la unidad del recorrido será **una misma habitación**: Jenci reconoce
dónde está, elige un objeto y al volver encuentra las cosas como las dejó.
La celebración ocurre en el pastel; la carta conserva su espacio de lectura;
el juego es un desvío opcional. El cuarto debe valer la visita aun si nunca juega.

## Composición e interacción

- **Diseñar primero para laptop.** En un encuadre horizontal, la mesa y el
  pastel ocupan el primer plano; el sobre se distingue junto al pastel y el
  sillón con Hikari y Saga queda al fondo. La ventana permite ver el reflejo
  de las velas. En una laptop de poca altura deberían verse pastel y carta
  desde la entrada, sin tener que bajar por una portada. Referencias de prueba:
  1366 × 768 y 1280 × 720; no son requisitos del dispositivo de Jenci.
- **En móvil, recomponer.** Acercar la mesa y redistribuir el acceso al sillón
  en vez de encoger toda la ilustración. Un toque debe bastar para elegir un
  objeto; ni apuntar con precisión, ni arrastrar, ni pasar el cursor deben ser
  necesarios. El scroll natural sigue siendo apropiado para la carta.
- **Ilustración y movimiento.** Conservar la noche violeta, la luz miel y
  la calma del refugio. Una acción cercana tiene eco en otro lugar: prende
  una vela y cambia el reflejo en la ventana; al acomodarse Hikari, Saga se
  arrima. Tras cada gesto la escena descansa. Con movimiento reducido se ve
  el resultado igualmente. Los objetos accionables tienen nombre visible o
  señal clara, foco de teclado y un área cómoda para clic o toque.

## Qué se puede hacer

| Lugar | Acción y consecuencia propuesta |
| --- | --- |
| Mesa de cumpleaños | Encender las velas **2** y **3**, tomarse un momento para pedir un deseo y soplar con un clic, toque o teclado. Se apagan las llamas y se despliega una guirnalda; la lámpara mantiene cálido el cuarto. Sin micrófono ni tiempo límite. |
| Telón | Mostrar «Feliz cumpleaños, mi Hikari» al cargar. «Abrir mi regalo» descubre el cuarto; también hay acceso directo a la carta. No repetir el telón al navegar. «Volver a empezar» pide confirmación y reinicia la visita completa. |
| Sobre | El sobre se acerca, abre la solapa y deja salir la hoja que se convierte en la carta. Se puede saltar la transición. Leer sin movimiento alrededor. Al cerrar, volver al sobre con el foco y el estado del cuarto conservados durante la visita. |
| Sillón | Acercarse y activar «Acurrucarnos». Reaprovechar el abrazo de la V1; distinguir a Hikari por sus rulos y dar a Saga un gesto propio: acomodarse junto a ella. |
| Paquete de Lima para Palmira | Apartado opcional de misterio. Seguir la cinta entre Nicolás, Mimin, Hechi, Iris y Salem hasta descubrir el moño en la cola de Saga. Al liberarlo, Saga se queda con la caja. Se puede visitar a cualquiera y salir en cualquier momento. Cada nueva entrada restablece el paquete, incluso la caja de Saga, sin afectar al pastel, la carta ni el abrazo. |

Saga es mayormente blanco con negro, tiene un muñón en la pata delantera
derecha y es muy apegado a Jenci. La travesura del paquete es ficción del
regalo. Si hace falta precisión en sus manchas, consultar a César; no se
necesita una foto para probar la composición. Las frases nuevas, las poses y
el remate del juego son propuestas para revisar, no textos o arte aprobados.

## Checkpoints de la V2

Cada checkpoint de implementación entrega una versión local ejecutable,
con revisión de César antes de pasar al siguiente. Usar la base existente
(Vite, HTML, CSS, SVG, JavaScript y GSAP); esta ruta no requiere un motor de
juegos ni nuevas dependencias.

1. **El cuarto y el deseo.** Muestra representativa en laptop: habitación,
   pastel con ciclo completo y sobre que abre la carta existente. Probar en
   una ventana baja de laptop y en un celular estrecho. **Decisión de César:**
   ¿se entiende qué tocar sin instrucciones?, ¿la celebración se siente suya?,
   ¿dan ganas de quedarse después de apagar las velas? Ajustar aquí escala,
   iluminación y ritmo antes de producir el resto del arte.
2. **Habitar el cuarto.** Integrar el sillón, los rulos, Saga y el abrazo;
   terminar los acercamientos y regresos. **Prueba:** soplar, leer, volver y
   acurrucarse en distinto orden. Las velas no vuelven a prenderse solas, la
   carta permanece accesible y la escena termina en reposo.
3. **La travesura de Saga.** Validar con César una pista y su remate antes de
   terminar la interacción del paquete. **Prueba:** descubrirla, abandonarla
   a mitad y completar toda la celebración ignorándola. Si roba protagonismo
   al cuarto, simplificarla.
4. **Revisión de la entrega local.** Probar la compilación de producción en
   navegador: laptop primero, después escritorio amplio y móvil; revisar
   capturas, ritmo, teclado, foco al regresar, toques repetidos, texto ampliado
   y movimiento reducido. César revisa el parecido, los textos nuevos y la
   celebración en su conjunto. Registrar qué se probó y en qué dispositivos.

**Hasta aquí llega esta etapa:** acordar y documentar la ruta. El prototipo
comienza después de la revisión de César. Publicación, alojamiento y forma de
entrega siguen siendo decisiones separadas.

## Copia portátil acordada

César eligió además un único HTML para que Jenci lo abra desde su escritorio
de Windows, sin comandos, conexión ni dependencia de Vercel. Generar con
`npm run build:portable`; salida `portable/Abrir mi regalo.html`.
Se conserva el desarrollo web habitual y no se añade infraestructura.
Verificar apertura directa mediante `file://`; confirmar en Windows antes
de la entrega. Esta copia no autoriza publicar el regalo en Internet.

## Prueba de ambiente sonoro

César pidió experimentar desde `main` en una rama auxiliar con música
ambiental continua y efectos en las acciones, sin regenerar la copia portátil.
Usar Web Audio sin dependencias ni recursos externos: música suave iniciada
por un gesto, maullidos estilizados, papel/telón, velas, abrazo y navegación.
Controles separados para música y efectos, silencio completo posible,
pausa al ocultar la pestaña y música más baja durante la carta.
El abrazo incorpora un corazón breve, respetando movimiento reducido.
Validar con César el resultado audible antes de integrar en `main`.
