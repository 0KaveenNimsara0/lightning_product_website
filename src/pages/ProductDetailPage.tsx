import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowUpRight, Check, Shield, Truck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useBag } from '../context/BagContext';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addItem } = useBag();

  const product = PRODUCTS.find(p => p.slug === slug);
  if (!product) {
    return <Navigate to="/404" replace />;
  }

  const [selectedFinishIndex, setSelectedFinishIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'dimensions'>('details');

  const selectedFinish = product.finishes[selectedFinishIndex];

  // When finish changes, if that finish has an image in gallery, preview it
  const handleFinishChange = (idx: number) => {
    setSelectedFinishIndex(idx);
    const finishImg = product.finishes[idx].image;
    const galleryIdx = product.gallery.indexOf(finishImg);
    if (galleryIdx !== -1) {
      setSelectedImageIndex(galleryIdx);
    }
  };

  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#101110] pt-28 pb-24 px-6 lg:px-12 text-[#F3EDE2]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#7A7771]">
          <Link to="/" className="hover:text-[#F3EDE2] transition-colors">NOCTRA</Link>
          <span>/</span>
          <Link to="/collection" className="hover:text-[#F3EDE2] transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-[#DDBA87]">{product.name}</span>
        </div>

        {/* Top Product Hero: Gallery + Sticky Selection Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: GALLERY (7 COLS) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Primary Main Image Frame */}
            <div className="relative aspect-square w-full bg-[#161816] border border-[rgba(243,237,226,0.08)] flex items-center justify-center p-8 overflow-hidden group">
              {/* Radial ambient glow */}
              <div
                className="absolute inset-0 glow-radial-amber blur-2xl opacity-60 pointer-events-none"
                aria-hidden="true"
              />

              <motion.img
                key={selectedImageIndex}
                initial={{ opacity: 0.5, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={product.gallery[selectedImageIndex] || selectedFinish.image}
                alt={`${product.name} view ${selectedImageIndex + 1}`}
                className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] z-10"
              />

              <div className="absolute top-4 left-4 z-20 text-[10px] font-mono tracking-widest text-[#7A7771] uppercase bg-[#101110]/80 px-2 py-1 border border-[rgba(243,237,226,0.08)]">
                Figure {selectedImageIndex + 1} of {product.gallery.length}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-5 gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`aspect-square bg-[#161816] border p-2 flex items-center justify-center overflow-hidden transition-all duration-200 ${
                    selectedImageIndex === idx
                      ? 'border-[#DDBA87] ring-1 ring-[#DDBA87]/30'
                      : 'border-[rgba(243,237,226,0.08)] opacity-60 hover:opacity-100 hover:border-[rgba(243,237,226,0.2)]'
                  }`}
                  aria-label={`Select image ${idx + 1}`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: SPECIFICATION & PURCHASE (5 COLS) */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div className="space-y-3 pb-6 border-b border-[rgba(243,237,226,0.08)]">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#DDBA87]">
                {product.category} • Hand-Finished Edition
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-light text-[#F3EDE2] tracking-tight">
                {product.name}
              </h1>
              <p className="text-xs text-[#B7B3AB] font-light leading-relaxed">
                {product.tagline}
              </p>
              <div className="pt-2 font-mono text-2xl text-[#F3EDE2]">
                ${product.price.toLocaleString()} <span className="text-xs text-[#7A7771]">USD</span>
              </div>
            </div>

            {/* Material Finish Picker */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs tracking-wider">
                <span className="text-[#7A7771] font-mono uppercase">Material Finish:</span>
                <span className="text-[#DDBA87] font-medium">{selectedFinish.name}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {product.finishes.map((finish, idx) => {
                  const isSelected = selectedFinishIndex === idx;
                  return (
                    <button
                      key={finish.id}
                      onClick={() => handleFinishChange(idx)}
                      className={`p-3 text-left border transition-all duration-200 flex flex-col justify-between space-y-2 ${
                        isSelected
                          ? 'border-[#DDBA87] bg-[#DDBA87]/10'
                          : 'border-[rgba(243,237,226,0.1)] hover:border-[rgba(243,237,226,0.25)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="w-4 h-4 rounded-full border border-black/40"
                          style={{ backgroundColor: finish.colorCode }}
                        />
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#DDBA87]" />}
                      </div>
                      <span className="text-[11px] font-light leading-tight text-[#F3EDE2]">
                        {finish.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-[#7A7771] italic">
                {selectedFinish.material}
              </p>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="space-y-4 pt-4 border-t border-[rgba(243,237,226,0.08)]">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-[rgba(243,237,226,0.15)] bg-[#161816]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-[#B7B3AB] hover:text-[#DDBA87] transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-mono text-sm text-[#F3EDE2]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-[#B7B3AB] hover:text-[#DDBA87] transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => addItem(product, selectedFinish, quantity)}
                  className="flex-1 py-3.5 px-6 bg-[#DDBA87] text-[#101110] font-display text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#F3EDE2] transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>Add To Bag</span>
                  <span>—</span>
                  <span className="font-mono">${(product.price * quantity).toLocaleString()}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-[11px] font-mono text-[#7A7771] pt-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-[#DDBA87]" /> Lifetime Casting Guarantee
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-[#DDBA87]" /> White-Glove Crated Transit
                </div>
              </div>
            </div>

            {/* Tabs for Detailed Specs */}
            <div className="pt-6 border-t border-[rgba(243,237,226,0.08)] space-y-4">
              <div className="flex border-b border-[rgba(243,237,226,0.08)] text-xs uppercase tracking-[0.16em]">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-2.5 mr-6 border-b-2 transition-colors ${
                    activeTab === 'details'
                      ? 'border-[#DDBA87] text-[#F3EDE2]'
                      : 'border-transparent text-[#7A7771] hover:text-[#B7B3AB]'
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-2.5 mr-6 border-b-2 transition-colors ${
                    activeTab === 'specs'
                      ? 'border-[#DDBA87] text-[#F3EDE2]'
                      : 'border-transparent text-[#7A7771] hover:text-[#B7B3AB]'
                  }`}
                >
                  Optics & Tech
                </button>
                <button
                  onClick={() => setActiveTab('dimensions')}
                  className={`pb-2.5 border-b-2 transition-colors ${
                    activeTab === 'dimensions'
                      ? 'border-[#DDBA87] text-[#F3EDE2]'
                      : 'border-transparent text-[#7A7771] hover:text-[#B7B3AB]'
                  }`}
                >
                  Dimensions
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'details' && (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3 text-xs text-[#B7B3AB] font-light leading-relaxed"
                  >
                    <p>{product.description}</p>
                    <p className="border-l-2 border-[#DDBA87]/50 pl-3 text-[#F3EDE2] italic">
                      {product.editorialNote}
                    </p>
                    <div className="pt-2">
                      <span className="font-mono text-[10px] text-[#7A7771] uppercase block mb-1">
                        Composed Materials:
                      </span>
                      <ul className="list-disc list-inside space-y-1 text-[#F3EDE2]">
                        {product.materials.map(m => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'specs' && (
                  <motion.div
                    key="specs"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 divide-y divide-[rgba(243,237,226,0.06)] text-xs"
                  >
                    <div className="py-2 flex justify-between">
                      <span className="text-[#7A7771]">Illumination</span>
                      <span className="text-[#F3EDE2] text-right">{product.specifications.illumination}</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-[#7A7771]">Color Temperature</span>
                      <span className="text-[#DDBA87] text-right font-mono">{product.specifications.colorTemp}</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-[#7A7771]">Dimming Protocol</span>
                      <span className="text-[#F3EDE2] text-right">{product.specifications.dimming}</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-[#7A7771]">Voltage Input</span>
                      <span className="text-[#F3EDE2] text-right">{product.specifications.voltage}</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-[#7A7771]">Compliance</span>
                      <span className="text-[#F3EDE2] text-right">{product.specifications.certification}</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'dimensions' && (
                  <motion.div
                    key="dimensions"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 divide-y divide-[rgba(243,237,226,0.06)] text-xs"
                  >
                    <div className="py-2 flex justify-between">
                      <span className="text-[#7A7771]">Overall Height</span>
                      <span className="text-[#F3EDE2] font-mono">{product.dimensions.height}</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-[#7A7771]">Footprint Width</span>
                      <span className="text-[#F3EDE2] font-mono">{product.dimensions.width}</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-[#7A7771]">Depth</span>
                      <span className="text-[#F3EDE2] font-mono">{product.dimensions.depth}</span>
                    </div>
                    <div className="py-2 flex justify-between">
                      <span className="text-[#7A7771]">Net Mass</span>
                      <span className="text-[#F3EDE2] font-mono">{product.dimensions.weight}</span>
                    </div>
                    {product.dimensions.cordLength && (
                      <div className="py-2 flex justify-between">
                        <span className="text-[#7A7771]">Cable Length</span>
                        <span className="text-[#F3EDE2] font-mono">{product.dimensions.cordLength}</span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

        {/* Related Sculptural Works */}
        <div className="pt-20 border-t border-[rgba(243,237,226,0.08)] space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-2xl font-light text-[#F3EDE2]">
              Parallel Works in Bronze
            </h3>
            <Link
              to="/collection"
              className="text-xs uppercase tracking-[0.2em] text-[#DDBA87] hover:underline"
            >
              All Editions
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProducts.map(rel => (
              <div
                key={rel.id}
                className="bg-[#161816] border border-[rgba(243,237,226,0.08)] p-6 flex flex-col sm:flex-row gap-6 items-center group hover:border-[#DDBA87]/30 transition-colors"
              >
                <div className="w-32 h-32 bg-[#101110] p-3 shrink-0 flex items-center justify-center">
                  <img
                    src={rel.gallery[0]}
                    alt={rel.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="space-y-2 flex-1">
                  <span className="text-[10px] font-mono text-[#7A7771] uppercase tracking-widest">
                    {rel.category}
                  </span>
                  <h4 className="font-display text-lg text-[#F3EDE2]">{rel.name}</h4>
                  <p className="text-xs text-[#B7B3AB] line-clamp-1">{rel.tagline}</p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono text-xs text-[#F3EDE2]">
                      ${rel.price.toLocaleString()} USD
                    </span>
                    <Link
                      to={`/product/${rel.slug}`}
                      className="text-xs uppercase tracking-wider text-[#DDBA87] hover:underline flex items-center gap-1"
                    >
                      Inspect <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
