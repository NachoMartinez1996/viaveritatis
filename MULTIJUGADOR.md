# Multijugador de Via Veritatis

El tablero local continúa funcionando sin Firebase ni conexión. El multijugador crea salas privadas de 2 a 6 participantes en Cloud Firestore, usa códigos aleatorios de ocho caracteres y autentica cada participante con su cuenta de Google.

## Modalidades

- **Tiempo real:** cada movimiento se sincroniza al confirmar la acción. La pregunta conserva el reloj habitual de 60 segundos.
- **Asincrónica:** la pregunta espera sin vencer hasta que comienza el turno de respuesta. Entonces hay 60 segundos; si se usa Pasa-respuesta tras 20 segundos, el siguiente participante recibe los 40 segundos restantes.

El modo asincrónico también sincroniza en vivo con Firestore. La pregunta no vence mientras espera a que le toque a una persona. Cuando comienza el turno de respuesta, dispone de 60 segundos; las acciones autónomas se sincronizan al instante. Si usa Pasa-respuesta tras 20 segundos, el siguiente jugador recibe los 40 segundos restantes, no un reloj nuevo. El vencimiento lo registra el dispositivo de quien responde; no hay temporizador de servidor activo con todos los dispositivos cerrados.

## Configuración única de Firebase

Proyecto: `viaveritatis-9d591`.

1. En Firebase Console → Authentication → Sign-in method, habilitar **Google**.
2. En Authentication → Settings → Authorized domains, agregar `nachomartinez1996.github.io`. El dominio no incluye `https://` ni una ruta.
3. Crear o comprobar una base de **Cloud Firestore** (modo producción). Recomiendo `southamerica-east1` (São Paulo) por proximidad regional; la ubicación de la base no se puede cambiar luego. No es necesario crear colecciones a mano; la primera sala crea `vvRooms`.
4. En Firestore → Rules, publicar el contenido completo de [firestore.rules](firestore.rules). Las reglas solo permiten leer salas a sus participantes (o consultar una sala todavía abierta con su código); bloquean listados y escrituras fuera del protocolo de sala.
5. Alternativamente, con Firebase CLI autenticado y el proyecto accesible, ejecutar `firebase deploy --only firestore:rules --project viaveritatis-9d591`. `firebase.json` y `.firebaserc` ya vinculan la ruta de reglas y el proyecto; el despliegue no crea la base de datos, que debe existir primero.
6. Mantener el plan gratuito si alcanza para el uso esperado. No habilitar facturación, Functions, Scheduler ni servicios adicionales para esta modalidad.

El código usa la configuración web de Firebase entregada por el propietario y el SDK modular 13.5.1. No importa Analytics: el juego no necesita esa dependencia.

## Cómo jugar

1. En el lobby, cada participante escribe su nombre.
2. Una persona crea una sala y elige Tiempo real o Asincrónica.
3. Comparte el enlace de invitación o el código de ocho caracteres. Los invitados eligen sus nombres y se incorporan.
4. Cuando hay entre dos y seis participantes, quien creó la sala inicia la partida. Cada dispositivo muestra el mismo tablero y el mismo estado.
5. En preguntas, responde quien figure como participante asignado. En el resto de las acciones decide quien tiene el turno. Los otros dispositivos muestran la partida, pero no habilitan controles ajenos. En modo asincrónico también hay reloj durante el turno de respuesta, por lo que Tiempo Extra sigue disponible.

Cada participante ingresa con su cuenta de Google. La sesión se conserva en el navegador; para recuperar su asiento desde otro dispositivo debe autenticarse con la misma cuenta.

## Concurrencia y límites de seguridad

Cada modificación incrementa una revisión dentro de una transacción de Firestore. Si otro dispositivo guardó primero, el cliente descarta su cambio obsoleto y recupera la última versión confirmada, en vez de sobrescribirla silenciosamente.

Las reglas protegen las salas y sus integrantes, pero el motor sigue ejecutándose en los navegadores. Un participante técnicamente malicioso podría modificar el estado compartido desde las herramientas de desarrollo. No es un árbitro antitrampas ni un sistema competitivo. Para eso se necesitaría lógica autoritativa en backend y una evaluación separada de costos.

## Compatibilidad y pruebas

Los modos sin conexión no dependen de Firebase. Una partida en línea conserva una copia local; para enviar o recibir cambios necesita conexión. No se informa sincronización hasta que Firestore confirma la escritura. Las pruebas de código no sustituyen la prueba de reglas en Firebase Emulator/Rules Playground ni una prueba real con dos dispositivos.


## Perfil personal (0.11.13)
El panel **Cuenta y nube** permite ingresar sin crear sala. La copia privada `vvProfiles/{uid}` contiene la partida digital local, últimos jugadores/colores, progreso del cuadernillo y tema; las salas online ya están en `vvRooms` y se recuperan por código. La cuenta local separa sus claves de invitado y otras cuentas. La casilla de migración copia los datos de invitado solo si el espacio de cuenta en el dispositivo está vacío; si también existe una copia remota distinta, exige elegir. La copia de invitado original no se borra. Los cambios simultáneos requieren elegir la copia activa y conservan la otra para descargar. Se sincroniza al abrir, reconectar, volver al foco y periódicamente. No confundir copia personal con sala online. Publicar las reglas de este repositorio en el proyecto Firebase indicado antes de probar el servicio. El modo offline usa la copia local del perfil seleccionado, sin confirmar sincronización.
