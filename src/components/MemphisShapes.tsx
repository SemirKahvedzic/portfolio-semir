const MemphisShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Circles */}
      <div 
        className="absolute w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent/30 animate-float"
        style={{ top: '15%', left: '8%', animationDelay: '0s' }}
      />
      <div 
        className="absolute w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-primary/25 animate-float"
        style={{ top: '60%', right: '12%', animationDelay: '1s' }}
      />
      <div 
        className="absolute w-8 h-8 sm:w-12 sm:h-12 rounded-full border-4 border-secondary/40 animate-float"
        style={{ bottom: '25%', left: '15%', animationDelay: '2s' }}
      />
      
      {/* Squares */}
      <div 
        className="absolute w-12 h-12 sm:w-16 sm:h-16 bg-secondary/20 rounded-lg rotate-12 animate-float"
        style={{ top: '35%', right: '8%', animationDelay: '0.5s' }}
      />
      <div 
        className="absolute w-8 h-8 sm:w-10 sm:h-10 border-4 border-accent/40 rounded-md rotate-45 animate-float"
        style={{ top: '75%', left: '5%', animationDelay: '1.5s' }}
      />
      
      {/* Triangles */}
      <div 
        className="absolute animate-float"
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
        className="absolute animate-float hidden sm:block"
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
      
      {/* Zigzag / Wave */}
      <svg 
        className="absolute w-24 h-8 sm:w-32 sm:h-10 text-primary/20 animate-float"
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
      
      {/* Dots pattern */}
      <div 
        className="absolute grid grid-cols-3 gap-2 animate-float hidden md:grid"
        style={{ bottom: '15%', right: '10%', animationDelay: '1.8s' }}
      >
        {[...Array(9)].map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-secondary/30" />
        ))}
      </div>
      
      {/* Cross / Plus */}
      <div 
        className="absolute w-8 h-8 sm:w-10 sm:h-10 animate-spin-slow"
        style={{ top: '70%', left: '25%' }}
      >
        <div className="absolute top-1/2 left-0 w-full h-2 bg-accent/30 -translate-y-1/2 rounded-full" />
        <div className="absolute left-1/2 top-0 h-full w-2 bg-accent/30 -translate-x-1/2 rounded-full" />
      </div>
    </div>
  );
};

export default MemphisShapes;
