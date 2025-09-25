const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-16 h-16 border border-primary/20 rotate-45 animate-float-slow"></div>
      <div className="absolute top-40 right-20 w-8 h-8 bg-accent/10 rounded-full animate-float-medium"></div>
      <div className="absolute bottom-32 left-1/4 w-12 h-12 border-2 border-secondary/15 rounded-full animate-float-fast"></div>
      <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-primary/10 transform rotate-45 animate-float-slow"></div>
      <div className="absolute bottom-1/4 right-10 w-10 h-10 border border-accent/20 animate-float-medium"></div>
      <div className="absolute top-60 left-1/3 w-4 h-4 bg-secondary/15 rounded-full animate-float-fast"></div>
      
      {/* Larger floating elements */}
      <div className="absolute top-10 right-1/4 w-24 h-24 border border-primary/10 rounded-full animate-float-ultra-slow"></div>
      <div className="absolute bottom-20 left-1/2 w-20 h-20 border-2 border-accent/15 transform rotate-12 animate-float-slow"></div>
      
      {/* Code-like floating elements */}
      <div className="absolute top-1/4 left-20 text-primary/20 text-xs animate-float-medium font-mono">
        &lt;/&gt;
      </div>
      <div className="absolute bottom-1/3 right-1/4 text-secondary/20 text-sm animate-float-fast font-mono">
        { }
      </div>
      <div className="absolute top-3/4 left-1/3 text-accent/20 text-xs animate-float-slow font-mono">
        QA
      </div>
    </div>
  );
};

export default FloatingElements;