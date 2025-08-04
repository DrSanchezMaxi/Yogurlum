import React, { useState, useEffect } from 'react'

const bases = [
  { name: 'natural', color: '#f8f9fa', price: 5.99 },
  { name: 'griego', color: '#e9ecef', price: 6.99 },
  { name: 'vainilla', color: '#fff3cd', price: 6.49 },
  { name: 'fresa', color: '#f8d7da', price: 6.49 },
]

const toppingsList = [
  { name: 'frutas', emoji: '🍓', price: 1.0 },
  { name: 'granola', emoji: '🥣', price: 0.75 },
  { name: 'nueces', emoji: '🥜', price: 1.25 },
  { name: 'chocolate', emoji: '🍫', price: 1.5 },
  { name: 'coco', emoji: '🥥', price: 0.9 },
]

const sweeteners = [
  { name: 'miel', label: '🍯 Miel', price: 0.5 },
  { name: 'stevia', label: '🌿 Stevia', price: 0.25 },
  { name: 'agave', label: '🌵 Agave', price: 0.6 },
  { name: 'ninguno', label: 'Sin Endulzante', price: 0 },
]

function Builder({ user, cart, setCart }) {
  const [base, setBase] = useState(bases[0])
  const [toppings, setToppings] = useState([])
  const [sweetener, setSweetener] = useState(sweeteners[3]) // ninguno

  const toggleTopping = (topping) => {
    const exists = toppings.find(t => t.name === topping.name)
    if (exists) {
      setToppings(prev => prev.filter(t => t.name !== topping.name))
    } else {
      setToppings(prev => [...prev, topping])
    }
  }

  const getTotal = () => {
    return (
      base.price +
      toppings.reduce((sum, t) => sum + t.price, 0) +
      sweetener.price
    ).toFixed(2)
  }

  const handleAddToCart = () => {
    if (!user) {
      alert('Debes iniciar sesión para agregar productos al carrito')
      return
    }

    const newYogurt = {
      id: Date.now(),
      base,
      toppings,
      sweetener,
    }

    setCart([...cart, newYogurt])
    alert('¡Yogurt agregado al carrito!')
  }

  return (
    <div id="builder" className="page active">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>🎨 Personaliza tu Yogurt</h2>

      <div className="yogurt-builder">
        {/* Vista previa */}
        <div className="yogurt-preview">
          <h3>Tu Yogurt Personalizado</h3>
          <div className="yogurt-cup">
            <div
              className="yogurt-base"
              style={{ backgroundColor: base.color }}
            ></div>
            <div className="toppings-layer">
              {toppings.map(t => t.emoji).join(' ')}
            </div>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <strong>Yogurt {base.name.charAt(0).toUpperCase() + base.name.slice(1)}</strong><br />
            <span>${getTotal()}</span>
          </div>
          <button className="btn btn-primary" onClick={handleAddToCart} style={{ marginTop: '1rem' }}>
            🛒 Agregar al Carrito
          </button>
        </div>

        {/* Opciones */}
        <div className="options-panel">
          <div className="option-group">
            <h3>Base de Yogurt</h3>
            <div className="option-buttons">
              {bases.map(b => (
                <button
                  key={b.name}
                  className={`option-btn ${base.name === b.name ? 'selected' : ''}`}
                  onClick={() => setBase(b)}
                >
                  {b.name.charAt(0).toUpperCase() + b.name.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="option-group">
            <h3>Toppings</h3>
            <div className="option-buttons">
              {toppingsList.map(t => (
                <button
                  key={t.name}
                  className={`option-btn ${toppings.find(top => top.name === t.name) ? 'selected' : ''}`}
                  onClick={() => toggleTopping(t)}
                >
                  {t.emoji} {t.name}
                </button>
              ))}
            </div>
          </div>

          <div className="option-group">
            <h3>Endulzantes Naturales</h3>
            <div className="option-buttons">
              {sweeteners.map(s => (
                <button
                  key={s.name}
                  className={`option-btn ${sweetener.name === s.name ? 'selected' : ''}`}
                  onClick={() => setSweetener(s)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Builder
