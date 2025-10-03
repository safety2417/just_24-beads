import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ProductsPage from './pages/ProductsPage';
import FavoritesPage from './pages/FavoritesPage';
import CheckoutPage from './pages/CheckoutPage';
import Navbar from './components/layout/Navbar';
import { AuthProvider } from './contexts/AuthContext';
import { ProductProvider } from './contexts/ProductContext';
export function App() {
  return <AuthProvider>
      <ProductProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-b from-purple-100 to-pink-100">
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/" element={<div className="flex flex-col min-h-screen w-full">
                    <Navbar />
                    <ProductsPage />
                  </div>} />
              <Route path="/favorites" element={<div className="flex flex-col min-h-screen w-full">
                    <Navbar />
                    <FavoritesPage />
                  </div>} />
              <Route path="/checkout" element={<div className="flex flex-col min-h-screen w-full">
                    <Navbar />
                    <CheckoutPage />
                  </div>} />
            </Routes>
          </div>
        </Router>
      </ProductProvider>
    </AuthProvider>;
}