import { SITE_CONFIG } from '../config/site';

export interface UnifiedArticle {
  slug: string;
  href: string;
  kind: 'review' | 'story';
  category: string;
  subCategory?: string;
  title: string;
  subheading: string;
  artist?: string;
  label?: string;
  city?: string;
  author: string;
  authorRole?: string;
  publishDate: string;
  readTime: string;
  heroImage: string;
  atmosphereBg: string;
  atmosphereInk: string;
  score?: number;
  essential?: boolean;
  format?: string;
  genre?: string;
  bpm?: number;
  pullQuote?: string;
  spotifyUrl?: string;
  embedVideoUrl?: string;
  embedAudioUrl?: string;
  artistSlug?: string;
  issueNumber?: number;
  featured: boolean;
  trending: boolean;
  relatedSlugs: string[];
  isDemo: boolean;
  bodyHtml?: string;
  galleryImages?: string[];
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  ndash: '–',
  mdash: '—',
  hellip: '…',
};

export function decodeHtmlEntities(input: string): string {
  if (!input || !input.includes('&')) return input;
  return input
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&([a-zA-Z]+);/g, (full, name) => NAMED_ENTITIES[name.toLowerCase()] ?? full);
}

export function mapWorkerArticleToUnified(raw: Record<string, any>): UnifiedArticle {
  const slug = String(raw.slug || raw.id || '');
  const kind: 'review' | 'story' = raw.kind === 'review' ? 'review' : 'story';
  const category = String(raw.category || (kind === 'review' ? 'REVIEW' : 'FEATURE')).toUpperCase();
  const bodyHtml =
    typeof raw.contentHtml === 'string'
      ? raw.contentHtml
      : typeof raw.body === 'string'
        ? raw.body
        : typeof raw.contentMarkdown === 'string'
          ? raw.contentMarkdown
          : undefined;

  return {
    slug,
    href: kind === 'review' ? `/reviews/${slug}` : `/story/${slug}`,
    kind,
    category,
    subCategory: raw.subCategory || (kind === 'review' ? raw.format || 'ALBUM' : undefined),
    title: decodeHtmlEntities(String(raw.title || 'Untitled Dispatch')),
    subheading: decodeHtmlEntities(String(raw.subheading || raw.excerpt || raw.summary || '')),
    artist: raw.artist ? decodeHtmlEntities(String(raw.artist)) : undefined,
    label: raw.label ? decodeHtmlEntities(String(raw.label)) : undefined,
    city: raw.city ? decodeHtmlEntities(String(raw.city)) : undefined,
    author: decodeHtmlEntities(String(raw.author || 'OCTAVE Desk')),
    authorRole: raw.authorRole ? decodeHtmlEntities(String(raw.authorRole)) : undefined,
    publishDate: String(raw.publishDate || raw.publishedAt || new Date().toISOString().slice(0, 10)),
    readTime: String(raw.readTime || '4 MIN READ'),
    heroImage: String(raw.heroImage || raw.cover || '/images/issue-cover.jpg'),
    atmosphereBg: String(raw.atmosphereBg || '#141414'),
    atmosphereInk: String(raw.atmosphereInk || '#ffffff'),
    score: typeof raw.score === 'number' ? raw.score : undefined,
    essential: Boolean(raw.essential),
    format: raw.format,
    genre: raw.genre ? decodeHtmlEntities(String(raw.genre)) : undefined,
    bpm: typeof raw.bpm === 'number' ? raw.bpm : undefined,
    pullQuote: raw.pullQuote ? decodeHtmlEntities(String(raw.pullQuote)) : undefined,
    spotifyUrl: raw.spotifyUrl,
    embedVideoUrl: raw.embedVideoUrl,
    embedAudioUrl: raw.embedAudioUrl,
    artistSlug: raw.artistSlug,
    issueNumber: typeof raw.issueNumber === 'number' ? raw.issueNumber : 2,
    featured: Boolean(raw.featured),
    trending: Boolean(raw.trending),
    relatedSlugs: Array.isArray(raw.relatedSlugs) ? raw.relatedSlugs : [],
    isDemo: Boolean(raw.isDemo),
    bodyHtml,
    galleryImages: Array.isArray(raw.galleryImages) ? raw.galleryImages : [],
  };
}

