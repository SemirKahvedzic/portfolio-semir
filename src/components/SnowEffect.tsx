import { useEffect, useState } from 'react';

interface Snowflake {
  id: number;
  left: number;
  animationDuration: number;
  opacity: number;
  size: number;
  delay: number;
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
      size: Math.random() * 8 + 4, // 4-12px size
      delay: Math.random() * 5, // 0-5 seconds delay
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute animate-snowfall"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.animationDuration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: flake.opacity,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
          }}
        >
          <div
            className="w-full h-full rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
            style={{
              animation: `sway ${flake.animationDuration * 0.5}s ease-in-out infinite`,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default SnowEffect;
