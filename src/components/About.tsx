export default function About() {
  const features = [
    'Zero-knowledge architecture',
    'Military-grade AES-256 encryption',
    'Onion-routed traffic by default',
    'Open-source, audited codebase',
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden"
             style={{ background: 'linear-gradient(180deg,#050a0e 0%,#0a1520 100%)' }}>
      {/* Glow blob */}
      <div className="absolute -top-48 -right-48 w-[600px] h-[600px] rounded-full pointer-events-none"
           style={{ background: 'radial-gradient(circle,rgba(0,240,255,0.05) 0%,transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-8">
        <p className="font-mono text-[0.8rem] text-cyber-cyan tracking-widest mb-5 opacity-80">
          // 01 — ABOUT
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Text */}
          <div>
            <h2 className="font-head font-black uppercase text-white leading-tight mb-6"
                style={{ fontSize:'clamp(2rem,4vw,3rem)' }}>
              Built for the<br />
              <span className="text-cyber-cyan">Digital Underground</span>
            </h2>
            <p className="text-cyber-dim mb-4 leading-relaxed">
              CyberConnect is a next-generation secure communications platform engineered for those
              who demand absolute privacy, blazing speed, and zero compromise.
            </p>
            <p className="text-cyber-dim mb-8 leading-relaxed">
              Our decentralised architecture means no single point of failure. No backdoors.
              No surveillance. Just pure, encrypted signal from node to node.
            </p>
            <ul className="space-y-3">
              {features.map(f => (
                <li key={f} className="font-mono text-[0.88rem] text-cyber-text flex items-center gap-3">
                  <span className="text-cyber-green">▸</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Terminal */}
          <div className="rounded-md overflow-hidden border border-cyber-cyan/15"
               style={{ background:'#02080d', boxShadow:'0 0 60px rgba(0,240,255,0.08)' }}>
            <div className="flex items-center gap-2 px-4 py-3 border-b border-cyber-cyan/10 bg-cyber-bg3">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="font-mono text-[0.75rem] text-cyber-dim ml-2">node@cyberconnect:~</span>
            </div>
            <div className="p-5 font-mono text-[0.82rem] leading-loose min-h-[240px]">
              {[
                { prompt: true,  text: 'connect --secure --anon',     colour: 'text-cyber-cyan' },
                { prompt: false, text: '> Initialising secure channel...', colour: 'text-cyber-dim' },
                { prompt: false, text: '> Routing via 7 nodes... OK',  colour: 'text-cyber-green' },
                { prompt: false, text: '> Encryption: AES-256-GCM',    colour: 'text-cyber-dim'  },
                { prompt: true,  text: 'status --all',                 colour: 'text-cyber-cyan' },
                { prompt: false, text: '  NODES   : 84,291 active',    colour: 'text-cyber-dim'  },
                { prompt: false, text: '  THREATS : 0 detected',       colour: 'text-cyber-green'},
                { prompt: false, text: '  LATENCY : 3ms',              colour: 'text-cyber-dim'  },
              ].map((l, i) => (
                <div key={i} className="flex gap-2">
                  {l.prompt && <span className="text-cyber-green">$</span>}
                  <span className={l.prompt ? l.colour : `ml-5 ${l.colour}`}>{l.text}</span>
                </div>
              ))}
              <div className="flex gap-2 mt-1">
                <span className="text-cyber-green">$</span>
                <span className="inline-block w-2 h-4 bg-cyber-cyan cursor-blink align-middle" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
