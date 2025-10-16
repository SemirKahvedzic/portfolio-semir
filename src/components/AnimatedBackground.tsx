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

    // 3D Grid System
    const gridSize = 10;
    const spacing = 70;
    const nodes: Array<{
      x: number;
      y: number;
      z: number;
      baseX: number;
      baseY: number;
      baseZ: number;
      vz: number;
    }> = [];

    // Create 3D grid nodes
    const createGrid = () => {
      for (let x = 0; x < gridSize; x++) {
        for (let y = 0; y < gridSize; y++) {
          for (let z = 0; z < 6; z++) {
            const baseX = (x - gridSize / 2) * spacing + canvas.width / 2;
            const baseY = (y - gridSize / 2) * spacing + canvas.height / 2;
            const baseZ = z * spacing;
            
            nodes.push({
              x: baseX,
              y: baseY,
              z: baseZ,
              baseX,
              baseY,
              baseZ,
              vz: 0.25
            });
          }
        }
      }
    };

    createGrid();

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let lastTime = 0;
    const targetFPS = 30;
    const frameInterval = 1000 / targetFPS;

    const project3D = (x: number, y: number, z: number) => {
      const perspective = 600;
      const scale = perspective / (perspective + z);
      return {
        x: x * scale + (canvas.width / 2) * (1 - scale),
        y: y * scale + (canvas.height / 2) * (1 - scale),
        scale: scale
      };
    };

    const animate = (currentTime: number) => {
      if (currentTime - lastTime >= frameInterval) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update nodes
        nodes.forEach(node => {
          node.z -= node.vz;
          if (node.z < -100) {
            node.z = 450;
          }

          // Mouse interaction
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 120) {
            const force = (120 - distance) / 120;
            node.x = node.baseX + dx * force * 0.08;
            node.y = node.baseY + dy * force * 0.08;
          } else {
            node.x += (node.baseX - node.x) * 0.03;
            node.y += (node.baseY - node.y) * 0.03;
          }
        });

        // Draw connections
        nodes.forEach((node, i) => {
          const pos = project3D(node.x, node.y, node.z);
          
          // Connect to nearby nodes
          nodes.forEach((otherNode, j) => {
            if (i < j) {
              const dx = node.x - otherNode.x;
              const dy = node.y - otherNode.y;
              const dz = node.z - otherNode.z;
              const distance3D = Math.sqrt(dx * dx + dy * dy + dz * dz);

              if (distance3D < spacing * 1.5) {
                const otherPos = project3D(otherNode.x, otherNode.y, otherNode.z);
                const opacity = Math.max(0, 1 - distance3D / (spacing * 1.5)) * pos.scale * 0.3;
                
                ctx.save();
                ctx.globalAlpha = opacity;
                ctx.beginPath();
                ctx.moveTo(pos.x, pos.y);
                ctx.lineTo(otherPos.x, otherPos.y);
                ctx.strokeStyle = 'rgba(0, 212, 255, 1)';
                ctx.lineWidth = 0.8 * pos.scale;
                ctx.stroke();
                ctx.restore();
              }
            }
          });

          // Draw node
          if (pos.scale > 0.15) {
            ctx.save();
            ctx.globalAlpha = pos.scale * 0.9;
            
            // Glow
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 6 * pos.scale, 0, Math.PI * 2);
            const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 6 * pos.scale);
            gradient.addColorStop(0, 'rgba(0, 255, 255, 0.7)');
            gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
            ctx.fillStyle = gradient;
            ctx.fill();
            
            // Core
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 2.5 * pos.scale, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 255, 255, 1)';
            ctx.fill();
            
            ctx.restore();
          }
        });
        
        lastTime = currentTime;
      }

      requestAnimationFrame(animate);
    };

    animate(0);

    return () => {
      window.removeEventListener('resize', deferredResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.5 }}
    />
  );
};

export default AnimatedBackground;
