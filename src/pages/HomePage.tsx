import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { PRODUCTS, BRAND_STORY } from '../data/products';
import { useBag } from '../context/BagContext';
import { getAssetUrl } from '../lib/utils';
import { Reveal } from '../components/Reveal';

export const HomePage: React.FC = () => {
  const { addItem } = useBag();
  const heroProduct = PRODUCTS[0]; // KORA Table Lamp
  const [selectedFinishIndex, setSelectedFinishIndex] = useState(0);
  const [activeCallout, setActiveCallout] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedFinish = heroProduct.finishes[selectedFinishIndex];

  return (
    <div className="relative w-full overflow-hidden bg-[#101110]">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION (THE DEFINING ART DIRECTED COMPOSITION)                  */}
      {/* ========================================================================= */}
      <section className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-between pt-24 pb-12 px-6 lg:px-12 border-b border-[rgba(243,237,226,0.08)] overflow-hidden">
        
        {/* Subtle Warm Radial Glow centered behind the lamp */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] lg:w-[1000px] lg:h-[1000px] pointer-events-none rounded-full glow-radial-amber blur-2xl z-0 opacity-70"
          aria-hidden="true"
        />

        {/* --- DESKTOP HERO STACKING SYSTEM --- */}
        {/* LAYER 1: OVERSIZED WARM HEADLINE FRAGMENTS (BEHIND THE LAMP) */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none z-10 select-none overflow-hidden">
          {/* Top fragment: "Light, made" */}
          <div className="absolute top-[16%] left-[4%] font-display text-[8.5vw] leading-[0.9] font-light tracking-tight text-[#DDBA87]/30 whitespace-nowrap">
            Light, made
          </div>
          {/* Lower fragment: "personal." - elevated well above bottom controls and Explore Lamp button */}
          <div className="absolute bottom-[24%] right-[4%] font-display text-[8.5vw] leading-[0.9] font-light tracking-tight text-[#DDBA87]/30 whitespace-nowrap text-right">
            personal.
          </div>
        </div>

        {/* LAYER 2: ASYMMETRICAL EDITORIAL COPY (LOWER ON THE SAME LEFT SIDE) */}
        <div className="hidden lg:flex absolute top-[52%] left-8 -translate-y-1/2 z-25 max-w-[280px] flex-col space-y-3 bg-[#101110]/50 backdrop-blur-[3px] p-3 border-l border-[#DDBA87]/30">
          <div className="flex items-center space-x-2 text-[10px] font-mono tracking-[0.25em] text-[#DDBA87] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DDBA87] animate-pulse" />
            <span>Nº 01 / Monolith Series</span>
          </div>
          <p className="text-xs text-[#B7B3AB] leading-relaxed font-light">
            Sculptural presence forged in bronze and volcanic stone. Designed to illuminate quiet contemplative rituals without visual glare.
          </p>
          <div className="text-[11px] text-[#7A7771] font-mono pt-1">
            Origin: Studio Foundry, Kyoto & Oslo
          </div>
        </div>

        {/* LAYER 3: DOMINANT PRODUCT IMAGE IN THE CENTER */}
        <div className="relative z-20 flex-1 flex items-center justify-center my-4 lg:my-0">
          <div className="relative w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[500px] aspect-square flex items-center justify-center">
            {/* Grounding Shadow */}
            <div
              className="absolute bottom-4 w-[75%] h-14 bg-black/90 blur-2xl rounded-full -z-10"
              aria-hidden="true"
            />

            {/* Central Isolated Lamp Image with clean mask blending */}
            <motion.img
              key={selectedFinish.id}
              initial={{ opacity: 0.5, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              src={selectedFinish.image}
              alt={`${heroProduct.name} in ${selectedFinish.name}`}
              className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] select-none pointer-events-none"
            />

            {/* LAYER 4: TWO RESTRAINED PRODUCT CALLOUT ANNOTATIONS (DESKTOP) */}
            {heroProduct.callouts?.map((callout) => (
              <div
                key={callout.id}
                style={{ top: callout.top, left: callout.left }}
                className="hidden lg:block absolute z-30 transform -translate-x-1/2 -translate-y-1/2 group"
              >
                <button
                  onClick={() =>
                    setActiveCallout(activeCallout === callout.id ? null : callout.id)
                  }
                  className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#1B1D1B]/95 border border-[#DDBA87] text-[#DDBA87] hover:scale-110 transition-transform shadow-lg cursor-pointer"
                  aria-label={`View detail: ${callout.label}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DDBA87]" />
                  <span className="absolute inset-0 rounded-full animate-ping bg-[#DDBA87]/30 pointer-events-none" />
                </button>

                {/* Callout popover */}
                <div
                  className={`absolute left-8 top-1/2 -translate-y-1/2 w-64 p-3.5 bg-[#1B1D1B]/95 backdrop-blur-md border border-[rgba(243,237,226,0.12)] text-left shadow-2xl transition-all duration-300 pointer-events-none z-40 ${
                    activeCallout === callout.id
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-2'
                  }`}
                >
                  <p className="text-[10px] uppercase font-mono tracking-widest text-[#DDBA87] mb-1">
                    {callout.label}
                  </p>
                  <p className="text-xs text-[#F3EDE2] font-light leading-snug">
                    {callout.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE RECOMPOSED HEADLINE (READABLE ABOVE PRODUCT) */}
        <div className="lg:hidden text-center z-20 mb-4">
          <div className="inline-block text-[10px] font-mono tracking-[0.25em] text-[#DDBA87] uppercase mb-2">
            Nº 01 / Monolith Series
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-light text-[#F3EDE2] leading-[1.05] tracking-tight">
            Light, made <br />
            <span className="text-[#DDBA87] italic font-serif-brand">personal.</span>
          </h1>
        </div>

        {/* LAYER 5: CONTROLS & LOWER-RIGHT EXPLORE ACTION */}
        <div className="relative z-30 flex flex-col lg:flex-row items-center justify-between gap-6 pt-4 border-t border-[rgba(243,237,226,0.06)]">
          {/* Finish Selectors */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#7A7771] font-mono">
              Material Finish:
            </span>
            <div className="flex items-center gap-3">
              {heroProduct.finishes.map((finish, idx) => {
                const isSelected = selectedFinishIndex === idx;
                return (
                  <button
                    key={finish.id}
                    onClick={() => setSelectedFinishIndex(idx)}
                    className={`group flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs tracking-wider transition-all duration-200 ${
                      isSelected
                        ? 'border-[#DDBA87] bg-[#DDBA87]/10 text-[#F3EDE2]'
                        : 'border-[rgba(243,237,226,0.1)] text-[#B7B3AB] hover:border-[rgba(243,237,226,0.25)]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/40"
                      style={{ backgroundColor: finish.colorCode }}
                    />
                    <span className="hidden sm:inline font-light">{finish.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lower Right: Price & Prominent Circular Explore Action */}
          <div className="flex items-center space-x-6">
            <div className="text-right">
              <span className="block text-[10px] uppercase font-mono tracking-widest text-[#7A7771]">
                Edition Price
              </span>
              <span className="font-mono text-base text-[#F3EDE2]">
                ${heroProduct.price.toLocaleString()} USD
              </span>
            </div>

            {/* Circular CTA Button */}
            <Link
              to={`/product/${heroProduct.slug}`}
              className="group relative flex items-center justify-center w-24 h-24 lg:w-28 lg:h-28 rounded-full border border-[#DDBA87] bg-[#161816]/90 text-[#F3EDE2] hover:bg-[#DDBA87] hover:text-[#101110] transition-all duration-300 shadow-xl"
              aria-label="Explore KORA table lamp"
            >
              <div className="flex flex-col items-center justify-center text-center p-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold leading-tight">
                  Explore
                </span>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] font-semibold leading-tight">
                  Lamp
                </span>
                <ArrowUpRight className="w-4 h-4 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>

            {/* Quick add action */}
            <button
              onClick={() => addItem(heroProduct, selectedFinish, 1)}
              className="hidden sm:flex items-center gap-2 px-5 py-3 border border-[rgba(243,237,226,0.15)] bg-[#1B1D1B] hover:border-[#DDBA87] text-xs uppercase tracking-[0.18em] transition-colors"
            >
              Add Edition
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CONCISE BRAND STATEMENT (GENEROUS SPACING & REFINED RESTRAINT)          */}
      {/* ========================================================================= */}
      <section id="manifesto" className="py-28 lg:py-36 px-6 max-w-5xl mx-auto text-center">
        <Reveal direction="up" distance={30}>
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#DDBA87] block mb-6">
            Architectural Philosophy
          </span>
          <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-light text-[#F3EDE2] leading-relaxed tracking-tight">
            "{BRAND_STORY.manifesto}"
          </blockquote>
          <div className="mt-8 flex items-center justify-center space-x-4 text-xs font-mono text-[#7A7771] uppercase tracking-widest">
            <span>Kyoto Studio</span>
            <span>•</span>
            <span>Cast by Hand</span>
            <span>•</span>
            <span>2400K Ambient Comfort</span>
          </div>
        </Reveal>
      </section>

      {/* ========================================================================= */}
      {/* 3. EDITORIAL COLLECTION OF LIGHTING (VARIED IMAGE SCALES)                */}
      {/* ========================================================================= */}
      <section className="py-24 px-6 lg:px-12 border-t border-[rgba(243,237,226,0.08)] bg-[#121412]">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(243,237,226,0.08)]">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#DDBA87]">
                Curated Series
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-light text-[#F3EDE2] mt-2">
                Sculptural Editions
              </h2>
            </div>
            <Link
              to="/collection"
              className="text-xs uppercase tracking-[0.2em] text-[#DDBA87] hover:underline flex items-center gap-1.5"
            >
              View Full Index [{PRODUCTS.length}] <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Varied scale composition: MONOLITH is wide, LUNA is compact, SOLIS is tall */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* ITEM 1: MONOLITH PENDANT (Spans 7 cols - wide architectural format) */}
            <div className="lg:col-span-7 bg-[#161816] border border-[rgba(243,237,226,0.08)] p-8 lg:p-12 flex flex-col justify-between group hover:border-[#DDBA87]/40 transition-colors">
              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-[#7A7771] uppercase">
                  Pendant / Monolith Nº 02
                </span>
                <h3 className="font-display text-2xl font-light text-[#F3EDE2]">
                  {PRODUCTS[1].name}
                </h3>
                <p className="text-xs text-[#B7B3AB] max-w-md font-light leading-relaxed">
                  {PRODUCTS[1].tagline}
                </p>
              </div>

              {/* Dominant Wide Image */}
              <div className="py-8 overflow-hidden">
                <img
                  src={PRODUCTS[1].gallery[0]}
                  alt={PRODUCTS[1].name}
                  className="w-full h-72 object-cover rounded-sm group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-[rgba(243,237,226,0.06)]">
                <span className="font-mono text-sm text-[#F3EDE2]">
                  ${PRODUCTS[1].price.toLocaleString()} USD
                </span>
                <Link
                  to={`/product/${PRODUCTS[1].slug}`}
                  className="text-xs uppercase tracking-[0.18em] text-[#DDBA87] flex items-center gap-1 hover:underline"
                >
                  View Details <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* ITEM 2: LUNA SCONCE (Spans 5 cols - intimate square format) */}
            <div className="lg:col-span-5 bg-[#161816] border border-[rgba(243,237,226,0.08)] p-8 lg:p-12 flex flex-col justify-between group hover:border-[#DDBA87]/40 transition-colors">
              <div className="space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-[#7A7771] uppercase">
                  Wall Fixture / Series Nº 03
                </span>
                <h3 className="font-display text-2xl font-light text-[#F3EDE2]">
                  {PRODUCTS[2].name}
                </h3>
                <p className="text-xs text-[#B7B3AB] font-light leading-relaxed">
                  {PRODUCTS[2].tagline}
                </p>
              </div>

              <div className="py-8 flex items-center justify-center">
                <img
                  src={PRODUCTS[2].gallery[0]}
                  alt={PRODUCTS[2].name}
                  className="w-64 h-64 object-contain group-hover:scale-[1.03] transition-transform duration-700"
                />
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-[rgba(243,237,226,0.06)]">
                <span className="font-mono text-sm text-[#F3EDE2]">
                  ${PRODUCTS[2].price.toLocaleString()} USD
                </span>
                <Link
                  to={`/product/${PRODUCTS[2].slug}`}
                  className="text-xs uppercase tracking-[0.18em] text-[#DDBA87] flex items-center gap-1 hover:underline"
                >
                  View Details <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. CRAFTSMANSHIP & MATERIAL HONESTY SECTION                              */}
      {/* ========================================================================= */}
      <section id="craftsmanship" className="py-28 px-6 lg:px-12 border-t border-[rgba(243,237,226,0.08)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Large detail macro image */}
          <Reveal direction="left" distance={40} className="lg:col-span-7">
            <div className="relative group overflow-hidden border border-[rgba(243,237,226,0.08)]">
              <img
                src={getAssetUrl('images/craftsmanship-detail.jpg')}
                alt="Artisanal cast bronze texture and hand-chiseled brass seam"
                className="w-full h-[480px] lg:h-[580px] object-cover filter contrast-[1.05] brightness-95 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute bottom-4 left-4 p-3 bg-[#101110]/85 backdrop-blur-sm border border-[rgba(243,237,226,0.1)] text-[10px] font-mono tracking-widest text-[#B7B3AB] uppercase">
                Macro Study: Hand-chiseled seam 0.4mm tolerance
              </div>
            </div>
          </Reveal>

          {/* Construction Notes & Technical Specs */}
          <Reveal direction="right" distance={40} className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#DDBA87]">
                Materiality & Honor
              </span>
              <h2 className="font-display text-3xl lg:text-4xl font-light text-[#F3EDE2] leading-tight">
                {BRAND_STORY.craftsmanship.heading}
              </h2>
            </div>

            <p className="text-sm text-[#B7B3AB] font-light leading-relaxed">
              {BRAND_STORY.craftsmanship.description}
            </p>

            {/* Grid of craftsmanship statistics */}
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[rgba(243,237,226,0.08)]">
              {BRAND_STORY.craftsmanship.stats.map(stat => (
                <div key={stat.label} className="space-y-1">
                  <span className="font-display text-2xl lg:text-3xl font-light text-[#DDBA87]">
                    {stat.value}
                  </span>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#7A7771]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/collection"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#F3EDE2] hover:text-[#DDBA87] transition-colors group"
              >
                <span>Inspect All Editions</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ATMOSPHERIC ROOM PHOTOGRAPH (CONTEXTUAL ARCHITECTURE)                  */}
      {/* ========================================================================= */}
      <section id="spaces" className="relative py-24 px-6 lg:px-12 border-t border-[rgba(243,237,226,0.08)] bg-[#101110]">
        <div className="max-w-7xl mx-auto space-y-6">
          <Reveal direction="up" distance={20}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#DDBA87]">
                  Atmospheric Context
                </span>
                <h2 className="font-display text-3xl font-light text-[#F3EDE2] mt-1">
                  Quietude at Dusk
                </h2>
              </div>
              <span className="text-xs font-mono text-[#7A7771] uppercase tracking-wider">
                Private Residence, Hakone
              </span>
            </div>
          </Reveal>

          <Reveal direction="up" distance={30} delay={0.1}>
            <div className="relative w-full h-[500px] lg:h-[650px] overflow-hidden border border-[rgba(243,237,226,0.08)] group">
              <img
                src={getAssetUrl('images/living-space-dusk.jpg')}
                alt="NOCTRA KORA lamp in quiet architectural dusk interior"
                className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-1000"
              />
              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101110]/80 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-8 left-8 right-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-light text-[#F3EDE2]">
                <p className="max-w-md bg-[#101110]/75 backdrop-blur-md p-4 border border-[rgba(243,237,226,0.08)]">
                  "Light is not merely illumination; it is the boundary between chaos and contemplative stillness."
                </p>
                <Link
                  to="/product/kora-table-lamp"
                  className="self-start sm:self-auto px-5 py-3 bg-[#1B1D1B]/90 backdrop-blur-md border border-[#DDBA87] text-[#DDBA87] hover:bg-[#DDBA87] hover:text-[#101110] transition-colors uppercase tracking-[0.2em] text-[11px]"
                >
                  Discover KORA
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. COMPACT FAQ ACCORDION                                                 */}
      {/* ========================================================================= */}
      <section className="py-24 px-6 lg:px-12 border-t border-[rgba(243,237,226,0.08)] bg-[#141614]">
        <div className="max-w-3xl mx-auto space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#DDBA87]">
              Inquiries & Specifics
            </span>
            <h2 className="font-display text-3xl font-light text-[#F3EDE2]">
              Frequently Addressed
            </h2>
          </div>

          <div className="divide-y divide-[rgba(243,237,226,0.08)] border-y border-[rgba(243,237,226,0.08)]">
            {BRAND_STORY.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between text-left text-sm lg:text-base font-light text-[#F3EDE2] hover:text-[#DDBA87] transition-colors focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="ml-4 font-mono text-[#DDBA87] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-4 text-xs lg:text-sm text-[#B7B3AB] font-light leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
};
