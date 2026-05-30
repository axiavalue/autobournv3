import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { WishlistProvider } from './context/WishlistContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingIcons from './components/FloatingIcons';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Sell from './pages/Sell';
import Inventory from './pages/Inventory';

export default function App() {
  return (
    <WishlistProvider>
      <BrowserRouter>
        <Navbar />
        <main style={{ minHeight: '100vh', paddingTop: '80px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/inventory" element={<Inventory />} />
          </Routes>
        </main>
        <Footer />
        <FloatingIcons />
      </BrowserRouter>
    </WishlistProvider>
  );
}
