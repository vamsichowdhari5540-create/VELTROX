import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { FiShoppingCart, FiMenu, FiX, FiZap } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const { totalItems, setIsCartOpen } = useCart();
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: 'Cart', path: '/cart' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-[9999] transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(8,8,8,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.15)' : 'none',
        }}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          style={{
            width: progressWidth,
            height: '2px',
            background: 'linear-gradient(90deg, #c9a84c, #f0c060)',
            position: 'absolute',
            top: 0,
            left: 0,
            boxShadow: '0 0 8px rgba(201,168,76,0.8)',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2"
            >
              <motion.div
                whileHover={{ rotate: 20 }}
                animate={{
                  boxShadow: [
                    '0 0 0px rgba(201,168,76,0)',
                    '0 0 15px rgba(201,168,76,0.6)',
                    '0 0 0px rgba(201,168,76,0)',
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="w-8 h-8 rounded flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #c9a84c, #f0c060)' }}
              >
                <FiZap size={16} color="#080808" />
              </motion.div>
              <motion.span
                className="text-2xl gold-gradient"
                style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px' }}
                whileHover={{ letterSpacing: '6px' }}
                transition={{ duration: 0.3 }}
              >
                VELTROX
              </motion.span>
            </motion.div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onMouseEnter={() => setHoveredLink(link.path)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <motion.div className="relative py-1">
                  <motion.span
                    animate={{
                      color: location.pathname === link.path
                        ? '#c9a84c'
                        : hoveredLink === link.path
                        ? '#ffffff'
                        : '#a0a0a0',
                    }}
                    transition={{ duration: 0.2 }}
                    className="text-sm tracking-[2px]"
                    style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600 }}
                  >
                    {link.label}
                  </motion.span>

                  {/* Animated Underline */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-[1px]"
                    style={{ background: 'linear-gradient(90deg, #c9a84c, #f0c060)' }}
                    initial={{ width: '0%' }}
                    animate={{
                      width: location.pathname === link.path || hoveredLink === link.path
                        ? '100%' : '0%',
                    }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  />

                  {/* Active Dot */}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: '#c9a84c' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {/* Cart Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-2"
              style={{ color: '#ffffff' }}
            >
              <motion.div
                animate={totalItems > 0 ? { rotate: [0, -15, 15, 0] } : {}}
                transition={{ duration: 0.5 }}
              >
                <FiShoppingCart size={22} />
              </motion.div>
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, #c9a84c, #f0c060)',
                      color: '#080808',
                      fontFamily: 'Bebas Neue, sans-serif',
                    }}
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Shop Now Button */}
            <Link to="/products" className="hidden md:block">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 25px rgba(201,168,76,0.4)',
                }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold px-5 py-2 text-sm rounded relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    x: ['-100%', '100%'],
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
                  }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                />
                SHOP NOW
              </motion.button>
            </Link>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="md:hidden"
              style={{ color: '#ffffff' }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <AnimatePresence mode="wait">
                {menuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FiX size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FiMenu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 95% 3%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 95% 3%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 95% 3%)' }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[9998] flex flex-col items-center justify-center gap-8"
            style={{ background: 'rgba(8,8,8,0.98)' }}
          >
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full pointer-events-none"
                style={{
                  width: Math.random() * 4 + 2 + 'px',
                  height: Math.random() * 4 + 2 + 'px',
                  background: '#c9a84c',
                  left: Math.random() * 100 + '%',
                  top: Math.random() * 100 + '%',
                  opacity: 0.2,
                }}
                animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
                transition={{ duration: 2 + Math.random() * 2, repeat: Infinity }}
              />
            ))}

            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link to={link.path}>
                  <motion.span
                    whileHover={{ scale: 1.1, color: '#f0c060' }}
                    className="text-5xl gold-gradient block"
                    style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '6px' }}
                  >
                    {link.label}
                  </motion.span>
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link to="/products">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(201,168,76,0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-gold px-8 py-3 text-lg rounded mt-4"
                >
                  SHOP NOW
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;