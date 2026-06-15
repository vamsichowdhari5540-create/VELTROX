import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiTrash2, FiPlus, FiMinus, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    totalPrice,
    totalItems,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-[99990]"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed top-0 right-0 h-full w-full md:w-[420px] z-[99991] flex flex-col"
            style={{
              background: '#111111',
              borderLeft: '1px solid rgba(201,168,76,0.2)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between p-6"
              style={{ borderBottom: '1px solid rgba(201,168,76,0.15)' }}
            >
              <div className="flex items-center gap-3">
                <FiShoppingBag style={{ color: '#c9a84c' }} size={22} />
                <h2
                  className="text-2xl gold-gradient"
                  style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px' }}
                >
                  YOUR CART
                </h2>
                {totalItems > 0 && (
                  <span
                    className="text-xs px-2 py-1 rounded"
                    style={{
                      background: 'rgba(201,168,76,0.15)',
                      color: '#c9a84c',
                      fontFamily: 'Syne, sans-serif',
                    }}
                  >
                    {totalItems} items
                  </span>
                )}
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                style={{ color: '#a0a0a0' }}
                className="hover:text-white transition-colors"
              >
                <FiX size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full gap-4"
                >
                  <FiShoppingBag size={64} style={{ color: '#333333' }} />
                  <p
                    className="text-xl"
                    style={{ color: '#555555', fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '3px' }}
                  >
                    YOUR CART IS EMPTY
                  </p>
                  <Link to="/products" onClick={() => setIsCartOpen(false)}>
                    <button className="btn-gold px-6 py-2 rounded text-sm">
                      EXPLORE PRODUCTS
                    </button>
                  </Link>
                </motion.div>
              ) : (
                cartItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex gap-4 p-4 rounded-lg glass-card"
                  >
                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                      style={{ border: '1px solid rgba(201,168,76,0.2)' }}
                    />

                    {/* Details */}
                    <div className="flex-1">
                      <p
                        className="text-sm font-semibold mb-1"
                        style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}
                      >
                        {item.name}
                      </p>
                      <p
                        className="text-xs mb-3"
                        style={{ color: '#c9a84c' }}
                      >
                        ${item.price.toFixed(2)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div
                          className="flex items-center gap-2 rounded-lg px-2 py-1"
                          style={{ background: 'rgba(201,168,76,0.1)' }}
                        >
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            style={{ color: '#c9a84c' }}
                          >
                            <FiMinus size={14} />
                          </button>
                          <span
                            className="text-sm w-6 text-center"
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

                        <button
                          onClick={() => removeFromCart(item.id)}
                          style={{ color: '#555555' }}
                          className="hover:text-red-500 transition-colors"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div
                className="p-6 space-y-4"
                style={{ borderTop: '1px solid rgba(201,168,76,0.15)' }}
              >
                <div className="flex justify-between items-center">
                  <span
                    className="text-sm tracking-[2px]"
                    style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                  >
                    SUBTOTAL
                  </span>
                  <span
                    className="text-2xl gold-gradient"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="block"
                >
                  <motion.button
                    whileHover={{ boxShadow: '0 0 30px rgba(201,168,76,0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-gold w-full py-4 rounded-lg text-lg"
                  >
                    CHECKOUT
                  </motion.button>
                </Link>

                <Link
                  to="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="block text-center"
                >
                  <span
                    className="text-sm tracking-[2px] hover:text-white transition-colors"
                    style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                  >
                    VIEW FULL CART
                  </span>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;