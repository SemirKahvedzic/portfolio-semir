const ChristmasTree = () => {
  return (
    <div className="fixed bottom-0 right-8 z-40 pointer-events-none hidden lg:block">
      {/* Tree */}
      <div className="relative">
        {/* Snow on tree */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-3 bg-white/90 rounded-full blur-[1px]"></div>
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-20 h-3 bg-white/80 rounded-full blur-[1px]"></div>
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-24 h-3 bg-white/85 rounded-full blur-[1px]"></div>
        {/* Star on top */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-yellow-400 text-2xl animate-pulse">
          ⭐
        </div>
        
        {/* Tree layers */}
        <div className="flex flex-col items-center">
          {/* Top layer */}
          <div className="w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-green-600 relative">
            <div className="absolute -left-1 top-2 text-xs">🔴</div>
            <div className="absolute -right-1 top-3 text-xs">🔵</div>
          </div>
          
          {/* Middle layer */}
          <div className="w-0 h-0 border-l-[45px] border-l-transparent border-r-[45px] border-r-transparent border-b-[60px] border-b-green-700 -mt-3 relative">
            <div className="absolute -left-2 top-3 text-xs">🟡</div>
            <div className="absolute left-1/2 -translate-x-1/2 top-4 text-xs">🔴</div>
            <div className="absolute -right-2 top-2 text-xs">🔵</div>
          </div>
          
          {/* Bottom layer */}
          <div className="w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-b-[70px] border-b-green-800 -mt-3 relative">
            <div className="absolute -left-3 top-2 text-xs">🔴</div>
            <div className="absolute left-3 top-5 text-xs">🟡</div>
            <div className="absolute -right-3 top-4 text-xs">🔵</div>
            <div className="absolute right-2 top-6 text-xs">🔴</div>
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
