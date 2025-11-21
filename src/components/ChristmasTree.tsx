import { useState } from "react";
import { Gift, Sparkles } from "lucide-react";

interface FloatingGift {
  id: number;
  x: number;
  color: string;
}

const ChristmasTree = () => {
  const [activeOrnaments, setActiveOrnaments] = useState<Set<number>>(new Set());
  const [unwrappedPresents, setUnwrappedPresents] = useState<Set<number>>(new Set());
  const [floatingGifts, setFloatingGifts] = useState<FloatingGift[]>([]);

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

  const handlePresentClick = (id: number, color: string, xOffset: number) => {
    if (unwrappedPresents.has(id)) return;
    
    setUnwrappedPresents(prev => new Set(prev).add(id));
    
    // Create floating gifts
    const giftId = Date.now();
    const numGifts = 3;
    const newGifts: FloatingGift[] = [];
    
    for (let i = 0; i < numGifts; i++) {
      newGifts.push({
        id: giftId + i,
        x: xOffset + (Math.random() - 0.5) * 40,
        color: color
      });
    }
    
    setFloatingGifts(prev => [...prev, ...newGifts]);
    
    setTimeout(() => {
      setUnwrappedPresents(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 2000);
    
    // Remove floating gifts after animation
    setTimeout(() => {
      setFloatingGifts(prev => prev.filter(gift => !newGifts.find(g => g.id === gift.id)));
    }, 4000);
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
      {/* Floating Gifts */}
      {floatingGifts.map(gift => (
        <div
          key={gift.id}
          className="absolute bottom-0 pointer-events-none animate-[fade-in_0.3s_ease-out,fade-out_1s_ease-out_3s]"
          style={{
            left: `${gift.x}px`,
            animation: 'float-up 4s ease-out forwards, fade-out 1s ease-out 3s forwards'
          }}
        >
          <Gift className={`w-6 h-6 ${gift.color} opacity-80`} />
        </div>
      ))}
      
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
          
          {/* Interactive Presents */}
          <div className="flex gap-3 mt-2 items-end">
            {/* Present 1 - Red */}
            <div 
              className="relative pointer-events-auto cursor-pointer group"
              onClick={() => handlePresentClick(10, 'text-red-500', 0)}
            >
              <div className={`relative transition-all duration-500 ${
                unwrappedPresents.has(10) 
                  ? 'scale-110 opacity-0' 
                  : 'scale-100 opacity-100 group-hover:scale-105'
              }`}>
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-700 rounded-sm shadow-lg relative overflow-hidden">
                  {/* Ribbon horizontal */}
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300 transform -translate-y-1/2"></div>
                  {/* Ribbon vertical */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gradient-to-b from-yellow-300 via-yellow-400 to-yellow-300 transform -translate-x-1/2"></div>
                  {/* Bow */}
                  <Gift className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 text-yellow-400" />
                </div>
              </div>
              {/* Unwrapping effect */}
              {unwrappedPresents.has(10) && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-yellow-400 animate-[spin_1s_ease-in-out]" />
                  <div className="absolute inset-0 bg-yellow-400/20 rounded-full animate-[ping_1s_ease-out]"></div>
                </div>
              )}
            </div>

            {/* Present 2 - Blue */}
            <div 
              className="relative pointer-events-auto cursor-pointer group"
              onClick={() => handlePresentClick(11, 'text-blue-500', 40)}
            >
              <div className={`relative transition-all duration-500 ${
                unwrappedPresents.has(11) 
                  ? 'scale-110 opacity-0' 
                  : 'scale-100 opacity-100 group-hover:scale-105'
              }`}>
                <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-blue-700 rounded-sm shadow-lg relative overflow-hidden">
                  {/* Ribbon horizontal */}
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-green-300 via-green-400 to-green-300 transform -translate-y-1/2"></div>
                  {/* Ribbon vertical */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-gradient-to-b from-green-300 via-green-400 to-green-300 transform -translate-x-1/2"></div>
                  {/* Bow */}
                  <Gift className="absolute -top-1 left-1/2 -translate-x-1/2 w-3.5 h-3.5 text-green-400" />
                </div>
              </div>
              {/* Unwrapping effect */}
              {unwrappedPresents.has(11) && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-green-400 animate-[spin_1s_ease-in-out]" />
                  <div className="absolute inset-0 bg-green-400/20 rounded-full animate-[ping_1s_ease-out]"></div>
                </div>
              )}
            </div>

            {/* Present 3 - Gold */}
            <div 
              className="relative pointer-events-auto cursor-pointer group"
              onClick={() => handlePresentClick(12, 'text-amber-500', 80)}
            >
              <div className={`relative transition-all duration-500 ${
                unwrappedPresents.has(12) 
                  ? 'scale-110 opacity-0' 
                  : 'scale-100 opacity-100 group-hover:scale-105'
              }`}>
                <div className="w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-600 rounded-sm shadow-lg relative overflow-hidden">
                  {/* Ribbon horizontal */}
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-red-400 via-red-500 to-red-400 transform -translate-y-1/2"></div>
                  {/* Ribbon vertical */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-gradient-to-b from-red-400 via-red-500 to-red-400 transform -translate-x-1/2"></div>
                  {/* Bow */}
                  <Gift className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-3 h-3 text-red-500" />
                </div>
              </div>
              {/* Unwrapping effect */}
              {unwrappedPresents.has(12) && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-red-500 animate-[spin_1s_ease-in-out]" />
                  <div className="absolute inset-0 bg-red-500/20 rounded-full animate-[ping_1s_ease-out]"></div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChristmasTree;
