import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiTrash2, FiPlus, FiMinus,
  FiShoppingBag, FiArrowLeft, FiArrowRight
} from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalPrice,
    totalItems,
  } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ background: '#080808', minHeight: '100vh', paddingTop: '100px' }}
    >
      <div className="max-w-7xl mx-auto px-6 pb-24">

        {/* Header */}
        <div className="mb-12">
          <p
            className="text-xs tracking-[6px] mb-4"
            style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif' }}
          >
            YOUR SELECTION
          </p>
          <h1
            className="text-6xl md:text-8xl"
            style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px', color: '#ffffff' }}
          >
            YOUR <span className="gold-gradient">CART</span>
          </h1>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-32 gap-6"
          >
            <FiShoppingBag size={80} style={{ color: '#222222' }} />
            <p
              className="text-4xl"
              style={{ fontFamily: 'Bebas Neue, sans-serif', color: '#333333', letterSpacing: '4px' }}
            >
              YOUR CART IS EMPTY
            </p>
            <p style={{ color: '#555555', fontFamily: 'Syne, sans-serif' }}>
              Looks like you haven't added anything yet
            </p>
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(201,168,76,0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold px-10 py-4 rounded-lg text-lg mt-4"
              >
                EXPLORE PRODUCTS
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Clear Cart */}
              <div className="flex justify-between items-center mb-6">
                <span
                  className="text-sm"
                  style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                >
                  {totalItems} item{totalItems > 1 ? 's' : ''} in cart
                </span>
                <button
                  onClick={clearCart}
                  className="text-sm flex items-center gap-2 hover:text-red-400 transition-colors"
                  style={{ color: '#555555', fontFamily: 'Syne, sans-serif' }}
                >
                  <FiTrash2 size={14} />
                  Clear All
                </button>
              </div>

              <AnimatePresence>
                {cartItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30, height: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex gap-6 p-6 rounded-2xl glass-card"
                    style={{ border: '1px solid rgba(201,168,76,0.15)' }}
                  >
                    {/* Image */}
                    <Link to={`/product/${item.id}`}>
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        src={item.image}
                        alt={item.name}
                        className="w-28 h-28 object-cover rounded-xl flex-shrink-0"
                        style={{ border: '1px solid rgba(201,168,76,0.2)' }}
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <p
                          className="text-xs tracking-[2px] mb-1"
                          style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif' }}
                        >
                          {item.category}
                        </p>
                        <Link to={`/product/${item.id}`}>
                          <h3
                            className="text-lg font-semibold hover:text-yellow-400 transition-colors"
                            style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}
                          >
                            {item.name}
                          </h3>
                        </Link>
                      </div>

                      <div className="flex items-center justify-between flex-wrap gap-4">
                        {/* Quantity */}
                        <div
                          className="flex items-center gap-3 px-4 py-2 rounded-lg"
                          style={{ border: '1px solid rgba(201,168,76,0.3)' }}
                        >
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            style={{ color: '#c9a84c' }}
                          >
                            <FiMinus size={14} />
                          </button>
                          <span
                            className="text-lg w-8 text-center"
                            style={{ color: '#ffffff', fontFamily: 'Bebas Neue, sans-serif' }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            style={{ color: '#c9a84c' }}
                          >
                            <FiPlus size={14} />
                          </button>
                        </div>

                        {/* Price */}
                        <span
                          className="text-2xl gold-gradient"
                          style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                        >
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>

                        {/* Remove */}
                        <motion.button
                          whileHover={{ scale: 1.1, color: '#ef4444' }}
                          onClick={() => removeFromCart(item.id)}
                          style={{ color: '#555555' }}
                        >
                          <FiTrash2 size={18} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Continue Shopping */}
              <Link to="/products">
                <motion.div
                  whileHover={{ x: -5 }}
                  className="inline-flex items-center gap-2 mt-6"
                  style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}
                >
                  <FiArrowLeft size={16} />
                  CONTINUE SHOPPING
                </motion.div>
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-8 rounded-2xl glass-card sticky top-28"
                style={{ border: '1px solid rgba(201,168,76,0.2)' }}
              >
                <h2
                  className="text-3xl mb-8"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '3px', color: '#ffffff' }}
                >
                  ORDER <span className="gold-gradient">SUMMARY</span>
                </h2>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between">
                    <span style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                      Subtotal ({totalItems} items)
                    </span>
                    <span style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                      Shipping
                    </span>
                    <span style={{ color: '#22c55e', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                      FREE
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                      Tax (8%)
                    </span>
                    <span style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                      ${(totalPrice * 0.08).toFixed(2)}
                    </span>
                  </div>

                  <div
                    className="h-[1px] my-4"
                    style={{ background: 'rgba(201,168,76,0.2)' }}
                  />

                  <div className="flex justify-between items-end">
                    <span
                      className="text-lg tracking-[2px]"
                      style={{ color: '#ffffff', fontFamily: 'Bebas Neue, sans-serif' }}
                    >
                      TOTAL
                    </span>
                    <span
                      className="text-4xl gold-gradient"
                      style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                    >
                      ${(totalPrice * 1.08).toFixed(2)}
                    </span>
                  </div>
                </div>

                <Link to="/checkout">
                  <motion.button
                    whileHover={{ boxShadow: '0 0 40px rgba(201,168,76,0.5)', scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-gold w-full py-5 rounded-xl text-xl flex items-center justify-center gap-3"
                  >
                    CHECKOUT <FiArrowRight size={20} />
                  </motion.button>
                </Link>

                {/* Trust Badges */}
                <div className="flex justify-center gap-6 mt-6">
                  {['SSL Secure', '2yr Warranty', 'Free Returns'].map((badge, i) => (
                    <span
                      key={i}
                      className="text-xs text-center"
                      style={{ color: '#555555', fontFamily: 'Syne, sans-serif' }}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Cart;