import React from 'react'

function Header({ user, onLogout, onNavigate, cartCount }) {
  const handleAuthClick = () => {
    if (user) {
      onLogout()
    } else {
      onNavigate('login')
    }
  }

  const handleAdminClick = () => {
    if (user?.role === 'admin' || user?.role === 'employee') {
      onNavigate('admin')
    } else {
      alert('No tienes permisos para acceder al panel de administración')
    }
  }

  return (
    <header className="header">
      <div className="logo">🍦 Yogurlum</div>
      <nav className="nav-buttons">
        {user && (
          <span id="user-info">Hola, {user.name}</span>
        )}

        <div id="cart-count"
          style={{
            background: '#ff4757',
            color: 'white',
            borderRadius: '50%',
            width: '25px',
            height: '25px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.8rem'
          }}>{cartCount}</div>

        <button className="btn btn-secondary" onClick={() => onNavigate('cart')}>
          🛒 Carrito
        </button>

        <button className="btn btn-secondary" onClick={() => onNavigate('reviews')}>
          ⭐ Comentarios
        </button>

        {(user?.role === 'admin' || user?.role === 'employee') && (
          <button className="btn btn-secondary" onClick={handleAdminClick}>
            👨‍💼 Admin
          </button>
        )}

        <button className="btn btn-primary" id="auth-btn" onClick={handleAuthClick}>
          {user ? 'Cerrar Sesión' : 'Iniciar Sesión'}
        </button>
      </nav>
    </header>
  )
}

export default Header
