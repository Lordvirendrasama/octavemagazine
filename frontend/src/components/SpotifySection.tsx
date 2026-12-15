import React, { useEffect, useState } from 'react';
import { getSpotifyEmbedUrl, SITE_CONFIG } from '../config/site';

export default function SpotifySection({
  compact = false,
}: {
  compact?: boolean;
  dark?: boolean;
}) {
  const [urlInput, setUrlInput] = useState(SITE_CONFIG.spotifyPlaylistUrl);
  const [savedUrl, setSavedUrl] = useState(SITE_CONFIG.spotifyPlaylistUrl);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${SITE_CONFIG.backendUrl}/api/public/settings`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const remote = d?.liveSpotifyPlaylistUrl || d?.settings?.spotifyPlaylistUrl;
        if (remote) {
          setSavedUrl(remote);
          setUrlInput(remote);
          return;
        }
        const local = localStorage.getItem('octave-spotify-playlist');
        if (local && !SITE_CONFIG.spotifyPlaylistUrl) {
          setSavedUrl(local);
          setUrlInput(local);
        }
      })
      .catch(() => {
        try {
          const local = localStorage.getItem('octave-spotify-playlist');
          if (local && !SITE_CONFIG.spotifyPlaylistUrl) {
            setSavedUrl(local);
            setUrlInput(local);
          }
        } catch {}
      });
  }, []);

  const embedUrl = getSpotifyEmbedUrl(savedUrl);

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = urlInput.trim();
    const parsed = getSpotifyEmbedUrl(clean);
    if (!parsed) {
      setError('Paste a valid Spotify playlist, album, or track URL (https://open.spotify.com/playlist/...)');
      return;
    }
    setError('');
    setSavedUrl(clean);
    try {
      localStorage.setItem('octave-spotify-playlist', clean);
      await fetch(`${SITE_CONFIG.backendUrl}/api/settings/spotify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: clean }),
      });
    } catch {}
  };

  const handleClear = () => {
    setSavedUrl('');
    setUrlInput('');
    try {
      localStorage.removeItem('octave-spotify-playlist');
    } catch {}
  };

  return (
    <section
      id="spotify-rotation"
      className={`border theme-card ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}
    >
      <div className="flex flex-col gap-3 border-b theme-border pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.18em] text-[#ef0035]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#ef0035]" />
            <span>OFFICIAL SPOTIFY ROTATION</span>
          </div>
          <h3 className="font-display-octave mt-1 text-2xl leading-none sm:text-3xl">
            LIVE PLAYLIST DESK
          </h3>
        </div>
        {embedUrl && (
          <div className="flex items-center gap-2">
            <a
              href={savedUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-[#ef0035] px-3.5 py-1.5 font-mono text-[10px] font-bold text-white transition hover:opacity-90"
            >
              SPOTIFY ↗
            </a>
            {!SITE_CONFIG.spotifyPlaylistUrl && (
              <button
                type="button"
                onClick={handleClear}
                className="cursor-pointer border theme-border px-3 py-1.5 font-mono text-[10px] font-semibold theme-muted hover:text-[var(--fg-primary)]"
              >
                CHANGE
              </button>
            )}
          </div>
        )}
      </div>

      {embedUrl ? (
        <div className="mt-5 overflow-hidden border theme-border bg-black">
          <iframe
            title="OCTAVE Spotify Rotation"
            src={embedUrl}
            width="100%"
            height={compact ? '352' : '420'}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="block w-full border-0"
          />
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <p className="max-w-2xl text-xs leading-relaxed theme-secondary sm:text-sm">
            No fake placeholder streams—OCTAVE&apos;s live playlist module connects directly to your official Spotify URL (or syncs via Backend Studio `:4600`).
          </p>

          <form onSubmit={handleConnect} className="flex flex-col gap-2.5 sm:flex-row">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://open.spotify.com/playlist/..."
              aria-label="Spotify playlist URL"
              className="theme-input min-h-[44px] flex-1 border px-4 py-2.5 font-mono text-xs focus:border-[#ef0035] focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[44px] shrink-0 cursor-pointer bg-[#ef0035] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition hover:opacity-90"
            >
              CONNECT SPOTIFY
            </button>
          </form>

          {error && <p className="font-mono text-xs text-[#ef0035]">{error}</p>}
        </div>
      )}
    </section>
  );
}
