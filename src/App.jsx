import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import ProductLaunchpad from './pages/ProductLaunchpad';
import ProductDetailPage from './pages/ProductDetailPage';
import NotFoundPage from './pages/NotFoundPage';

import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';

/**
 * ScrollToTop helper component.
 * Automatically scrolls window back to top on path modifications.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset window scroll coordinate
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // standard instant reset to prevent visually jarring scroll transitions
    });
  }, [pathname]);

  return null;
}

/**
 * Global App Container.
 * Manages global cart items allocations state and configures the routes layout.
 */
function AppContent() {
  const [cartCount, setCartCount] = useState(0);

  // Increment the global cart badge counter
  const handleAddToCart = (quantity) => {
    setCartCount((prev) => prev + quantity);
  };

  return (
    <div className="flex flex-col min-h-screen bg-obsidian text-slate-text">
      
      {/* Global Awwwards animations */}
      <CustomCursor />
      <ScrollProgress />

      {/* Scroll restoration helper */}
      <ScrollToTop />

      {/* Global Navbar with cart notifications */}
      <Navbar cartCount={cartCount} />

      {/* Primary Routes Viewport */}
      <div className="flex-grow">
        <Routes>
          <Route 
            path="/" 
            element={<ProductLaunchpad />} 
          />
          <Route 
            path="/product/:id" 
            element={<ProductDetailPage onAddToCart={handleAddToCart} />} 
          />
          <Route 
            path="*" 
            element={<NotFoundPage />} 
          />
        </Routes>
      </div>

      {/* Global Footer element */}
      <Footer />
      
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
