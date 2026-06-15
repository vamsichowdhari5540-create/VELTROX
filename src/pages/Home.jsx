import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiZap, FiShield, FiTruck, FiHeadphones } from 'react-icons/fi';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const productsRef = useRef(null);
  const ctaRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -80]);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const orbSpringX = useSpring(cursorX, { stiffness: 15, damping: 30 });
  const orbSpringY = useSpring(cursorY, { stiffness: 15, damping: 30 });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    gsap.fromTo('.hero-line',
      { opacity: 0, y: 80, skewY: 3 },
      { opacity: 1, y: 0, skewY: 0, duration: 1, stagger: 0.15, ease: 'power4.out', delay: 1.8 }
    );
    gsap.fromTo('.hero-sub',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 2.3 }
    );
    gsap.fromTo('.hero-cta',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 2.6 }
    );
    gsap.fromTo('.hero-stat',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 2.9 }
    );
    gsap.fromTo('.feature-card',
      { opacity: 0, y: 60, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: featuresRef.current, start: 'top 80%' },
      }
    );
    gsap.fromTo('.section-reveal',
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: featuresRef.current, start: 'top 85%' },
      }
    );
    gsap.fromTo('.product-card-anim',
      { opacity: 0, y: 80 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: productsRef.current, start: 'top 80%' },
      }
    );
    gsap.fromTo('.cta-reveal',
      { opacity: 0, scale: 0.95, y: 40 },
      {
        opacity: 1, scale: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ctaRef.current, start: 'top 80%' },
      }
    );
    gsap.fromTo('.gold-line',
      { scaleX: 0 },
      {
        scaleX: 1, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: featuresRef.current, start: 'top 85%' },
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  const normalX = mousePos.x / (window.innerWidth || 1) - 0.5;
  const normalY = mousePos.y / (window.innerHeight || 1) - 0.5;

  const features = [
    { icon: <FiZap size={28} />, title: 'Next-Gen Tech', desc: "Cutting-edge gadgets from the world's leading brands" },
    { icon: <FiShield size={28} />, title: '2 Year Warranty', desc: 'Every product backed by our premium warranty program' },
    { icon: <FiTruck size={28} />, title: 'Free Shipping', desc: 'Complimentary express delivery on all orders over $99' },
    { icon: <FiHeadphones size={28} />, title: '24/7 Support', desc: 'Expert support team available around the clock' },
  ];

  const featuredProducts = products.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
    >
      {/* ── HERO SECTION ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: '#080808' }}
      >
        {/* Background Grid */}
        <motion.div
          animate={{
            backgroundPosition: `${50 + normalX * 10}% ${50 + normalY * 10}%`,
          }}
          transition={{ type: 'spring', stiffness: 8, damping: 30, mass: 3 }}
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(201,168,76,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(201,168,76,0.4) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Gold Orb follows cursor */}
        <motion.div
          style={{
            x: orbSpringX,
            y: orbSpringY,
            position: 'fixed',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: '500px',
              height: '500px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(201,168,76,0.10), transparent 70%)',
              filter: 'blur(70px)',
              transform: 'translate(-50%, -50%)',
            }}
          />
        </motion.div>

        {/* Secondary Orb — opposite */}
        <motion.div
          className="absolute rounded-full blur-[140px] pointer-events-none"
          animate={{
            x: -normalX * 60,
            y: -normalY * 60,
            opacity: [0.08, 0.16, 0.08],
          }}
          transition={{
            x: { type: 'spring', stiffness: 8, damping: 30, mass: 3 },
            y: { type: 'spring', stiffness: 8, damping: 30, mass: 3 },
            opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{
            width: '700px',
            height: '700px',
            background: 'radial-gradient(circle, #c9a84c, transparent)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Floating Particles */}
        {[...Array(30)].map((_, i) => {
          const depth = (i % 3) + 1;
          return (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              animate={{
                x: normalX * depth * 20,
                y: normalY * depth * 20,
              }}
              transition={{ type: 'spring', stiffness: 8 + depth * 4, damping: 25, mass: 2 }}
              style={{
                width: Math.random() * 5 + 1 + 'px',
                height: Math.random() * 5 + 1 + 'px',
                background: i % 3 === 0 ? '#f0c060' : '#c9a84c',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                opacity: Math.random() * 0.35 + 0.05,
              }}
            >
              <motion.div
                animate={{
                  y: [0, -(20 + Math.random() * 30), 0],
                  opacity: [0.05, 0.4, 0.05],
                }}
                transition={{
                  duration: 3 + Math.random() * 4,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                }}
                style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'inherit' }}
              />
            </motion.div>
          );
        })}

        {/* Corner Accents */}
        {[
          { top: '10%', left: '5%', bT: true, bL: true, mx: -1, my: -1 },
          { top: '10%', right: '5%', bT: true, bR: true, mx: 1, my: -1 },
          { bottom: '10%', left: '5%', bB: true, bL: true, mx: -1, my: 1 },
          { bottom: '10%', right: '5%', bB: true, bR: true, mx: 1, my: 1 },
        ].map((pos, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: normalX * pos.mx * 15,
              y: normalY * pos.my * 15,
            }}
            transition={{
              opacity: { duration: 0.6, delay: 0.3 + i * 0.1 },
              scale: { duration: 0.6, delay: 0.3 + i * 0.1 },
              x: { type: 'spring', stiffness: 10, damping: 30, mass: 2 },
              y: { type: 'spring', stiffness: 10, damping: 30, mass: 2 },
            }}
            className="absolute w-12 h-12 pointer-events-none"
            style={{
              top: pos.top, left: pos.left,
              right: pos.right, bottom: pos.bottom,
              borderTop: pos.bT ? '1px solid rgba(201,168,76,0.5)' : 'none',
              borderLeft: pos.bL ? '1px solid rgba(201,168,76,0.5)' : 'none',
              borderRight: pos.bR ? '1px solid rgba(201,168,76,0.5)' : 'none',
              borderBottom: pos.bB ? '1px solid rgba(201,168,76,0.5)' : 'none',
            }}
          />
        ))}

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-10 text-center px-6 max-w-6xl mx-auto"
          animate={{
            x: normalX * -18,
            y: normalY * -18,
          }}
          transition={{ type: 'spring', stiffness: 12, damping: 30, mass: 2 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.3)',
            }}
          >
            <motion.div
              animate={{ rotate: [0, 20, 0, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 3 }}
            >
              <FiZap size={14} style={{ color: '#c9a84c' }} />
            </motion.div>
            <span
              className="text-xs tracking-[3px]"
              style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif' }}
            >
              NEXT-GEN TECHNOLOGY
            </span>
          </motion.div>

          {/* Main Title */}
          <div className="overflow-hidden mb-2">
            <div
              className="hero-line text-7xl md:text-[10rem] leading-none gold-gradient"
              style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '8px', opacity: 0 }}
            >
              POWER
            </div>
          </div>
          <div className="overflow-hidden mb-6">
            <div
              className="hero-line text-7xl md:text-[10rem] leading-none"
              style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '8px', color: '#ffffff', opacity: 0 }}
            >
              THE FUTURE
            </div>
          </div>

          {/* Subtitle */}
          <p
            className="hero-sub text-lg md:text-xl mb-12 max-w-2xl mx-auto"
            style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', lineHeight: 1.8, opacity: 0 }}
          >
            Discover the world's most exclusive premium tech gadgets.
            Engineered for those who demand excellence.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center" style={{ opacity: 0 }}>
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(201,168,76,0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold px-10 py-4 rounded-lg text-lg flex items-center gap-3"
              >
                SHOP NOW
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <FiArrowRight size={20} />
                </motion.span>
              </motion.button>
            </Link>
            <motion.button
              whileHover={{ scale: 1.05, borderColor: '#c9a84c', boxShadow: '0 0 20px rgba(201,168,76,0.2)' }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 rounded-lg text-lg"
              style={{
                border: '1px solid rgba(201,168,76,0.4)',
                color: '#c9a84c',
                fontFamily: 'Bebas Neue, sans-serif',
                letterSpacing: '2px',
                background: 'transparent',
              }}
            >
              EXPLORE MORE
            </motion.button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-12 mt-20">
            {[
              { value: '500+', label: 'Premium Products' },
              { value: '50K+', label: 'Happy Customers' },
              { value: '4.9★', label: 'Average Rating' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="hero-stat text-center"
                style={{ opacity: 0 }}
                whileHover={{ scale: 1.1 }}
              >
                <p
                  className="text-4xl gold-gradient"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '2px' }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-xs tracking-[2px] mt-1"
                  style={{ color: '#555555', fontFamily: 'Syne, sans-serif' }}
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs tracking-[3px]"
            style={{ color: '#555555', fontFamily: 'Syne, sans-serif' }}
          >
            SCROLL
          </motion.span>
          <motion.div
            animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-[1px] h-12 origin-top"
            style={{ background: 'linear-gradient(to bottom, #c9a84c, transparent)' }}
          />
        </motion.div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section ref={featuresRef} className="py-24 px-6" style={{ background: '#0d0d0d' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div
              className="gold-line flex-1 h-[1px] origin-left"
              style={{ background: 'linear-gradient(to right, #c9a84c, transparent)' }}
            />
            <FiZap style={{ color: '#c9a84c' }} size={16} />
            <div
              className="gold-line flex-1 h-[1px] origin-right"
              style={{ background: 'linear-gradient(to left, #c9a84c, transparent)' }}
            />
          </div>

          <div className="text-center mb-16 section-reveal" style={{ opacity: 0 }}>
            <p
              className="text-xs tracking-[6px] mb-4"
              style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif' }}
            >
              WHY VELTROX
            </p>
            <h2
              className="text-5xl md:text-7xl"
              style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px', color: '#ffffff' }}
            >
              THE VELTROX <span className="gold-gradient">DIFFERENCE</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10, boxShadow: '0 0 40px rgba(201,168,76,0.2)', borderColor: 'rgba(201,168,76,0.5)' }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="feature-card p-8 rounded-xl glass-card text-center"
                style={{ opacity: 0, border: '1px solid rgba(201,168,76,0.15)' }}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6"
                  style={{
                    background: 'rgba(201,168,76,0.1)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    color: '#c9a84c',
                  }}
                >
                  {f.icon}
                </motion.div>
                <h3
                  className="text-xl mb-3"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '2px', color: '#ffffff' }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                >
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS SECTION ── */}
      <section ref={productsRef} className="py-24 px-6" style={{ background: '#080808' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
            <div>
              <p
                className="text-xs tracking-[6px] mb-4"
                style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif' }}
              >
                HAND PICKED
              </p>
              <h2
                className="text-5xl md:text-7xl"
                style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px', color: '#ffffff' }}
              >
                FEATURED <span className="gold-gradient">PRODUCTS</span>
              </h2>
            </div>
            <Link to="/products">
              <motion.button
                whileHover={{ x: 5, color: '#f0c060' }}
                className="flex items-center gap-2 mt-6 md:mt-0"
                style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}
              >
                VIEW ALL
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <FiArrowRight size={18} />
                </motion.span>
              </motion.button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card-anim" style={{ opacity: 0 }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section ref={ctaRef} className="py-24 px-6 relative overflow-hidden" style={{ background: '#0d0d0d' }}>
        <motion.div
          animate={{ backgroundPosition: ['0px 0px', '60px 60px'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="cta-reveal" style={{ opacity: 0 }}>
            <h2
              className="text-6xl md:text-9xl mb-6"
              style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '6px' }}
            >
              <span className="gold-gradient">READY TO</span>
              <br />
              <span style={{ color: '#ffffff' }}>POWER UP?</span>
            </h2>
            <p
              className="text-lg mb-10"
              style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
            >
              Join 50,000+ tech enthusiasts who trust VELTROX for their premium gadget needs.
            </p>
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(201,168,76,0.6)' }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold px-16 py-5 rounded-lg text-xl relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0"
                  animate={{
                    x: ['-100%', '100%'],
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                  }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                />
                EXPLORE ALL PRODUCTS
              </motion.button>
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;