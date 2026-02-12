import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  baseX: number;
  baseY: number;
  density: number;
  opacity: number;
  hue: number;
}

const ParticleField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const init = () => {
      const particleCount = Math.min(Math.floor((width * height) / 8000), 200);
      particlesRef.current = [];

      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const size = Math.random() * 2 + 0.5;
        const hue = Math.random() * 60 + 280; // Purple to pink range (280-340)
        
        particlesRef.current.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          size,
          color: `hsla(${hue}, 70%, 50%, `,
          baseX: x,
          baseY: y,
          density: (Math.random() * 20) + 1,
          opacity: Math.random() * 0.4 + 0.3,
          hue
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      const isMobile = width < 768;
      const mouse = mouseRef.current;

      particlesRef.current.forEach(p => {
        // Idle drift
        p.x += p.vx;
        p.y += p.vy;

        // Interaction
        if (!isMobile && mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          
          // Smooth attraction force
          const maxDistance = 250;
          if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance;
            
            // Orbiting effect: add perpendicular force
            const orbitMultiplier = 0.5;
            const orbitX = -forceDirectionY * orbitMultiplier * force;
            const orbitY = forceDirectionX * orbitMultiplier * force;

            p.vx += (forceDirectionX * force * 0.05) + orbitX;
            p.vy += (forceDirectionY * force * 0.05) + orbitY;
          }
        }

        // Apply friction to velocities for stability
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Wall bounce
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Avoid text area (approx center-left)
        // We reduce opacity instead of pushing them away for a cleaner look
        let finalOpacity = p.opacity;
        const textRegionX = width * 0.3;
        const textRegionY = height * 0.5;
        const distToText = Math.sqrt(Math.pow(p.x - textRegionX, 2) + Math.pow(p.y - textRegionY, 2));
        if (distToText < 300) {
          finalOpacity *= (distToText / 300) * 0.5;
        }

        // Draw
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${finalOpacity})`;
        
        const isDark = document.documentElement.classList.contains('dark');
        
        // Soft glow effect
        if (p.size > 1.2) {
          ctx.shadowBlur = isDark ? 10 : 4;
          ctx.shadowColor = isDark 
            ? `hsla(${p.hue}, 70%, 60%, 0.3)`
            : `hsla(${p.hue}, 70%, 40%, 0.2)`;
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    init();
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 mix-blend-multiply dark:mix-blend-screen"
      style={{ background: 'transparent' }}
    />
  );
};

export default ParticleField;
