// Midnight Glass — static dark background with subtle glow accents
const AuroraBackground = () => (
  <div
    className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    aria-hidden="true"
  >
    {/* Top violet radial glow */}
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[700px]"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.13) 0%, transparent 65%)",
      }}
    />
    {/* Right cyan accent */}
    <div
      className="absolute top-1/3 -right-40 w-[600px] h-[800px]"
      style={{
        background:
          "radial-gradient(ellipse at 100% 50%, rgba(6,182,212,0.08) 0%, transparent 60%)",
      }}
    />
    {/* Bottom-left subtle violet */}
    <div
      className="absolute -bottom-32 -left-32 w-[700px] h-[500px]"
      style={{
        background:
          "radial-gradient(ellipse at 0% 100%, rgba(139,92,246,0.07) 0%, transparent 60%)",
      }}
    />

    {/* Fine dot grid */}
    <div className="absolute inset-0 bg-dot-grid" />

    {/* Very subtle noise grain texture */}
    <div
      className="absolute inset-0 opacity-[0.025]"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize: "256px 256px",
      }}
    />
  </div>
);

export default AuroraBackground;
