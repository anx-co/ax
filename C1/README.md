# Free Fire Priceboard

Página estática para consultar datos de Free Fire usando los valores de la hoja compartida.

La interfaz está organizada en tres secciones:

1. Fragmentos necesarios por nivel para mejorar cada evolutiva.
2. Valor de monedas, variación frente al día anterior y equivalencia a COP.
3. Paquetes de diamantes únicamente en países que sí tienen ventas registradas en la hoja. Mercados como China y Japón aparecen solo en la sección de monedas.

## Estructura

- `index.html`: estructura de la interfaz.
- `css/styles.css`: estilos responsive.
- `js/app.js`: datos, filtros, ordenamiento y actualización de la hoja.

## Uso

Descomprime el ZIP y abre `index.html` en un navegador. No necesita servidor. El botón **Actualizar hoja** intenta comprobar la hoja de Google Sheets en vivo; si el navegador bloquea la solicitud, la página continúa funcionando con el respaldo local incluido.

Fuente: https://docs.google.com/spreadsheets/d/1idyuMh27cnfYdGKsUycws2xXsdrbjdZ4gE_kmOau6Cg/edit?usp=sharing

Los precios y conversiones son informativos y pueden variar. La página no está afiliada a Garena.
