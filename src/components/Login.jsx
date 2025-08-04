import React, { useState } from 'react'

const userDB = {
  'admin@yogurlum.com': { password: 'admin123', name: 'Administrador', role: 'admin' },
  'empleado@yogurlum.com': { password: 'emp123', name: 'Empleado Ventas', role: 'employee' },
  'cliente@yogurlum.com': { password: 'cli123', name: 'Cliente Regular', role: 'customer' }
}

function Login({ onLogin, onNavigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const user = userDB[email]
    if (user && user.password === password) {
      onLogin({ email, ...user })
      onNavigate('home')
      alert(`¡Bienvenido ${user.name}!`)
    } else {
      alert('Credenciales incorrectas')
    }
  }

  return (
    <div id="login" className="page active">
      <div className="form-container">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Iniciar Sesión</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Contraseña:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Iniciar Sesión
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          ¿No tienes cuenta? <a href="#" onClick={() => onNavigate('register')}>Regístrate aquí</a>
        </p>
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '10px',
          fontSize: '0.9rem'
        }}>
          <strong>Usuarios de prueba:</strong><br />
          Admin: admin@yogurlum.com / admin123<br />
          Empleado: empleado@yogurlum.com / emp123<br />
          Cliente: cliente@yogurlum.com / cli123
        </div>
      </div>
    </div>
  )
}

export default Login
