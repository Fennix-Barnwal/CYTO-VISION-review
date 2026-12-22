import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export const ScientificBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || shouldReduceMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = width < 640 ? 14 : 24;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      radius: Math.random() * 1.6 + 0.8,
      alpha: Math.random() * 0.35 + 0.15,
    }));

    const render = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(103, 232, 249, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18000) {
            const lineAlpha = (1 - distSq / 18000) * 0.09;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#030711]"
    >
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                opacity: [0.45, 0.62, 0.45],
                scale: [1, 1.06, 1],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-[22%] left-1/2 h-[640px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(14,116,144,0.28)_0%,rgba(15,23,42,0.08)_50%,transparent_75%)] blur-3xl"
      />
      <div className="absolute -bottom-[25%] -right-[10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.1)_0%,transparent_70%)] blur-3xl" />

      <div className="cv-scientific-grid absolute inset-0" />

      <svg
        className="absolute left-1/2 top-1/2 h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 opacity-[0.08]"
        viewBox="0 0 1000 1000"
        fill="none"
      >
        <circle
          cx="500"
          cy="500"
          r="320"
          stroke="#38BDF8"
          strokeWidth="0.8"
          strokeDasharray="4 10"
        />
        <circle cx="500" cy="500" r="430" stroke="#22D3EE" strokeWidth="0.6" />
        <ellipse
          cx="500"
          cy="500"
          rx="470"
          ry="210"
          transform="rotate(-24 500 500)"
          stroke="#7DD3FC"
          strokeWidth="0.6"
        />
        <ellipse
          cx="500"
          cy="500"
          rx="470"
          ry="210"
          transform="rotate(28 500 500)"
          stroke="#22D3EE"
          strokeWidth="0.5"
          strokeDasharray="2 8"
        />
      </svg>

      {!shouldReduceMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 opacity-80" />
      )}

      <div className="font-mono-tech fixed inset-x-8 top-6 hidden justify-between text-[10px] tracking-[0.22em] text-cyan-200/30 md:flex">
        <span>OPTIC.SYS // CYTO-VISION</span>
        <span>FOV // 63X OIL-IMMERSION</span>
      </div>
      <div className="font-mono-tech fixed inset-x-8 bottom-5 hidden justify-between text-[10px] tracking-[0.22em] text-slate-500/60 md:flex">
        <span>CALIBRATION: NOMINAL</span>
        <span>SECURE TELEMETRY LINK</span>
      </div>
    </div>
  );
};
