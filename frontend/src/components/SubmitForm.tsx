import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/site';

interface PitchEntry {
  id: string;
  artist: string;
  title: string;
  format: string;
  city: string;
  link: string;
  raga: string;
  notes: string;
  submittedAt: string;
}

export default function SubmitForm({ heading = 'EDITORIAL DESK & ENQUIRIES' }: { heading?: string }) {
  const [artist, setArtist] = useState('');
  const [title, setTitle] = useState('');
  const [format, setFormat] = useState('EDITORIAL SUBMISSION');
  const [city, setCity] = useState('');
  const [link, setLink] = useState('');
  const [raga, setRaga] = useState('');
  const [notes, setNotes] = useState('');
  const [pitches, setPitches] = useState<PitchEntry[]>([]);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      setPitches(JSON.parse(localStorage.getItem('octave-pitches') || '[]'));
    } catch {}
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artist.trim() || !title.trim()) return;
    const entry: PitchEntry = {
      id: String(Date.now()),
      artist,
      title,
      format,
      city: city || 'Global / Remote',
      link: link || `https://${SITE_CONFIG.domain}`,
      raga: raga || 'Music / Culture',
      notes,
      submittedAt: new Date().toLocaleDateString(),
    };
    const next = [entry, ...pitches];
    setPitches(next);
    localStorage.setItem('octave-pitches', JSON.stringify(next));
    try {
      await fetch(`${SITE_CONFIG.backendUrl}/api/public/contact`, {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: artist,
          subject: title,
          department: format,
          city_country: city || 'Global / Remote',
          category_genre: raga || 'Music / Culture',
          media_url: link || `https://${SITE_CONFIG.domain}`,
          message: notes,
        }),
      });
    } catch {}
    setArtist('');
    setTitle('');
    setCity('');
    setLink('');
    setRaga('');
    setNotes('');
    setSent(true);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 border theme-card p-5 sm:p-8 lg:col-span-7"
      >
        <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">
          {heading} // {SITE_CONFIG.domain.toUpperCase()}
        </div>
        <h2 className="font-display-octave text-3xl sm:text-4xl">SEND PITCHES, PRESS RELEASES OR INQUIRIES</h2>

        {sent && (
          <div className="border border-[#ef0035] bg-[#ef0035]/10 px-4 py-3 font-mono text-xs font-bold text-[#ef0035]">
            ✓ RECEIVED — LOGGED TO EDITORIAL INBOX AT {SITE_CONFIG.email.toUpperCase()}.
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="font-mono text-[10px] font-bold uppercase theme-muted">Name / Artist / Collective *</label>
            <input
              required
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              placeholder="e.g. Artist, Publicist, or Contributor Name"
              className="theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
            />
          </div>
          <div>
            <label className="font-mono text-[10px] font-bold uppercase theme-muted">Subject / Release Title *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Album premiere, interview, or partnership"
              className="theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="font-mono text-[10px] font-bold uppercase theme-muted">Department</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="theme-input mt-1 min-h-[44px] w-full border px-3 py-2.5 text-xs font-bold focus:border-[#ef0035] focus:outline-none"
            >
              <option>EDITORIAL SUBMISSION</option>
              <option>ARTIST &amp; PR ENQUIRY</option>
              <option>GENERAL ENQUIRY</option>
              <option>COLLABORATION ENQUIRY</option>
              <option>ALBUM REVIEW PITCH</option>
            </select>
          </div>
          <div>
            <label className="font-mono text-[10px] font-bold uppercase theme-muted">City / Country</label>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Tokyo / London / Lagos"
              className="theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
            />
          </div>
          <div>
            <label className="font-mono text-[10px] font-bold uppercase theme-muted">Category / Genre</label>
            <input
              value={raga}
              onChange={(e) => setRaga(e.target.value)}
              placeholder="Electronic / Culture / Jazz"
              className="theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="font-mono text-[10px] font-bold uppercase theme-muted">Audio / Press Kit / Social URL</label>
          <input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://open.spotify.com/... or Bandcamp"
            className="theme-input mt-1 min-h-[44px] w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
          />
        </div>

        <div>
          <label className="font-mono text-[10px] font-bold uppercase theme-muted">Message / Release Notes</label>
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share release dates, listening links, location, or collaboration details..."
            className="theme-input mt-1 w-full border px-3.5 py-2.5 text-sm focus:border-[#ef0035] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="min-h-[46px] w-full cursor-pointer bg-[#ef0035] px-7 py-3 font-mono text-xs font-bold tracking-widest text-white transition hover:opacity-90 sm:w-auto"
        >
          SEND TO OCTAVE →
        </button>
      </form>

      <aside className="space-y-5 lg:col-span-5">
        <div className="border theme-border theme-card-elevated p-6">
          <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#ef0035]">DIRECT DESKS</div>
          <div className="mt-4 space-y-3 font-mono text-xs">
            <div>
              <div className="theme-muted">GENERAL &amp; EDITORIAL</div>
              <div className="font-bold">{SITE_CONFIG.email}</div>
            </div>
            <div>
              <div className="theme-muted">MUSIC &amp; DEMO SUBMISSIONS</div>
              <div className="font-bold">{SITE_CONFIG.pitchesEmail}</div>
            </div>
            <div>
              <div className="theme-muted">PRESS &amp; COLLABORATIONS</div>
              <div className="font-bold">{SITE_CONFIG.prEmail}</div>
            </div>
          </div>
        </div>

        <div className="border theme-card p-6">
          <div className="font-mono text-[10px] font-bold tracking-widest theme-muted">
            SESSION LOG ({pitches.length})
          </div>
          {pitches.length === 0 ? (
            <p className="mt-2 font-mono text-xs theme-muted">No inquiries submitted in this browser session yet.</p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {pitches.map((p) => (
                <div key={p.id} className="border theme-border bg-[var(--bg-subtle)] p-3">
                  <div className="flex items-center justify-between font-mono text-[9px] font-bold text-[#ef0035]">
                    <span>{p.format}</span>
                    <span>{p.submittedAt}</span>
                  </div>
                  <div className="mt-0.5 text-sm font-bold">{p.artist} — {p.title}</div>
                  <div className="font-mono text-[10px] theme-muted">{p.city} · {p.raga}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
