export const API_URL = 'https://api.crypto.com/exchange/v1/public/get-tickers';
const monedas = [
  ['BTC_USDT', 'Bitcoin', 'BTC'], ['ETH_USDT', 'Ethereum', 'ETH'],
  ['XRP_USDT', 'Ripple', 'XRP'], ['XLM_USDT', 'Stellar', 'XLM'],
];

// Crypto.com entrega números como texto: a = último precio, c = variación 24 h.
export function leerCotizaciones(respuesta) {
  if (respuesta.code !== 0 || !Array.isArray(respuesta.result?.data)) {
    throw new Error('Crypto.com devolvió una respuesta inválida.');
  }
  return monedas.map(([par, nombre, simbolo]) => {
    const dato = respuesta.result.data.find(item => item.i === par);
    const precio = dato?.a == null ? NaN : Number(dato.a);
    if (!Number.isFinite(precio) || precio <= 0 || !Number.isFinite(dato?.t)) {
      throw new Error(`No hay una cotización válida de ${nombre}.`);
    }
    const cambio = dato.c == null ? NaN : Number(dato.c);
    return { par, nombre, simbolo, precio, cambio: Number.isFinite(cambio) ? cambio * 100 : null, fecha: dato.t };
  });
}

export async function obtenerCotizaciones(signal) {
  const respuesta = await fetch(API_URL, { signal, cache: 'no-store' });
  if (!respuesta.ok) throw new Error(`Crypto.com no respondió correctamente (HTTP ${respuesta.status}).`);
  return leerCotizaciones(await respuesta.json());
}
