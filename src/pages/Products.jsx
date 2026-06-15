import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiFilter, FiGrid, FiList } from 'react-icons/fi';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

gsap.registerPlugin(ScrollTrigger);

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const headerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );
  }, []);

  const filtered = products
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{ background: '#080808', minHeight: '100vh', paddingTop: '100px' }}
    >
      {/* Header */}
      <div ref={headerRef} className="px-6 pb-12 max-w-7xl mx-auto">
        <p
          className="text-xs tracking-[6px] mb-4"
          style={{ color: '#c9a84c', fontFamily: 'Syne, sans-serif' }}
        >
          OUR COLLECTION
        </p>
        <h1
          className="text-6xl md:text-8xl mb-6"
          style={{ fontFamily: 'Bebas Neue, sans-serif', letterSpacing: '4px', color: '#ffffff' }}
        >
          ALL <span className="gold-gradient">PRODUCTS</span>
        </h1>
        <p style={{ color: '#a0a0a0', fontFamily: 'Syne, sans-serif' }}>
          {filtered.length} products found
        </p>
      </div>

      {/* Filters Bar */}
      <div
        className="sticky top-[72px] z-50 px-6 py-4 mb-12"
        style={{
          background: 'rgba(8,8,8,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(201,168,76,0.15)',
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">

          {/* Search */}
          <div
            className="relative flex-1 max-w-md"
          >
            <FiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2"
              style={{ color: '#c9a84c' }}
              size={18}
            />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg text-sm outline-none"
              style={{
                background: 'rgba(201,168,76,0.05)',
                border: '1px solid rgba(201,168,76,0.2)',
                color: '#ffffff',
                fontFamily: 'Syne, sans-serif',
              }}
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat)}
                className="px-4 py-2 rounded-lg text-xs tracking-[1px]"
                style={{
                  background: selectedCategory === cat
                    ? 'linear-gradient(135deg, #c9a84c, #f0c060)'
                    : 'rgba(201,168,76,0.05)',
                  color: selectedCategory === cat ? '#080808' : '#a0a0a0',
                  border: selectedCategory === cat
                    ? 'none'
                    : '1px solid rgba(201,168,76,0.2)',
                  fontFamily: 'Bebas Neue, sans-serif',
                  letterSpacing: '2px',
                }}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Sort + View */}
          <div className="flex items-center gap-3">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-4 py-3 rounded-lg text-xs outline-none"
              style={{
                background: 'rgba(201,168,76,0.05)',
                border: '1px solid rgba(201,168,76,0.2)',
                color: '#a0a0a0',
                fontFamily: 'Syne, sans-serif',
              }}
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

            <div
              className="flex rounded-lg overflow-hidden"
              style={{ border: '1px solid rgba(201,168,76,0.2)' }}
            >
              <button
                onClick={() => setViewMode('grid')}
                className="p-3"
                style={{
                  background: viewMode === 'grid'
                    ? 'rgba(201,168,76,0.2)'
                    : 'transparent',
                  color: viewMode === 'grid' ? '#c9a84c' : '#555555',
                }}
              >
                <FiGrid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className="p-3"
                style={{
                  background: viewMode === 'list'
                    ? 'rgba(201,168,76,0.2)'
                    : 'transparent',
                  color: viewMode === 'list' ? '#c9a84c' : '#555555',
                }}
              >
                <FiList size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-6 pb-24 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-32 gap-4"
            >
              <p
                className="text-4xl"
                style={{ fontFamily: 'Bebas Neue, sans-serif', color: '#333333', letterSpacing: '4px' }}
              >
                NO PRODUCTS FOUND
              </p>
              <p style={{ color: '#555555', fontFamily: 'Syne, sans-serif' }}>
                Try a different search or category
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`${selectedCategory}-${sortBy}-${viewMode}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'flex flex-col gap-4'
              }
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Products;