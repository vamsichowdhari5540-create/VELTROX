import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiZap, FiInstagram, FiTwitter,
  FiYoutube, FiLinkedin, FiMail,
  FiMapPin, FiPhone, FiArrowRight
} from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, margin: '-100px' });

  const footerLinks = {
    Shop: [
      { label: 'All Products', path: '/products' },
      { label: 'Audio', path: '/products' },
      { label: 'Wearables', path: '/products' },
      { label: 'Peripherals', path: '/products' },
      { label: 'Displays', path: '/products' },
    ],
    Support: [
      { label: 'Track Order', path: '/' },
      { label: 'Returns', path: '/' },
      { label: 'Warranty', path: '/' },
      { label: 'FAQ', path: '/' },
      { label: 'Contact Us', path: '/' },
    ],
    Company: [
      { label: 'About VELTROX', path: '/' },
      { label: 'Careers', path: '/' },
      { label: 'Press', path: '/' },
      { label: 'Privacy Policy', path: '/' },
      { label: 'Terms of Service', path: '/' },
    ],
  };

  const socials = [
    { icon: <FiInstagram size={18} />, label: 'Instagram' },
    { icon: <FiTwitter size={18} />, label: 'Twitter' },
    { icon: <FiYoutube size={18} />, label: 'YouTube' },
    { icon: <FiLinkedin size={18} />, label: 'LinkedIn' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <footer
      style={{
        background: '#0a0a0a',
        borderTop: '1px solid rgba(201,168,76,0.15)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: Math.random() * 3 + 1 + 'px',
            height: Math.random() * 3 + 1 + 'px',
            background: '#c9a84c',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            opacity: 0.15,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Gold Glow Top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: '600px',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)',
          boxShadow: '0 0 30px rgba(201,168,76,0.3)',
        }}
      />

      {/* Main Footer */}
      <motion.div
        ref={footerRef}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Brand Column */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Link to="/">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-2 mb-6"
              >
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 0px rgba(201,168,76,0)',
                      '0 0 15px rgba(201,168,76,0.6)',
                      '0 0 0px rgba(201,168,76,0)',
                    ],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #c9a84c, #f0c060)' }}
                >
                  <FiZap size={20} color="#080808" />
                </motion.div>
                <span
                  className="text-3xl gold-gradient"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px' }}
                >
                  VELTROX
                </span>
              </motion.div>
            </Link>

            <p
              className="text-sm leading-relaxed mb-8 max-w-xs"
              style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', lineHeight: 1.8 }}
            >
              The world's most premium tech gadget destination.
              Engineered for those who demand excellence and
              refuse to settle for anything less.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-8">
              {[
                { icon: <FiMail size={14} />, text: 'support@veltrox.com' },
                { icon: <FiPhone size={14} />, text: '+1 (800) VELTROX' },
                { icon: <FiMapPin size={14} />, text: 'San Francisco, CA 94105' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3"
                >
                  <span style={{ color: '#c9a84c' }}>{item.icon}</span>
                  <span
                    className="text-sm"
                    style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                  >
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((social, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
                  whileHover={{
                    scale: 1.2,
                    background: 'linear-gradient(135deg, #c9a84c, #f0c060)',
                    color: '#080808',
                    boxShadow: '0 0 20px rgba(201,168,76,0.4)',
                  }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    background: 'rgba(201,168,76,0.1)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    color: '#c9a84c',
                  }}
                  title={social.label}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links], colIndex) => (
            <motion.div key={category} variants={itemVariants}>
              <h3
                className="text-lg mb-6"
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  letterSpacing: '3px',
                  color: '#ffffff',
                }}
              >
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + colIndex * 0.1 + i * 0.05 }}
                  >
                    <Link to={link.path}>
                      <motion.div
                        whileHover={{ x: 6, color: '#c9a84c' }}
                        className="flex items-center gap-2 group"
                        style={{ color: '#555555', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}
                      >
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          whileHover={{ opacity: 1, width: '12px' }}
                          transition={{ duration: 0.2 }}
                          style={{ color: '#c9a84c', overflow: 'hidden', display: 'inline-block' }}
                        >
                          <FiArrowRight size={12} />
                        </motion.span>
                        {link.label}
                      </motion.div>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          variants={itemVariants}
          whileHover={{ borderColor: 'rgba(201,168,76,0.4)' }}
          className="mt-16 p-8 rounded-2xl relative overflow-hidden"
          style={{
            background: 'rgba(201,168,76,0.05)',
            border: '1px solid rgba(201,168,76,0.15)',
            transition: 'border-color 0.3s ease',
          }}
        >
          {/* Shimmer */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              background: [
                'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.05) 50%, transparent 100%)',
              ],
              x: ['-100%', '100%'],
            }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          />

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div>
              <h3
                className="text-2xl mb-2"
                style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '3px', color: '#ffffff' }}
              >
                JOIN THE <span className="gold-gradient">VELTROX</span> ELITE
              </h3>
              <p
                className="text-sm"
                style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
              >
                Get exclusive deals, early access & tech news delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 rounded-lg text-sm outline-none"
                style={{
                  background: 'rgba(201,168,76,0.05)',
                  border: '1px solid rgba(201,168,76,0.3)',
                  color: '#ffffff',
                  fontFamily: 'Syne, sans-serif',
                }}
                onFocus={e => e.target.style.borderColor = '#c9a84c'}
                onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.3)'}
              />
              <motion.button
                whileHover={{
                  boxShadow: '0 0 25px rgba(201,168,76,0.4)',
                  scale: 1.05,
                }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold px-6 py-3 rounded-lg text-sm whitespace-nowrap"
              >
                SUBSCRIBE
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
        className="px-6 py-6"
        style={{ borderTop: '1px solid rgba(201,168,76,0.1)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-sm"
            style={{ color: '#555555', fontFamily: 'Syne, sans-serif' }}
          >
            © {currentYear} VELTROX. All rights reserved. Power the Future.
          </p>

          {/* Animated Status */}
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{
                scale: [1, 1.4, 1],
                opacity: [1, 0.5, 1],
                boxShadow: [
                  '0 0 0px rgba(34,197,94,0)',
                  '0 0 8px rgba(34,197,94,0.8)',
                  '0 0 0px rgba(34,197,94,0)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full"
              style={{ background: '#22c55e' }}
            />
            <span
              className="text-xs"
              style={{ color: '#555555', fontFamily: 'Syne, sans-serif' }}
            >
              All systems operational
            </span>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;