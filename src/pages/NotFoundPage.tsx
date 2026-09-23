import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[85vh] bg-[#101110] flex items-center justify-center px-6 py-24 text-center">
      <div className="max-w-md space-y-6">
        <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#DDBA87]">
          Error 404 • Boundary of Light
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-light text-[#F3EDE2] tracking-tight">
          Void of Illumination
        </h1>
        <p className="text-xs sm:text-sm text-[#B7B3AB] font-light leading-relaxed">
          The requested coordinate lies beyond our curated catalog. In architecture as in life, quietness occasionally returns us to the source.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 bg-[#DDBA87] text-[#101110] font-display text-xs tracking-[0.2em] uppercase font-semibold hover:bg-[#F3EDE2] transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Sanctuary</span>
          </Link>
          <Link
            to="/collection"
            className="w-full sm:w-auto px-6 py-3 border border-[rgba(243,237,226,0.15)] text-[#F3EDE2] hover:border-[#DDBA87] text-xs tracking-[0.2em] uppercase transition-colors"
          >
            Browse Objects
          </Link>
        </div>
      </div>
    </div>
  );
};
