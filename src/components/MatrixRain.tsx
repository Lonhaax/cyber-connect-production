'use client';

import { useEffect, useRef } from 'react';

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const chars =
      'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let cols: number;
    let drops: number[];

    function resize() {
      canvas!.width  = window.innerWidth;
      canvas!.height = window.innerHeight;
      cols  = Math.floor(canvas!.width / 14);
      drops = Array.from({ length: cols }, () => Math.random() * -100);
    }

    function draw() {
      ctx.fillStyle = 'rgba(5,10,14,0.055)';
      ctx.fillRect(0, 0, canvas!.width, canvas!.height);
      ctx.fillStyle = '#00f0ff';
      ctx.font = '14px "Share Tech Mono",monospace';
      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.globalAlpha = Math.random() * 0.6 + 0.1;
        ctx.fillText(char, i * 14, drops[i] * 14);
        ctx.globalAlpha = 1;
        if (drops[i] * 14 > canvas!.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.5;
      }
    }

    resize();
    window.addEventListener('resize', resize);
    const interval = setInterval(draw, 40);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 opacity-[0.12] pointer-events-none"
    />
  );
}
