
import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  shadowColor: string;
}

const COLOR_PALETTE = [
  { color: '#ff4d00', shadow: '#ff4d00' }, // FYNX Orange
  { color: '#00f2ff', shadow: '#00f2ff' }, // Cyan
  { color: '#bc00ff', shadow: '#bc00ff' }, // Purple
  { color: '#ffd700', shadow: '#ffd700' }, // Gold
  { color: '#ffffff', shadow: '#ffffff' }  // White
];

const MONO_PALETTE = [
  { color: '#ffffff', shadow: '#ffffff' },
  { color: '#a1a1aa', shadow: '#a1a1aa' },
  { color: '#3f3f46', shadow: '#3f3f46' },
  { color: '#e4e4e7', shadow: '#e4e4e7' }
];

interface MouseEffectProps {
  isBwTheme?: boolean;
}

const MouseEffect: React.FC<MouseEffectProps> = ({ isBwTheme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, active: false });
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticle = (x: number, y: number, isClick: boolean = false) => {
      const count = isClick ? 20 : 1;
      const palette = isBwTheme ? MONO_PALETTE : COLOR_PALETTE;
      for (let i = 0; i < count; i++) {
        const paletteItem = palette[Math.floor(Math.random() * palette.length)];
        const angle = Math.random() * Math.PI * 2;
        const speed = isClick ? Math.random() * 6 + 3 : Math.random() * 2;
        
        particles.current.push({
          x,
          y,
          size: Math.random() * 2.5 + 1,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          maxLife: isClick ? 0.01 : 0.015,
          color: paletteItem.color,
          shadowColor: paletteItem.shadow
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      mouse.current.active = true;

      const dist = Math.hypot(mouse.current.x - mouse.current.lastX, mouse.current.y - mouse.current.lastY);
      if (dist > 4) {
        createParticle(e.clientX, e.clientY);
        mouse.current.lastX = e.clientX;
        mouse.current.lastY = e.clientY;
      }
    };

    const handleClick = (e: MouseEvent) => {
      createParticle(e.clientX, e.clientY, true);
    };

    const animate = () => {
      frameRef.current++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (mouse.current.active) {
        const hue = (frameRef.current % 360);
        const gradient = ctx.createRadialGradient(
          mouse.current.x, mouse.current.y, 0,
          mouse.current.x, mouse.current.y, 200
        );
        
        if (isBwTheme) {
          gradient.addColorStop(0, `rgba(255, 255, 255, 0.05)`);
        } else {
          gradient.addColorStop(0, `hsla(${hue}, 100%, 50%, 0.1)`);
        }
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < particles.current.length; i++) {
        const p = particles.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.maxLife;

        if (p.life <= 0) {
          particles.current.splice(i, 1);
          i--;
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.shadowBlur = (isBwTheme ? 4 : 8) * p.life;
        ctx.shadowColor = p.shadowColor;
        
        ctx.fillStyle = p.color + Math.floor(p.life * 255).toString(16).padStart(2, '0');
        ctx.fill();
      }
      
      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleClick);
    
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleClick);
    };
  }, [isBwTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
};

export default MouseEffect;
