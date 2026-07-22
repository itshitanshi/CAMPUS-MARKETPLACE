import React, { useEffect, useState } from 'react';

interface ListingsCounterProps {
  targetCount: number;
}

export const ListingsCounter: React.FC<ListingsCounterProps> = ({ targetCount }) => {
  const [currentCount, setCurrentCount] = useState<number>(0);

  useEffect(() => {
    if (targetCount === 0) {
      setCurrentCount(0);
      return;
    }

    const intervalTime = Math.max(80, Math.min(250, 800 / targetCount));

    const timer = setInterval(() => {
      setCurrentCount(prev => {
        if (prev < targetCount) {
          return prev + 1;
        } else if (prev > targetCount) {
          return prev - 1;
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [targetCount]);

  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B3A5C] text-white border border-[#1B3A5C]/30 shadow-xs">
      <span className="flex h-2.5 w-2.5 relative">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E63946] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E63946]"></span>
      </span>
      <span className="text-xs font-bold uppercase tracking-wider text-white/90">
        Live Campus Listings:
      </span>
      <span className="font-heading font-extrabold text-sm sm:text-base text-[#FFD93D] min-w-[1.5rem] text-center transition-all">
        {currentCount}
      </span>
    </div>
  );
};

