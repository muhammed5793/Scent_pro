import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Login from './pages/Login';
import Register from './pages/Register'; // Import Register
import Cart from './pages/Cart';
import Profile from './pages/Profile'; // Import Profile

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Navbar />
        <main className="main-content min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} /> {/* Register Route */}
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<Profile />} /> {/* Profile Route */}
            {/* Add more routes here later */}
          </Routes>
        </main>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
