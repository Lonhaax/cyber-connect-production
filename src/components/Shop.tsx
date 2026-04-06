'use client';

import { useState } from 'react';

// Products are fetched from DB in a real app — this is placeholder data
const PRODUCTS = [
  { id: 'clx000001', name: 'Node Access — Solo',     desc: 'Single-user encrypted node access. 1 month.',   price: 1499, badge: 'STARTER'  },
  { id: 'clx000002', name: 'Node Access — Team',      desc: 'Up to 10 operatives. Priority routing.',         price: 4999, badge: 'POPULAR'  },
  { id: 'clx000003', name: 'Dark Web Monitor',         desc: '30-day credential & brand monitoring.',          price: 2999, badge: ''         },
  { id: 'clx000004', name: 'Threat Intel Feed',        desc: 'Real-time IOC feed. API access included.',      price: 7999, badge: 'PRO'      },
  { id: 'clx000005', name: 'Full Stack Bundle',        desc: 'Everything above. Best value.',                  price: 14999, badge: 'BEST VALUE' },
  { id: 'clx000006', name: 'Enterprise Deployment',   desc: 'On-prem install + dedicated support.',           price: 49999, badge: 'ENTERPRISE' },
];

export default function Shop() {
  const [loading, setLoading] = useState<string | null>(null);
  const [error,   setError]   = useState<string | null>(null);

  async function handleBuy(productId: string) {
    setLoading(productId);
    setError(null);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ productId, quantity: 1 }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? 'Purchase failed. Please try again.');
        return;
      }

      // Redirect to Stripe Checkout (hosted, PCI compliant)
      window.location.href = data.url;
    } catch {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(null);
    }
  }

  return (
    <section id="shop" className="py-24 bg-cyber-bg2">
      <div className="max-w-6xl mx-auto px-8">
        <p className="font-mono text-[0.8rem] text-cyber-cyan tracking-widest mb-5 opacity-80">
          // 04 — SHOP
        </p>
        <h2 className="font-head font-black uppercase text-white leading-tight mb-4 text-center"
            style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Choose Your <span className="text-cyber-cyan">Plan</span>
        </h2>
        <p className="text-cyber-dim text-center mb-12 max-w-md mx-auto">
          Payments processed securely by Stripe. 3D Secure enforced. No card data touches our servers.
        </p>

        {error && (
          <div className="max-w-xl mx-auto mb-8 border border-cyber-magenta text-cyber-magenta bg-cyber-magenta/5 font-mono text-[0.82rem] px-4 py-3 rounded">
            {`> ERROR: ${error}`}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map(p => (
            <div
              key={p.id}
              className="relative bg-cyber-bg3 border border-cyber-cyan/15 p-8 flex flex-col
                         hover:border-cyber-cyan/40 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)]
                         transition-all duration-300"
            >
              {p.badge && (
                <span className="absolute top-4 right-4 font-head text-[0.6rem] font-bold tracking-widest
                                 border border-cyber-cyan text-cyber-cyan px-2 py-0.5">
                  {p.badge}
                </span>
              )}
              <h3 className="font-head font-bold text-[0.88rem] uppercase tracking-widest text-white mb-2">
                {p.name}
              </h3>
              <p className="text-cyber-dim text-[0.92rem] leading-relaxed mb-6 flex-1">{p.desc}</p>
              <div className="mb-6">
                <span className="font-head font-black text-cyber-cyan text-3xl tracking-wide"
                      style={{ textShadow: '0 0 12px rgba(0,240,255,0.4)' }}>
                  £{(p.price / 100).toFixed(2)}
                </span>
                <span className="text-cyber-dim font-mono text-[0.72rem] ml-2">GBP / month</span>
              </div>
              <button
                onClick={() => handleBuy(p.id)}
                disabled={loading !== null}
                className="font-head text-[0.72rem] font-bold tracking-widest bg-cyber-cyan text-cyber-bg
                           border border-cyber-cyan px-6 py-3 transition-all
                           hover:bg-white hover:border-white shadow-glow
                           disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading === p.id ? 'REDIRECTING...' : 'PURCHASE ACCESS'}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center font-mono text-[0.72rem] text-cyber-dim mt-8 opacity-60">
          🔒 Secured by Stripe · PCI DSS Level 1 · PSD2 / SCA compliant · VAT included
        </p>
      </div>
    </section>
  );
}
