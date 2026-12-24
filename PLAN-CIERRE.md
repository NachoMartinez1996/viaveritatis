# Hoja de ruta PWA — viaveritatis

## 13/12/2026
- [x] Guía común y comprobación estática incorporadas.
- Evidencia de código y alcance: Partida digital y cuadernillo persistidos por separado; respaldo portable del cuadernillo y de la partida al comienzo del turno incorporado en 0.11.2; validar en navegador y verificar continuidad de decisiones y temporizador.
- [ ] Confirmar CI y pruebas reales (offline, actualización pospuesta, accesibilidad móvil, copia/restauración).
- [ ] Revisar continuidad de borradores y feedback según cada flujo; no sustituir módulos propios sin pruebas.
- [ ] Registrar evidencia antes de marcar tareas verificadas.

## 0.11.3
- Se movió el respaldo fuera del pie de página, que se ocultaba durante una partida. Accesible desde Ver tablero.
- Pruebas de navegador de exportación, rechazo, cancelación y recuperación con datos ficticios incorporadas; verificar CI.


## Multijugador online — 0.11.12 (22/12/2026)
- [x] Cliente modular Firestore y autenticación con Google, separado del motor local.
- [x] Salas de 2 a 6 participantes con código y enlace de invitación.
- [x] Modalidad en tiempo real y asincrónica con reloj por turno de respuesta y tiempo remanente transferible.
- [x] Estado local independiente, recuperación de sesión autenticada y transacciones con revisión para conflictos.
- [x] Reglas Firestore de mínimo privilegio en `firestore.rules`; la publicación en Firebase queda pendiente.
- [x] Recursos nuevos, versión, caché offline, historial de novedades y tests incorporados.
- [ ] Activar proveedor Google y autorizar `nachomartinez1996.github.io` en Firebase Authentication.
- [ ] Crear Cloud Firestore en `southamerica-east1`, probar y publicar las reglas.
- [ ] Verificar con dos o más dispositivos: crear/unirse, inicio, turnos, reloj real, espera asincrónica, concurrencia, recarga y reconexión.
- [ ] Confirmar CI de la última revisión y verificación en navegador; no declarar probado por el mero control estático.
- Límite conocido: el cliente arbitra las reglas de juego. Las reglas de Firestore aíslan salas y participantes, pero esta etapa no es antitrampas ni implementa un árbitro de servidor.
- Implementación en rama `feature/multijugador-tiempo-real-asincronico`, PR #1 en borrador. No se modificó `main` ni la configuración de Firebase.


## 0.11.13 — Cuenta y Generosidad Compartida
- [x] Panel de acceso Google, recuperación sin ventanas, datos por UID, modo invitado conservado.
- [x] Copia personal Firestore con comparación de versiones y selección explícita ante conflictos; estado local, confirmación remota y reintento.
- [x] Generosidad: salto de selección de destinatario único, conservando límites de comodines.
- [ ] Publicar reglas actualizadas en Firebase y verificar proveedor Google/dominio autorizado; probar login y dos dispositivos reales, cierre/reapertura, cambio de cuenta, offline y conflictos. No probado en Firebase real.
- Asombro conserva la regla existente: cancela turnos extra del destinatario, no pierde el próximo turno.
- Pruebas ejecutadas: regresión Node (21 tipos de tarjetas y nuevos casos), cuadernillo, multijugador y reconciliación de nube; control estático PWA aprobado. Prueba de navegador local intentada: Chromium no dispone del ejecutable real; no se certifica navegador ni Firebase.

## 0.11.14 — Asombro por el Creador
- [x] Desactivar temporalmente sin borrar ilustración, texto ni efecto histórico; mazo nuevo de 15 cartas.
- [x] Filtrar cartas deshabilitadas al robar en partidas guardadas y online; si se había recibido antes de actualizar y quedaba pendiente, no aplica penalización ni vuelve al mazo.
- [ ] Rediseñar la tarjeta visual y su efecto antes de reactivarla.

## 0.11.15 — Asombro, contemplación que hace avanzar
- [x] Texto visual y datos coincidentes; se preservó paisaje y borde original, reemplazando la zona de descripción.
- [x] Mazo de 16 tarjetas; efecto reservado y avance obligatorio antes de la pregunta. Migración de mazos antiguos sin duplicación.
- [x] Regresión automatizada de mazo, Pasa-respuesta, turno extra, turno perdido, casilla especial, recuperación pendiente y Cielo.
- [ ] Verificación visual/funcional del flujo en navegador real y multijugador Firebase.

## 24/12/2026 · 0.11.17
- Migración al pie fijo de PWA-Standards 1.6: versión, compartir y búsqueda manual; preferencias, instalación, contacto y diagnóstico sin conexión en un diálogo independiente. Se reutilizan los controles anteriores y se reserva la altura real del pie.
- Pruebas: revisión de estructura y versión; verificar CI y comprobación visual en navegador antes de certificar. No modificado el almacenamiento ni el motor.
