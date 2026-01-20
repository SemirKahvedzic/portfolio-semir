const MemphisShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Circles - Hidden on mobile, reduced on tablet */}
      <div 
        className="absolute w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent/30 animate-float hidden sm:block"
        style={{ top: '15%', left: '8%', animationDelay: '0s' }}
      />
      <div 
        className="absolute w-10 h-10 md:w-14 md:h-14 rounded-full bg-primary/25 animate-float hidden sm:block"
        style={{ top: '60%', right: '12%', animationDelay: '1s' }}
      />
      <div 
        className="absolute w-8 h-8 md:w-12 md:h-12 rounded-full border-4 border-secondary/40 animate-float hidden md:block"
        style={{ bottom: '25%', left: '15%', animationDelay: '2s' }}
      />
      
      {/* Squares - Hidden on mobile */}
      <div 
        className="absolute w-12 h-12 md:w-16 md:h-16 bg-secondary/20 rounded-lg rotate-12 animate-float hidden sm:block"
        style={{ top: '35%', right: '8%', animationDelay: '0.5s' }}
      />
      <div 
        className="absolute w-8 h-8 md:w-10 md:h-10 border-4 border-accent/40 rounded-md rotate-45 animate-float hidden lg:block"
        style={{ top: '75%', left: '5%', animationDelay: '1.5s' }}
      />
      
      {/* Triangles - Hidden on mobile and tablet */}
      <div 
        className="absolute animate-float hidden lg:block"
        style={{ 
          top: '20%', 
          right: '20%',
          width: 0,
          height: 0,
          borderLeft: '20px solid transparent',
          borderRight: '20px solid transparent',
          borderBottom: '35px solid hsl(12 90% 60% / 0.2)',
          animationDelay: '0.8s'
        }}
      />
      <div 
        className="absolute animate-float hidden xl:block"
        style={{ 
          bottom: '40%', 
          right: '5%',
          width: 0,
          height: 0,
          borderLeft: '15px solid transparent',
          borderRight: '15px solid transparent',
          borderBottom: '26px solid hsl(45 100% 55% / 0.25)',
          animationDelay: '2.2s'
        }}
      />
      
      {/* Zigzag / Wave - Hidden on mobile */}
      <svg 
        className="absolute w-24 h-8 md:w-32 md:h-10 text-primary/20 animate-float hidden md:block"
        style={{ top: '50%', left: '3%', animationDelay: '1.2s' }}
        viewBox="0 0 100 30"
        fill="none"
      >
        <path 
          d="M0 15 L12 5 L24 25 L36 5 L48 25 L60 5 L72 25 L84 5 L100 15" 
          stroke="currentColor" 
          strokeWidth="4" 
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      
      {/* Dots pattern - Only on large screens */}
      <div 
        className="absolute grid grid-cols-3 gap-2 animate-float hidden lg:grid"
        style={{ bottom: '15%', right: '10%', animationDelay: '1.8s' }}
      >
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-secondary/30" />
        ))}
      </div>
      
      {/* Cross / Plus - Hidden on mobile */}
      <div 
        className="absolute w-8 h-8 md:w-10 md:h-10 animate-spin-slow hidden md:block"
        style={{ top: '70%', left: '25%' }}
      >
        <div className="absolute top-1/2 left-0 w-full h-2 bg-accent/30 -translate-y-1/2 rounded-full" />
        <div className="absolute left-1/2 top-0 h-full w-2 bg-accent/30 -translate-x-1/2 rounded-full" />
      </div>
    </div>
  );
};

export default MemphisShapes;
