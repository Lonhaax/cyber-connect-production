'use client';

import { useEffect, useRef } from 'react';

const STATS = [
  { target: 84291, label: 'Nodes Online',  suffix: ''     },
  { target: 99,    label: 'Uptime',        suffix: '%'    },
  { target: 256,   label: 'Encryption',    suffix: '-bit' },
];

export default function Hero() {
  const countersRef = useRef<HTMLDivElement>(null);
  const started     = useRef(false);

  useEffect(() => {
    const els = countersRef.current?.querySelectorAll<HTMLElement>('[data-target]');
    if (!els) return;

    function start() {
      if (started.current) return;
      const rect = countersRef.current!.getBoundingClientRect();
      if (rect.top > window.innerHeight) return;
      started.current = true;

      els!.forEach(el => {
        const target = parseInt(el.dataset.target!, 10);
        const steps  = 1800 / 16;
        let   cur    = 0;
        const timer  = setInterval(() => {
          cur += target / steps;
          if (cur >= target) { el.textContent = target.toLocaleString(); clearInterval(timer); }
          else               { el.textContent = Math.floor(cur).toLocaleString(); }
        }, 16);
      });
    }

    window.addEventListener('scroll', start, { passive: true });
    start();
    return () => window.removeEventListener('scroll', start);
  }, []);

  return (
    <section className="min-h-screen flex items-center px-8 pt-28 pb-16 max-w-6xl mx-auto gap-16">
      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="font-mono text-[0.82rem] text-cyber-green tracking-widest mb-5 opacity-90">
          // SYSTEM ONLINE — v4.2.6
        </p>

        <h1 className="font-head font-black uppercase leading-none tracking-tight mb-6 text-white"
            style={{ fontSize: 'clamp(3rem,7vw,6rem)' }}>
          <span className="glitch" data-text="HACK THE">HACK THE</span>
          <br />
          <span className="glitch text-cyber-cyan" data-text="FUTURE">FUTURE</span>
        </h1>

        <p className="text-cyber-dim text-lg max-w-md mb-10 leading-relaxed">
          The decentralised cyber-intelligence network for next-generation operatives.
          Secure. Anonymous. Unstoppable.
        </p>

        <div className="flex gap-4 flex-wrap mb-12">
          <a
            href="#shop"
            className="font-head text-[0.75rem] font-bold tracking-widest bg-cyber-cyan text-cyber-bg border border-cyber-cyan px-8 py-3 hover:bg-white hover:border-white transition-all shadow-glow hover:shadow-lg"
          >
            ACCESS NETWORK
          </a>
          <a
            href="#about"
            className="font-head text-[0.75rem] font-bold tracking-widest border border-cyber-cyan/30 text-cyber-text px-8 py-3 hover:border-cyber-cyan hover:text-cyber-cyan transition-all"
          >
            LEARN MORE
          </a>
        </div>

        {/* Stats */}
        <div ref={countersRef} className="flex gap-10 flex-wrap">
          {STATS.map(s => (
            <div key={s.label} className="flex flex-col">
              <span className="font-head font-black text-cyber-cyan text-3xl tracking-widest leading-none"
                    style={{ textShadow: '0 0 12px rgba(0,240,255,0.5)' }}>
                <span data-target={s.target}>0</span>
                <span className="text-xl opacity-70">{s.suffix}</span>
              </span>
              <span className="font-mono text-[0.72rem] text-cyber-dim uppercase tracking-widest mt-1">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Hex visual */}
      <div className="hidden lg:block flex-1 min-w-0 max-w-[520px] aspect-square relative">
        <HexGrid />
      </div>
    </section>
  );
}

function HexGrid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const total = 54;
    const hexes: HTMLDivElement[] = [];

    for (let i = 0; i < total; i++) {
      const h = document.createElement('div');
      h.style.cssText = `
        position:absolute; width:52px; height:60px;
        clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);
        background:rgba(0,240,255,0.03); border:1px solid rgba(0,240,255,0.09);
        transition:background .6s,border-color .6s,box-shadow .6s;
      `;
      container.appendChild(h);
      hexes.push(h);
    }

    function layout() {
      const W = container!.offsetWidth, H = container!.offsetHeight;
      const cols = Math.floor(W / (52 * 0.78));
      hexes.forEach((h, idx) => {
        const col = idx % cols, row = Math.floor(idx / cols);
        h.style.left = col * 52 * 0.78 + 'px';
        h.style.top  = row * 60 * 0.76 + (col % 2 ? 60 * 0.38 : 0) + 'px';
      });
    }

    layout();
    window.addEventListener('resize', layout);

    const interval = setInterval(() => {
      const h = hexes[Math.floor(Math.random() * hexes.length)];
      h.style.background  = 'rgba(0,240,255,0.12)';
      h.style.borderColor = 'rgba(0,240,255,0.5)';
      h.style.boxShadow   = '0 0 14px rgba(0,240,255,0.25)';
      setTimeout(() => {
        h.style.background  = 'rgba(0,240,255,0.03)';
        h.style.borderColor = 'rgba(0,240,255,0.09)';
        h.style.boxShadow   = 'none';
      }, 800);
    }, 120);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', layout);
      container.innerHTML = '';
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full relative overflow-hidden" />;
}
