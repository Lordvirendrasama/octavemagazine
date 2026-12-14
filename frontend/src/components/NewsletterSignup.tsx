import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';

export default function NewsletterSignup({
  compact = false,
  surface = 'auto',
}: {
  compact?: boolean;
  surface?: 'auto' | 'dark';
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean || !clean.includes('@')) {
      setStatus('error');
      setMsg('Enter a valid email address.');
      return;
    }
    setStatus('submitting');
    setMsg('');
    try {
      const res = await fetch(`${SITE_CONFIG.backendUrl}/api/public/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: clean,
          source: 'website',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        localStorage.setItem('octave-newsletter-email', clean);
        setStatus('done');
        setMsg(`Confirmed — ${clean} is tuned in.`);
        setEmail('');
      } else {
        setStatus('error');
        setMsg(data?.error || 'Could not subscribe. Check your email and try again.');
      }
    } catch {
      setStatus('error');
      setMsg('Network error. Please try again in a moment.');
    }
  };

  if (status === 'done') {
    return (
      <div className="inline-flex min-h-[44px] flex-wrap items-center gap-3 border border-[#ef0035] bg-[#ef0035]/10 px-4 py-2 font-mono text-xs font-bold text-[#ef0035]">
        <span>● IN FREQUENCY</span>
        <span className={surface === 'dark' ? 'text-white/90' : 'text-[var(--fg-primary)]'}>{msg}</span>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setMsg('');
          }}
          className="ml-1 underline underline-offset-4 hover:opacity-80"
        >
          Add another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={`flex flex-col gap-2.5 ${compact ? 'sm:flex-row' : 'sm:flex-row sm:items-stretch'}`}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@domain.com"
        aria-label="Email address for OCTAVE newsletter"
        className={`min-h-[46px] flex-1 border px-4 font-mono text-xs focus:border-[#ef0035] focus:outline-none ${
          surface === 'dark'
            ? 'border-white/25 bg-white/10 text-white placeholder-white/45'
            : 'theme-input'
        }`}
      />
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="min-h-[46px] shrink-0 cursor-pointer bg-[#ef0035] px-6 font-mono text-xs font-bold tracking-widest text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {status === 'submitting' ? 'SYNCING...' : 'SUBSCRIBE →'}
      </button>
      {status === 'error' && <p className="font-mono text-xs text-[#ef0035]">{msg}</p>}
    </form>
  );
}
