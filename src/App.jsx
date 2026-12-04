import CryptoTable from './components/CryptoTable.jsx';

const ventajas = [
  ['clock', 'Datos dinámicos', 'Consultamos las cotizaciones al abrir la página y cada minuto.'],
  ['eye', 'Precios claros', 'Cada precio indica su moneda de referencia: USDT.'],
  ['dollar-sign', 'Compará monedas', 'Bitcoin, Ethereum, Ripple y Stellar en una misma tabla.'],
  ['check-circle', 'Fuente identificada', 'Los precios provienen de la API pública de Crypto.com Exchange.'],
];

export default function App() {
  return <>
    <a className="skip" href="#cotizaciones">Ir a cotizaciones</a>
    <header><img src="/assets/imgs/logo.svg" alt="Batabit" width="151" height="24" />
      <div className="header--title-container"><h1>La próxima revolución en el intercambio de criptomonedas</h1>
        <p>Batabit te ayuda a navegar entre los diferentes precios y tendencias.</p>
        <a href="#cotizaciones" className="header--button">Ver cotizaciones <span aria-hidden="true"></span></a></div>
    </header>
    <main><section className="main-exchange-container"><div className="backgroundImg" aria-hidden="true"></div>
      <div className="main-exchange-container--title"><h2>Visibilizamos todas las tasas de cambio.</h2><p>Traemos información de Crypto.com sobre las monedas más importantes del mundo.</p></div></section>
      <CryptoTable />
      <section className="main-product-detail"><span className="product-detail--batata-logo" aria-hidden="true"></span>
        <div className="product-detail--title"><h2>Información simple, en un solo lugar.</h2><p>Conocé el mercado antes de tomar decisiones.</p></div>
        <div className="products-cards-container">{ventajas.map(([icono, titulo, texto]) => <article className="product-detail--card" key={icono}>
          <img src={`/assets/icons/${icono}.svg`} alt="" width="20" height="20" /><h3 className="product--card-title">{titulo}</h3><p className="product--card-body">{texto}</p></article>)}</div>
      </section>
      <section className="bitcoin-img-container"><h2>Conócelo hoy.</h2></section>
    </main>
    <footer><img src="/assets/imgs/logo-footer.svg" alt="Batabit" width="64" height="50" /><p>TP5 · Programación Avanzada 2024<br />Nicolás Etchegoyen</p><a href="https://github.com/nicoetchegoyen/TPBATABIT">Ver código en GitHub</a></footer>
  </>;
}
