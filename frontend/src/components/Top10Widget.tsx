import React, { useEffect, useState } from 'react';
import { isInCrate, toggleCrateItem } from '../lib/crateStore';
import { SITE_CONFIG } from '../config/site';

export interface Top10Track {
  rank: number;
  prevRank: number | null;
  title: string;
  artist: string;
  album: string;
  raga: string;
  genre: string;
  bpm: number;
  cover: string;
  blurb: string;
  readerVotes: number;
  spotifyUrl?: string;
}

export interface CanonList {
  id: string;
  title: string;
  subtitle: string;
  items: { rank: number; title: string; artist: string; year: string; note: string }[];
}

export interface Top10Issue {
  issueNumber: number;
  issueLabel: string;
  dateLabel: string;
  editorNote: string;
  tracks: Top10Track[];
  canonLists: CanonList[];
}

function DeltaBadge({ rank, prevRank }: { rank: number; prevRank: number | null }) {
  if (prevRank === null) {
    return <span className="bg-[#ef0035] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">NEW</span>;
  }
  const diff = prevRank - rank;
  if (diff > 0) {
    return <span className="border border-[#ef0035]/40 bg-[#ef0035]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#ef0035]">▲ +{diff}</span>;
  }
  if (diff < 0) {
    return <span className="border theme-border px-1.5 py-0.5 font-mono text-[9px] font-medium theme-muted">▼ {diff}</span>;
  }
  return <span className="border theme-border px-1.5 py-0.5 font-mono text-[9px] font-medium theme-muted">—</span>;
}

