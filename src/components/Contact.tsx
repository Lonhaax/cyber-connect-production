'use client';

import { useState } from 'react';
import { z }        from 'zod';

const schema = z.object({
  handle:  z.string().min(2, 'Handle too short').max(50),
  email:   z.string().email('Invalid email'),
  subject: z.string().min(1, 'Select a channel'),
  message: z.string().min(10, 'Message too short').max(2000),
});

type Status = { type: 'success' | 'error'; text: string } | null;

export default function Contact() {
  const [status,  setStatus]  = useState<Status>(null);
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setStatus(null);

    const fd      = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    const parsed  = schema.safeParse(payload);

    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.errors.forEach(err => { errs[err.path[0] as string] = err.message; });
      setErrors(errs);
      return;
    }

    setLoading(true);
    // Replace with your actual contact endpoint / email service (Resend, SendGrid, etc.)
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    setStatus({ type: 'success', text: '> TRANSMISSION SUCCESSFUL. We will respond within 24h.' });
    (e.target as HTMLFormElement).reset();
  }

  const inputCls = (field: string) =>
    `w-full bg-cyber-bg3 border font-mono text-[0.88rem] text-cyber-text px-4 py-3 outline-none
     transition-all rounded-sm
     ${errors[field] ? 'border-cyber-magenta' : 'border-cyber-cyan/15 focus:border-cyber-cyan focus:shadow-glow'}`;

  return (
    <section id="contact" className="py-24 bg-cyber-bg">
      <div className="max-w-6xl mx-auto px-8">
        <p className="font-mono text-[0.8rem] text-cyber-cyan tracking-widest mb-5 opacity-80">
          // 05 — CONTACT
        </p>
        <h2 className="font-head font-black uppercase text-white leading-tight mb-4 text-center"
            style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
          Request <span className="text-cyber-cyan">Access</span>
        </h2>
        <p className="text-cyber-dim text-center mb-12">
          All transmissions are encrypted end-to-end.
        </p>

        <form onSubmit={handleSubmit} noValidate className="max-w-2xl mx-auto flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Handle */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[0.72rem] text-cyber-cyan tracking-widest">HANDLE / ALIAS</label>
              <input name="handle" placeholder="y0ur_h4nd1e" autoComplete="off" className={inputCls('handle')} />
              {errors.handle && <span className="font-mono text-[0.7rem] text-cyber-magenta">{errors.handle}</span>}
            </div>
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="font-mono text-[0.72rem] text-cyber-cyan tracking-widest">SECURE EMAIL</label>
              <input name="email" type="email" placeholder="ghost@proton.me" autoComplete="off" className={inputCls('email')} />
              {errors.email && <span className="font-mono text-[0.7rem] text-cyber-magenta">{errors.email}</span>}
            </div>
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[0.72rem] text-cyber-cyan tracking-widest">TRANSMISSION TYPE</label>
            <select name="subject" defaultValue="" className={inputCls('subject')} style={{ appearance: 'none' }}>
              <option value="" disabled>SELECT CHANNEL...</option>
              <option value="access">Request Network Access</option>
              <option value="enterprise">Enterprise Deployment</option>
              <option value="partnership">Strategic Partnership</option>
              <option value="security">Security Disclosure</option>
              <option value="other">Other</option>
            </select>
            {errors.subject && <span className="font-mono text-[0.7rem] text-cyber-magenta">{errors.subject}</span>}
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1.5">
            <label className="font-mono text-[0.72rem] text-cyber-cyan tracking-widest">MESSAGE PAYLOAD</label>
            <textarea name="message" rows={5} placeholder="ENTER YOUR MESSAGE..."
                      className={`${inputCls('message')} resize-y min-h-[120px]`} />
            {errors.message && <span className="font-mono text-[0.7rem] text-cyber-magenta">{errors.message}</span>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="font-head text-[0.75rem] font-bold tracking-widest bg-cyber-cyan text-cyber-bg border border-cyber-cyan
                       py-4 w-full shadow-glow hover:bg-white hover:border-white transition-all
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'TRANSMITTING...' : 'TRANSMIT MESSAGE ▶'}
          </button>

          {status && (
            <div className={`font-mono text-[0.82rem] px-4 py-3 border rounded-sm
              ${status.type === 'success'
                ? 'border-cyber-green text-cyber-green bg-cyber-green/5'
                : 'border-cyber-magenta text-cyber-magenta bg-cyber-magenta/5'
              }`}>
              {status.text}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
