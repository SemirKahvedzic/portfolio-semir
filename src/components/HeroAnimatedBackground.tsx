import { useEffect, useRef } from 'react';

const HeroAnimatedBackground = () => {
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

    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(resizeCanvas);
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Circuit paths
    const paths: Array<{
      points: Array<{ x: number; y: number }>;
      pulses: Array<{ position: number; speed: number; brightness: number }>;
    }> = [];

    // Generate circuit paths - only on sides, not in center
    const createCircuitPaths = () => {
      const numPaths = 8;
      const centerExclusionWidth = canvas.width * 0.5; // Exclude 50% of center width
      const leftBoundary = (canvas.width - centerExclusionWidth) / 2;
      const rightBoundary = (canvas.width + centerExclusionWidth) / 2;
      
      for (let i = 0; i < numPaths; i++) {
        const points: Array<{ x: number; y: number }> = [];
        
        // Start on left or right side only
        const onLeftSide = Math.random() > 0.5;
        let x = onLeftSide 
          ? Math.random() * leftBoundary 
          : rightBoundary + Math.random() * (canvas.width - rightBoundary);
        let y = Math.random() * canvas.height;
        
        points.push({ x, y });
        
        // Create smaller path segments
        const segments = 3 + Math.floor(Math.random() * 3);
        for (let j = 0; j < segments; j++) {
          const direction = Math.random() > 0.5 ? 'horizontal' : 'vertical';
          const length = 50 + Math.random() * 80;
          
          if (direction === 'horizontal') {
            const delta = (Math.random() > 0.5 ? 1 : -1) * length;
            const newX = x + delta;
            
            // Keep on same side
            if (onLeftSide && newX < leftBoundary) {
              x = newX;
            } else if (!onLeftSide && newX > rightBoundary) {
              x = newX;
            }
          } else {
            y += (Math.random() > 0.5 ? 1 : -1) * length;
          }
          
          // Keep within bounds
          x = Math.max(0, Math.min(canvas.width, x));
          y = Math.max(0, Math.min(canvas.height, y));
          
          points.push({ x, y });
        }
        
        paths.push({
          points,
          pulses: [
            { position: 0, speed: 0.003 + Math.random() * 0.004, brightness: 0.6 + Math.random() * 0.2 }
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
          // Draw circuit path - smaller
          ctx.save();
          ctx.strokeStyle = 'rgba(0, 212, 255, 0.25)';
          ctx.lineWidth = 1.5;
          ctx.shadowBlur = 3;
          ctx.shadowColor = 'rgba(0, 212, 255, 0.5)';
          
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

          // Draw smaller connection nodes
          path.points.forEach((point, i) => {
            if (i > 0 && i < path.points.length - 1) {
              ctx.save();
              ctx.fillStyle = 'rgba(0, 255, 255, 0.5)';
              ctx.shadowBlur = 5;
              ctx.shadowColor = 'rgba(0, 255, 255, 0.6)';
              ctx.beginPath();
              ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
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

              // Draw smaller pulse glow
              ctx.save();
              ctx.globalAlpha = pulse.brightness * 0.7;
              
              const gradient = ctx.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, 10);
              gradient.addColorStop(0, 'rgba(0, 255, 255, 1)');
              gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.6)');
              gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
              
              ctx.fillStyle = gradient;
              ctx.beginPath();
              ctx.arc(pulseX, pulseY, 10, 0, Math.PI * 2);
              ctx.fill();
              
              // Smaller pulse core
              ctx.fillStyle = 'rgba(200, 255, 255, 1)';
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
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.5 }}
    />
  );
};

export default HeroAnimatedBackground;