import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Loader from './components/Loader';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

function App() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    let cursorX = 0, cursorY = 0;
    let animFrame;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;
      cursor.style.left = cursorX - 6 + 'px';
      cursor.style.top = cursorY - 6 + 'px';

      followerX += (mouseX - followerX) * 0.07;
      followerY += (mouseY - followerY) * 0.07;
      follower.style.left = followerX - 18 + 'px';
      follower.style.top = followerY - 18 + 'px';

      animFrame = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    animFrame = requestAnimationFrame(animate);

    const handleEnter = () => {
      cursor.style.transform = 'scale(2.5)';
      cursor.style.opacity = '0.6';
      follower.style.transform = 'scale(1.8)';
      follower.style.borderColor = 'rgba(201,168,76,0.9)';
    };
    const handleLeave = () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.opacity = '1';
      follower.style.transform = 'scale(1)';
      follower.style.borderColor = 'rgba(201,168,76,0.5)';
    };

    const attachListeners = () => {
      const interactables = document.querySelectorAll('a, button, [data-hover]');
      interactables.forEach(el => {
        el.addEventListener('mouseenter', handleEnter);
        el.addEventListener('mouseleave', handleLeave);
      });
    };

    attachListeners();

    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animFrame);
      observer.disconnect();
    };
  }, []);

  return (
    <CartProvider>
      <Router>
        <div
          ref={cursorRef}
          style={{
            width: '12px',
            height: '12px',
            background: 'radial-gradient(circle, #f0c060, #c9a84c)',
            borderRadius: '50%',
            position: 'fixed',
            pointerEvents: 'none',
            zIndex: 999999,
            transition: 'transform 0.3s ease, opacity 0.3s ease',
            boxShadow: '0 0 8px rgba(201,168,76,0.8)',
          }}
        />
        <div
          ref={followerRef}
          style={{
            width: '36px',
            height: '36px',
            border: '1px solid rgba(201,168,76,0.5)',
            borderRadius: '50%',
            position: 'fixed',
            pointerEvents: 'none',
            zIndex: 999998,
            transition: 'transform 0.4s ease, border-color 0.3s ease',
          }}
        />

        <Loader />
        <Navbar />
        <CartDrawer />

        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </AnimatePresence>

        <Footer />
      </Router>
    </CartProvider>
  );
}

export default App;