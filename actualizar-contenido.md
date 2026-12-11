# Guía rápida de actualización

## Horarios

En `index.html`, busca la sección `id="horarios"`. Cada día tiene una lista con hora y tipo de clase. Mantén el horario que se ve en la web alineado con NFIT y con los anuncios de Instagram.

## Precios

En `index.html`, busca `id="planes"`. Cada tarjeta tiene cuatro valores, uno por duración:

- `data-monthly`: mensual.
- `data-quarterly`: total por tres meses.
- `data-halfyear`: total por seis meses.
- `data-annual`: total por doce meses.

Los valores visibles al cargar la página deben coincidir con `data-monthly`. Si actualizas una tarifa, cambia los cinco importes para que el selector siga funcionando. El Day Pass tiene un precio estático y se cambia directamente en el texto de esa tarjeta.

## Enlaces

Los enlaces a WhatsApp, Instagram y Google Maps aparecen en distintos puntos del sitio. El número de WhatsApp también está en `script.js`, en la constante `WHATSAPP_NUMBER`, para el formulario de clase de prueba y los mensajes de compra. Si cambia, actualiza ese valor y revisa los enlaces `wa.me` de `index.html`.

## Links de pago Mercado Pago

En `script.js`, la constante `MERCADO_PAGO_LINKS` contiene el enlace compartido de Mercado Pago para todos los planes. Las tarjetas abren ese link; cada persona completa allí los datos del plan.

```js
const MERCADO_PAGO_LINKS = {
  DEFAULT: 'https://link.mercadopago.cl/laoficinacf'
};
```

El script también admite URLs distintas por plan o periodo si más adelante las necesitas, usando claves como `CEO` o `CEO:monthly`. Si una tarjeta no tiene un link específico, usa `DEFAULT` como alternativa.

Antes de añadir un enlace a NFIT, confirma su URL pública exacta de descarga o reserva.

## Promociones

Añade una promoción solo cuando tengas confirmado el precio, las fechas, a quién aplica y las condiciones. Incluye su fecha de término y retírala al vencer.

## Dirección y datos del negocio

La dirección, nombre y enlaces principales aparecen en `index.html`, incluido el bloque de datos estructurados para buscadores. Actualiza tanto el contenido visible como ese bloque cuando cambien.

## Diseño

La paleta y tipografías se declaran al inicio de `styles.css` como variables. Colores actuales: magenta `#DB2787`, verde `#A5D63F`, turquesa `#80D7DF`, gris humo `#ABB0B3`, negro `#363636` y blanco `#F3F3F5`. Las tipografías son Oswald, Source Serif 4 e IBM Plex Mono.
