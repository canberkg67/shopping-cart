import './App.css'
import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Shop from './pages/Shop'
import Navbar from './components/Navbar'

function App() {


  return (
    <div className="App">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>

    </div>
  )
}

export default App
