import test from 'node:test';
import assert from 'node:assert/strict';
import { leerCotizaciones } from '../src/api.js';
const respuesta = () => ({ code: 0, result: { data: ['BTC', 'ETH', 'XRP', 'XLM'].map(i => ({ i: `${i}_USDT`, a: '1.5', c: '-0.025', t: 1700000000000 })) } });
test('interpreta último precio y convierte variación decimal en porcentaje', () => {
  const datos = leerCotizaciones(respuesta());
  assert.equal(datos.length, 4);
  assert.equal(datos[0].precio, 1.5);
  assert.equal(datos[0].cambio, -2.5);
  assert.equal(datos[0].par, 'BTC_USDT');
});
test('rechaza errores de la API, monedas ausentes y precios nulos', () => {
  assert.throws(() => leerCotizaciones({ code: 10001 }));
  const datos = respuesta(); datos.result.data.pop();
  assert.throws(() => leerCotizaciones(datos), /Stellar/);
  const sinPrecio = respuesta(); sinPrecio.result.data[0].a = null;
  assert.throws(() => leerCotizaciones(sinPrecio), /Bitcoin/);
});
test('no convierte una variación ausente en cero', () => {
  const datos = respuesta(); datos.result.data[0].c = null;
  assert.equal(leerCotizaciones(datos)[0].cambio, null);
});
