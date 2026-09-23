import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#101110] border-t border-[rgba(243,237,226,0.08)] pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-[rgba(243,237,226,0.08)]">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-sm bg-[#161816] border border-[#DDBA87]/30 flex items-center justify-center relative overflow-hidden">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DDBA87] shadow-[0_0_10px_#DDBA87]" />
                <span className="absolute bottom-0 w-3 h-1 bg-[#7A7771]" />
              </div>
              <span className="font-display tracking-[0.25em] text-2xl font-bold text-[#F3EDE2] uppercase">
                NOCTRA
              </span>
            </div>
            <p className="text-sm text-[#B7B3AB] max-w-sm font-light leading-relaxed">
              Sculptural illumination engineered for quiet, architecturally considered spaces. Hand-finished bronze, cold patinas, and 2400K celestial warmth.
            </p>
            <div className="pt-2">
              <span className="inline-block text-[11px] font-mono tracking-widest uppercase px-2.5 py-1 bg-[#1B1D1B] text-[#DDBA87] border border-[rgba(243,237,226,0.08)]">
                Studio Edition 2026
              </span>
            </div>
          </div>

          {/* Nav links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#F3EDE2] font-semibold">
              Exploration
            </h4>
            <ul className="space-y-2.5 text-xs uppercase tracking-[0.15em] text-[#B7B3AB]">
              <li>
                <Link to="/collection" className="hover:text-[#DDBA87] transition-colors">
                  All Lighting
                </Link>
              </li>
              <li>
                <Link to="/product/kora-table-lamp" className="hover:text-[#DDBA87] transition-colors">
                  KORA Table Lamp
                </Link>
              </li>
              <li>
                <Link to="/product/monolith-pendant" className="hover:text-[#DDBA87] transition-colors">
                  MONOLITH Pendant
                </Link>
              </li>
              <li>
                <Link to="/product/luna-wall-sconce" className="hover:text-[#DDBA87] transition-colors">
                  LUNA Sconce
                </Link>
              </li>
              <li>
                <Link to="/product/solis-floor-lamp" className="hover:text-[#DDBA87] transition-colors">
                  SOLIS Floor Lamp
                </Link>
              </li>
            </ul>
          </div>

          {/* Conceptual / Open Source Notice */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#F3EDE2] font-semibold">
              Project Notice
            </h4>
            <div className="text-xs text-[#7A7771] space-y-2 leading-relaxed">
              <p>
                <strong className="text-[#B7B3AB] font-medium">Concept Portfolio:</strong> NOCTRA is a fictitious brand study and frontend open-source showcase. No retail sales, payment processing, or commercial transactions take place.
              </p>
              <p>
                Crafted with React, Vite, Tailwind CSS, and local typed dataset.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] tracking-wider text-[#7A7771] font-mono gap-4">
          <div>
            &copy; {new Date().getFullYear()} NOCTRA STUDIO. OPEN-SOURCE MIT ARCHITECTURE.
          </div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-[#B7B3AB] cursor-pointer">Terms of Design</span>
            <span className="hover:text-[#B7B3AB] cursor-pointer">Material Ethics</span>
            <span className="hover:text-[#B7B3AB] cursor-pointer">Colophon</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
