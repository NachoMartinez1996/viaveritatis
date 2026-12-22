# Multijugador de Via Veritatis

El tablero local continúa funcionando sin Firebase ni conexión. El multijugador crea salas privadas de 2 a 6 participantes en Cloud Firestore, usa códigos aleatorios de ocho caracteres y autentica cada dispositivo con Firebase Authentication anónima.

## Modalidades

- **Tiempo real:** cada movimiento se sincroniza al confirmar la acción. La pregunta conserva el reloj habitual de 60 segundos.
- **Asincrónica:** la pregunta y el turno quedan guardados sin cuenta regresiva. Cada participante puede volver más tarde desde el mismo navegador y continuar donde quedó la partida.

El modo asincrónico no es una pausa de la sincronización: Firestore mantiene las actualizaciones en vivo en ambas modalidades. La diferencia es el vencimiento de la pregunta. En tiempo real, el vencimiento lo registra el dispositivo del participante al que le corresponde responder; si esa persona cierra la aplicación o pierde la conexión justo al vencer el plazo, el turno se resuelve cuando vuelve a conectarse. No hay un temporizador de servidor ejecutándose con todos los dispositivos cerrados.

## Configuración única de Firebase

Proyecto: `viaveritatis-9d591`.

1. En Firebase Console → Authentication → Sign-in method, habilitar **Anónimo**.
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
5. En preguntas, responde quien figure como participante asignado. En el resto de las acciones decide quien tiene el turno. Los otros dispositivos muestran la partida, pero no habilitan controles ajenos. En modo asincrónico también se desactiva el comodín Tiempo Extra, porque no hay reloj que ampliar.

La identidad anónima se conserva en el almacenamiento del navegador. Por eso cada participante debe volver desde el mismo navegador/perfil del dispositivo. Borrar los datos del sitio elimina esa identidad; no se puede recuperar automáticamente el asiento de una partida ya iniciada. Una migración a cuentas personales de Google podría resolver el cambio de dispositivo, pero no forma parte de esta primera etapa.

## Concurrencia y límites de seguridad

Cada modificación incrementa una revisión dentro de una transacción de Firestore. Si otro dispositivo guardó primero, el cliente descarta su cambio obsoleto y recupera la última versión confirmada, en vez de sobrescribirla silenciosamente.

Las reglas protegen las salas y sus integrantes, pero el motor sigue ejecutándose en los navegadores. Un participante técnicamente malicioso podría modificar el estado compartido desde las herramientas de desarrollo. No es un árbitro antitrampas ni un sistema competitivo. Para eso se necesitaría lógica autoritativa en backend y una evaluación separada de costos.

## Compatibilidad y pruebas

Los modos sin conexión no dependen de Firebase. Una partida en línea conserva una copia local; para enviar o recibir cambios necesita conexión. No se informa sincronización hasta que Firestore confirma la escritura. Las pruebas de código no sustituyen la prueba de reglas en Firebase Emulator/Rules Playground ni una prueba real con dos dispositivos.
