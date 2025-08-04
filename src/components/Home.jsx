import React from 'react'

function Home({ onNavigate }) {
  return (
    <div id="home" className="page active">
      <div className="hero">
        <h1>Bienvenido a Yogurlum</h1>
        <p>Crea tu yogurt perfecto con ingredientes naturales y frescos</p>
        <button className="btn btn-primary" onClick={() => onNavigate('builder')}>
          🎨 Personalizar Yogurt
        </button>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>🥛 100% Natural</h3>
          <p>Ingredientes frescos y naturales sin conservantes artificiales</p>
        </div>
        <div className="feature-card">
          <h3>🎯 Personalizable</h3>
          <p>Elige tu base, toppings y endulzantes naturales</p>
        </div>
        <div className="feature-card">
          <h3>🚚 Entrega Rápida</h3>
          <p>Recibe tu yogurt fresco en la puerta de tu casa</p>
        </div>
      </div>
    </div>
  )
}

export default Home