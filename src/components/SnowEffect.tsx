import { useEffect, useState } from 'react';

interface Snowflake {
  id: number;
  left: number;
  animationDuration: number;
  opacity: number;
  size: number;
  delay: number;
  type: number;
}

const SnowEffect = () => {
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    // Generate 50 snowflakes with random properties
    const flakes: Snowflake[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position (%)
      animationDuration: Math.random() * 10 + 10, // 10-20 seconds
      opacity: Math.random() * 0.6 + 0.4, // 0.4-1.0 opacity
      size: Math.random() * 18 + 6, // 6-24px size - bigger variation
      delay: Math.random() * 5, // 0-5 seconds delay
      type: Math.floor(Math.random() * 3), // 3 different snowflake types
    }));
    setSnowflakes(flakes);
  }, []);

  const SnowflakeIcon = ({ type, size }: { type: number; size: number }) => {
    const snowflakeShapes = [
      // Type 0: Classic 6-pointed snowflake
      <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
        <path d="M12 2L12 22M12 2L8 6M12 2L16 6M12 22L8 18M12 22L16 18M2 12L22 12M2 12L6 8M2 12L6 16M22 12L18 8M22 12L18 16M5 5L19 19M5 5L8 7M5 5L7 8M19 19L16 17M19 19L17 16M19 5L5 19M19 5L16 7M19 5L17 8M5 19L8 17M5 19L7 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>,
      // Type 1: Simple 8-pointed star
      <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
        <path d="M12 2L12 22M2 12L22 12M5.64 5.64L18.36 18.36M18.36 5.64L5.64 18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>,
      // Type 2: Detailed snowflake
      <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
        <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
        <path d="M12 3L12 21M3 12L21 12M6.34 6.34L17.66 17.66M17.66 6.34L6.34 17.66M12 3L9 6M12 3L15 6M12 21L9 18M12 21L15 18M3 12L6 9M3 12L6 15M21 12L18 9M21 12L18 15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ];
    
    return snowflakeShapes[type];
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute animate-snowfall text-white"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.animationDuration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: flake.opacity,
          }}
        >
          <div
            className="drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
            style={{
              animation: `sway ${flake.animationDuration * 0.5}s ease-in-out infinite, rotate ${flake.animationDuration * 0.8}s linear infinite`,
            }}
          >
            <SnowflakeIcon type={flake.type} size={flake.size} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SnowEffect;
