import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import MenuPage from './pages/MenuPage';
import PaymentPage from './pages/PaymentPage';
import './App.css';

function App() {
  return (
    <Router>
      <CartProvider>
        <div className="App">
          <Routes>
            <Route path="/" element={<MenuPage />} />
            <Route path="/payment" element={<PaymentPage />} />
          </Routes>
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;

