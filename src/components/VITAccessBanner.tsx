import React from 'react';
import { ShieldAlert, X, Sparkles, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const VITAccessBanner: React.FC = () => {
  const { domainError, clearDomainError, demoLogin, bypassDomainCheck, setBypassDomainCheck } = useAuth();

  if (!domainError) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-lg animate-fadeIn">
      {/* Sticky Note Styled Card */}
      <div className="bg-[#FFD93D] border-2 border-[#1B3A5C] text-[#1B3A5C] rounded-2xl p-5 shadow-xl relative -rotate-1">
        {/* Top pin sticker */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E63946] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-0.5 rounded-full shadow-sm flex items-center gap-1 font-marker">
          <Sparkles className="w-3 h-3 text-[#FFD93D]" /> VIT Access Control
        </div>

        <button
          onClick={clearDomainError}
          className="absolute top-3 right-3 text-[#1B3A5C]/70 hover:text-[#1B3A5C] p-1 rounded-full hover:bg-black/5"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3 mt-1">
          <div className="w-9 h-9 rounded-xl bg-[#1B3A5C] text-[#FFD93D] flex items-center justify-center shrink-0 mt-0.5">
            <ShieldAlert className="w-5 h-5" />
          </div>

          <div className="flex-1">
            <h4 className="font-heading font-extrabold text-base text-[#1B3A5C] leading-snug mb-1">
              This marketplace is for VIT students only!
            </h4>
            <p className="text-xs font-semibold leading-relaxed text-[#1B3A5C]/90 mb-3">
              {domainError}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#1B3A5C]/20">
              <button
                onClick={() => demoLogin('student@vitstudent.ac.in', 'VIT Student')}
                className="bg-[#E63946] text-white text-xs font-bold px-3.5 py-1.5 rounded-full hover:bg-[#D62839] transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Test as @vitstudent.ac.in</span>
              </button>

              <label className="flex items-center gap-1.5 text-[11px] font-bold text-[#1B3A5C] cursor-pointer ml-auto">
                <input
                  type="checkbox"
                  checked={bypassDomainCheck}
                  onChange={e => setBypassDomainCheck(e.target.checked)}
                  className="rounded border-[#1B3A5C] accent-[#E63946]"
                />
                <span>Allow all emails (Dev Mode)</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
