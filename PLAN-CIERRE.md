# Hoja de ruta PWA — viaveritatis

## Revisión PWA del 13/12/2026 · 0.11.5

- [x] Se conserva el guardado por turno y el del cuadernillo. Se incorporó la copia de la invitación completa desde el diálogo propio.
- [x] Pruebas locales con datos ficticios. Respaldo y recuperación desde el tablero, cuadernillo, 21 tipos de pregunta y regresiones de partida, jugadores y turnos.
- [x] Guía común v1.1, versión visible, caché y novedades comprobadas. En Chromium se probaron los tres temas, la copia de enlace e invitación, los enlaces de contacto sin envío, teclado y foco del diálogo, reapertura sin red y actualización fallida y pospuesta.
- [ ] Instalar en Android e iOS y validar orientación, zoom, lector de pantalla, compartir y apertura de canales externos. Comprobar interrupciones y temporizador en el dispositivo. El punto de recuperación de la partida es el comienzo del turno.

Los resultados corresponden a la rama de trabajo. La revisión no modifica las reglas ni los datos de producción.

## Antecedentes del 13/12/2026
- [x] Guía común y comprobación estática incorporadas.
- Evidencia de código y alcance: Partida digital y cuadernillo persistidos por separado; respaldo portable del cuadernillo y de la partida al comienzo del turno incorporado en 0.11.2; validar en navegador y verificar continuidad de decisiones y temporizador.

## 0.11.3
- Se movió el respaldo fuera del pie de página, que se ocultaba durante una partida. Accesible desde Ver tablero.
- Pruebas de navegador de exportación, rechazo, cancelación y recuperación con datos ficticios incorporadas; verificar CI.
