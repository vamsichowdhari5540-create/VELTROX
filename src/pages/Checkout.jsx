import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiArrowLeft, FiCheck, FiLock,
  FiCreditCard, FiTruck, FiPackage
} from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const steps = ['Shipping', 'Payment', 'Confirm'];

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', address: '', city: '',
    state: '', zip: '', country: '',
  });

  const [payment, setPayment] = useState({
    cardNumber: '', cardName: '',
    expiry: '', cvv: '',
  });

  const handleShippingChange = (e) => {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => navigate('/'), 4000);
  };

  const tax = totalPrice * 0.08;
  const total = totalPrice + tax;

  const inputStyle = {
    background: 'rgba(201,168,76,0.05)',
    border: '1px solid rgba(201,168,76,0.2)',
    color: '#ffffff',
    fontFamily: 'Syne, sans-serif',
    fontSize: '14px',
    outline: 'none',
    borderRadius: '10px',
    padding: '14px 16px',
    width: '100%',
    transition: 'border-color 0.3s ease',
  };

  const labelStyle = {
    color: '#a0a0a0',
    fontFamily: 'Syne, sans-serif',
    fontSize: '12px',
    letterSpacing: '2px',
    marginBottom: '8px',
    display: 'block',
  };

  if (orderPlaced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{ background: '#080808' }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.8 }}
          className="w-24 h-24 rounded-full flex items-center justify-center mb-8"
          style={{ background: 'linear-gradient(135deg, #c9a84c, #f0c060)' }}
        >
          <FiCheck size={48} color="#080808" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-6xl md:text-8xl text-center mb-4"
          style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px', color: '#ffffff' }}
        >
          ORDER <span className="gold-gradient">CONFIRMED!</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mb-4"
          style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '16px' }}
        >
          Thank you for shopping with VELTROX.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{ color: '#555555', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}
        >
          Redirecting you home in a moment...
        </motion.p>

        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: Math.random() * 6 + 2 + 'px',
              height: Math.random() * 6 + 2 + 'px',
              background: '#c9a84c',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: 0.4,
            }}
            animate={{ y: [0, -50, 0], opacity: [0.4, 0.9, 0.4] }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>
    );
  }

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
          <Link to="/cart">
            <motion.div
              whileHover={{ x: -5 }}
              className="inline-flex items-center gap-2 mb-6"
              style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}
            >
              <FiArrowLeft size={16} /> BACK TO CART
            </motion.div>
          </Link>
          <h1
            className="text-6xl md:text-8xl"
            style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px', color: '#ffffff' }}
          >
            CHECK<span className="gold-gradient">OUT</span>
          </h1>
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-0 mb-16 max-w-md">
          {steps.map((step, i) => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{
                    background: i <= currentStep
                      ? 'linear-gradient(135deg, #c9a84c, #f0c060)'
                      : 'rgba(201,168,76,0.1)',
                    borderColor: i <= currentStep
                      ? '#c9a84c'
                      : 'rgba(201,168,76,0.2)',
                  }}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ border: '1px solid' }}
                >
                  {i < currentStep ? (
                    <FiCheck size={16} color="#080808" />
                  ) : (
                    <span
                      style={{
                        fontFamily: 'Bebas Neue, sans-serif',
                        color: i <= currentStep ? '#080808' : '#555555',
                      }}
                    >
                      {i + 1}
                    </span>
                  )}
                </motion.div>
                <span
                  className="text-xs mt-2 tracking-[1px]"
                  style={{
                    color: i <= currentStep ? '#c9a84c' : '#555555',
                    fontFamily: 'Syne, sans-serif',
                  }}
                >
                  {step}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className="flex-1 h-[1px] mb-5"
                  style={{
                    background: i < currentStep
                      ? '#c9a84c'
                      : 'rgba(201,168,76,0.2)',
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">

              {/* Step 1 — Shipping */}
              {currentStep === 0 && (
                <motion.div
                  key="shipping"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-8">
                    <FiTruck style={{ color: '#c9a84c' }} size={24} />
                    <h2
                      className="text-3xl"
                      style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '3px', color: '#ffffff' }}
                    >
                      SHIPPING INFO
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { label: 'FIRST NAME', name: 'firstName', placeholder: 'John' },
                      { label: 'LAST NAME', name: 'lastName', placeholder: 'Doe' },
                      { label: 'EMAIL', name: 'email', placeholder: 'john@example.com', full: true },
                      { label: 'PHONE', name: 'phone', placeholder: '+1 234 567 8900' },
                      { label: 'ADDRESS', name: 'address', placeholder: '123 Tech Street', full: true },
                      { label: 'CITY', name: 'city', placeholder: 'New York' },
                      { label: 'STATE', name: 'state', placeholder: 'NY' },
                      { label: 'ZIP CODE', name: 'zip', placeholder: '10001' },
                      { label: 'COUNTRY', name: 'country', placeholder: 'United States', full: true },
                    ].map((field) => (
                      <div key={field.name} className={field.full ? 'md:col-span-2' : ''}>
                        <label style={labelStyle}>{field.label}</label>
                        <input
                          type="text"
                          name={field.name}
                          placeholder={field.placeholder}
                          value={shipping[field.name]}
                          onChange={handleShippingChange}
                          style={inputStyle}
                          onFocus={e => e.target.style.borderColor = '#c9a84c'}
                          onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.2)'}
                        />
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ boxShadow: '0 0 30px rgba(201,168,76,0.4)', scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep(1)}
                    className="btn-gold w-full py-5 rounded-xl text-xl mt-8"
                  >
                    CONTINUE TO PAYMENT
                  </motion.button>
                </motion.div>
              )}

              {/* Step 2 — Payment */}
              {currentStep === 1 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-8">
                    <FiCreditCard style={{ color: '#c9a84c' }} size={24} />
                    <h2
                      className="text-3xl"
                      style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '3px', color: '#ffffff' }}
                    >
                      PAYMENT INFO
                    </h2>
                  </div>

                  <div
                    className="flex items-center gap-2 p-4 rounded-xl mb-8"
                    style={{
                      background: 'rgba(34,197,94,0.05)',
                      border: '1px solid rgba(34,197,94,0.2)',
                    }}
                  >
                    <FiLock size={16} style={{ color: '#22c55e' }} />
                    <span
                      className="text-sm"
                      style={{ color: '#22c55e', fontFamily: 'Syne, sans-serif' }}
                    >
                      256-bit SSL encrypted — Your payment is secure
                    </span>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label style={labelStyle}>CARD NUMBER</label>
                      <input
                        type="text"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={payment.cardNumber}
                        onChange={handlePaymentChange}
                        style={inputStyle}
                        maxLength={19}
                        onFocus={e => e.target.style.borderColor = '#c9a84c'}
                        onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.2)'}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>CARDHOLDER NAME</label>
                      <input
                        type="text"
                        name="cardName"
                        placeholder="JOHN DOE"
                        value={payment.cardName}
                        onChange={handlePaymentChange}
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = '#c9a84c'}
                        onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.2)'}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label style={labelStyle}>EXPIRY DATE</label>
                        <input
                          type="text"
                          name="expiry"
                          placeholder="MM/YY"
                          value={payment.expiry}
                          onChange={handlePaymentChange}
                          style={inputStyle}
                          maxLength={5}
                          onFocus={e => e.target.style.borderColor = '#c9a84c'}
                          onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.2)'}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>CVV</label>
                        <input
                          type="text"
                          name="cvv"
                          placeholder="123"
                          value={payment.cvv}
                          onChange={handlePaymentChange}
                          style={inputStyle}
                          maxLength={4}
                          onFocus={e => e.target.style.borderColor = '#c9a84c'}
                          onBlur={e => e.target.style.borderColor = 'rgba(201,168,76,0.2)'}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCurrentStep(0)}
                      className="flex-1 py-5 rounded-xl text-lg"
                      style={{
                        border: '1px solid rgba(201,168,76,0.3)',
                        color: '#c9a84c',
                        fontFamily: 'Bebas Neue, sans-serif',
                        letterSpacing: '2px',
                        background: 'transparent',
                      }}
                    >
                      BACK
                    </motion.button>
                    <motion.button
                      whileHover={{ boxShadow: '0 0 30px rgba(201,168,76,0.4)', scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCurrentStep(2)}
                      className="btn-gold flex-1 py-5 rounded-xl text-lg"
                    >
                      REVIEW ORDER
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* Step 3 — Confirm */}
              {currentStep === 2 && (
                <motion.div
                  key="confirm"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-8">
                    <FiPackage style={{ color: '#c9a84c' }} size={24} />
                    <h2
                      className="text-3xl"
                      style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '3px', color: '#ffffff' }}
                    >
                      REVIEW ORDER
                    </h2>
                  </div>

                  {/* Order Items */}
                  <div
                    className="rounded-xl overflow-hidden mb-6"
                    style={{ border: '1px solid rgba(201,168,76,0.2)' }}
                  >
                    {cartItems.map((item, i) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 p-4"
                        style={{
                          borderBottom: i < cartItems.length - 1
                            ? '1px solid rgba(201,168,76,0.1)'
                            : 'none',
                          background: i % 2 === 0
                            ? 'rgba(201,168,76,0.02)'
                            : 'transparent',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                          style={{ border: '1px solid rgba(201,168,76,0.2)' }}
                        />
                        <div className="flex-1">
                          <p
                            className="text-sm font-semibold"
                            style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}
                          >
                            {item.name}
                          </p>
                          <p
                            className="text-xs mt-1"
                            style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                          >
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <span
                          className="text-lg gold-gradient"
                          style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                        >
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Shipping Summary */}
                  <div
                    className="p-6 rounded-xl mb-6 glass-card"
                    style={{ border: '1px solid rgba(201,168,76,0.15)' }}
                  >
                    <p
                      className="text-sm tracking-[2px] mb-3"
                      style={{ color: '#c9a84c', fontFamily: 'Bebas Neue, sans-serif' }}
                    >
                      SHIPPING TO
                    </p>
                    <p style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                      {shipping.firstName} {shipping.lastName}
                    </p>
                    <p style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                      {shipping.address}, {shipping.city}, {shipping.state} {shipping.zip}
                    </p>
                    <p style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                      {shipping.country}
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 py-5 rounded-xl text-lg"
                      style={{
                        border: '1px solid rgba(201,168,76,0.3)',
                        color: '#c9a84c',
                        fontFamily: 'Bebas Neue, sans-serif',
                        letterSpacing: '2px',
                        background: 'transparent',
                      }}
                    >
                      BACK
                    </motion.button>
                    <motion.button
                      whileHover={{ boxShadow: '0 0 40px rgba(201,168,76,0.6)', scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handlePlaceOrder}
                      className="btn-gold flex-1 py-5 rounded-xl text-lg flex items-center justify-center gap-2"
                    >
                      <FiLock size={18} /> PLACE ORDER
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-2xl glass-card sticky top-28"
              style={{ border: '1px solid rgba(201,168,76,0.2)' }}
            >
              <h2
                className="text-2xl mb-6"
                style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '3px', color: '#ffffff' }}
              >
                ORDER <span className="gold-gradient">TOTAL</span>
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '13px' }}>
                    Subtotal
                  </span>
                  <span style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif', fontSize: '13px' }}>
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '13px' }}>
                    Shipping
                  </span>
                  <span style={{ color: '#22c55e', fontFamily: 'Syne, sans-serif', fontSize: '13px' }}>
                    FREE
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '13px' }}>
                    Tax (8%)
                  </span>
                  <span style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif', fontSize: '13px' }}>
                    ${tax.toFixed(2)}
                  </span>
                </div>
                <div
                  className="h-[1px]"
                  style={{ background: 'rgba(201,168,76,0.2)' }}
                />
                <div className="flex justify-between items-end pt-2">
                  <span
                    className="text-lg"
                    style={{ fontFamily: 'Bebas Neue, sans-serif', color: '#ffffff', letterSpacing: '2px' }}
                  >
                    TOTAL
                  </span>
                  <span
                    className="text-3xl gold-gradient"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Cart Items Mini */}
              <div className="space-y-3">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover"
                      style={{ border: '1px solid rgba(201,168,76,0.2)' }}
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-xs truncate"
                        style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}
                      >
                        {item.name}
                      </p>
                      <p className="text-xs" style={{ color: '#c9a84c' }}>
                        x{item.quantity}
                      </p>
                    </div>
                    <span
                      className="text-sm"
                      style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                    >
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Checkout;