# Hikari — Ruta de implementación

## Objetivo y alcance

Crear un regalo web pequeño, personal y cuidado, no una aplicación escalable.
Priorizar móvil, identidad artística, emoción, claridad y facilidad de mantenimiento.
La historia factual se consulta en `HIKARI_CONTEXTO_MAESTRO.md`; las nuevas
correcciones de César prevalecen. El progreso se registra en `STATUS.md`.

## Dirección acordada

**La luz que se vuelve hogar**, con el pequeño mundo de Hikari y Mochi como
acento. Un refugio violeta: romance nocturno, cuento ilustrado y ternura
ligeramente gótica. Lo oscuro es acogedor, no algo que deba ser corregido.

Nuevos datos confirmados por César durante la preparación: a Jency le gustan
el morado, Kuromi, leer, El señor de los anillos, Narnia, los misterios y las
historias de asesinatos; tiene seis gatos y le fascinan los gatos. La vibra
gótica morado-negro es la percepción cariñosa de César, no una etiqueta que
debamos imponerle. Estas referencias orientan el diseño, no añaden secciones.

Expresar el deseo de cuidarla y compartir descanso sin exponer conflictos
familiares, prometer resolver sus dificultades ni presentar el viaje como rescate.
No copiar universos de ficción ni depender de recursos oficiales de Kuromi.

### Referencia visual inicial

| Color | Uso |
| --- | --- |
| `#17121F` Negro berenjena | Fondo principal |
| `#39234F` Morado profundo | Espacios y superficies |
| `#B99ADA` Violeta suave | Acentos y controles |
| `#F2EAF7` Marfil lavanda | Lectura y texto claro |
| `#F2C98B` Luz miel | Iluminación y momentos importantes |

Validar contraste de cada combinación antes de usarla. Tipografía literaria
para títulos y muy legible para la carta; familias por elegir en el checkpoint 1.
La luz cálida contrasta con el morado protagonista. Evitar neón, saturación
y decoración genérica. Combinar delicadeza con una apertura de mayor impacto,
sin flashes peligrosos. Mantener quietud durante la lectura.

### Recorrido de cinco momentos

1. **Una pequeña luz para ti:** bienvenida y botón «Encender».
   Una expansión luminosa descubre el entorno violeta.
2. **Un mundo que se parece a ti:** ventana, libros y presencia felina;
   referencia breve al origen de Hikari, sin repetir la carta.
3. **Un lugar para leer tranquila:** carta sobre marfil lavanda,
   sin paginado obligatorio ni escritura letra por letra.
4. **Nuestro pequeño rincón:** personajes simbólicos y acción opcional
   «Acurrucarnos», con respuesta afectuosa y celebración breve.
5. **Una luz que se vuelve hogar:** refugio completo, cierre sobre la vida
   cotidiana juntos y acceso para volver a la carta o al comienzo.

Los momentos no requieren rutas separadas. Los textos propuestos son
borradores hasta que César los apruebe.

### Acuerdo de cierre y distribución

César acordó cerrar primero una versión final local con contenido aprobado
y posponer cómo entregársela a Jency. Privacidad, alojamiento, publicación y
la posibilidad de un acceso directo se decidirán en una tarea posterior.
No añadir PWA, instalación ni soporte offline como requisito implícito.
El checkpoint 5 puede cerrar su entrega local sin afirmar publicación ni
verificación de un enlace final. Las aprobaciones reales están en `STATUS.md`.

## Base técnica y herramientas

- Vite + JavaScript, HTML semántico, CSS y SVG; sin framework.
- GSAP para secuencias coordinadas; CSS para microinteracciones.
- npm y su lockfile para dependencias reproducibles.
- Git para conservar versiones aprobadas; consultar su estado en `STATUS.md`.
- Sin backend, cuentas, base de datos, Canvas, 3D ni plugins de scroll.
- Desplazamiento natural; ningún juego o espera obligatoria bloquea la carta.
- `npm run dev`: desarrollo local.
- `npm run build`: generar producción en `dist/`.
- `npm run preview`: revisar la compilación localmente.

Los comandos de la aplicación requieren los archivos del checkpoint 1;
instalar dependencias no equivale a tener una web funcional.

### Skills previstas

- `frontend-design` (Anthropic): dirección y revisión artística.
- `web-design-guidelines` (Vercel): revisión técnica, aplicando solo las
  reglas pertinentes a esta experiencia.
- `agent-browser` (Vercel): candidata de automatización y capturas.
  Verificar primero herramientas disponibles y elegir una sola solución.

