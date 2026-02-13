import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '@/data/PortfolioContext';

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
  hslBase: string;
}

const ParticleField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>();
  const { effectiveAccentColor } = usePortfolio();

  // Parse HSL from "H S% L%" string
  const getHslValues = (hslStr: string) => {
    const parts = hslStr.split(' ');
    return {
      h: parts[0] || '17',
      s: parts[1] || '100%',
      l: parts[2] || '55%'
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const { h, s, l } = getHslValues(effectiveAccentColor);

    const init = () => {
      const particleCount = Math.min(Math.floor((width * height) / 8000), 200);
      particlesRef.current = [];

      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const size = Math.random() * 2 + 0.5;
        
        particlesRef.current.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          size,
          color: `hsla(${h}, ${s}, ${l}, `,
          hslBase: `${h}, ${s}, ${l}`,
          baseX: x,
          baseY: y,
          density: (Math.random() * 20) + 1,
          opacity: Math.random() * 0.4 + 0.3,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      const isMobile = width < 768;
      const isDark = document.documentElement.classList.contains('dark');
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
          
          const maxDistance = 250;
          if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance;
            const orbitMultiplier = 0.5;
            const orbitX = -forceDirectionY * orbitMultiplier * force;
            const orbitY = forceDirectionX * orbitMultiplier * force;

            p.vx += (forceDirectionX * force * 0.05) + orbitX;
            p.vy += (forceDirectionY * force * 0.05) + orbitY;
          }
        }

        p.vx *= 0.98;
        p.vy *= 0.98;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        let finalOpacity = p.opacity;
        const textRegionX = width * 0.3;
        const textRegionY = height * 0.5;
        const distToText = Math.sqrt(Math.pow(p.x - textRegionX, 2) + Math.pow(p.y - textRegionY, 2));
        if (distToText < 300) {
          finalOpacity *= (distToText / 300) * 0.5;
        }

        // Use the latest effective accent color from context
        const { h: currentH, s: currentS, l: currentL } = getHslValues(effectiveAccentColor);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${currentH}, ${currentS}, ${currentL}, ${finalOpacity})`;
        
        if (p.size > 1.2) {
          ctx.shadowBlur = isDark ? 10 : 4;
          ctx.shadowColor = isDark 
            ? `hsla(${currentH}, ${currentS}, ${currentL}, 0.3)`
            : `hsla(${currentH}, ${currentS}, ${currentL}, 0.2)`;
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
  }, [effectiveAccentColor]); // Re-init if accent changes

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 mix-blend-multiply dark:mix-blend-screen"
      style={{ background: 'transparent' }}
    />
  );
};

export default ParticleField;
