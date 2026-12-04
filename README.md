# TP5 · Batabit

[Sitio publicado](https://stunning-fenglisu-ea13eb.netlify.app/)

SPA en React para Programación Avanzada 2024. Adapta el diseño de [Batabit indicado por la cátedra](https://github.com/erneledesma/bataApp-uxui-2021), cuyos recursos se conservan en `public/assets`.

Muestra cotizaciones dinámicas de Bitcoin, Ethereum, Ripple y Stellar desde la API pública de Crypto.com Exchange. Se consulta al abrir la página, cada 60 segundos y mediante el botón Actualizar. No requiere token ni permite operaciones de compra.

Los pares son BTC_USDT, ETH_USDT, XRP_USDT y XLM_USDT. Los precios están expresados en **USDT**, no en pesos ni en dólares estadounidenses. `a` representa el precio del último intercambio; `c` es la variación decimal de 24 horas y se multiplica por 100; `t` es la fecha del dato. Si la API falla, se informa el error y se identifica cualquier dato conservado como posiblemente desactualizado.

## Ejecutar

Node 24 recomendado.

```sh
npm ci
npm run dev
npm test
npm run build
```

Netlify ejecuta `npm run build` y publica `dist`. `netlify.toml` incluye esa configuración. No se necesitan variables secretas.

## Archivos

- `src/App.jsx`: secciones del sitio y tarjetas informativas.
- `src/components/CryptoTable.jsx`: estado de React, consulta, actualización y tabla.
- `src/api.js`: petición HTTP y conversión de los datos de Crypto.com.
- `src/App.css`: estilos del diseño original y ajustes responsive.

[Documentación de Crypto.com](https://exchange-developer.crypto.com/exchange/v1/docs/api/rest-single-page/). Endpoint: `https://api.crypto.com/exchange/v1/public/get-tickers`.


Actualización visual: se recuperaron los estilos originales de la entrega de 2024. Los ajustes necesarios para pantallas pequeñas, accesibilidad y estados de la API están separados en `src/ajustes.css`.