async function fetchNoStore(url: string, timeoutMs = 4500): Promise<Response> {
  return fetch(url, {
    cache: 'no-store',
    signal: typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal ? AbortSignal.timeout(timeoutMs) : undefined,
  });
}

export async function fetchWorkerArticles(limit = 30, category?: string): Promise<UnifiedArticle[]> {
  try {
    const params = new URLSearchParams({ limit: String(limit) });
    if (category) params.set('category', category);
    const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/articles?${params.toString()}`);
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data?.articles) || data.articles.length === 0) return [];
    return data.articles
      .map((item: Record<string, any>) => mapWorkerArticleToUnified(item))
      .filter((a: UnifiedArticle) => Boolean(a.slug));
  } catch {
    return [];
  }
}

export async function fetchWorkerArticleBySlug(slug: string): Promise<UnifiedArticle | null> {
  try {
    const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/articles/${encodeURIComponent(slug)}`);
    if (!res.ok) return null;
    const data = await res.json();
    const raw = data?.article || data;
    if (!raw || !raw.slug) return null;
    return mapWorkerArticleToUnified(raw);
  } catch {
    return null;
  }
}

export interface PublicSettings {
  brandName: string;
  brandTagline: string;
  marqueeEnabled: boolean;
  marqueeItems: string[];
  issueNumber: number;
  liveSpotifyPlaylistUrl?: string;
  editorialCorridors?: string[];
  aboutCopy?: string;
  socialLinks?: {
    instagram?: string;
    youtube?: string;
    spotify?: string;
    bandcamp?: string;
  };
  directDesks?: {
    editorial?: string;
    pitches?: string;
    press?: string;
  };
}

export async function fetchWorkerSettings(): Promise<PublicSettings | null> {
  try {
    const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/settings`);
    if (res.ok) return await res.json();
    const fallback = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/site-config`);
    return fallback.ok ? await fallback.json() : null;
  } catch {
    return null;
  }
}

export const fetchWorkerSiteConfig = fetchWorkerSettings;

export async function fetchWorkerArtists(tier?: string, q?: string) {
  const params = new URLSearchParams();
  if (tier) params.set('tier', tier);
  if (q) params.set('q', q);
  const qs = params.toString() ? `?${params.toString()}` : '';
  return fetchWorkerList<any>(`/api/public/artists${qs}`, 'artists');
}

export async function fetchWorkerArtistBySlug(slug: string): Promise<any | null> {
  try {
    const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/artists/${encodeURIComponent(slug)}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data?.artist || data || null;
  } catch {
    return null;
  }
}

export async function fetchWorkerPlaylists() {
  return fetchWorkerList<any>('/api/public/playlists', 'playlists');
}

export async function fetchWorkerIssues() {
  return fetchWorkerList<any>('/api/public/issues', 'issues');
}

export async function fetchWorkerTop10() {
  try {
    const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/top-10`);
    if (!res.ok) return [];
    const data = await res.json();
    if (Array.isArray(data?.entries)) return data.entries;
    if (Array.isArray(data?.issues)) return data.issues;
    return [];
  } catch {
    return [];
  }
}

export async function fetchWorkerReviews() {
  return fetchWorkerList<any>('/api/public/reviews', 'reviews');
}

export async function fetchWorkerVideos() {
  return fetchWorkerList<any>('/api/public/videos', 'videos');
}

export async function fetchWorkerClubs(): Promise<{ rooms: any[]; events: any[] }> {
  try {
    const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}/api/public/clubs`);
    if (!res.ok) return { rooms: [], events: [] };
    const data = await res.json();
    return {
      rooms: Array.isArray(data?.rooms) ? data.rooms : [],
      events: Array.isArray(data?.events) ? data.events : [],
    };
  } catch {
    return { rooms: [], events: [] };
  }
}

export async function getAllEditorialItems(limit = 30): Promise<UnifiedArticle[]> {
  const workerItems = await fetchWorkerArticles(limit);
  return workerItems.sort((a, b) => b.publishDate.localeCompare(a.publishDate));
}

async function fetchWorkerList<T = any>(endpoint: string, key: string): Promise<T[]> {
  try {
    const res = await fetchNoStore(`${SITE_CONFIG.backendUrl}${endpoint}`);
    if (!res.ok) return [];
    const data = await res.json();
    const list = data?.[key];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}


