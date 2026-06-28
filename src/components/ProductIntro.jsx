import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Derive the cinematic copy from ANY product's existing data ──
// Previously this component only worked correctly for the Phantom X Pro
// headphones, because the background text row and tagline prefix were
// hardcoded strings ("PHANTOM HEADPHONES AUDIO", "Experience Audio Like").
// These two helpers generate equivalent text for whatever product is
// passed in, using only fields every product already has (name, category)
// — no changes needed to products.js.
const getBackgroundRowText = (product) => {
  const nameWords = product.name.split(' ').filter(Boolean);
  const firstWord = nameWords[0]?.toUpperCase() || product.name.toUpperCase();
  const lastWord = nameWords[nameWords.length - 1]?.toUpperCase() || '';
  const category = product.category.toUpperCase();
  const phrase = lastWord && lastWord !== firstWord
    ? `${firstWord} \u00A0 ${category} \u00A0 ${lastWord}`
    : `${firstWord} \u00A0 ${category}`;
  return `${phrase} \u00A0 ${phrase} \u00A0 ${phrase}`;
};

const getTaglinePrefix = (product) => `Experience ${product.category} Like`;

const ProductIntro = ({ product, onComplete }) => {
  const [phase, setPhase] = useState('black');
  const [show, setShow] = useState(true);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const bgAnimRef = useRef(null);
  const textAnimRef = useRef(null);
  const startTimeRef = useRef(null);
  const mouseRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const smoothMouseRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const cursorLightRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const cursorDivRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const row3Ref = useRef(null);

  const backgroundRowText = getBackgroundRowText(product);
  const taglinePrefix = getTaglinePrefix(product);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('zoom'), 400);
    const t2 = setTimeout(() => setPhase('name'), 2000);
    const t3 = setTimeout(() => setPhase('tagline'), 3200);
    const t4 = setTimeout(() => setPhase('flash'), 4800);
    const t5 = setTimeout(() => setPhase('exit'), 5100);
    const t6 = setTimeout(() => {
      setShow(false);
      onComplete();
    }, 5800);
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      clearTimeout(t4); clearTimeout(t5); clearTimeout(t6);
    };
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.2 + 0.3,
      opacity: Math.random() * 0.25 + 0.05,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      cursorLightRef.current.x += (mouseRef.current.x - cursorLightRef.current.x) * 0.06;
      cursorLightRef.current.y += (mouseRef.current.y - cursorLightRef.current.y) * 0.06;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const dx = p.x - cursorLightRef.current.x;
        const dy = p.y - cursorLightRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const boost = Math.max(0, 1 - dist / 180);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + boost, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${p.opacity + boost * 0.4})`;
        ctx.fill();
      });

      const lx = cursorLightRef.current.x;
      const ly = cursorLightRef.current.y;
      const grad = ctx.createRadialGradient(lx, ly, 0, lx, ly, 250);
      grad.addColorStop(0, 'rgba(255,255,255,0.07)');
      grad.addColorStop(0.4, 'rgba(201,168,76,0.04)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      bgAnimRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(bgAnimRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const animateText = () => {
      smoothMouseRef.current.x += (mouseRef.current.x - smoothMouseRef.current.x) * 0.05;
      smoothMouseRef.current.y += (mouseRef.current.y - smoothMouseRef.current.y) * 0.05;

      const w = window.innerWidth;
      const h = window.innerHeight;

      const nx = (smoothMouseRef.current.x / w - 0.5) * 2;
      const ny = (smoothMouseRef.current.y / h - 0.5) * 2;

      if (row1Ref.current) {
        const offset = nx * 120;
        row1Ref.current.style.transform = `translateX(calc(-50% + ${offset}px))`;
      }

      if (row2Ref.current) {
        const offset = nx * -100;
        row2Ref.current.style.transform = `translateX(calc(-50% + ${offset}px))`;
      }

      if (row3Ref.current) {
        const offset = nx * 80;
        row3Ref.current.style.transform = `translateX(calc(-50% + ${offset}px))`;
      }

      textAnimRef.current = requestAnimationFrame(animateText);
    };

    textAnimRef.current = requestAnimationFrame(animateText);
    return () => cancelAnimationFrame(textAnimRef.current);
  }, []);

  useEffect(() => {
    startTimeRef.current = Date.now();

    const animate = () => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const img = imgRef.current;
      if (!img) {
        animRef.current = requestAnimationFrame(animate);
        return;
      }

      const rotation = elapsed * 40;

      let scale;
      if (elapsed < 2) {
        const eased = 1 - Math.pow(1 - elapsed / 2, 3);
        scale = 0.3 + eased * 0.75;
      } else {
        scale = 1.05;
      }

      const floatY = elapsed > 1.5 ? Math.sin(elapsed * 0.9) * 10 : 0;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const tiltX = ((mouseRef.current.y - cy) / cy) * 6;
      const tiltY = ((mouseRef.current.x - cx) / cx) * 6;

      img.style.transform = `
        perspective(1000px)
        scale(${scale})
        rotateY(${rotation + tiltY}deg)
        rotateX(${-tiltX}deg)
        translateY(${floatY}px)
      `;

      const bright = Math.min(1, elapsed / 1.0);
      img.style.filter = `brightness(${bright}) drop-shadow(0 0 20px rgba(201,168,76,0.15))`;

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  useEffect(() => {
    const follow = () => {
      const div = cursorDivRef.current;
      if (div) {
        div.style.left = mouseRef.current.x + 'px';
        div.style.top = mouseRef.current.y + 'px';
      }
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);
  }, []);

  const bigTextStyle = {
    fontFamily: 'Bebas Neue, sans-serif',
    fontSize: 'clamp(5rem, 16vw, 15rem)',
    lineHeight: 0.85,
    whiteSpace: 'nowrap',
    userSelect: 'none',
    pointerEvents: 'none',
    position: 'absolute',
    left: '50%',
    willChange: 'transform',
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999999] overflow-hidden"
          style={{ background: '#000000' }}
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none"
            style={{ zIndex: 1 }}
          />

          <motion.div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            style={{ zIndex: 2 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: phase !== 'black' ? 1 : 0 }}
            transition={{ duration: 1.5 }}
          >
            <div
              ref={row1Ref}
              style={{
                ...bigTextStyle,
                top: '12%',
                color: 'transparent',
                WebkitTextStroke: '1px rgba(201,168,76,0.12)',
                transform: 'translateX(-50%)',
              }}
            >
              VELTROX &nbsp; PREMIUM &nbsp; TECH &nbsp; VELTROX &nbsp; PREMIUM &nbsp; TECH
            </div>

            <div
              ref={row2Ref}
              style={{
                ...bigTextStyle,
                top: '38%',
                color: 'transparent',
                WebkitTextStroke: '1px rgba(255,255,255,0.07)',
                transform: 'translateX(-50%)',
              }}
            >
              {backgroundRowText}
            </div>

            <div
              ref={row3Ref}
              style={{
                ...bigTextStyle,
                top: '64%',
                color: 'transparent',
                WebkitTextStroke: '1px rgba(201,168,76,0.09)',
                transform: 'translateX(-50%)',
              }}
            >
              POWER &nbsp; THE &nbsp; FUTURE &nbsp; POWER &nbsp; THE &nbsp; FUTURE &nbsp; POWER &nbsp; THE &nbsp; FUTURE
            </div>
          </motion.div>

          <div
            ref={cursorDivRef}
            className="absolute pointer-events-none"
            style={{
              width: '500px',
              height: '500px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(201,168,76,0.05) 35%, transparent 70%)',
              transform: 'translate(-50%, -50%)',
              filter: 'blur(30px)',
              zIndex: 3,
            }}
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,0.92) 100%)',
              zIndex: 4,
            }}
          />

          {[
            { top: '8%', left: '4%', bT: true, bL: true },
            { top: '8%', right: '4%', bT: true, bR: true },
            { bottom: '8%', left: '4%', bB: true, bL: true },
            { bottom: '8%', right: '4%', bB: true, bR: true },
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: phase !== 'black' ? 1 : 0,
                scale: phase !== 'black' ? 1 : 0,
              }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
              className="absolute w-8 h-8 pointer-events-none"
              style={{
                zIndex: 5,
                top: pos.top, left: pos.left,
                right: pos.right, bottom: pos.bottom,
                borderTop: pos.bT ? '1px solid rgba(201,168,76,0.4)' : 'none',
                borderLeft: pos.bL ? '1px solid rgba(201,168,76,0.4)' : 'none',
                borderRight: pos.bR ? '1px solid rgba(201,168,76,0.4)' : 'none',
                borderBottom: pos.bB ? '1px solid rgba(201,168,76,0.4)' : 'none',
              }}
            />
          ))}

          <div
            className="absolute inset-0 flex flex-col items-center justify-center"
            style={{ zIndex: 6 }}
          >
            <AnimatePresence>
              {phase !== 'black' && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="flex flex-col items-center gap-2 mb-8"
                >
                  <p style={{
                    fontFamily: 'Syne, sans-serif',
                    fontSize: '9px',
                    color: 'rgba(201,168,76,0.5)',
                    letterSpacing: '8px',
                    textTransform: 'uppercase',
                  }}>
                    VELTROX PRESENTS
                  </p>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{
                      width: '30px',
                      height: '1px',
                      background: '#c9a84c',
                      transformOrigin: 'center',
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div style={{
              width: 'clamp(240px, 34vw, 400px)',
              height: 'clamp(240px, 34vw, 400px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '36px',
            }}>
              <img
                ref={imgRef}
                src={product.image}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform',
                  transform: 'scale(0.3) rotateY(0deg)',
                  filter: 'brightness(0)',
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}
              />
            </div>

            <AnimatePresence>
              {(phase === 'name' || phase === 'tagline') && (
                <motion.div
                  className="flex flex-col items-center gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div
                    className="flex justify-center flex-wrap"
                    style={{ perspective: '600px' }}
                  >
                    {product.name.split('').map((char, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 60, rotateX: -90 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: i * 0.04,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                        style={{
                          fontFamily: 'Bebas Neue, sans-serif',
                          fontSize: 'clamp(2rem, 5.5vw, 5rem)',
                          background: 'linear-gradient(180deg, #f0c060 0%, #c9a84c 60%, #8a6f2e 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                          letterSpacing: char === ' ' ? '12px' : '3px',
                          display: 'inline-block',
                        }}
                      >
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    ))}
                  </div>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    style={{
                      width: '60px',
                      height: '1px',
                      background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)',
                      transformOrigin: 'center',
                    }}
                  />

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    style={{
                      fontFamily: 'Syne, sans-serif',
                      fontSize: '10px',
                      color: 'rgba(255,255,255,0.3)',
                      letterSpacing: '5px',
                      textTransform: 'uppercase',
                    }}
                  >
                    {product.category}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {phase === 'tagline' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="flex flex-col items-center gap-2 mt-8"
                >
                  <motion.p
                    initial={{ opacity: 0, letterSpacing: '16px' }}
                    animate={{ opacity: 1, letterSpacing: '5px' }}
                    transition={{ duration: 0.8 }}
                    style={{
                      fontFamily: 'Syne, sans-serif',
                      fontSize: 'clamp(0.65rem, 1.2vw, 0.85rem)',
                      color: 'rgba(255,255,255,0.4)',
                      letterSpacing: '5px',
                      textTransform: 'uppercase',
                      fontWeight: 300,
                    }}
                  >
                    {taglinePrefix}
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.25, duration: 0.6 }}
                    style={{
                      fontFamily: 'Bebas Neue, sans-serif',
                      fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                      background: 'linear-gradient(135deg, #c9a84c, #f0c060)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      letterSpacing: '8px',
                    }}
                  >
                    NEVER BEFORE
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center gap-3 mt-1"
                  >
                    <span style={{
                      fontFamily: 'Syne, sans-serif',
                      fontSize: '11px',
                      color: 'rgba(255,255,255,0.25)',
                      letterSpacing: '2px',
                      textDecoration: 'line-through',
                    }}>
                      ${product.originalPrice}
                    </span>
                    <span style={{
                      fontFamily: 'Bebas Neue, sans-serif',
                      fontSize: '1.8rem',
                      color: '#c9a84c',
                      letterSpacing: '2px',
                    }}>
                      ${product.price}
                    </span>
                  </motion.div>

                  <div className="flex justify-center gap-2 mt-3">
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        animate={{ scale: [1, 1.6, 1], opacity: [0.2, 0.8, 0.2] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.25 }}
                        style={{
                          width: '4px', height: '4px',
                          borderRadius: '50%',
                          background: '#c9a84c',
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {phase === 'flash' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 pointer-events-none"
                style={{ background: '#ffffff', zIndex: 20 }}
              />
            )}
          </AnimatePresence>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            onClick={() => { setShow(false); onComplete(); }}
            style={{
              position: 'absolute',
              bottom: '32px', right: '32px',
              zIndex: 30,
              fontFamily: 'Syne, sans-serif',
              fontSize: '10px',
              color: 'rgba(255,255,255,0.25)',
              letterSpacing: '3px',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '7px 18px',
              borderRadius: '20px',
              cursor: 'pointer',
              textTransform: 'uppercase',
            }}
            onMouseEnter={e => {
              e.target.style.color = '#c9a84c';
              e.target.style.borderColor = 'rgba(201,168,76,0.4)';
            }}
            onMouseLeave={e => {
              e.target.style.color = 'rgba(255,255,255,0.25)';
              e.target.style.borderColor = 'rgba(255,255,255,0.1)';
            }}
          >
            SKIP →
          </motion.button>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 5.8, ease: 'linear' }}
            style={{
              position: 'absolute',
              bottom: 0, left: 0,
              height: '1px',
              background: 'linear-gradient(90deg, #c9a84c, #f0c060)',
              transformOrigin: 'left',
              width: '100%',
              zIndex: 30,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductIntro;