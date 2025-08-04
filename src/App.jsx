import { useState } from 'react'
import './index.css'
import Header from './components/Header'
import Home from './components/Home'
import Login from './components/Login'
import Register from './components/Register'
import Builder from './components/Builder'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import Admin from './components/Admin'
import Reviews from './components/Reviews'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState([])

  const showPage = (page) => setCurrentPage(page)

  const logout = () => {
    setUser(null)
    setCurrentPage('home')
  }

  return (
    <div className="container">
      <Header
        user={user}
        onLogout={logout}
        onNavigate={showPage}
        cartCount={cart.length}
      />

      <main className="main-content">
        {currentPage === 'home' && <Home onNavigate={showPage} />}
        {currentPage === 'login' && <Login onLogin={setUser} onNavigate={showPage} />}
        {currentPage === 'register' && <Register onNavigate={showPage} />}
        {currentPage === 'builder' && <Builder user={user} cart={cart} setCart={setCart} />}
        {currentPage === 'cart' && <Cart cart={cart} setCart={setCart} onNavigate={showPage} />}
        {currentPage === 'checkout' && <Checkout user={user} cart={cart} onNavigate={showPage} setCart={setCart} />}
        {currentPage === 'admin' && <Admin user={user} onNavigate={showPage} />}
        {currentPage === 'reviews' && <Reviews user={user} onNavigate={showPage} />}
      </main>
    </div>
  )
}

export default App
