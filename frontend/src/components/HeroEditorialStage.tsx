import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScoreDial } from './OctavePrimitives';

export interface HeroFeatureItem {
  id: string;
  title: string;
  artist: string;
  city: string;
  genre: string;
  score: number;
  bpm: number;
  cover: string;
  excerpt: string;
  ragaMood: string;
}

export default function HeroEditorialStage({ items }: { items: HeroFeatureItem[] }) {
  const [idx, setIdx] = useState(0);
  const [tonePlaying, setTonePlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  const active = items[idx] || items[0];

  const stopAudio = () => {
    oscNodesRef.current.forEach((n) => {
      try {
        n.stop();
        n.disconnect();
      } catch {}
    });
    oscNodesRef.current = [];
    setTonePlaying(false);
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  useEffect(() => {
    if (tonePlaying) {
      stopAudio();
    }
  }, [idx]);

  const toggleStudioDrone = () => {
    if (tonePlaying) {
      stopAudio();
      return;
    }
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioCtxRef.current || new Ctx();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') ctx.resume();

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.6);
      gain.connect(ctx.destination);

      // Gentle tuning-fork harmonic fifth anchored by item index
      const roots = [220, 246.94, 196, 261.63];
      const baseFreq = roots[idx % roots.length];
      const freqs = [baseFreq, baseFreq * 1.5, baseFreq * 2];

      const started: OscillatorNode[] = freqs.map((f, i) => {
        const osc = ctx.createOscillator();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        osc.connect(gain);
        osc.start();
        return osc;
      });
      oscNodesRef.current = started;
      setTonePlaying(true);
    } catch {
      setTonePlaying(false);
    }
  };

  if (!active) return null;

  return (
    <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4 sm:p-5">
      {/* Top Technical Monitor Strip */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3 font-mono text-[10px]">
        <div className="flex items-center gap-2 font-semibold tracking-[0.16em]">
          <span className={`h-2 w-2 rounded-full ${tonePlaying ? 'animate-pulse bg-[#e11d48]' : 'bg-[#0047ff]'}`} />
          <span>COVER MONITOR · 0{idx + 1}/0{Math.min(3, items.length)}</span>
        </div>
        <button
          type="button"
          onClick={toggleStudioDrone}
          className={`inline-flex min-h-[28px] cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition ${
            tonePlaying
              ? 'border-[#e11d48] bg-[#e11d48] text-white'
              : 'border-[var(--border-subtle)] bg-[var(--surface-paper)] hover:border-[#0047ff] hover:text-[#0047ff]'
          }`}
        >
          <span>{tonePlaying ? '■ STOP REF TONE' : '▶ PITCH REF'}</span>
        </button>
      </div>

      {/* Main Vinyl & Photograph Frame */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4"
        >
          <a href={`/reviews/${active.id}`} className="group relative block overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-paper)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={active.cover}
                alt={`${active.artist} — ${active.title}`}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              {/* Subtle floating spinning record badge on corner */}
              <div className="absolute right-3 bottom-3 flex items-center gap-2.5 rounded-full border border-white/25 bg-white/92 px-3 py-1.5 text-[#09090b] shadow-sm backdrop-blur-md">
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border border-[#09090b] bg-[#09090b] ${
                    tonePlaying ? 'vinyl-spin vinyl-spin-active' : 'vinyl-spin'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                <span className="font-mono text-[10px] font-bold tracking-wider">
                  {active.bpm} BPM
                </span>
              </div>
            </div>
          </a>

          {/* Metadata Footer inside Showcase */}
          <div className="mt-4 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#0047ff]">
                {active.city.toUpperCase()} · {active.genre.toUpperCase()}
              </div>
              <a href={`/reviews/${active.id}`}>
                <h2 className="font-editorial mt-1 truncate text-3xl leading-none hover:text-[#0047ff] sm:text-4xl">
                  {active.title}
                </h2>
              </a>
              <div className="mt-1 font-mono text-[11px] font-semibold text-[var(--ink-muted)]">
                {active.artist}
              </div>
            </div>
            <ScoreDial score={active.score} size={46} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Interactive Story Selector Strip */}
      <div className="mt-4 grid grid-cols-3 gap-1.5 border-t border-[var(--border-subtle)] pt-3">
        {items.slice(0, 3).map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`cursor-pointer rounded-lg border px-2.5 py-2 text-left transition ${
              i === idx
                ? 'border-[var(--ink-primary)] bg-[var(--surface-paper)] shadow-xs'
                : 'border-transparent hover:border-[var(--border-subtle)] hover:bg-[var(--surface-paper)]/70'
            }`}
          >
            <div className="font-mono text-[9px] font-bold text-[#0047ff]">0{i + 1}</div>
            <div className="truncate font-sans text-[11px] font-semibold">{item.title}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
