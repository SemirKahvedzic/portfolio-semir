import { useEffect, useRef } from 'react';

const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    
    const deferredResize = () => {
      requestAnimationFrame(resizeCanvas);
    };
    window.addEventListener('resize', deferredResize);

    // Circuit paths
    const paths: Array<{
      points: Array<{ x: number; y: number }>;
      pulses: Array<{ position: number; speed: number; brightness: number }>;
    }> = [];

    // Generate circuit paths
    const createCircuitPaths = () => {
      const numPaths = 20;
      
      for (let i = 0; i < numPaths; i++) {
        const points: Array<{ x: number; y: number }> = [];
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        
        points.push({ x, y });
        
        // Create path segments
        const segments = 5 + Math.floor(Math.random() * 5);
        for (let j = 0; j < segments; j++) {
          const direction = Math.random() > 0.5 ? 'horizontal' : 'vertical';
          const length = 60 + Math.random() * 120;
          
          if (direction === 'horizontal') {
            x += (Math.random() > 0.5 ? 1 : -1) * length;
          } else {
            y += (Math.random() > 0.5 ? 1 : -1) * length;
          }
          
          points.push({ x, y });
        }
        
        paths.push({
          points,
          pulses: [
            { position: Math.random(), speed: 0.002 + Math.random() * 0.003, brightness: 0.7 + Math.random() * 0.3 }
          ]
        });
      }
    };

    createCircuitPaths();

    let lastTime = 0;
    const targetFPS = 30;
    const frameInterval = 1000 / targetFPS;

    const animate = (currentTime: number) => {
      if (currentTime - lastTime >= frameInterval) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        paths.forEach((path) => {
          // Draw circuit path
          ctx.save();
          ctx.strokeStyle = 'rgba(0, 212, 255, 0.25)';
          ctx.lineWidth = 1.5;
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(0, 212, 255, 0.4)';
          
          ctx.beginPath();
          path.points.forEach((point, i) => {
            if (i === 0) {
              ctx.moveTo(point.x, point.y);
            } else {
              ctx.lineTo(point.x, point.y);
            }
          });
          ctx.stroke();
          ctx.restore();

          // Draw connection nodes
          path.points.forEach((point, i) => {
            if (i > 0 && i < path.points.length - 1) {
              ctx.save();
              ctx.fillStyle = 'rgba(0, 255, 255, 0.5)';
              ctx.shadowBlur = 6;
              ctx.shadowColor = 'rgba(0, 255, 255, 0.6)';
              ctx.beginPath();
              ctx.arc(point.x, point.y, 2.5, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          });

          // Update and draw pulses
          path.pulses.forEach((pulse) => {
            pulse.position += pulse.speed;
            if (pulse.position > 1) pulse.position = 0;

            // Calculate pulse position along path
            const totalSegments = path.points.length - 1;
            const currentSegment = Math.floor(pulse.position * totalSegments);
            const segmentProgress = (pulse.position * totalSegments) % 1;
            
            if (currentSegment < totalSegments) {
              const start = path.points[currentSegment];
              const end = path.points[currentSegment + 1];
              
              const pulseX = start.x + (end.x - start.x) * segmentProgress;
              const pulseY = start.y + (end.y - start.y) * segmentProgress;

              // Draw pulse glow
              ctx.save();
              ctx.globalAlpha = pulse.brightness * 0.8;
              
              const gradient = ctx.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, 12);
              gradient.addColorStop(0, 'rgba(0, 255, 255, 0.9)');
              gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.5)');
              gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
              
              ctx.fillStyle = gradient;
              ctx.beginPath();
              ctx.arc(pulseX, pulseY, 12, 0, Math.PI * 2);
              ctx.fill();
              
              // Pulse core
              ctx.fillStyle = 'rgba(200, 255, 255, 0.9)';
              ctx.beginPath();
              ctx.arc(pulseX, pulseY, 3, 0, Math.PI * 2);
              ctx.fill();
              
              ctx.restore();
            }
          });
        });
        
        lastTime = currentTime;
      }

      requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      window.removeEventListener('resize', deferredResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.4 }}
    />
  );
};

export default AnimatedBackground;
