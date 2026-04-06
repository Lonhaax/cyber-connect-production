'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const links = [
  { href: '#about',    label: 'ABOUT'    },
  { href: '#services', label: 'SERVICES' },
  { href: '#network',  label: 'NETWORK'  },
  { href: '#shop',     label: 'SHOP'     },
  { href: '#contact',  label: 'CONTACT'  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cyber-bg/90 backdrop-blur-lg border-b border-cyber-cyan/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-8 py-5 flex items-center gap-8">
        {/* Logo */}
        <Link href="/" className="font-head text-lg font-black tracking-wide text-white shrink-0">
          <span className="text-cyber-cyan">[</span>
          CYBER<span className="text-cyber-cyan">CONNECT</span>
          <span className="text-cyber-cyan">]</span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-8 ml-auto">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="font-head text-[0.7rem] font-bold tracking-widest text-cyber-dim hover:text-cyber-cyan hover:[text-shadow:0_0_8px_#00f0ff] transition-all"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex font-head text-[0.7rem] font-bold tracking-widest border border-cyber-cyan text-cyber-cyan px-5 py-2 hover:bg-cyber-cyan hover:text-cyber-bg transition-all ml-4 hover:shadow-glow"
        >
          INITIALIZE
        </a>

        {/* Mobile toggle */}
        <button
          className="ml-auto md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="block w-6 h-0.5 bg-cyber-cyan transition-transform duration-300"
              style={
                open
                  ? i === 0 ? { transform: 'translateY(7px) rotate(45deg)' }
                  : i === 2 ? { transform: 'translateY(-7px) rotate(-45deg)' }
                  : { opacity: 0 }
                  : {}
              }
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cyber-bg/95 backdrop-blur-lg border-b border-cyber-cyan/10 px-8 py-4 flex flex-col gap-4">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-head text-[0.75rem] font-bold tracking-widest text-cyber-dim hover:text-cyber-cyan transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
