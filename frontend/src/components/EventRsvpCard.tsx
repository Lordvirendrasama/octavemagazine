import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { toggleCrateItem } from '../lib/crateStore';

export interface EventItem {
  id: string;
  index: string;
  dateLabel: string;
  city: string;
  venue: string;
  title: string;
  lat: string;
  lng: string;
  poster: string;
  rsvpCount: number;
  tags: string[];
  summary: string;
}

export default function EventRsvpCard({ event }: { event: EventItem; lightCard?: boolean }) {
  const [going, setGoing] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('octave-rsvps') || '{}');
      setGoing(Boolean(saved[event.id]));
    } catch {}
  }, [event.id]);

  const toggleRsvp = async () => {
    const next = !going;
    setGoing(next);
    try {
      const saved = JSON.parse(localStorage.getItem('octave-rsvps') || '{}');
      saved[event.id] = next;
      localStorage.setItem('octave-rsvps', JSON.stringify(saved));
      if (next) {
        fetch(`${SITE_CONFIG.backendUrl}/api/public/clubs/events/${encodeURIComponent(event.id)}/rsvp`, {
          method: 'POST',
          cache: 'no-store',
        }).catch(() => {});
      }
    } catch {}
    if (next) {
      toggleCrateItem({
        id: `event-${event.id}`,
        type: 'event',
        title: event.title,
        subtitle: `${event.dateLabel} · ${event.city}`,
        cover: event.poster,
        href: '/clubs',
      });
    }
  };

  return (
    <article className="flex flex-col justify-between border theme-card p-5 transition hover:border-[var(--border-strong)]">
      <div>
        <div className="flex items-center justify-between font-mono text-[10px] font-bold tracking-[0.16em] text-[#ef0035]">
          <span>{event.index} — {event.dateLabel}</span>
          <span>{event.city}</span>
        </div>

        <div className="mt-3 overflow-hidden border theme-border bg-black/10">
          <img src={event.poster} alt={event.title} className="aspect-[16/10] w-full object-cover" loading="lazy" />
        </div>

        <h3 className="font-display-octave mt-4 text-2xl leading-[0.95]">{event.title}</h3>
        <div className="mt-1 font-mono text-[11px] font-semibold theme-muted">{event.venue}</div>
        <p className="mt-2 text-xs leading-relaxed theme-secondary">{event.summary}</p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t theme-border pt-3">
        <span className="truncate font-mono text-[10px] theme-muted">{event.lat}</span>
        <button
          type="button"
          onClick={toggleRsvp}
          className={`min-h-[38px] shrink-0 cursor-pointer px-4 py-1.5 font-mono text-[10px] font-bold tracking-wider transition ${
            going
              ? 'bg-[#ef0035] text-white'
              : 'border theme-border-strong theme-btn-outline'
          }`}
        >
          {going ? `CONFIRMED ✓ (${event.rsvpCount + 1})` : `RSVP (${event.rsvpCount})`}
        </button>
      </div>
    </article>
  );
}
