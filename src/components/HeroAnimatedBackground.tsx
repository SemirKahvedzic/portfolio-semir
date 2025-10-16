import { useEffect, useRef } from 'react';

const HeroAnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to match hero section
    const resizeCanvas = () => {
      // Use window dimensions to avoid forced reflow from reading offsetWidth/offsetHeight
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const resizeObserver = new ResizeObserver(() => {
      // Use requestAnimationFrame to defer layout reads and prevent forced reflow
      requestAnimationFrame(resizeCanvas);
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Particle system optimized for hero section
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
      angle: number;
      baseX: number;
      baseY: number;
    }> = [];

    // Create hero-focused particles with cyber blue colors
    const createHeroParticles = () => {
      const colors = ['rgba(0, 212, 255, 0.7)', 'rgba(0, 255, 255, 0.6)', 'rgba(64, 224, 208, 0.5)'];
      
      for (let i = 0; i < 30; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        particles.push({
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 4 + 1.5,
          opacity: Math.random() * 0.8 + 0.4,
          color: colors[Math.floor(Math.random() * colors.length)],
          angle: Math.random() * Math.PI * 2
        });
      }
    };

    createHeroParticles();

    let time = 0;

    // Animation loop with frame limiting
    let lastTime = 0;
    const targetFPS = 30;
    const frameInterval = 1000 / targetFPS;

    const animate = (currentTime: number) => {
      if (currentTime - lastTime >= frameInterval) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      particles.forEach((particle, index) => {
        // Gentle orbital motion around base position
        particle.x = particle.baseX + Math.sin(time + particle.angle) * 30;
        particle.y = particle.baseY + Math.cos(time + particle.angle) * 20;

        // Slow drift
        particle.baseX += particle.vx;
        particle.baseY += particle.vy;

        // Boundary wrapping
        if (particle.baseX < -20) particle.baseX = canvas.width + 20;
        if (particle.baseX > canvas.width + 20) particle.baseX = -20;
        if (particle.baseY < -20) particle.baseY = canvas.height + 20;
        if (particle.baseY > canvas.height + 20) particle.baseY = -20;

        // Breathing opacity effect
        const breathingOpacity = particle.opacity * (0.8 + 0.4 * Math.sin(time * 2 + particle.angle));

        // Draw particle with glow effect
        ctx.save();
        ctx.globalAlpha = breathingOpacity;
        
        // Glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = particle.color.replace('0.6', '0.2');
        ctx.fill();
        
        // Core
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
        
        ctx.restore();

        // Draw subtle connections to nearby particles
        particles.forEach((otherParticle, otherIndex) => {
          if (index !== otherIndex) {
            const dx = particle.x - otherParticle.x;
            const dy = particle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
              ctx.save();
              ctx.globalAlpha = (1 - distance / 120) * 0.25;
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(otherParticle.x, otherParticle.y);
              ctx.strokeStyle = 'rgba(0, 212, 255, 0.6)';
              ctx.lineWidth = 0.5;
              ctx.stroke();
              ctx.restore();
            }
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
      style={{ opacity: 1 }}
    />
  );
};

export default HeroAnimatedBackground;