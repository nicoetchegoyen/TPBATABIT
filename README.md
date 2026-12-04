# TP5 Â· Batabit

[Sitio publicado](https://stunning-fenglisu-ea13eb.netlify.app/)

SPA en React para ProgramaciÃ³n Avanzada 2024. Adapta el diseÃ±o de [Batabit indicado por la cÃ¡tedra](https://github.com/erneledesma/bataApp-uxui-2021), cuyos recursos se conservan en `public/assets`.

Muestra cotizaciones dinÃ¡micas de Bitcoin, Ethereum, Ripple y Stellar desde la API pÃºblica de Crypto.com Exchange. Se consulta al abrir la pÃ¡gina, cada 60 segundos y mediante el botÃ³n Actualizar. No requiere token ni permite operaciones de compra.

Los pares son BTC_USDT, ETH_USDT, XRP_USDT y XLM_USDT. Los precios estÃ¡n expresados en **USDT**, no en pesos ni en dÃ³lares estadounidenses. `a` representa el precio del Ãºltimo intercambio; `c` es la variaciÃ³n decimal de 24 horas y se multiplica por 100; `t` es la fecha del dato. Si la API falla, se informa el error y se identifica cualquier dato conservado como posiblemente desactualizado.

## Ejecutar

Node 24 recomendado.

```sh
npm ci
npm run dev
npm test
npm run build
```

Netlify ejecuta `npm run build` y publica `dist`. `netlify.toml` incluye esa configuraciÃ³n. No se necesitan variables secretas.

## Archivos

- `src/App.jsx`: secciones del sitio y tarjetas informativas.
- `src/components/CryptoTable.jsx`: estado de React, consulta, actualizaciÃ³n y tabla.
- `src/api.js`: peticiÃ³n HTTP y conversiÃ³n de los datos de Crypto.com.
- `src/App.css`: estilos del diseÃ±o original y ajustes responsive.

[DocumentaciÃ³n de Crypto.com](https://exchange-developer.crypto.com/exchange/v1/docs/api/rest-single-page/). Endpoint: `https://api.crypto.com/exchange/v1/public/get-tickers`.
