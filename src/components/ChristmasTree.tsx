import { useState } from "react";

const ChristmasTree = () => {
  const [activeOrnaments, setActiveOrnaments] = useState<Set<number>>(new Set());

  const handleOrnamentClick = (id: number) => {
    setActiveOrnaments(prev => new Set(prev).add(id));
    setTimeout(() => {
      setActiveOrnaments(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 600);
  };

  const getOrnamentClass = (id: number, baseColor: string) => {
    const isActive = activeOrnaments.has(id);
    return `absolute w-2 h-2 rounded-full ${baseColor} pointer-events-auto cursor-pointer transition-all duration-300 ${
      isActive 
        ? 'animate-[bounce_0.6s_ease-in-out] shadow-[0_0_12px_rgba(255,255,255,0.9)] scale-125' 
        : 'hover:scale-125 shadow-sm'
    }`;
  };

  const getStarClass = () => {
    const isActive = activeOrnaments.has(0);
    return `absolute -top-8 left-1/2 -translate-x-1/2 w-4 h-4 pointer-events-auto cursor-pointer transition-all duration-300 ${
      isActive 
        ? 'animate-[bounce_0.6s_ease-in-out] drop-shadow-[0_0_16px_rgba(251,191,36,1)] scale-125' 
        : 'hover:scale-110 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]'
    }`;
  };

  return (
    <div className="fixed bottom-0 right-8 z-40 pointer-events-none hidden lg:block">
      <div className="relative">
        {/* Minimalist Star */}
        <svg 
          className={getStarClass()}
          onClick={() => handleOrnamentClick(0)}
          viewBox="0 0 24 24" 
          fill="none"
        >
          <path 
            d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" 
            fill="rgb(251 191 36)" 
            stroke="rgb(245 158 11)" 
            strokeWidth="1"
          />
        </svg>
        
        {/* Tree structure with natural gradient */}
        <div className="flex flex-col items-center">
          {/* Top section - narrow */}
          <div className="relative w-16 h-20 bg-gradient-to-b from-emerald-700 to-emerald-800" 
               style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>
            <div 
              className={getOrnamentClass(1, 'bg-red-500')} 
              style={{ top: '35%', left: '25%' }}
              onClick={() => handleOrnamentClick(1)}
            />
            <div 
              className={getOrnamentClass(2, 'bg-amber-400')} 
              style={{ top: '45%', left: '65%' }}
              onClick={() => handleOrnamentClick(2)}
            />
          </div>
          
          {/* Middle section */}
          <div className="relative w-24 h-24 -mt-2 bg-gradient-to-b from-emerald-800 to-emerald-900" 
               style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>
            <div 
              className={getOrnamentClass(3, 'bg-blue-500')} 
              style={{ top: '30%', left: '20%' }}
              onClick={() => handleOrnamentClick(3)}
            />
            <div 
              className={getOrnamentClass(4, 'bg-red-500')} 
              style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
              onClick={() => handleOrnamentClick(4)}
            />
            <div 
              className={getOrnamentClass(5, 'bg-amber-400')} 
              style={{ top: '35%', right: '18%' }}
              onClick={() => handleOrnamentClick(5)}
            />
          </div>
          
          {/* Bottom section - widest */}
          <div className="relative w-32 h-28 -mt-2 bg-gradient-to-b from-emerald-900 to-emerald-950" 
               style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}>
            <div 
              className={getOrnamentClass(6, 'bg-blue-500')} 
              style={{ top: '25%', left: '15%' }}
              onClick={() => handleOrnamentClick(6)}
            />
            <div 
              className={getOrnamentClass(7, 'bg-red-500')} 
              style={{ top: '45%', left: '30%' }}
              onClick={() => handleOrnamentClick(7)}
            />
            <div 
              className={getOrnamentClass(8, 'bg-amber-400')} 
              style={{ top: '35%', right: '25%' }}
              onClick={() => handleOrnamentClick(8)}
            />
            <div 
              className={getOrnamentClass(9, 'bg-blue-500')} 
              style={{ top: '60%', right: '15%' }}
              onClick={() => handleOrnamentClick(9)}
            />
          </div>
          
          {/* Minimalist trunk */}
          <div className="w-6 h-10 bg-gradient-to-b from-amber-900 to-amber-950 rounded-sm shadow-md"></div>
          
          {/* Subtle base */}
          <div className="w-10 h-1.5 bg-gradient-to-b from-amber-950 to-stone-900 rounded-full mt-0.5"></div>
        </div>
      </div>
    </div>
  );
};

export default ChristmasTree;