export default function Top10Widget({
  issues,
  compact = false,
}: {
  issues: Top10Issue[];
  compact?: boolean;
}) {
  const sorted = [...issues].sort((a, b) => b.issueNumber - a.issueNumber);
  const [issueIdx, setIssueIdx] = useState(0);
  const [mode, setMode] = useState<'editorial' | 'community' | 'canon'>('editorial');
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>({});
  const [crated, setCrated] = useState<Record<string, boolean>>({});
  const [posterTitle, setPosterTitle] = useState('OCTAVE TOP 10');

  const issue = sorted[issueIdx] || sorted[0];

  useEffect(() => {
    try {
      setVotes(JSON.parse(localStorage.getItem('raga-top10-votes') || '{}'));
      setVotedIds(JSON.parse(localStorage.getItem('raga-top10-voted') || '{}'));
    } catch {}
    const syncCrate = () => {
      const next: Record<string, boolean> = {};
      issue?.tracks.forEach((t) => {
        const key = `track-${t.title}`;
        next[key] = isInCrate(key);
      });
      setCrated(next);
    };
    syncCrate();
    window.addEventListener('raga-crate-updated', syncCrate);
    return () => window.removeEventListener('raga-crate-updated', syncCrate);
  }, [issueIdx]);

  if (!issue) return null;

  const tracksToShow =
    mode === 'community'
      ? [...issue.tracks].sort(
          (a, b) => b.readerVotes + (votes[b.title] || 0) - (a.readerVotes + (votes[a.title] || 0)),
        )
      : issue.tracks;

  const displayedTracks = compact ? tracksToShow.slice(0, 5) : tracksToShow;

  const handleVote = (title: string, trackId?: string) => {
    if (votedIds[title]) return;
    const nextVotes = { ...votes, [title]: (votes[title] || 0) + 1 };
    const nextVoted = { ...votedIds, [title]: true };
    setVotes(nextVotes);
    setVotedIds(nextVoted);
    localStorage.setItem('raga-top10-votes', JSON.stringify(nextVotes));
    localStorage.setItem('raga-top10-voted', JSON.stringify(nextVoted));
    const voteTarget = trackId || title;
    fetch(`${SITE_CONFIG.backendUrl}/api/public/top-10/${encodeURIComponent(voteTarget)}/vote`, {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    }).catch(() => {});
  };

  const downloadPoster = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 1080, 1920);

    ctx.fillStyle = '#EF0035';
    ctx.fillRect(64, 68, 952, 10);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 84px sans-serif';
    ctx.fillText(posterTitle.toUpperCase().slice(0, 18), 64, 175);
    ctx.fillStyle = '#a1a1aa';
    ctx.font = '600 24px monospace';
    ctx.fillText(`${SITE_CONFIG.brandName}  //  ${issue.issueLabel}`, 68, 226);

    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillRect(64, 260, 952, 1.5);

    tracksToShow.slice(0, 10).forEach((t, i) => {
      const y = 365 + i * 134;
      ctx.fillStyle = '#EF0035';
      ctx.font = '800 48px sans-serif';
      ctx.fillText(String(i + 1).padStart(2, '0'), 68, y);

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 32px sans-serif';
      ctx.fillText(t.title.slice(0, 30), 165, y - 10);

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '500 21px monospace';
      ctx.fillText(`${t.artist.toUpperCase()} · ${t.raga.toUpperCase()} · ${t.bpm} BPM`, 165, y + 24);

      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(64, y + 54, 952, 1);
    });

    ctx.fillStyle = '#EF0035';
    ctx.fillRect(64, 1735, 952, 4);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 62px sans-serif';
    ctx.fillText('OCTAVE MAGAZINE', 64, 1835);
    ctx.fillStyle = '#EF0035';
    ctx.font = '700 22px monospace';
    ctx.fillText('MUSIC. CULTURE. PEOPLE.', 64, 1875);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `octave-top10-issue-${issue.issueNumber}.png`;
    a.click();
  };

  return (
    <div className="w-full text-[var(--fg-primary)]">
      <div className="flex flex-col gap-3 border-b theme-border pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['editorial', 'community', ...(compact ? [] : (['canon'] as const))] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`min-h-[38px] cursor-pointer px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                mode === tab
                  ? 'bg-[#ef0035] text-white'
                  : 'border theme-card hover:border-[var(--border-strong)]'
              }`}
            >
              {tab === 'editorial' ? 'DESK PICKS' : tab === 'community' ? "READERS' VOTE" : 'WORLD CANON'}
            </button>
          ))}
        </div>

        {sorted.length > 1 && (
          <div className="flex items-center gap-1 self-start border theme-card-elevated px-3 py-1 font-mono text-[10px] font-bold sm:self-auto">
            <span className="theme-muted">ISSUE:</span>
            {sorted.map((iss, idx) => (
              <button
                key={iss.issueNumber}
                type="button"
                onClick={() => setIssueIdx(idx)}
                className={`cursor-pointer px-2.5 py-0.5 transition ${
                  idx === issueIdx ? 'theme-btn-contrast' : 'hover:underline'
                }`}
              >
                0{iss.issueNumber}
              </button>
            ))}
          </div>
        )}
      </div>

      {mode === 'canon' ? (
        <div className="mt-6 space-y-5">
          {(issue.canonLists.length > 0 ? issue.canonLists : sorted[0].canonLists).map((canon) => (
            <div key={canon.id} className="border theme-card-elevated p-5 sm:p-6">
              <div className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]">{canon.subtitle}</div>
              <h3 className="font-display-octave mt-1 text-2xl sm:text-3xl">{canon.title}</h3>
              <div className="mt-4 divide-y divide-[var(--border-subtle)]">
                {canon.items.map((item) => (
                  <div key={item.rank} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display-octave text-2xl text-[#ef0035]">
                        {String(item.rank).padStart(2, '0')}
                      </span>
                      <div>
                        <span className="font-bold">{item.title}</span>
                        <span className="ml-2 font-mono text-xs theme-muted">
                          — {item.artist} ({item.year})
                        </span>
                      </div>
                    </div>
                    <p className="font-mono text-[11px] theme-muted sm:max-w-sm sm:text-right">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-2 divide-y divide-[var(--border-subtle)]">
          {displayedTracks.map((t, index) => {
            const crateKey = `track-${t.title}`;
            const displayRank = mode === 'community' ? index + 1 : t.rank;
            const totalVotes = t.readerVotes + (votes[t.title] || 0);

            return (
              <div key={t.title} className="group flex flex-col justify-between gap-3 py-4 transition hover:bg-[var(--bg-subtle)] sm:flex-row sm:items-center sm:px-2">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <div className="w-11 shrink-0 text-center">
                    <div className="font-display-octave text-3xl leading-none text-[var(--fg-primary)] group-hover:text-[#ef0035]">
                      {String(displayRank).padStart(2, '0')}
                    </div>
                    <div className="mt-1">
                      <DeltaBadge rank={t.rank} prevRank={t.prevRank} />
                    </div>
                  </div>

                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border theme-border bg-black p-0.5 sm:h-15 sm:w-15">
                    <img src={t.cover} alt={t.title} className="vinyl-spin h-full w-full rounded-full object-cover" />
                    <span className="pointer-events-none absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-black bg-white" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold tracking-tight sm:text-base">{t.title}</h3>
                      <span className="border theme-border bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[9px] font-semibold theme-muted">
                        {t.raga} · {t.bpm} BPM
                      </span>
                    </div>
                    <div className="font-mono text-xs theme-muted">
                      {t.artist} — <span className="italic">{t.album}</span>
                    </div>
                    {!compact && <p className="mt-1 max-w-xl text-xs theme-secondary">{t.blurb}</p>}
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-end gap-2 pl-14 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => handleVote(t.title)}
                    className={`min-h-[36px] shrink-0 whitespace-nowrap cursor-pointer rounded-full px-3.5 py-1 font-mono text-[10px] font-bold transition ${
                      votedIds[t.title]
                        ? 'bg-[#ef0035] text-white'
                        : 'border theme-card hover:border-[#ef0035] hover:text-[#ef0035]'
                    }`}
                  >
                    ▲ {totalVotes}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      toggleCrateItem({
                        id: crateKey,
                        type: 'track',
                        title: t.title,
                        subtitle: `${t.artist} · ${t.raga}`,
                        cover: t.cover,
                        href: '/top-10',
                        spotifyUrl: t.spotifyUrl,
                      })
                    }
                    className={`min-h-[36px] shrink-0 whitespace-nowrap cursor-pointer rounded-full px-3.5 py-1 font-mono text-[10px] font-bold transition ${
                      crated[crateKey]
                        ? 'theme-btn-contrast'
                        : 'border theme-card hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {crated[crateKey] ? 'SAVED ✓' : '+ CRATE'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!compact && mode !== 'canon' && (
        <div className="mt-8 border border-black bg-black p-5 text-white sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]">
                PRINT STUDIO // 1080×1920 OCTAVE EDITION
              </div>
              <h3 className="font-display-octave mt-1 text-2xl sm:text-3xl">EXPORT GRAPHIC TOP 10 POSTER</h3>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                type="text"
                value={posterTitle}
                onChange={(e) => setPosterTitle(e.target.value)}
                aria-label="Poster heading"
                className="min-h-[42px] border border-white/25 bg-white/10 px-3.5 py-2 font-mono text-xs font-bold text-white"
              />
              <button
                type="button"
                onClick={downloadPoster}
                className="min-h-[42px] cursor-pointer bg-[#ef0035] px-5 py-2 font-mono text-xs font-bold text-white transition hover:bg-white hover:text-black"
              >
                DOWNLOAD PNG ↓
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
