import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = () => {
  const [phase, setPhase] = useState('intro'); // intro → tagline → exit
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Phase 1 — Show VELTROX name (1.8s)
    const t1 = setTimeout(() => setPhase('tagline'), 2200);
    // Phase 2 — Show tagline (1.5s)
    const t2 = setTimeout(() => setPhase('exit'), 3800);
    // Phase 3 — Unmount
    const t3 = setTimeout(() => setShow(false), 4600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[999999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: '#080808' }}
        >

          {/* Animated Background Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.06 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />

          {/* Gold Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 0.15, scale: 1 }}
            exit={{ opacity: 0, scale: 2 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute rounded-full pointer-events-none blur-[120px]"
            style={{
              width: '600px',
              height: '600px',
              background: 'radial-gradient(circle, #c9a84c, transparent)',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />

          {/* Corner Accents */}
          {[
            { top: '10%', left: '5%', borderTop: true, borderLeft: true },
            { top: '10%', right: '5%', borderTop: true, borderRight: true },
            { bottom: '10%', left: '5%', borderBottom: true, borderLeft: true },
            { bottom: '10%', right: '5%', borderBottom: true, borderRight: true },
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="absolute w-12 h-12 pointer-events-none"
              style={{
                top: pos.top,
                left: pos.left,
                right: pos.right,
                bottom: pos.bottom,
                borderTop: pos.borderTop ? '1px solid rgba(201,168,76,0.5)' : 'none',
                borderLeft: pos.borderLeft ? '1px solid rgba(201,168,76,0.5)' : 'none',
                borderRight: pos.borderRight ? '1px solid rgba(201,168,76,0.5)' : 'none',
                borderBottom: pos.borderBottom ? '1px solid rgba(201,168,76,0.5)' : 'none',
              }}
            />
          ))}

          {/* Floating Particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.5, 0],
                y: [0, -(40 + Math.random() * 60), 0],
                x: [(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30],
              }}
              transition={{
                duration: 2 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              style={{
                width: Math.random() * 4 + 1 + 'px',
                height: Math.random() * 4 + 1 + 'px',
                background: '#c9a84c',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
              }}
            />
          ))}

          {/* Horizontal Gold Lines */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeInOut' }}
            className="absolute pointer-events-none"
            style={{
              width: '40%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)',
              top: '42%',
              left: '30%',
              transformOrigin: 'center',
            }}
          />
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: 'easeInOut' }}
            className="absolute pointer-events-none"
            style={{
              width: '40%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)',
              bottom: '42%',
              left: '30%',
              transformOrigin: 'center',
            }}
          />

          {/* Main Content */}
          <div className="relative z-10 text-center px-6">

            {/* VELTROX Name */}
            <AnimatePresence>
              {(phase === 'intro' || phase === 'tagline') && (
                <motion.div
                  key="name"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Letter by letter animation */}
                  <div
                    className="flex justify-center overflow-hidden"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    {'VELTROX'.split('').map((letter, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 80, rotateX: -90 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.4 + i * 0.08,
                          ease: 'easeOut',
                        }}
                        className="gold-gradient inline-block"
                        style={{
                          fontSize: 'clamp(60px, 14vw, 160px)',
                          letterSpacing: '8px',
                          transformOrigin: 'bottom',
                        }}
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </div>

                  {/* Glow underline */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 1.2, ease: 'easeOut' }}
                    className="mx-auto mt-2"
                    style={{
                      width: '80%',
                      height: '1px',
                      background: 'linear-gradient(90deg, transparent, #c9a84c, #f0c060, #c9a84c, transparent)',
                      boxShadow: '0 0 15px rgba(201,168,76,0.6)',
                      transformOrigin: 'center',
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tagline */}
            <AnimatePresence>
              {phase === 'tagline' && (
                <motion.div
                  key="tagline"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="mt-6"
                >
                  <div className="flex justify-center gap-3 flex-wrap">
                    {'POWER THE FUTURE'.split(' ').map((word, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.15, duration: 0.5 }}
                        style={{
                          fontFamily: 'Syne, sans-serif',
                          fontSize: 'clamp(16px, 3vw, 28px)',
                          letterSpacing: '8px',
                          color: i === 1 ? '#c9a84c' : '#ffffff',
                          fontWeight: 700,
                        }}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </div>

                  {/* Dot separators */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex justify-center gap-2 mt-4"
                  >
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.3, 1, 0.3],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                        className="w-1 h-1 rounded-full"
                        style={{ background: '#c9a84c' }}
                      />
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Exit Flash */}
          <AnimatePresence>
            {phase === 'exit' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.3, 0] }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 pointer-events-none"
                style={{ background: '#c9a84c' }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;