# Via Veritatis

Juego catequético de Ignacio Ariel Martínez. Beta 0.11.16 para 2 a 6 jugadores, local y online.

- 258 preguntas importadas del Word (216 dados + 42 anexo); respuesta correcta obtenida del subrayado. Todas las preguntas son de opción múltiple; acierto ordinario = un casillero. Las opciones se barajan una sola vez por pregunta y el orden se conserva al recargar o usar un comodín. Correcciones editoriales: 646, 112, A28, 352 y 512. Se añade el campo opcional explanation y reference para ampliaciones catequísticas tras resolver la pregunta (258/258 notas con referencias, primera revisión editorial; no todas las citas fueron cotejadas externamente).
- Tres dados concatenados, sin avance por tirada; orden por menor dado, sentido a elección, empate con nueva tirada; victoria compartida al final de la ronda.
- Cinco comodines iniciales (uno de cada tipo); máximo confirmado de dos copias por tipo simultáneamente. Se pueden combinar sin límite de usos por turno, respetando su momento de activación. Pasa-respuesta solo admite una transferencia en la secuencia de pregunta y reemplazos del turno, conserva ayudas activadas y es incompatible con Martirio. Martirio se declara antes de ver la primera pregunta. Tiempo Extra añade 60 segundos por copia; Pasa-pregunta conserva Tiempo Extra y Martirio, reinicia el reloj y restablece las cuatro opciones. Descarta-dos solo puede usarse una vez por pregunta (también si se transfiere); al cambiar de pregunta puede usarse otra copia. Partida local persistente.
- 16 tarjetas activas de Providencia y efectos inmediatos/reservados, pila circular; se interpretan las tres casillas con logo del tablero como 5, 11 y 17. Se toma tarjeta al caer, también por otro efecto. Gracia protege de penalizaciones de otras tarjetas. Las cartas adjuntas prevalecen. Sin catálogo en el inicio; las tarjetas aparecen cuando se obtienen o en el inventario de la partida.
- Decisiones provisionales: recompensa de tipo saturado o agotado permite elegir otro disponible (provisional); turno extra inmediato; avanzar hasta Cielo sin exigir llegada exacta; aplicación de cartas reservadas automáticamente. El Word no resuelve esos detalles por completo.
- Los 28 recursos gráficos definitivos del autor están en assets/; sus blobs fueron cotejados con el ZIP preparado. El tablero ilustrado conserva el recorrido y los peones, y el service worker guarda todos los recursos junto al núcleo.
- Pendiente de pruebas de partida reales, revisión de interacciones y publicación Pages. No es una versión final.

- Pruebas de regresión: `node tests/regression.cjs`.

- Las tarjetas se revelan antes de ejecutar sus efectos. Diálogos propios con opciones pulsables, estado pendiente persistente y reloj detenido durante selección de destinatario o confirmación de abandono. Martirio se sugiere solo si está disponible.
- Se aplicaron las 12 precisiones editoriales registradas en REVISION-PREGUNTAS.md.

- Interfaz de mesa: tablero permanente durante la partida, turno en diálogo superpuesto, adaptable a escritorio y móvil. Botón Ver tablero; el tiempo sigue corriendo al consultarlo. Resultado visual con las cuatro opciones, correcta en verde, selección incorrecta en rojo y descartadas identificadas; la elección se guarda con la partida. Los resultados anteriores a esta versión no pueden reconstruir una selección que no fue guardada.

- v0.9.1: logo en el inicio, tablero original sin velo ni relleno de casillas, 16 tarjetas de Providencia, cinco comodines, símbolo e iconos PWA. Se mantiene el respaldo visual si falla el tablero. Pendiente la verificación en un navegador real.

- v0.9.2: se elimina el logo grande de portada (se conservan símbolo e iconos). Inicio compacto, instalación secundaria, nombres conservados al cambiar la cantidad, ayudas desplegables y barras de progreso. Animación discreta de entrada, último dado, desplazamiento de peones y revelación de tarjetas; respeta la preferencia de movimiento reducido. No altera tiradas, reloj, preguntas, reglas ni formato de guardado. CSS y módulos con versión explícita para evitar mezclar recursos de distintas versiones.

- v0.9.3: corrección de la animación en la tirada inicial, comprobada con una partida nueva y navegación entre tablero y pregunta en DOM simulado. Nueva caché para evitar retener el código anterior.

- v0.9.4: las ilustraciones de Providencia y comodines sustituyen al texto visible duplicado en las ventanas, resultados e inventarios. El atributo alt conserva el nombre y las reglas completas vigentes; si falla la imagen se muestra el texto de respaldo. Se conservan las cantidades, el destinatario y los avisos dinámicos. Las imágenes del inventario se muestran a tamaño legible.

- v0.9.5: Generosidad Compartida admite como destinatarios a quienes ya llegaron al Cielo; se resuelve el turno extra antes del cierre de ronda y se mantiene la posibilidad de victoria compartida. Si ningún otro jugador puede aceptar un comodín por el límite de dos copias, se concede el turno extra sin transferencia y se muestra un aviso (criterio provisional). Si no se poseen comodines, se mantiene la recompensa original sin turno extra.

- v0.9.6: preguntas del anexo seleccionadas uniformemente entre las no utilizadas en la partida; el dado mantiene sus seis caras equiprobables. Se elimina el encabezado redundante de acierto/error y se indica el desplazamiento real debajo de la opción seleccionada (o de la correcta si no se respondió), con identificación textual accesible y nombres en caso de transferencia. El desplazamiento de Providencia se resuelve por separado. Los resultados guardados antes de esta versión conservan el resumen anterior en formato compacto.

- v0.9.7: compartir la aplicación desde el inicio con QR local, enlace canónico copiable y menú nativo cuando esté disponible. El QR queda en caché. No se habilitan salas online ni se configura Firebase; las partidas siguen siendo locales.

- v0.9.8: búsqueda manual siempre visible y comprobación automática al abrir, recuperar foco, reconectarse y cada minuto visible; precarga sin reutilizar caché HTTP, validación de versión y activación explícita. Puente de migración automático para cachés 0.9.0–0.9.7; se conservan partidas y preferencias. Compartir muestra siempre dos acciones (URL sola o invitación con URL), con alternativa de copia. QR regenerado y comprobado con lector.

- v0.9.9: desplegable de inicio «El significado de los peones», adaptado de la nota al pie del cuadernillo original de Via Veritatis; conserva los seis colores, aclara los no representados y el carácter particular del uso litúrgico del azul. Disponible sin conexión. No cambia el motor ni la asignación de peones.

- v0.10.0: nuevo desplegable sobre el sentido del Valle, el Buen Pastor y el Cielo (Sal 84, Sal 23, Salve Regina y CIC 1023-1026). Se amplía la explicación cromática con negro, dorado y plateado, distinguiéndolos de los seis peones disponibles (IGMR 346 y Redemptionis Sacramentum 127). Sin cambios en el motor, asignación de peones ni partidas guardadas.

- v0.10.1: selección opcional de los seis peones litúrgicos. Colores predeterminados en el orden original, colores ocupados deshabilitados y opción explícita de intercambio (incluso con seis jugadores). Se conservan nombres y colores al ajustar la cantidad cuando sea posible, con restablecimiento opcional. El color se guarda por separado del ID del participante y no altera los turnos. Las partidas antiguas conservan su asignación original.

- v0.10.2: con dos participantes se muestran los resultados de la tirada inicial y un único botón «Comenzar»; el orden alternado se determina automáticamente. Con tres a seis se mantiene la elección de sentido. Compatible con partidas guardadas en la pantalla de tirada inicial.

- v0.10.3: recordar nombres, cantidad y colores de la última partida en almacenamiento local independiente; editables en el inicio. Auditoría individual de los cinco comodines y dieciséis tarjetas. Recompensas a elección requieren una selección válida; las específicas muestran confirmación y las no disponibles explican el motivo. El siguiente turno de arrepentimiento incluye un turno extra si corresponde. Asombro elimina los turnos extra del destinatario sin cancelar el turno extra de otro jugador. Véase tests/regression.cjs.
- v0.11.0: cuadernillo interactivo para el juego físico, accesible desde el inicio y mediante #cuadernillo (si no hay una partida digital activa). Entrada de tres cifras 1–6, banco común de 258 preguntas, anexo aleatorio sin repetición, cuatro opciones, Descarta-dos una vez por pregunta, respuesta revelada solo tras contestar o pasar, ampliación catequística, registro local independiente y reinicio confirmado. Pasa-pregunta se gestiona con Cambiar pregunta; Pasa-respuesta y demás cartas, reloj, tablero y turnos quedan a cargo de los jugadores. Se recupera la presentación del nombre y la nota original del creador. Sin cambios al motor de la partida digital.

- v0.11.5: revisión de unicidad y precisión de las respuestas de las 258 preguntas; 83 fichas editadas (incluida la 162 aprobada). Sin cambios de reglas, numeración ni índices correctos. Detalle en REVISION-PREGUNTAS.md.

- v0.11.6: precisión de la pregunta 354 sobre el bautismo de Juan, distractores geográficamente distintos y ampliación catequística con Jn 1,28 y 3,23.
- v0.11.7: segunda revisión editorial de las 258 preguntas, centrada en equivalencia semántica de las opciones y solapamiento de distractores. 16 fichas ajustadas, IDs e índices correctos conservados. Registro en REVISION-PREGUNTAS.md y controles de regresión de casos conocidos.

- v0.11.8: actualiza el aviso de novedades para reflejar las revisiones catequísticas 0.11.5–0.11.7. Sin cambios en el banco ni el motor.

- v0.11.11: reparto inicial de comodines barajado por participante, siempre uno de cada tipo; preguntas y Providencia ya se reiniciaban y barajaban según las reglas vigentes. Se unifican las diez preguntas del Decálogo con la fórmula catequética del Compendio del CIC. No cambia ninguna clave, cantidad, regla de recompensa ni partida guardada.


- v0.11.13: Acceso a cuenta Google desde el menú, perfiles separados y respaldo de partida local, cuadernillo, jugadores y tema; Generosidad Compartida omite la elección cuando hay un único destinatario posible. Las reglas de Firebase deben publicarse antes de probar la nube.

- v0.11.14: Asombro por el Creador queda temporalmente fuera del juego (15 tarjetas activas); se conserva su ilustración y definición para una futura revisión. También se excluye de los mazos de partidas guardadas al robar.

- v0.11.15: Asombro por el Creador vuelve al mazo con su texto e ilustración actualizados: permite avanzar una casilla al inicio del próximo turno jugable, antes de tirar los dados. Si se obtiene durante un Pasa-respuesta, se reserva hasta el próximo turno propio; los turnos extra cuentan, los perdidos por Arrepentimiento no. Si el avance alcanza una casilla de Providencia, se roba normalmente; si llega al Cielo, termina el turno sin pregunta.

- v0.11.16: Revisamos las 258 explicaciones de Para saber más y unificamos las mayúsculas de reverencia en los pronombres y posesivos referidos a Dios, Jesucristo y el Espíritu Santo, respetando las citas y las referencias a otras personas.
