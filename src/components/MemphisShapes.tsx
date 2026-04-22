// Subtle hero-local floating accents — aurora background handles the main visuals
const MemphisShapes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
    {[
      { size: "w-2 h-2", color: "bg-primary/40", top: "18%", right: "12%", delay: "0s", dur: "4s" },
      { size: "w-1.5 h-1.5", color: "bg-secondary/50", top: "42%", right: "7%", delay: "0.9s", dur: "5s" },
      { size: "w-3 h-3", color: "border border-primary/30 rounded-full", top: "30%", left: "8%", delay: "1.8s", dur: "6s" },
      { size: "w-1.5 h-1.5", color: "bg-accent/40", bottom: "30%", left: "14%", delay: "2.5s", dur: "4.5s" },
      { size: "w-2 h-2", color: "border border-secondary/25 rounded-sm rotate-12", bottom: "22%", right: "18%", delay: "0.5s", dur: "5.5s" },
      { size: "w-1.5 h-1.5", color: "bg-tertiary/35", top: "65%", left: "5%", delay: "1.3s", dur: "7s" },
    ].map((dot, i) => (
      <div
        key={i}
        className={`absolute hidden sm:block animate-float ${dot.size} ${dot.color} rounded-full`}
        style={{
          top: dot.top,
          bottom: dot.bottom,
          left: dot.left,
          right: dot.right,
          animationDelay: dot.delay,
          animationDuration: dot.dur,
        }}
      />
    ))}
  </div>
);

export default MemphisShapes;
