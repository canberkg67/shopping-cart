import './App.css'
import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Shop from './pages/Shop'

function App() {
  

  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shop" element={<Shop/>} />
      </Routes>
  )
}

export default App
