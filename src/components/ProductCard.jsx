import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const tiltX = ((y - centerY) / centerY) * 8;
    const tiltY = ((centerX - x) / centerX) * 8;
    setTilt({ x: tiltX, y: tiltY });
    setGlowPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: hovered ? 1.03 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        borderRadius: '12px',
        position: 'relative',
        border: hovered
          ? '1px solid rgba(201,168,76,0.6)'
          : '1px solid rgba(201,168,76,0.15)',
        boxShadow: hovered
          ? '0 0 30px rgba(201,168,76,0.2)'
          : 'none',
        overflow: 'hidden',
        background: '#111111',
      }}
    >
      {/* Glow Trail */}
      {hovered && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 1,
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, rgba(201,168,76,0.12), transparent 60%)`,
            transition: 'background 0.1s ease',
          }}
        />
      )}

      <Link to={`/product/${product.id}`}>
        {/* Image Container */}
        <div
          className="relative overflow-hidden"
          style={{ height: '240px', background: '#161616' }}
        >
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: hovered ? 1.08 : 1 }}
            transition={{ duration: 0.5 }}
          />

          {/* Overlay */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center gap-3"
            style={{ background: 'rgba(8,8,8,0.6)', backdropFilter: 'blur(4px)' }}
          >
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: added
                  ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                  : 'linear-gradient(135deg, #c9a84c, #f0c060)',
                color: '#080808',
                boxShadow: '0 0 20px rgba(201,168,76,0.4)',
              }}
            >
              <FiShoppingCart size={18} />
            </motion.button>

            <Link to={`/product/${product.id}`}>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#ffffff',
                }}
              >
                <FiEye size={18} />
              </motion.button>
            </Link>
          </motion.div>

          {/* Badge */}
          {product.badge && (
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs"
              style={{
                background: 'linear-gradient(135deg, #c9a84c, #f0c060)',
                color: '#080808',
                fontFamily: 'Bebas Neue, sans-serif',
                letterSpacing: '1px',
              }}
            >
              {product.badge}
            </motion.div>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <div
              className="absolute top-3 right-3 px-2 py-1 rounded text-xs"
              style={{
                background: 'rgba(239,68,68,0.9)',
                color: '#ffffff',
                fontFamily: 'Bebas Neue, sans-serif',
              }}
            >
              -{discount}%
            </div>
          )}

          {/* Out of Stock */}
          {!product.inStock && (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'rgba(8,8,8,0.7)' }}
            >
              <span
                className="text-lg tracking-[3px]"
                style={{ color: '#555555', fontFamily: 'Bebas Neue, sans-serif' }}
              >
                OUT OF STOCK
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5" style={{ position: 'relative', zIndex: 2 }}>
          {/* Category */}
          <p
            className="text-xs tracking-[2px] mb-2"
            style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif' }}
          >
            {product.category}
          </p>

          {/* Name */}
          <h3
            className="text-base font-semibold mb-3 line-clamp-1"
            style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              <FiStar size={12} fill="#c9a84c" style={{ color: '#c9a84c' }} />
              <span
                className="text-xs"
                style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif' }}
              >
                {product.rating}
              </span>
            </div>
            <span className="text-xs" style={{ color: '#555555' }}>
              ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="text-xl gold-gradient"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                ${product.price}
              </span>
              <span className="text-sm line-through" style={{ color: '#555555' }}>
                ${product.originalPrice}
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="text-xs px-3 py-2 rounded-lg"
              style={{
                background: added ? 'rgba(34,197,94,0.15)' : 'rgba(201,168,76,0.1)',
                border: added
                  ? '1px solid rgba(34,197,94,0.4)'
                  : '1px solid rgba(201,168,76,0.3)',
                color: added ? '#22c55e' : '#c9a84c',
                fontFamily: 'Bebas Neue, sans-serif',
                letterSpacing: '1px',
              }}
            >
              {added ? 'ADDED ✓' : 'ADD TO CART'}
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;