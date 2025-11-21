import { useEffect, useState } from 'react';

interface Light {
  id: number;
  color: string;
  delay: number;
}

const ChristmasLights = () => {
  const [lights, setLights] = useState<Light[]>([]);

  useEffect(() => {
    const colors = [
      'bg-red-500',
      'bg-green-500',
      'bg-blue-500',
      'bg-yellow-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-orange-500',
    ];

    // Generate 20 lights across the top
    const generatedLights: Light[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 2,
    }));

    setLights(generatedLights);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-40 pointer-events-none overflow-hidden">
      {/* Garland */}
      <svg
        className="w-full h-12"
        viewBox="0 0 1200 50"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,25 Q60,35 120,25 T240,25 T360,25 T480,25 T600,25 T720,25 T840,25 T960,25 T1080,25 T1200,25"
          fill="none"
          stroke="rgba(34, 197, 94, 0.6)"
          strokeWidth="8"
        />
        <path
          d="M0,25 Q60,35 120,25 T240,25 T360,25 T480,25 T600,25 T720,25 T840,25 T960,25 T1080,25 T1200,25"
          fill="none"
          stroke="rgba(22, 163, 74, 0.4)"
          strokeWidth="12"
          opacity="0.5"
        />
      </svg>

      {/* String line */}
      <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-700/50"></div>

      {/* Lights */}
      <div className="absolute top-0 left-0 right-0 flex justify-evenly px-4">
        {lights.map((light) => (
          <div
            key={light.id}
            className="relative"
            style={{
              animationDelay: `${light.delay}s`,
            }}
          >
            {/* Wire */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-gray-600/70"></div>
            
            {/* Light bulb */}
            <div
              className={`relative top-10 w-6 h-8 ${light.color} rounded-b-full animate-pulse shadow-lg`}
              style={{
                animationDuration: '1.5s',
                animationDelay: `${light.delay}s`,
                boxShadow: `0 0 15px currentColor`,
              }}
            >
              {/* Light cap */}
              <div className="absolute -top-1 left-0 right-0 h-2 bg-gray-700 rounded-t"></div>
              
              {/* Light shine */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent rounded-b-full"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChristmasLights;
