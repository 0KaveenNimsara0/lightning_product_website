import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';
import { useBag } from '../context/BagContext';

export const Navbar: React.FC = () => {
  const { totalItems, openBag } = useBag();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Collection', path: '/collection' },
    { label: 'Craftsmanship', path: '/#craftsmanship' },
    { label: 'Space', path: '/#spaces' },
    { label: 'Philosophy', path: '/#manifesto' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#101110]/80 backdrop-blur-md border-b border-[rgba(243,237,226,0.08)] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Wordmark & Brand Emblem */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DDBA87]"
          aria-label="NOCTRA Homepage"
        >
          {/* Custom Sculptural Brand Icon */}
          <div className="w-8 h-8 rounded-sm bg-[#161816] border border-[#DDBA87]/30 flex items-center justify-center group-hover:border-[#DDBA87] transition-colors relative overflow-hidden">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DDBA87] shadow-[0_0_10px_#DDBA87] group-hover:scale-110 transition-transform" />
            <span className="absolute bottom-0 w-3 h-1 bg-[#7A7771]" />
          </div>
          <div className="flex flex-col items-start">
            <span className="font-display tracking-[0.25em] text-xl font-bold text-[#F3EDE2] group-hover:text-[#DDBA87] transition-colors uppercase">
              NOCTRA
            </span>
            <span className="text-[9px] tracking-[0.35em] text-[#7A7771] uppercase -mt-1 font-mono">
              Sculptural Light
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-10 text-xs tracking-[0.18em] uppercase text-[#B7B3AB]">
          {navLinks.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.label}
                to={link.path}
                className={`transition-colors duration-200 hover:text-[#F3EDE2] focus:outline-none focus-visible:text-[#DDBA87] ${
                  isActive ? 'text-[#F3EDE2] border-b border-[#DDBA87] pb-0.5' : ''
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-6">
          <Link
            to="/collection"
            className="hidden lg:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#DDBA87] hover:underline"
          >
            Explore Objects <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          {/* Bag button */}
          <button
            onClick={openBag}
            className="relative flex items-center gap-2 p-2 text-[#F3EDE2] hover:text-[#DDBA87] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DDBA87] rounded-sm"
            aria-label={`Shopping bag, ${totalItems} items`}
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            <span className="font-mono text-xs text-[#DDBA87]">
              [{totalItems}]
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#F3EDE2] hover:text-[#DDBA87] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DDBA87]"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#101110] border-b border-[rgba(243,237,226,0.12)] px-6 py-8 flex flex-col space-y-6 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map(link => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg uppercase tracking-[0.2em] text-[#B7B3AB] hover:text-[#F3EDE2]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/collection"
            onClick={() => setMobileMenuOpen(false)}
            className="pt-4 border-t border-[rgba(243,237,226,0.08)] text-sm tracking-[0.2em] uppercase text-[#DDBA87] flex items-center justify-between"
          >
            Browse Full Collection <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
};
