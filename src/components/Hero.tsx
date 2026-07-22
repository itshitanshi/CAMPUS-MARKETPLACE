import React from 'react';
import { ArrowDown, ShieldCheck, Zap, Users, Tag, Check } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToGrid = () => {
    const grid = document.getElementById('listings-grid');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToForm = () => {
    const form = document.getElementById('sell-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-10 pb-12 sm:pt-16 sm:pb-16 px-6 sm:px-16 overflow-hidden">
      {/* Red Notebook Margin Line Effect */}
      <div className="absolute left-6 sm:left-12 top-0 bottom-0 w-[2px] bg-[#E63946]/35 pointer-events-none"></div>

      {/* Scattered Tilted Sticky-Note Labels */}
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="relative mb-6">
          {/* Sticky Note 1: Top Left */}
          <div className="hidden md:flex absolute -top-4 -left-10 bg-[#FFD93D] text-[#1B3A5C] font-bold font-marker text-base px-3.5 py-1.5 rounded-lg shadow-md -rotate-6 border border-[#1B3A5C]/15 select-none animate-bounce-short">
            2nd-hand ✓
          </div>

          {/* Sticky Note 2: Top Right */}
          <div className="hidden md:flex absolute -top-2 -right-8 bg-[#FFD93D] text-[#1B3A5C] font-bold font-marker text-base px-3.5 py-1.5 rounded-lg shadow-md rotate-6 border border-[#1B3A5C]/15 select-none">
            No fees!
          </div>

          {/* Campus Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAFBFC] text-[#1B3A5C] border-2 border-[#1B3A5C] text-xs font-bold shadow-2xs">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E63946] animate-pulse"></span>
            <span>Verified Student Community Marketplace</span>
          </div>
        </div>

        {/* Headline with red marker underline */}
        <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#1B3A5C] tracking-tight leading-[1.1] mb-5">
          Sell it. Find it. <br className="hidden sm:inline" />
          <span className="relative inline-block text-[#1B3A5C]">
            Campus only.
            <span className="absolute left-0 right-0 -bottom-1.5 h-2.5 bg-[#E63946] rounded-full transform -rotate-1 opacity-90 -z-10"></span>
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-base sm:text-xl text-[#1B3A5C] font-medium max-w-2xl mx-auto mb-8 leading-relaxed">
          The trusted peer-to-peer campus exchange for textbooks, cycles, tech, and dorm essentials.
        </p>

        {/* Mobile Sticky Note */}
        <div className="flex md:hidden justify-center gap-3 mb-6">
          <span className="bg-[#FFD93D] text-[#1B3A5C] font-bold font-marker text-sm px-3 py-1 rounded-md shadow-xs -rotate-3 border border-[#1B3A5C]/15">
            2nd-hand ✓
          </span>
          <span className="bg-[#FFD93D] text-[#1B3A5C] font-bold font-marker text-sm px-3 py-1 rounded-md shadow-xs rotate-2 border border-[#1B3A5C]/15">
            No fees
          </span>
          <span className="bg-[#FFD93D] text-[#1B3A5C] font-bold font-marker text-sm px-3 py-1 rounded-md shadow-xs -rotate-2 border border-[#1B3A5C]/15">
            Same day pickup
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 relative">
          {/* Sticky Note 3: Near CTA */}
          <div className="hidden lg:flex absolute -bottom-6 -right-12 bg-[#FFD93D] text-[#1B3A5C] font-bold font-marker text-sm px-3 py-1 rounded-lg shadow-md -rotate-3 border border-[#1B3A5C]/15 select-none">
            Same day pickup!
          </div>

          <button
            onClick={scrollToGrid}
            id="browse-cta-button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E63946] text-white font-bold text-base sm:text-lg px-8 py-3.5 rounded-full shadow-md hover:bg-[#D62839] transition-all cursor-pointer group hover:-translate-y-0.5"
          >
            <span>Browse listings</span>
            <ArrowDown className="w-5 h-5 text-white group-hover:translate-y-1 transition-transform" />
          </button>

          <button
            onClick={scrollToForm}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-[#1B3A5C] bg-[#FAFBFC] text-[#1B3A5C] font-bold text-base px-6 py-3 rounded-full hover:bg-[#1B3A5C] hover:text-white transition-all cursor-pointer hover:-translate-y-0.5"
          >
            <Tag className="w-4 h-4 text-[#E63946]" />
            <span>List an item for sale</span>
          </button>
        </div>

        {/* Trust Badges Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto pt-6 border-t-2 border-[#1B3A5C]/15">
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#1B3A5C] bg-[#FAFBFC] py-2.5 px-3 rounded-2xl border-2 border-[#1B3A5C]/15 shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-[#E63946]" />
            <span>Campus ID Verified</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#1B3A5C] bg-[#FAFBFC] py-2.5 px-3 rounded-2xl border-2 border-[#1B3A5C]/15 shadow-2xs">
            <Zap className="w-4 h-4 text-[#E63946]" />
            <span>Zero Brokerage Fees</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#1B3A5C] bg-[#FAFBFC] py-2.5 px-3 rounded-2xl border-2 border-[#1B3A5C]/15 shadow-2xs">
            <Users className="w-4 h-4 text-[#E63946]" />
            <span>Hostel Door Pickup</span>
          </div>
        </div>
      </div>
    </section>
  );
};

