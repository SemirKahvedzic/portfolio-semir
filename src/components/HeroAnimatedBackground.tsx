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

    // Clean 3D Grid System
    const gridSize = 6;
    const spacing = 100;
    const nodes: Array<{
      x: number;
      y: number;
      z: number;
      baseX: number;
      baseY: number;
      baseZ: number;
      vz: number;
    }> = [];

    // Create organized 3D grid
    const createGrid = () => {
      for (let x = 0; x < gridSize; x++) {
        for (let y = 0; y < gridSize; y++) {
          for (let z = 0; z < 4; z++) {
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
              vz: 0.2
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

    let time = 0;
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
        time += 0.01;

        // Update nodes
        nodes.forEach(node => {
          node.z -= node.vz;
          if (node.z < -100) {
            node.z = 400;
          }

          // Mouse interaction - subtle
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 180) {
            const force = (180 - distance) / 180;
            node.x = node.baseX + dx * force * 0.05;
            node.y = node.baseY + dy * force * 0.05;
          } else {
            node.x += (node.baseX - node.x) * 0.08;
            node.y += (node.baseY - node.y) * 0.08;
          }
        });

        // Draw clean grid connections and nodes
        nodes.forEach((node, i) => {
          const pos = project3D(node.x, node.y, node.z);
          
          // Connect to nearby nodes
          nodes.forEach((otherNode, j) => {
            if (i < j) {
              const dx = node.x - otherNode.x;
              const dy = node.y - otherNode.y;
              const dz = node.z - otherNode.z;
              const distance3D = Math.sqrt(dx * dx + dy * dy + dz * dz);

              if (distance3D < spacing * 1.45) {
                const otherPos = project3D(otherNode.x, otherNode.y, otherNode.z);
                const opacity = Math.max(0, 1 - distance3D / (spacing * 1.45)) * pos.scale * 0.3;
                
                ctx.save();
                ctx.globalAlpha = opacity;
                ctx.beginPath();
                ctx.moveTo(pos.x, pos.y);
                ctx.lineTo(otherPos.x, otherPos.y);
                
                // Gradient line
                const gradient = ctx.createLinearGradient(pos.x, pos.y, otherPos.x, otherPos.y);
                gradient.addColorStop(0, 'rgba(0, 212, 255, 0.8)');
                gradient.addColorStop(1, 'rgba(64, 224, 208, 0.6)');
                ctx.strokeStyle = gradient;
                ctx.lineWidth = 1.2 * pos.scale;
                ctx.stroke();
                ctx.restore();
              }
            }
          });

          // Draw refined node
          if (pos.scale > 0.25) {
            ctx.save();
            ctx.globalAlpha = pos.scale;
            
            // Soft glow
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 10 * pos.scale, 0, Math.PI * 2);
            const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 10 * pos.scale);
            gradient.addColorStop(0, 'rgba(100, 240, 255, 0.6)');
            gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.3)');
            gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
            ctx.fillStyle = gradient;
            ctx.fill();
            
            // Clean core
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, 2.5 * pos.scale, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(200, 255, 255, 1)';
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
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
};

export default HeroAnimatedBackground;