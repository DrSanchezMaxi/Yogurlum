import React, { useState } from 'react'

function Admin({ user, onNavigate }) {
  const [section, setSection] = useState('dashboard')

  if (!user || user.role === 'customer') {
    alert('No tienes permisos para acceder al panel de administración')
    onNavigate('home')
    return null
  }

  return (
    <div id="admin" className="page active">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>👨‍💼 Panel de Administración</h2>

      <div className="admin-nav">
        <button className={`btn ${section === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSection('dashboard')}>
          📊 Dashboard
        </button>
        <button className={`btn ${section === 'products' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSection('products')}>
          🍦 Productos
        </button>
        <button className={`btn ${section === 'orders' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSection('orders')}>
          📋 Pedidos
        </button>
        <button className={`btn ${section === 'users' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSection('users')}>
          👥 Usuarios
        </button>
      </div>

      {section === 'dashboard' && (
        <div id="dashboard" className="admin-section active">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>156</h3>
              <p>Pedidos Hoy</p>
            </div>
            <div className="stat-card">
              <h3>$2,347</h3>
              <p>Ventas Hoy</p>
            </div>
            <div className="stat-card">
              <h3>1,234</h3>
              <p>Clientes Activos</p>
            </div>
            <div className="stat-card">
              <h3>4.8★</h3>
              <p>Calificación Promedio</p>
            </div>
          </div>
        </div>
      )}

      {section === 'products' && (
        <div id="products" className="admin-section active">
          <h3>Gestión de Productos</h3>
          <p>Aquí puedes agregar, editar y eliminar productos del catálogo.</p>
          <button className="btn btn-primary">➕ Agregar Producto</button>
        </div>
      )}

      {section === 'orders' && (
        <div id="orders" className="admin-section active">
          <h3>Gestión de Pedidos</h3>
          <p>Administra el estado de los pedidos y entregas.</p>
        </div>
      )}

      {section === 'users' && (
        <div id="users" className="admin-section active">
          <h3>Gestión de Usuarios</h3>
          <div className="user-info">
            <strong>Admin Principal</strong> - admin@yogurlum.com<br />
            Permisos: Administración completa
          </div>
          <div className="user-info">
            <strong>Empleado de Ventas</strong> - empleado@yogurlum.com<br />
            Permisos: Gestión de pedidos y productos
          </div>
        </div>
      )}
    </div>
  )
}

export default Admin
