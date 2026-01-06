import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import SocialCart from './components/SocialCart';
import Home from './pages/Home';
import ProductDetailPage from './pages/ProductDetailPage';
import AuthPage from './pages/AuthPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  return (
    <Router>
      <StoreProvider>
        <div style={{ minHeight: '100vh', background: 'var(--bg-darker)', display: 'flex', flexDirection: 'column' }}>
          <Navbar />

          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
            </Routes>
          </div>

          {/* Footer */}
          <footer className="glass-morphism" style={{
            marginTop: 'auto',
            padding: '4rem 0',
            borderTop: '1px solid var(--glass-border)'
          }}>
            <div className="container" style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>VELO</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Revolutionizing fashion through collective power.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', color: 'var(--text-muted)' }}>
                <span>Privacy</span>
                <span>Terms</span>
                <span>Squad Guidelines</span>
              </div>
            </div>
          </footer>

          <SocialCart />
        </div>
      </StoreProvider>
    </Router>
  );
}

export default App;
