import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiShoppingCart, FiArrowLeft, FiStar,
  FiCheck, FiTruck, FiShield, FiZap
} from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import ProductIntro from '../components/ProductIntro';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('features');
  const [showIntro, setShowIntro] = useState(false);
  const [introPlayed, setIntroPlayed] = useState(false);

  const product = products.find(p => p.id === parseInt(id));
  const related = products.filter(p => p.id !== product?.id && p.category === product?.category).slice(0, 4);

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedImage(0);
    setQuantity(1);
    setShowIntro(true);
    setIntroPlayed(false);
  }, [id]);

  if (!product) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: '#080808' }}
      >
        <p
          className="text-4xl gold-gradient"
          style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px' }}
        >
          PRODUCT NOT FOUND
        </p>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <>
      {showIntro && !introPlayed && product && (
        <ProductIntro
          product={product}
          onComplete={() => {
            setShowIntro(false);
            setIntroPlayed(true);
          }}
        />
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introPlayed ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        exit={{ opacity: 0 }}
        style={{ background: '#080808', minHeight: '100vh', paddingTop: '100px' }}
      >
        <div className="max-w-7xl mx-auto px-6 pb-24">

          {/* Back Button */}
          <Link to="/products">
            <motion.div
              whileHover={{ x: -5 }}
              className="inline-flex items-center gap-2 mb-12"
              style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}
            >
              <FiArrowLeft size={18} />
              BACK TO PRODUCTS
            </motion.div>
          </Link>

          {/* Main Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">

            {/* Images */}
            <div className="space-y-4">
              <motion.div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  height: '500px',
                  background: '#111111',
                  border: '1px solid rgba(201,168,76,0.2)',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    src={product.images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </AnimatePresence>

                {product.badge && (
                  <div
                    className="absolute top-4 left-4 px-4 py-2 rounded-full text-sm"
                    style={{
                      background: 'linear-gradient(135deg, #c9a84c, #f0c060)',
                      color: '#080808',
                      fontFamily: 'Bebas Neue, sans-serif',
                      letterSpacing: '2px',
                    }}
                  >
                    {product.badge}
                  </div>
                )}

                {discount > 0 && (
                  <div
                    className="absolute top-4 right-4 px-3 py-2 rounded text-sm"
                    style={{
                      background: 'rgba(239,68,68,0.9)',
                      color: '#ffffff',
                      fontFamily: 'Bebas Neue, sans-serif',
                    }}
                  >
                    -{discount}% OFF
                  </div>
                )}
              </motion.div>

              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedImage(i)}
                    className="rounded-xl overflow-hidden flex-1"
                    style={{
                      height: '100px',
                      border: selectedImage === i
                        ? '2px solid #c9a84c'
                        : '1px solid rgba(201,168,76,0.2)',
                      boxShadow: selectedImage === i
                        ? '0 0 20px rgba(201,168,76,0.3)'
                        : 'none',
                    }}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-center">
              <p
                className="text-xs tracking-[4px] mb-4"
                style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif' }}
              >
                {product.category}
              </p>

              <h1
                className="text-4xl md:text-6xl mb-6"
                style={{
                  fontFamily: 'Bebas Neue, sans-serif',
                  letterSpacing: '3px',
                  color: '#ffffff',
                  lineHeight: 1.1,
                }}
              >
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      size={16}
                      fill={i < Math.floor(product.rating) ? '#c9a84c' : 'transparent'}
                      style={{ color: '#c9a84c' }}
                    />
                  ))}
                </div>
                <span style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                  {product.rating}
                </span>
                <span style={{ color: '#555555', fontFamily: 'Syne, sans-serif', fontSize: '14px' }}>
                  ({product.reviews} reviews)
                </span>
              </div>

              <div className="flex items-end gap-4 mb-8">
                <span
                  className="text-5xl gold-gradient"
                  style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                >
                  ${product.price}
                </span>
                <span className="text-xl line-through mb-1" style={{ color: '#555555' }}>
                  ${product.originalPrice}
                </span>
                <span
                  className="text-sm mb-1 px-2 py-1 rounded"
                  style={{
                    background: 'rgba(239,68,68,0.15)',
                    color: '#ef4444',
                    fontFamily: 'Syne, sans-serif',
                  }}
                >
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </div>

              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif', lineHeight: 1.8 }}
              >
                {product.description}
              </p>

              <div className="flex items-center gap-2 mb-8">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: product.inStock ? '#22c55e' : '#ef4444' }}
                />
                <span
                  className="text-sm"
                  style={{
                    color: product.inStock ? '#22c55e' : '#ef4444',
                    fontFamily: 'Syne, sans-serif',
                  }}
                >
                  {product.inStock ? 'In Stock — Ready to Ship' : 'Out of Stock'}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <span
                  className="text-sm tracking-[2px]"
                  style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                >
                  QTY
                </span>
                <div
                  className="flex items-center gap-4 px-4 py-2 rounded-lg"
                  style={{ border: '1px solid rgba(201,168,76,0.3)' }}
                >
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    style={{ color: '#c9a84c', fontSize: '20px' }}
                  >
                    −
                  </button>
                  <span
                    className="text-xl w-8 text-center"
                    style={{ color: '#ffffff', fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    style={{ color: '#c9a84c', fontSize: '20px' }}
                  >
                    +
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ boxShadow: '0 0 40px rgba(201,168,76,0.5)', scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full py-5 rounded-xl text-xl flex items-center justify-center gap-3 mb-6"
                style={{
                  background: !product.inStock
                    ? '#222222'
                    : added
                    ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                    : 'linear-gradient(135deg, #c9a84c, #f0c060)',
                  color: !product.inStock ? '#555555' : '#080808',
                  fontFamily: 'Bebas Neue, sans-serif',
                  letterSpacing: '3px',
                  cursor: !product.inStock ? 'not-allowed' : 'pointer',
                }}
              >
                {added ? (
                  <><FiCheck size={22} /> ADDED TO CART!</>
                ) : (
                  <><FiShoppingCart size={22} /> ADD TO CART</>
                )}
              </motion.button>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: <FiTruck size={16} />, label: 'Free Shipping' },
                  { icon: <FiShield size={16} />, label: '2yr Warranty' },
                  { icon: <FiZap size={16} />, label: 'Fast Delivery' },
                ].map((perk, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center gap-2 p-3 rounded-lg text-center"
                    style={{
                      background: 'rgba(201,168,76,0.05)',
                      border: '1px solid rgba(201,168,76,0.15)',
                    }}
                  >
                    <span style={{ color: '#c9a84c' }}>{perk.icon}</span>
                    <span
                      className="text-xs"
                      style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                    >
                      {perk.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mb-24">
            <div
              className="flex gap-0 mb-8 rounded-xl overflow-hidden"
              style={{ border: '1px solid rgba(201,168,76,0.2)', width: 'fit-content' }}
            >
              {['features', 'specs'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="px-8 py-3 text-sm tracking-[2px]"
                  style={{
                    background: activeTab === tab
                      ? 'linear-gradient(135deg, #c9a84c, #f0c060)'
                      : 'transparent',
                    color: activeTab === tab ? '#080808' : '#a0a0a0',
                    fontFamily: 'Bebas Neue, sans-serif',
                    letterSpacing: '2px',
                  }}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'features' && (
                <motion.div
                  key="features"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {product.features.map((feature, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-4 p-4 rounded-xl glass-card"
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(201,168,76,0.15)' }}
                      >
                        <FiCheck size={16} style={{ color: '#c9a84c' }} />
                      </div>
                      <span
                        className="text-sm"
                        style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif' }}
                      >
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'specs' && (
                <motion.div
                  key="specs"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="glass-card rounded-xl overflow-hidden"
                >
                  {[
                    { label: 'Category', value: product.category },
                    { label: 'Rating', value: `${product.rating} / 5.0` },
                    { label: 'Reviews', value: `${product.reviews} verified reviews` },
                    { label: 'Availability', value: product.inStock ? 'In Stock' : 'Out of Stock' },
                    { label: 'Warranty', value: '2 Years International' },
                    { label: 'Shipping', value: 'Free Express Worldwide' },
                  ].map((spec, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center px-6 py-4"
                      style={{
                        borderBottom: i < 5 ? '1px solid rgba(201,168,76,0.1)' : 'none',
                        background: i % 2 === 0 ? 'rgba(201,168,76,0.03)' : 'transparent',
                      }}
                    >
                      <span
                        className="text-sm"
                        style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}
                      >
                        {spec.label}
                      </span>
                      <span
                        className="text-sm"
                        style={{ color: '#ffffff', fontFamily: 'Syne, sans-serif', fontWeight: 600 }}
                      >
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div>
              <h2
                className="text-4xl md:text-6xl mb-12"
                style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px', color: '#ffffff' }}
              >
                RELATED <span className="gold-gradient">PRODUCTS</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
};

export default ProductDetail;