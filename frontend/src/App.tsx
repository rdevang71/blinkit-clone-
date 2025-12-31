import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import Cart from './pages/Cart'
import Auth from './pages/Auth'

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 12, borderBottom: '1px solid #eee' }}>
        <Link to="/">Home</Link> | <Link to="/cart">Cart</Link> | <Link to="/auth">Auth</Link>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
