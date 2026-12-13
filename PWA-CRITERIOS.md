# Criterio de interfaz para las PWA de Ignacio

Usar diálogos propios de la aplicación (elemento HTML dialog o equivalente accesible) para avisos, confirmaciones y elecciones internas. Evitar alert(), confirm() y prompt(). Usar botones con nombres claros, no pedir números para elegir opciones; respetar tema claro/oscuro, navegación por teclado, foco, tamaños móviles y funcionamiento offline. Los diálogos de instalación, permisos y otras funciones controladas por el navegador son excepciones. En juegos, mostrar la causa antes de pedir una decisión, pausar el reloj cuando corresponda y guardar estados pendientes para reanudar tras una recarga.

## Compartir

Toda PWA debe ofrecer una opción visible de compartir la aplicación desde su interfaz: QR del enlace público canónico, copia del enlace y menú nativo cuando Web Share esté disponible. El QR debe incluirse en los recursos offline, sin depender de un generador remoto. No confundir compartir la aplicación con invitar a una sala multijugador. La opción también debe estar disponible en modo instalado.
