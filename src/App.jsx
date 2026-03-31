import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Seguros from './pages/Seguros';
import QuemSomos from './pages/QuemSomos';
import Sinistros from './pages/Sinistros';
import WhatsAppButton from './components/WhatsAppButton';

// Scroll to top on route change, and scroll to hash if present
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait for the page to render, then scroll to the element
      const timer = setTimeout(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      // No hash — scroll to top
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/seguros" element={<Seguros />} />
        <Route path="/quem-somos" element={<QuemSomos />} />
        <Route path="/sinistros" element={<Sinistros />} />
      </Routes>
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
