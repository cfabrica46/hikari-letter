# Hikari

Experiencia web romántica de cumpleaños para Jenci (Hikari), de César
(Mochi). La tecnología es un medio para expresar cariño, no el propósito
del regalo.

## Contexto y contenido

- Leer `HIKARI_CONTEXTO_MAESTRO.md` y `HIKARI_VISION_CREATIVA.md` antes
  de proponer contenido o decisiones creativas.
- Las nuevas decisiones de César tienen prioridad. El contexto maestro
  es la fuente factual; la visión creativa contiene propuestas y borradores,
  no una especificación cerrada.
- No inventar recuerdos, preferencias, fotografías ni fechas. Preguntar
  o marcar explícitamente el contenido provisional.
- Mantener una voz íntima, natural, afectuosa y ligeramente juguetona.
  Celebrar a Jenci sin reducirla a su papel de apoyo emocional ni convertir
  el regalo en un relato centrado exclusivamente en César.
- Confirmar con César la carta final y los datos pendientes antes de publicar.

## Dirección artística y movimiento

- Dirección principal acordada: **la luz que se vuelve hogar**. Expresar
  cercanía, calidez y la ilusión de compartir la vida cotidiana.
- Incorporar **el pequeño mundo de Hikari y Mochi** como acento de ternura,
  juego y complicidad, sin infantilizar el conjunto.
- La dirección refinada y el recorrido acordados están en `PATH.md`.
  Sus referencias visuales son un punto de partida para iterar con César,
  no un motivo para incorporar funcionalidades adicionales.
- Priorizar atmósfera, identidad artística, armonía, claridad, intuición
  e impacto visual. Evitar la apariencia de una plantilla genérica.
- Diseñar el movimiento como parte del lenguaje visual: combinar animaciones
  suaves y delicadas con momentos puntuales más enérgicos, expansivos
  o explosivos cuando aporten sorpresa, celebración o impacto.
- Cuidar el contraste y el ritmo: no todo debe ser tenue ni todo espectacular.
  Cada efecto debe aportar emoción, significado o claridad; evitar destellos
  peligrosos, saturación y movimiento permanente que compita con la carta.
- La carta es el centro emocional. Su lectura debe ser tranquila, a ritmo
  de Jenci, sin esperas obligatorias ni juegos que bloqueen el acceso.

## Colaboración y proceso

- César participa en las decisiones de diseño. Presentar alternativas
  concretas y explicar sus diferencias y compromisos antes de cerrar
  decisiones importantes.
- No convertir automáticamente las ideas exploradas en funcionalidades
  obligatorias. Preferir pocos momentos memorables y bien terminados.
- Validar el lenguaje visual con una muestra pequeña y una interacción
  representativa antes de extenderlo a toda la experiencia.
- Avanzar dentro del alcance solicitado; no adelantar implementación,
  instalaciones ni publicación sin acuerdo.

## Ruta y estado del trabajo

- Leer `PATH.md` y `STATUS.md` antes de comenzar una tarea. `PATH.md` define
  el alcance y los checkpoints; `STATUS.md` registra la situación real.
  No sustituyen la fuente factual de la historia.
- Al terminar una tarea, verificar si hubo un cambio importante: funcionalidad
  incorporada, cambio de checkpoint, aprobación de César, decisión que modifica
  el alcance o las herramientas, bloqueo o resultado relevante de verificación.
  Actualizar `STATUS.md` solo si ocurrió uno de estos cambios o si el estado
  registrado quedó desactualizado. Agrupar ajustes menores; no crear una
  bitácora por cada edición ni afirmar pruebas que no se realizaron.
- Mantener `STATUS.md` breve: checkpoint actual, avances, verificaciones,
  pendientes y siguiente paso. No copiar todo el plan en él.
- Modificar `PATH.md` únicamente cuando César acuerde un cambio de ruta
  o alcance, no para registrar el progreso diario.
- Cada checkpoint debe entregar una versión ejecutable. Reportar qué se
  agregó, cómo ejecutarla, qué debe probar César, qué se verificó y qué
  queda pendiente. Distinguir implementación terminada de aprobación recibida.
- Pausar al finalizar cada checkpoint para la revisión de César antes
  de avanzar al siguiente.

## Simplicidad y herramientas

- Elegir tecnologías según la experiencia acordada, no por costumbre
  ni para demostrar complejidad técnica.
- Base acordada: Vite, JavaScript, HTML semántico, CSS, SVG y GSAP.
  Usar CSS para microinteracciones y GSAP para secuencias coordinadas;
  no controlar la misma propiedad con ambos a la vez.
- Preferir código sencillo, legible y fácil de mantener, con textos,
  fechas y recursos personales fáciles de localizar y modificar.
- No introducir backend, cuentas, base de datos ni abstracciones sin
  una necesidad concreta. Justificar nuevas dependencias y herramientas.
- Seleccionar pocas skills complementarias. Revisar su procedencia,
  licencia, instrucciones, permisos y scripts antes de incorporarlas.
  Una skill no sustituye las herramientas necesarias para ejecutarla.

## Calidad y privacidad

- En la V2, diseñar primero para la laptop de Jenci. Comprobar también móvil:
  recomponer la habitación para mantener legibilidad, controles táctiles cómodos,
  navegación clara y ausencia de desbordamientos.
- Mantener contraste suficiente, HTML semántico, foco visible y acceso
  por teclado. No depender de hover ni de gestos difíciles de descubrir.
- Respetar `prefers-reduced-motion` con una alternativa coherente y completa.
  El audio es opcional; la experiencia debe funcionar en silencio.
- Revisar en navegador real mediante capturas e interacción. Comprobar
  también el ritmo de las animaciones, no solo sus estados estáticos.
  Distinguir lo verificado de lo supuesto y señalar límites de las pruebas.
- No publicar contenido personal ni enviarlo a servicios externos sin
  autorización de César. Un enlace poco conocido o `noindex` no garantizan
  privacidad.
