import React from 'react';
import { Sparkles, Pencil } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAFBFC] border-t-2 border-[#1B3A5C]/20 mt-16 py-10 px-4 sm:px-6 relative overflow-hidden">
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#1B3A5C] via-[#E63946] to-[#1B3A5C]"></div>

      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#1B3A5C] text-[#FFD93D] flex items-center justify-center font-bold text-sm shadow-2xs">
            <Pencil className="w-4 h-4 text-[#FFD93D]" />
          </div>
          <span className="font-heading font-extrabold text-[#1B3A5C] text-base">
            Campus Marketplace
          </span>
        </div>

        {/* REQUIRED FOOTER TEXT */}
        <div className="text-xs sm:text-sm font-bold text-[#1B3A5C] flex items-center justify-center gap-1.5 py-1.5 px-4 rounded-full bg-white border-2 border-[#1B3A5C]/15 shadow-2xs">
          <Sparkles className="w-4 h-4 text-[#E63946] shrink-0" />
          <span>Built live at the VinnovateIT Vibe Coding Workshop</span>
        </div>

        <div className="text-xs text-[#1B3A5C]/70 font-semibold">
          © {new Date().getFullYear()} Campus Peer-to-Peer
        </div>
      </div>
    </footer>
  );
};

