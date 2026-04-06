'use client';

import { useEffect, useRef } from 'react';

export default function Footer() {
  const hashRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hex = '0123456789abcdef';
    const rand = () => Array.from({ length: 8 }, () => hex[Math.floor(Math.random() * 16)]).join('');
    if (hashRef.current) hashRef.current.textContent = rand() + '...';
    const t = setInterval(() => {
      if (hashRef.current) hashRef.current.textContent = rand() + '...';
    }, 3200);
    return () => clearInterval(t);
  }, []);

  const cols = [
    { title: 'NETWORK',   links: [['#about','About'],['#services','Services'],['#network','Node Map'],['#shop','Shop']] },
    { title: 'RESOURCES', links: [['#','Documentation'],['#','API Reference'],['#','Whitepaper'],['#','Open Source']] },
    { title: 'LEGAL',     links: [['#','Privacy Policy'],['#','Terms of Use'],['#','Bug Bounty'],['#','Security Policy']] },
  ];

  return (
    <footer className="bg-[#020609] border-t border-cyber-cyan/10 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <span className="font-head font-black text-lg text-white tracking-wide block mb-4">
              <span className="text-cyber-cyan">[</span>CYBER<span className="text-cyber-cyan">CONNECT</span><span className="text-cyber-cyan">]</span>
            </span>
            <p className="text-cyber-dim text-[0.9rem] leading-relaxed mb-6">
              Decentralised. Encrypted.<br />Unstoppable.
            </p>
            <div className="flex gap-2">
              {[['GH','GitHub'],['X','Twitter'],['DC','Discord'],['MT','Matrix']].map(([l, label]) => (
                <a key={l} href="#" aria-label={label}
                   className="font-head text-[0.65rem] font-bold tracking-widest text-cyber-dim
                              border border-cyber-cyan/15 px-3 py-1.5
                              hover:text-cyber-cyan hover:border-cyber-cyan hover:shadow-glow transition-all">
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {cols.map(col => (
            <div key={col.title}>
              <h4 className="font-head font-bold text-[0.7rem] tracking-widest text-white mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map(([href, label]) => (
                  <li key={label}>
                    <a href={href} className="text-cyber-dim text-[0.9rem] hover:text-cyber-cyan transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-cyber-cyan/10 pt-6 flex flex-wrap justify-between items-center gap-2">
          <span className="font-mono text-[0.72rem] text-cyber-dim">
            © 2026 CyberConnect. All rights reserved.
          </span>
          <span className="font-mono text-[0.72rem] text-cyber-dim opacity-50">
            SHA-256: <span ref={hashRef}>a3f9...</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
