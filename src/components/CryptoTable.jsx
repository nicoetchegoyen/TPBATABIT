import { useEffect, useState } from 'react';
import { obtenerCotizaciones } from '../api.js';

const numero = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 5 });
export default function CryptoTable() {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [intento, setIntento] = useState(0);

  // Al montar el componente y cada minuto consultamos la API pública, sin token.
  useEffect(() => {
    const controller = new AbortController();
    let activo = true;
    async function cargar() {
      setCargando(true);
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const cotizaciones = await obtenerCotizaciones(controller.signal);
        if (!activo) return;
        setDatos(cotizaciones);
        setError('');
      } catch (e) {
        if (activo) setError(e.name === 'AbortError' ? 'La consulta se interrumpió o tardó demasiado.' : e.message);
      } finally {
        clearTimeout(timeout);
        if (activo) setCargando(false);
      }
    }
    cargar();
    const intervalo = setInterval(() => setIntento(valor => valor + 1), 60000);
    // Evita seguir consultando cuando React retira este componente.
    return () => { activo = false; controller.abort(); clearInterval(intervalo); };
  }, [intento]);

  return <section id="cotizaciones" className="main-table-container" aria-labelledby="titulo-cotizaciones" aria-busy={cargando}><div className="main-currency-table">
    <div className="quotes-heading"><h2 id="titulo-cotizaciones" className="currency-table--title">Monedas</h2>
      <button onClick={() => setIntento(valor => valor + 1)} disabled={cargando}>{cargando ? 'Consultando…' : 'Actualizar'}</button></div>
    <p className="quote-note">Cotizaciones en USDT, una criptomoneda vinculada al dólar. No son pesos argentinos.</p>
    {error && <p role="alert" className="error">{error} {datos.length > 0 && 'Se conservan los últimos valores recibidos; pueden estar desactualizados.'}</p>}
    {datos.length === 0 && cargando && <p role="status" className="loading">Cargando cotizaciones de Crypto.com…</p>}
    {datos.length > 0 && <div className="currency-table--container table-scroll"><table><caption>Mercados spot de Crypto.com · pares contra USDT</caption>
      <thead><tr><th scope="col">Moneda</th><th scope="col">Precio (USDT)</th><th scope="col">Cambio 24 h</th></tr></thead>
      <tbody>{datos.map(moneda => <tr key={moneda.par}><th scope="row">{moneda.nombre}<small>{moneda.simbolo}</small></th>
        <td>{numero.format(moneda.precio)}</td><td className={`variation ${moneda.cambio < 0 ? 'down' : 'up'}`}>{moneda.cambio != null && <img className="trend" src={`/assets/icons/trending-${moneda.cambio < 0 ? 'down' : 'up'}.svg`} alt="" />}{moneda.cambio == null ? 'Sin datos' : `${moneda.cambio > 0 ? '+' : ''}${moneda.cambio.toFixed(2)} %`}</td></tr>)}</tbody>
    </table><div className="currency-table--date"><p><b>Dato del mercado:</b><time dateTime={new Date(Math.min(...datos.map(d => d.fecha))).toISOString()}>{new Date(Math.min(...datos.map(d => d.fecha))).toLocaleString('es-AR')}</time></p></div></div>}
    <p className="source">Fuente: <a href="https://crypto.com/exchange" target="_blank" rel="noreferrer">Crypto.com Exchange</a> · Actualización automática cada 60 segundos.</p>
  </div></section>;
}
