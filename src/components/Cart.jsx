import React from 'react'

function Cart({ cart, setCart, onNavigate }) {
  const getTotal = () => {
    return cart
      .map(item => item.base.price + item.sweetener.price + item.toppings.reduce((s, t) => s + t.price, 0))
      .reduce((a, b) => a + b, 0)
      .toFixed(2)
  }

  const handleRemove = (index) => {
    const newCart = [...cart]
    newCart.splice(index, 1)
    setCart(newCart)
  }

  const handleClear = () => {
    if (window.confirm('¿Estás seguro de vaciar el carrito?')) {
      setCart([])
    }
  }

  return (
    <div id="cart" className="page active">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>🛒 Tu Carrito</h2>

      <div id="cart-items">
        {cart.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666' }}>Tu carrito está vacío</p>
        ) : (
          cart.map((yogurt, index) => {
            const price = yogurt.base.price + yogurt.sweetener.price + yogurt.toppings.reduce((s, t) => s + t.price, 0)
            return (
              <div className="cart-item" key={yogurt.id}>
                <div>
                  <strong>Yogurt {yogurt.base.name}</strong><br />
                  <small>Toppings: {yogurt.toppings.map(t => t.name).join(', ') || 'Ninguno'}</small><br />
                  <small>Endulzante: {yogurt.sweetener.name}</small>
                </div>
                <div>
                  <span>${price.toFixed(2)}</span>
                  <button className="btn btn-secondary" onClick={() => handleRemove(index)} style={{ marginLeft: '10px', padding: '0.3rem 0.8rem' }}>🗑️</button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {cart.length > 0 && (
        <>
          <div className="cart-total">
            <strong>Total: ${getTotal()}</strong>
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button className="btn btn-primary" onClick={() => onNavigate('checkout')}>💳 Proceder al Pago</button>
            <button className="btn btn-secondary" onClick={handleClear}>🗑️ Vaciar Carrito</button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart
