# Criterio común de instalación PWA

- Invitación persistente en navegación web, integrada en el diseño; ocultarla en modo standalone, minimal-ui, window-controls-overlay o navigator.standalone y tras instalación detectada.
- Usar beforeinstallprompt o instrucciones manuales; no asumir que una pestaña detecta instalaciones previas.
- Explicar en lenguaje cotidiano el acceso directo y el almacenamiento offline, sin prometer espacio cero.
- Tema claro, oscuro y del sistema, con preferencia persistente.
- Manifest con rutas relativas, iconos de 192/512, maskable y favicon derivados del símbolo original (pendientes de subir desde assets).
- Service worker con caché versionada y actualización a elección del usuario; conservar datos locales.
- Pendiente: guardado de partida, pruebas offline, instalación real, splash del sistema y publicación GitHub Pages.

## Actualización 0.9.1

Los recursos definitivos ya están incluidos en el repositorio. No es necesario subir la carpeta manualmente. Actualizá desde la aplicación; la nueva caché incluye los 28 recursos además del código y los datos.