Antes de incorporar skills, revisar licencia, instrucciones, archivos,
permisos y scripts, y registrar la versión o revisión seleccionada.
No son dependencias npm del producto. Su instalación y la del navegador
se registran separadamente; no asumir que ya están disponibles.

## Checkpoints

Cada checkpoint termina con una versión ejecutable, un reporte y una pausa
para la revisión de César. Iterar dentro del checkpoint antes de avanzar.

### 1 — Prototipo de atmósfera y luz

**Entregable:** bienvenida funcional y muestra visual representativa.

- [ ] Crear estructura mínima de la web, sin scaffold de demostración.
- [ ] Definir paleta, tipografía y composición responsive.
- [ ] Implementar «Encender», expansión luminosa y primera muestra del refugio.
- [ ] Incluir un fragmento de lectura para validar contraste y tipografía.
- [ ] Incorporar alternativa para movimiento reducido.

**Prueba de César:** abrir en móvil y escritorio, activar la luz, evaluar
claridad de la acción, calidez, personalidad y comodidad del texto.
**Aprobación:** atmósfera, colores, tipografía y carácter del movimiento.

### 2 — Recorrido completo y carta

**Entregable:** experiencia navegable de principio a fin, aunque el arte
todavía no esté terminado.

- [ ] Construir los cinco momentos acordados.
- [ ] Incorporar el borrador de carta, pendiente de aprobación.
- [ ] Resolver jerarquía, transiciones y desplazamiento natural.
- [ ] Permitir volver a la carta o al comienzo.
- [ ] Evitar bloqueos, esperas y repetición innecesaria del contenido.

**Prueba de César:** completar el recorrido sin ayuda, leer la carta,
volver a ella y evaluar ritmo, longitud de introducción y comodidad móvil.
**Aprobación:** estructura narrativa y lectura.

### 3 — Refugio e interacción de Hikari y Mochi

**Entregable:** escenario personalizado e interacción afectuosa completa.

- [ ] Terminar ventana, libros y presencia felina en la composición.
- [ ] Integrar representaciones simbólicas de Hikari y Mochi.
- [ ] Implementar «Acurrucarnos», acercamiento y gato acomodándose.
- [ ] Añadir respuesta afectuosa y celebración breve.
- [ ] Completar la escena final del hogar.
- [ ] Manejar activaciones repetidas o durante una animación sin errores.

Los gatos son decorativos, no una búsqueda ni un contador. No representar
a sus gatos reales sin referencias.

**Prueba de César:** activar y repetir la interacción, valorar ternura,
coherencia artística y sensación de descanso en el cierre.
**Aprobación:** ilustración, complicidad y cierre emocional.

### 4 — Pulido visual, movimiento y móvil

**Entregable:** experiencia completa refinada y verificada.

- [ ] Afinar tiempos, aceleraciones y continuidad de la luz.
- [ ] Equilibrar impacto de apertura y calma de lectura.
- [ ] Corregir composición en móvil y escritorio.
- [ ] Optimizar fuentes y recursos.
- [ ] Revisar teclado, foco, contraste y movimiento reducido.
- [ ] Revisar capturas e interacción real; corregir errores.

**Prueba de César:** usar su celular real, idealmente el navegador de Jency;
probar orientación, pantalla pequeña y movimiento reducido; detectar saltos,
recortes, desbordamientos o controles incómodos.
**Aprobación:** calidad visual y funcionamiento. No añadir funcionalidades.

### 5 — Contenido final y entrega

**Entregable:** versión de producción aprobada y, con autorización, publicada.

- [ ] Aplicar aprobación de César a carta, dedicatoria y textos.
- [ ] Revisar nombres, fechas y expresiones temporales.
- [ ] Eliminar contenido provisional.
- [ ] Generar y probar la compilación de producción.
- [ ] Acordar nivel de privacidad y alojamiento antes de subir contenido.
- [ ] Publicar solo con autorización y verificar el enlace final.

**Prueba de César:** abrir producción desde cero en el celular, completar
el recorrido, revisar contenido y comprobar el acceso acordado.
**Aprobación:** versión lista para compartir.

## Fuera de alcance

Música, cuenta regresiva, galería, acertijos, búsqueda de gatos y nuevas
secciones. Las fotografías no son necesarias para completar esta propuesta.
Cualquier cambio de alcance requiere acuerdo explícito con César.

## Reporte de cierre de checkpoint

- **Agregado:** funcionalidades y cambios visibles.
- **Cómo ejecutarlo:** comando y dirección local.
- **Qué probar:** acciones concretas para César.
- **Verificado:** pruebas efectivamente realizadas y sus límites.
- **Pendiente:** limitaciones, correcciones o aprobación necesaria.

Una implementación terminada no significa aprobación recibida.
