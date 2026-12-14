export const SITE_CONFIG = {
  brandName: 'OCTAVE MAGAZINE',
  shortBrand: 'OCTAVE',
  positioning: 'MUSIC. CULTURE. PEOPLE.',
  brandSubtitle: 'International Music, Culture & Sound Publication',
  domain: 'octavejournal.com',
  email: 'editorial@octavejournal.com',
  pitchesEmail: 'pitches@octavejournal.com',
  prEmail: 'press@octavejournal.com',
  location: 'London · Tokyo · Berlin · Lagos · São Paulo · New York',
  tagline: 'MUSIC. CULTURE. PEOPLE. Longform criticism, artist portraits, studio breakdowns, and global sound culture.',
  backendUrl:
    (typeof import.meta !== 'undefined' &&
      (import.meta.env?.PUBLIC_API_URL ||
        import.meta.env?.VITE_API_URL ||
        import.meta.env?.NEXT_PUBLIC_API_URL ||
        import.meta.env?.PUBLIC_BACKEND_URL)) ||
    'https://octave-magazine-engine.viren389.workers.dev',
  /**
   * Paste your official Spotify playlist URL below (or connect directly via Backend Studio :4600).
   */
  spotifyPlaylistUrl: '',
  socials: [
    { label: 'Instagram', handle: '@octavemagazine', href: 'https://instagram.com' },
    { label: 'YouTube', handle: 'OCTAVE Films', href: 'https://youtube.com' },
    { label: 'Spotify', handle: 'OCTAVE Selects', href: 'https://open.spotify.com' },
    { label: 'Bandcamp', handle: 'OCTAVE Radio', href: 'https://bandcamp.com' },
  ],
};

export function getSpotifyEmbedUrl(url: string): string | null {
  if (!url) return null;
  const match = url.match(/open\.spotify\.com\/(playlist|album|track)\/([a-zA-Z0-9]+)/);
  if (!match) return null;
  return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
}
