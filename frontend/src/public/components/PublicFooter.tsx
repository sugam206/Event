import React from 'react';
import { ActiveTab } from '../../types';

interface PublicFooterProps {
  onNavigateTab: (tab: ActiveTab) => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({ 
  onNavigateTab
}) => {
  return (
    <footer className="w-full py-12 px-4 md:px-10 mt-20 bg-[#0F172A] border-t border-[#767586]/30 relative">
      <div className="container mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <span className="font-extrabold text-white text-3xl tracking-tight">EventPulse</span>
          <span className="text-[10px] text-[#c0c1ff] font-semibold bg-white/10 px-2 py-0.5 rounded-full border border-white/20">
            Live Ticketing & Passes
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <button 
            onClick={() => onNavigateTab('discover')}
            className="text-[#c7c4d7] hover:text-white transition-colors cursor-pointer"
          >
            Discover Summits
          </button>
        </div>

        {/* Copyright */}
        <div className="text-xs sm:text-sm text-[#c7c4d7] text-center md:text-right">
          © 2026 EventPulse Technologies. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
