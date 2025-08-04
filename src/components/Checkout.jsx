import React, { useState } from 'react'

function Checkout({ user, cart, onNavigate, setCart }) {
  const [address, setAddress] = useState(user?.address || '')
  const [payment, setPayment] = useState('')
  const [comment, setComment] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      alert('Tu carrito está vacío')
      return
    }

    if (!user) {
      alert('Debes iniciar sesión para finalizar la compra')
      onNavigate('login')
      return
    }

    if (!payment) {
      alert('Selecciona un método de pago')
      return
    }

    const orderNumber = Math.floor(Math.random() * 100000)
    alert(`¡Pedido confirmado! Número de orden: #${orderNumber}\n\nTu pedido será entregado en 30-45 minutos.`)

    setCart([])
    onNavigate('home')
  }

  return (
    <div id="checkout" className="page active">
      <div className="form-container">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>💳 Finalizar Compra</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Método de Pago:</label>
            <select value={payment} onChange={(e) => setPayment(e.target.value)} required>
              <option value="">Seleccionar...</option>
              <option value="tarjeta">Tarjeta de Crédito/Débito</option>
              <option value="paypal">PayPal</option>
              <option value="transferencia">Transferencia Bancaria</option>
            </select>
          </div>

          <div className="form-group">
            <label>Dirección de Entrega:</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Comentarios adicionales:</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Escribe tus comentarios aquí..."
              style={{
                width: '100%',
                padding: '0.8rem',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                minHeight: '80px'
              }}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            🎉 Confirmar Pedido
          </button>
        </form>
      </div>
    </div>
  )
}

export default Checkout
