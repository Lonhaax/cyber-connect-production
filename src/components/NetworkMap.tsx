'use client';

import { useEffect, useRef } from 'react';

const NODES = [
  { px: 0.22, py: 0.28, label: 'LONDON'       },
  { px: 0.47, py: 0.24, label: 'BERLIN'        },
  { px: 0.52, py: 0.26, label: 'PARIS'         },
  { px: 0.65, py: 0.32, label: 'TOKYO'         },
  { px: 0.62, py: 0.35, label: 'SHANGHAI'      },
  { px: 0.55, py: 0.20, label: 'MOSCOW'        },
  { px: 0.28, py: 0.48, label: 'SÃO PAULO'     },
  { px: 0.53, py: 0.55, label: 'JOHANNESBURG'  },
  { px: 0.73, py: 0.60, label: 'SYDNEY'        },
  { px: 0.18, py: 0.29, label: 'NEW YORK'      },
];

export default function NetworkMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let W: number, H: number;
    type Node = { x: number; y: number; pulse: number };
    let nodes: Node[] = [];
    type Packet = { from: number; to: number; t: number; speed: number };
    let packets: Packet[] = [];
    let rafId: number;

    function init() {
      W = canvas!.offsetWidth;
      H = canvas!.offsetHeight || 400;
      canvas!.width  = W;
      canvas!.height = H;
      nodes   = NODES.map(n => ({ x: n.px * W, y: n.py * H, pulse: 0 }));
      packets = [];
      for (let i = 0; i < 6; i++) spawnPacket();
    }

    function spawnPacket() {
      const from = Math.floor(Math.random() * nodes.length);
      let   to: number;
      do { to = Math.floor(Math.random() * nodes.length); } while (to === from);
      packets.push({ from, to, t: Math.random(), speed: 0.004 + Math.random() * 0.004 });
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = 'rgba(0,240,255,0.04)'; ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
      for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }

      // Edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x, dy = nodes[j].y - nodes[i].y;
          const d  = Math.hypot(dx, dy);
          if (d < W * 0.38) {
            ctx.strokeStyle = `rgba(0,240,255,${(1 - d / (W * 0.38)) * 0.22})`;
            ctx.lineWidth   = 1;
            ctx.setLineDash([4, 8]);
            ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }

      // Packets
      packets = packets.filter((p, idx) => {
        p.t += p.speed;
        if (p.t >= 1) { nodes[p.to].pulse = 0.01; setTimeout(spawnPacket, Math.random() * 1000 + 200); return false; }
        const f = nodes[p.from], t = nodes[p.to];
        const x = f.x + (t.x - f.x) * p.t, y = f.y + (t.y - f.y) * p.t;
        const x0 = f.x + (t.x - f.x) * Math.max(0, p.t - 0.12), y0 = f.y + (t.y - f.y) * Math.max(0, p.t - 0.12);
        const g = ctx.createLinearGradient(x0, y0, x, y);
        g.addColorStop(0, 'rgba(0,240,255,0)'); g.addColorStop(1, 'rgba(0,240,255,0.6)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#00f0ff'; ctx.shadowBlur = 8; ctx.shadowColor = '#00f0ff'; ctx.fill(); ctx.shadowBlur = 0;
        return true;
      });

      // Nodes
      nodes.forEach(n => {
        if (n.pulse > 0) {
          ctx.beginPath(); ctx.arc(n.x, n.y, 4 + n.pulse * 18, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(0,240,255,${0.6 - n.pulse * 0.6})`; ctx.lineWidth = 1.5; ctx.stroke();
          n.pulse = Math.min(n.pulse + 0.05, 1); if (n.pulse >= 1) n.pulse = 0;
        }
        ctx.beginPath(); ctx.arc(n.x, n.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#00f0ff'; ctx.shadowBlur = 12; ctx.shadowColor = '#00f0ff'; ctx.fill(); ctx.shadowBlur = 0;
      });

      rafId = requestAnimationFrame(draw);
    }

    init();
    window.addEventListener('resize', init);
    draw();
    return () => { cancelAnimationFrame(rafId); window.removeEventListener('resize', init); };
  }, []);

  return (
    <section id="network" className="py-24 bg-cyber-bg">
      <div className="max-w-6xl mx-auto px-8">
        <p className="font-mono text-[0.8rem] text-cyber-cyan tracking-widest mb-5 opacity-80">
          // 03 — NETWORK
        </p>
        <h2 className="font-head font-black uppercase text-white leading-tight mb-12 text-center"
            style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Global Node <span className="text-cyber-cyan">Infrastructure</span>
        </h2>

        <div className="relative border border-cyber-cyan/10 rounded overflow-hidden"
             style={{ background: 'linear-gradient(180deg,rgba(0,240,255,0.02) 0%,transparent 100%)' }}>
          <canvas ref={canvasRef} className="block w-full h-[400px]" />
          {/* Labels */}
          <div className="absolute inset-0 pointer-events-none">
            {NODES.map(n => (
              <div
                key={n.label}
                className="absolute flex flex-col items-center gap-1"
                style={{ top: `${n.py * 100}%`, left: `${n.px * 100}%`, transform: 'translate(-50%,-50%)' }}
              >
                <div className="relative w-2.5 h-2.5">
                  <div className="absolute inset-0 rounded-full bg-cyber-cyan shadow-glow" />
                  <div className="absolute top-1/2 left-1/2 w-2.5 h-2.5 rounded-full border border-cyber-cyan"
                       style={{ animation: 'pulse-ring 2s cubic-bezier(0,0,0.2,1) infinite' }} />
                </div>
                <span className="font-mono text-[0.5rem] text-cyber-cyan tracking-widest whitespace-nowrap opacity-80">
                  {n.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
