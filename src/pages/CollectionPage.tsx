import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowUpDown } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useBag } from '../context/BagContext';

type CategoryFilter = 'all' | 'Table Lamps' | 'Floor Lamps' | 'Pendants' | 'Wall Sconces';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

export const CollectionPage: React.FC = () => {
  const { addItem } = useBag();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [selectedSort, setSelectedSort] = useState<SortOption>('featured');

  const categories: { label: string; value: CategoryFilter }[] = [
    { label: 'All Objects', value: 'all' },
    { label: 'Table Lamps', value: 'Table Lamps' },
    { label: 'Floor Lamps', value: 'Floor Lamps' },
    { label: 'Pendants', value: 'Pendants' },
    { label: 'Wall Sconces', value: 'Wall Sconces' },
  ];

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedSort === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [selectedCategory, selectedSort]);

  return (
    <div className="min-h-screen bg-[#101110] pt-28 pb-24 px-6 lg:px-12 text-[#F3EDE2]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Title & Intro */}
        <div className="border-b border-[rgba(243,237,226,0.08)] pb-10 space-y-4">
          <div className="text-xs font-mono uppercase tracking-[0.3em] text-[#DDBA87]">
            NOCTRA Catalog Nº 01
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light text-[#F3EDE2] tracking-tight">
              Curated Luminaires
            </h1>
            <p className="text-xs lg:text-sm text-[#B7B3AB] max-w-md font-light leading-relaxed">
              Monolithic bronze castings, chiseled volcanic basalt, and hand-tuned 2400K illumination. Each luminaire is engineered for quiet domestic sanctuaries.
            </p>
          </div>
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-4 border-b border-[rgba(243,237,226,0.06)]">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {categories.map(cat => {
              const isSelected = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`text-xs uppercase tracking-[0.16em] px-3.5 py-1.5 border transition-all duration-200 ${
                    isSelected
                      ? 'border-[#DDBA87] bg-[#DDBA87]/10 text-[#F3EDE2]'
                      : 'border-[rgba(243,237,226,0.1)] text-[#7A7771] hover:text-[#B7B3AB] hover:border-[rgba(243,237,226,0.2)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center space-x-3 text-xs tracking-wider text-[#B7B3AB]">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#DDBA87]" />
            <span className="font-mono text-[11px] uppercase text-[#7A7771]">Sort by:</span>
            <select
              value={selectedSort}
              onChange={e => setSelectedSort(e.target.value as SortOption)}
              className="bg-[#161816] text-[#F3EDE2] border border-[rgba(243,237,226,0.15)] px-3 py-1 text-xs focus:outline-none focus:border-[#DDBA87]"
            >
              <option value="featured">Featured Editions</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Object Name (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center space-y-4 border border-[rgba(243,237,226,0.08)] bg-[#161816]">
            <p className="text-sm font-light text-[#B7B3AB]">
              No luminaires found matching the specified criteria.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedSort('featured');
              }}
              className="text-xs uppercase tracking-[0.2em] text-[#DDBA87] hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12">
            <AnimatePresence>
              {filteredProducts.map((product) => {
                const primaryFinish = product.finishes[0];
                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="group bg-[#161816] border border-[rgba(243,237,226,0.08)] hover:border-[#DDBA87]/40 transition-all duration-300 flex flex-col justify-between p-8"
                  >
                  {/* Top Bar: Category & Finishes Available */}
                  <div className="flex items-center justify-between pb-6 border-b border-[rgba(243,237,226,0.05)]">
                    <span className="text-[10px] font-mono tracking-widest text-[#7A7771] uppercase">
                      {product.category}
                    </span>
                    <span className="text-[10px] font-mono tracking-widest text-[#DDBA87] uppercase">
                      {product.finishes.length} {product.finishes.length === 1 ? 'Finish' : 'Finishes'}
                    </span>
                  </div>

                  {/* Product Image Stage */}
                  <Link
                    to={`/product/${product.slug}`}
                    className="relative my-6 block aspect-square overflow-hidden bg-[#101110] flex items-center justify-center p-6 cursor-pointer"
                  >
                    <img
                      src={primaryFinish.image}
                      alt={product.name}
                      className="w-full h-full object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-[#DDBA87]/0 group-hover:bg-[#DDBA87]/5 transition-colors pointer-events-none" />
                  </Link>

                  {/* Info & Bottom Bar */}
                  <div className="space-y-4 pt-4 border-t border-[rgba(243,237,226,0.05)]">
                    <div className="flex items-baseline justify-between">
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-display text-xl font-light text-[#F3EDE2] group-hover:text-[#DDBA87] transition-colors"
                      >
                        {product.name}
                      </Link>
                      <span className="font-mono text-sm text-[#F3EDE2]">
                        ${product.price.toLocaleString()} USD
                      </span>
                    </div>

                    <p className="text-xs text-[#B7B3AB] font-light leading-relaxed line-clamp-2">
                      {product.tagline}
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center space-x-2">
                        {product.finishes.map(f => (
                          <span
                            key={f.id}
                            title={f.name}
                            className="w-2.5 h-2.5 rounded-full border border-black/40"
                            style={{ backgroundColor: f.colorCode }}
                          />
                        ))}
                      </div>

                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => addItem(product, primaryFinish, 1)}
                          className="text-[11px] font-mono uppercase tracking-wider px-3 py-1.5 border border-[rgba(243,237,226,0.12)] hover:border-[#DDBA87] text-[#B7B3AB] hover:text-[#F3EDE2] transition-colors"
                        >
                          + Quick Add
                        </button>
                        <Link
                          to={`/product/${product.slug}`}
                          className="text-xs uppercase tracking-[0.16em] text-[#DDBA87] hover:underline flex items-center gap-1"
                        >
                          Details <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
        )}
      </div>
    </div>
  );
};
