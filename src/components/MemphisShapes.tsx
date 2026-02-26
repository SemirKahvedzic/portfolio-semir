import { Bug, ShieldCheck, Search, Code2, FlaskConical, Terminal, FileCheck } from "lucide-react";

const MemphisShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Bug icon */}
      <div 
        className="absolute animate-float hidden sm:block"
        style={{ top: '15%', left: '8%', animationDelay: '0s' }}
      >
        <Bug className="w-10 h-10 md:w-14 md:h-14 text-accent/30" strokeWidth={1.5} />
      </div>

      {/* Shield check */}
      <div 
        className="absolute animate-float hidden sm:block"
        style={{ top: '60%', right: '12%', animationDelay: '1s' }}
      >
        <ShieldCheck className="w-8 h-8 md:w-12 md:h-12 text-primary/25" strokeWidth={1.5} />
      </div>

      {/* Search / magnifier */}
      <div 
        className="absolute animate-float hidden md:block"
        style={{ bottom: '25%', left: '15%', animationDelay: '2s' }}
      >
        <Search className="w-8 h-8 md:w-10 md:h-10 text-secondary/30" strokeWidth={1.5} />
      </div>

      {/* Code brackets */}
      <div 
        className="absolute animate-float hidden sm:block"
        style={{ top: '35%', right: '8%', animationDelay: '0.5s' }}
      >
        <Code2 className="w-10 h-10 md:w-14 md:h-14 text-secondary/20 rotate-12" strokeWidth={1.5} />
      </div>

      {/* Flask / test tube */}
      <div 
        className="absolute animate-float hidden lg:block"
        style={{ top: '20%', right: '20%', animationDelay: '0.8s' }}
      >
        <FlaskConical className="w-8 h-8 md:w-10 md:h-10 text-primary/20" strokeWidth={1.5} />
      </div>

      {/* Terminal */}
      <div 
        className="absolute animate-float hidden md:block"
        style={{ top: '50%', left: '3%', animationDelay: '1.2s' }}
      >
        <Terminal className="w-10 h-10 md:w-12 md:h-12 text-accent/25" strokeWidth={1.5} />
      </div>

      {/* File check */}
      <div 
        className="absolute animate-float hidden lg:block"
        style={{ bottom: '15%', right: '10%', animationDelay: '1.8s' }}
      >
        <FileCheck className="w-8 h-8 md:w-10 md:h-10 text-secondary/25" strokeWidth={1.5} />
      </div>

      {/* Spinning plus/cross */}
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
