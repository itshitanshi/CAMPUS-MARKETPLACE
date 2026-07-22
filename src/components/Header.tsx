import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, PlusCircle, Pencil, LogIn, LogOut, Package, Heart, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  onSelectGridTab?: (tab: 'all' | 'favourites' | 'mylistings') => void;
}

export const Header: React.FC<HeaderProps> = ({ onSelectGridTab }) => {
  const { currentUser, loginWithGoogle, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSellClick = async () => {
    if (!currentUser) {
      const success = await loginWithGoogle();
      if (success) {
        scrollTo('sell-form');
      }
    } else {
      scrollTo('sell-form');
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFBFC] backdrop-blur-md border-b-2 border-[#1B3A5C]/15 shadow-2xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo with Pencil Doodle Mark */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#1B3A5C] text-[#FFD93D] flex items-center justify-center font-bold text-lg shadow-xs group-hover:rotate-6 transition-transform">
            <Pencil className="w-5 h-5 text-[#FFD93D]" />
          </div>
          <div>
            <span className="font-heading text-lg sm:text-xl font-extrabold text-[#1B3A5C] tracking-tight flex items-center gap-1.5">
              CampusMarket
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#E63946]"></span>
            </span>
            <span className="text-[10px] font-bold text-[#1B3A5C]/60 tracking-wider uppercase block -mt-1 font-marker text-xs">
              VinnovateIT Edition
            </span>
          </div>
        </div>

        {/* Quick Nav Actions */}
        <nav className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => {
              if (onSelectGridTab) onSelectGridTab('all');
              scrollTo('listings-grid');
            }}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1B3A5C] hover:text-[#E63946] px-3.5 py-2 rounded-full hover:bg-[#C9E2F5]/30 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#1B3A5C]" />
            <span className="hidden sm:inline">Browse</span> Listings
          </button>

          <button
            onClick={handleSellClick}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-[#E63946] text-white px-4 py-2 rounded-full hover:bg-[#D62839] hover:-translate-y-0.5 transition-all shadow-sm hover:shadow-md cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Sell Item</span>
          </button>

          {/* Auth Button / Profile Tag */}
          {!currentUser ? (
            <button
              onClick={() => loginWithGoogle()}
              className="flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-[#E63946] text-white px-4 py-2 rounded-full hover:bg-[#D62839] transition-all shadow-sm cursor-pointer ml-1"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign in</span>
            </button>
          ) : (
            <div className="relative ml-1" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 bg-[#FAFBFC] border-2 border-[#1B3A5C]/20 hover:border-[#1B3A5C] px-3 py-1.5 rounded-full text-xs font-bold text-[#1B3A5C] transition-all cursor-pointer shadow-2xs"
              >
                <img
                  src={currentUser.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${currentUser.uid}`}
                  alt={currentUser.firstName}
                  className="w-6 h-6 rounded-full object-cover border border-[#1B3A5C]/30"
                  onError={(e) => {
                    (e.target as HTMLElement).setAttribute('src', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80');
                  }}
                />
                <span className="max-w-[100px] truncate">{currentUser.firstName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#1B3A5C]/60" />
              </button>

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#FAFBFC] border-2 border-[#1B3A5C] rounded-2xl shadow-xl py-2 z-50 animate-fadeIn">
                  <div className="px-4 py-2 border-b border-[#1B3A5C]/15">
                    <p className="text-[11px] font-bold text-[#1B3A5C] truncate">{currentUser.displayName}</p>
                    <p className="text-[10px] text-[#1B3A5C]/70 truncate">{currentUser.email}</p>
                  </div>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      if (onSelectGridTab) onSelectGridTab('mylistings');
                      scrollTo('listings-grid');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-[#1B3A5C] hover:bg-[#1B3A5C]/10 flex items-center gap-2 cursor-pointer"
                  >
                    <Package className="w-3.5 h-3.5 text-[#E63946]" />
                    <span>My listings</span>
                  </button>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      if (onSelectGridTab) onSelectGridTab('favourites');
                      scrollTo('listings-grid');
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-[#1B3A5C] hover:bg-[#1B3A5C]/10 flex items-center gap-2 cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 text-[#E63946]" />
                    <span>My favourites</span>
                  </button>

                  <div className="border-t border-[#1B3A5C]/15 my-1"></div>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-[#E63946] hover:bg-[#E63946]/10 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};
