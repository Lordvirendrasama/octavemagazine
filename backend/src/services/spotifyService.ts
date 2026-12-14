import { SpotifyApi } from '@spotify/web-api-ts-sdk';
import type { Env } from '../types';

export interface SpotifyMetadata {
  url: string;
  embedUrl: string | null;
  type: 'playlist' | 'album' | 'track' | 'unknown';
  id: string | null;
  title: string;
  thumbnailUrl?: string;
  tracks: { title: string; artist: string; duration: string }[];
  source: 'spotify-sdk' | 'oembed-keyless';
}

export function parseSpotifyUrl(url: string): {
  type: 'playlist' | 'album' | 'track' | 'unknown';
  id: string | null;
  embedUrl: string | null;
} {
  const match = String(url || '').match(/open\.spotify\.com\/(playlist|album|track)\/([a-zA-Z0-9]+)/);
  if (!match) return { type: 'unknown', id: null, embedUrl: null };
  return {
    type: match[1] as 'playlist' | 'album' | 'track',
    id: match[2],
    embedUrl: `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`,
  };
}

/**
 * Fetches Spotify playlist/album/track metadata using `@spotify/web-api-ts-sdk` when credentials exist,
 * or keyless Spotify OEmbed so pasting a link works immediately out of the box.
 */
export async function fetchSpotifyMetadata(url: string, env: Env): Promise<SpotifyMetadata | null> {
  const parsed = parseSpotifyUrl(url);
  if (!parsed.id || parsed.type === 'unknown') return null;

  if (env.SPOTIFY_CLIENT_ID && env.SPOTIFY_CLIENT_SECRET) {
    try {
      const sdk = SpotifyApi.withClientCredentials(env.SPOTIFY_CLIENT_ID, env.SPOTIFY_CLIENT_SECRET);
      if (parsed.type === 'playlist') {
        const pl = await sdk.playlists.getPlaylist(parsed.id);
        return {
          url,
          embedUrl: parsed.embedUrl,
          type: 'playlist',
          id: parsed.id,
          title: pl.name,
          thumbnailUrl: pl.images?.[0]?.url,
          tracks: pl.tracks.items.slice(0, 10).map((it) => {
            const tr = it.track as { name?: string; artists?: { name: string }[]; duration_ms?: number };
            const sec = Math.round((tr?.duration_ms || 0) / 1000);
            return {
              title: tr?.name || 'Track',
              artist: tr?.artists?.map((a) => a.name).join(', ') || 'Unknown',
              duration: `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`,
            };
          }),
          source: 'spotify-sdk',
        };
      }
      if (parsed.type === 'album') {
        const alb = await sdk.albums.get(parsed.id);
        return {
          url,
          embedUrl: parsed.embedUrl,
          type: 'album',
          id: parsed.id,
          title: `${alb.artists?.[0]?.name || ''} — ${alb.name}`,
          thumbnailUrl: alb.images?.[0]?.url,
          tracks: alb.tracks.items.map((tr) => {
            const sec = Math.round((tr.duration_ms || 0) / 1000);
            return {
              title: tr.name,
              artist: tr.artists.map((a) => a.name).join(', '),
              duration: `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`,
            };
          }),
          source: 'spotify-sdk',
        };
      }
    } catch (err) {
      console.warn('[Spotify SDK fallback to OEmbed]:', err);
    }
  }

  // Keyless Spotify OEmbed fallback
  const oembedRes = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`);
  if (!oembedRes.ok) return null;
  const oembed = (await oembedRes.json()) as { title?: string; thumbnail_url?: string };
  return {
    url,
    embedUrl: parsed.embedUrl,
    type: parsed.type,
    id: parsed.id,
    title: oembed.title || 'Spotify Selection',
    thumbnailUrl: oembed.thumbnail_url,
    tracks: [],
    source: 'oembed-keyless',
  };
}
