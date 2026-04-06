const SERVICES = [
  { index: '01', title: 'Secure Mesh Network',    desc: 'Self-healing, peer-to-peer topology that routes around damage automatically. No central server to target.' },
  { index: '02', title: 'Encrypted Comms',         desc: 'End-to-end encrypted messaging, voice, and data transfer with perfect forward secrecy on every session.' },
  { index: '03', title: 'Threat Intelligence',     desc: 'Real-time feeds from global honeynets and dark-web monitors. Know what\'s coming before it arrives.' },
  { index: '04', title: 'Anonymous Routing',       desc: 'Multi-hop onion routing with rotating exit nodes. Your origin is never exposed — ever.' },
  { index: '05', title: 'Dark Web Monitoring',     desc: 'Continuous automated crawling across hidden services. Alerts when your assets are mentioned or traded.' },
  { index: '06', title: 'Federated Identity',      desc: 'Cryptographic identity management with zero personal data exposure. You own your keys, you own your identity.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-cyber-bg2 relative overflow-hidden">
      <div className="absolute -bottom-48 -left-48 w-[600px] h-[600px] rounded-full pointer-events-none"
           style={{ background: 'radial-gradient(circle,rgba(255,0,170,0.04) 0%,transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-8">
        <p className="font-mono text-[0.8rem] text-cyber-cyan tracking-widest mb-5 opacity-80">
          // 02 — SERVICES
        </p>
        <h2 className="font-head font-black uppercase text-white leading-tight mb-12 text-center"
            style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          What We <span className="text-cyber-cyan">Deploy</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(s => (
            <div
              key={s.index}
              className="relative bg-cyber-bg3 border border-cyber-cyan/15 p-8 transition-all duration-300
                         hover:-translate-y-1 hover:border-cyber-cyan/40
                         hover:shadow-[0_0_30px_rgba(0,240,255,0.12)]
                         group overflow-hidden"
            >
              <span className="absolute top-5 right-5 font-head text-[0.6rem] tracking-widest
                               text-cyber-cyan/20 group-hover:text-cyber-cyan/60 transition-colors">
                {s.index}
              </span>

              <h3 className="font-head font-bold text-[0.88rem] uppercase tracking-widest text-white mb-3">
                {s.title}
              </h3>
              <p className="text-cyber-dim text-[0.95rem] leading-relaxed mb-5">{s.desc}</p>

              <a
                href="#contact"
                className="font-head text-[0.68rem] font-bold tracking-widest text-cyber-cyan
                           inline-flex items-center gap-1 group/link"
              >
                ACCESS
                <span className="transition-transform group-hover/link:translate-x-1">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
