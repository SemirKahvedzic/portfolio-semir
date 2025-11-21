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

  const getOrnamentClass = (id: number) => {
    return activeOrnaments.has(id) 
      ? "pointer-events-auto cursor-pointer animate-[bounce_0.6s_ease-in-out] drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]" 
      : "pointer-events-auto cursor-pointer hover:scale-125 transition-transform";
  };

  return (
    <div className="fixed bottom-0 right-8 z-40 pointer-events-none hidden lg:block">
      {/* Tree */}
      <div className="relative">
        {/* Star on top */}
        <div 
          className={`absolute -top-6 left-1/2 -translate-x-1/2 text-yellow-400 text-2xl ${getOrnamentClass(0)}`}
          onClick={() => handleOrnamentClick(0)}
        >
          ⭐
        </div>
        
        {/* Tree layers */}
        <div className="flex flex-col items-center">
          {/* Top layer */}
          <div className="w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-green-600 relative">
            <div className={`absolute -left-1 top-2 text-xs ${getOrnamentClass(1)}`} onClick={() => handleOrnamentClick(1)}>🔴</div>
            <div className={`absolute -right-1 top-3 text-xs ${getOrnamentClass(2)}`} onClick={() => handleOrnamentClick(2)}>🔵</div>
          </div>
          
          {/* Middle layer */}
          <div className="w-0 h-0 border-l-[45px] border-l-transparent border-r-[45px] border-r-transparent border-b-[60px] border-b-green-700 -mt-3 relative">
            <div className={`absolute -left-2 top-3 text-xs ${getOrnamentClass(3)}`} onClick={() => handleOrnamentClick(3)}>🟡</div>
            <div className={`absolute left-1/2 -translate-x-1/2 top-4 text-xs ${getOrnamentClass(4)}`} onClick={() => handleOrnamentClick(4)}>🔴</div>
            <div className={`absolute -right-2 top-2 text-xs ${getOrnamentClass(5)}`} onClick={() => handleOrnamentClick(5)}>🔵</div>
          </div>
          
          {/* Bottom layer */}
          <div className="w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-b-[70px] border-b-green-800 -mt-3 relative">
            <div className={`absolute -left-3 top-2 text-xs ${getOrnamentClass(6)}`} onClick={() => handleOrnamentClick(6)}>🔴</div>
            <div className={`absolute left-3 top-5 text-xs ${getOrnamentClass(7)}`} onClick={() => handleOrnamentClick(7)}>🟡</div>
            <div className={`absolute -right-3 top-4 text-xs ${getOrnamentClass(8)}`} onClick={() => handleOrnamentClick(8)}>🔵</div>
            <div className={`absolute right-2 top-6 text-xs ${getOrnamentClass(9)}`} onClick={() => handleOrnamentClick(9)}>🔴</div>
          </div>
          
          {/* Trunk */}
          <div className="w-8 h-12 bg-amber-900 border-2 border-amber-950"></div>
          
          {/* Presents under tree */}
          <div className="flex gap-1 mt-1">
            <div className="w-6 h-6 bg-red-600 border-2 border-red-700 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-0.5 bg-yellow-400"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-0.5 h-full bg-yellow-400"></div>
              </div>
            </div>
            <div className="w-5 h-5 bg-blue-600 border-2 border-blue-700 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-0.5 bg-green-400"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-0.5 h-full bg-green-400"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChristmasTree;
