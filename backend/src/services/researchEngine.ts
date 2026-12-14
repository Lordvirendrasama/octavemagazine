import { Readability } from '@mozilla/readability';
import { parseHTML } from 'linkedom';
import type { ArticleDraft, Env } from '../types';
import { hasKeyedLLM, runFreeLLMCascade } from './llmCascade';

export interface MusicFeedLead {
  id: string;
  source: string;
  title: string;
  url: string;
  summary: string;
  pubDate: string;
}

export interface SourceDoc {
  title: string;
  url: string;
  domain: string;
  text: string;
}

const MUSIC_RSS_FEEDS = [
  { name: 'Bandcamp Daily', url: 'https://daily.bandcamp.com/feed' },
  { name: 'NPR Music', url: 'https://feeds.npr.org/1039/rss.xml' },
  { name: 'MusicRadar', url: 'https://www.musicradar.com/rss' },
  { name: 'Mixmag', url: 'https://mixmag.net/rss.xml' },
  { name: 'Pitchfork News', url: 'https://pitchfork.com/feed/feed-news/rss' },
  { name: 'NME Music', url: 'https://www.nme.com/news/music/feed' },
  { name: 'Rolling Stone', url: 'https://www.rollingstone.com/music/feed/' },
];

const BANNED_AI_PHRASES = [
  'delve',
  'tapestry',
  'testament',
  'game-changer',
  'sonic landscape',
  'sonic textures',
  'emotional resonance',
  'auditory journey',
  'pushing boundaries',
  'in conclusion',
  'rich tapestry',
  'symphony of',
  'moreover',
  'furthermore',
];

function stripHtml(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function domainOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'source';
  }
}

export function isSafePublicHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '::1' ||
      host.endsWith('.local') ||
      /^127\./.test(host) ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function isFooterCutoff(text: string): boolean {
  const t = text.replace(/^#+\s*/, '').trim();
  return (
    /^(load the next article|more stories|related articles|related stories|trending stories|you may also like|recommended for you|leave a comment)$/i.test(t) ||
    /^sign up (for|to) (the )?.*newsletter/i.test(t) ||
    /^i don[’']?t want to sign up/i.test(t) ||
    /using mailchimp as our marketing platform|unsubscribe link in the footer of any email/i.test(t) ||
    /does not offer or accept money for coverage|copyright\s*©?\s*\d{4}\s+npr/i.test(t)
  );
}

function isEditorialFluff(text: string): boolean {
  const t = text.trim();
  if (!t || t.length < 4) return true;
  if (/^(skip to|sign in|log in|subscribe|manage cookies|cookie settings|privacy policy|terms and conditions|advertisement|loading\.{2,3}|confirm|off|on opted in|on opted out)$/i.test(t)) {
    return true;
  }
  if (/do not process my personal information|personal data processing opt outs|opt-out of the sale|targeted advertising|iab[’']?s list of downstream|personal data that is unrelated|your privacy choices|data deletion\s*data access/i.test(t)) {
    return true;
  }
  if (/^(read (this )?next|more from|check out|watch more|listen more|get the latest):/i.test(t)) {
    return true;
  }
  if (/clothing capsules?:|check out the collection at/i.test(t)) {
    return true;
  }
  if (/editorial intern,\s*get in touch|get in touch with (him|her|them) here/i.test(t)) {
    return true;
  }
  if (/^looking for the week[’']?s best new music\?\s*check out/i.test(t)) {
    return true;
  }
  if (/^(news|tech|features|music|video|shop)\s*###/i.test(t) || /\*\s*home\s*\*\s*news/i.test(t)) {
    return true;
  }
  return false;
}

function extractArticleFromHtml(html: string, fallbackTitle: string): { title: string; blocks: string[] } | null {
  try {
    const { document } = parseHTML(html);
    for (const sel of [
      'script',
      'style',
      'noscript',
      'iframe',
      'svg',
      'form',
      '[id*="consent"]',
      '[class*="consent"]',
      '[class*="cookie"]',
      '[class*="newsletter"]',
      '[class*="related"]',
      '[class*="promo"]',
      '[class*="recommend"]',
    ]) {
      for (const el of document.querySelectorAll(sel)) {
        el.remove();
      }
    }

    const parsed = new Readability(document as unknown as Document).parse();
    if (!parsed?.content) return null;

    const cleanTitle = (parsed.title || fallbackTitle || '').replace(/\s+/g, ' ').trim();
    const { document: contentDoc } = parseHTML(parsed.content.replace(/<br\s*\/?>/gi, '\n'));
    const blocks: string[] = [];

    for (const el of contentDoc.querySelectorAll('h2, h3, h4, p, blockquote')) {
      const tag = el.tagName.toLowerCase();
      let txt = (el.textContent || '')
        .replace(/^\((?:Image|Photo)\s+credit:[^)]*\)\s*/i, '')
        .split(/\r?\n/)
        .map((line) => line.replace(/[ \t]+/g, ' ').trim())
        .filter(Boolean)
        .join('\n')
        .trim();
      if (!txt || txt === cleanTitle) continue;
      if (isFooterCutoff(txt)) break;
      if (isEditorialFluff(txt)) continue;
      if (tag === 'p' && txt.length < 30 && !/[.!?…]["”']?$/.test(txt)) continue;
      blocks.push(tag.startsWith('h') ? `## ${txt}` : tag === 'blockquote' ? `> ${txt}` : txt);
    }

    return blocks.length > 0 ? { title: cleanTitle, blocks } : null;
  } catch {
    return null;
  }
}

function extractArticleFromJinaMarkdown(raw: string): string {
  const markerIdx = raw.indexOf('Markdown Content:');
  const body = (markerIdx >= 0 ? raw.slice(markerIdx + 17) : raw)
    .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

  const lines = body
    .split(/\r?\n/)
    .map((l) => l.replace(/\u200b/g, '').trim())
    .filter((l) => {
      if (!l) return true;
      if (/^[-=]{3,}$/.test(l)) return false;
      if (/^\d{1,3}$/.test(l) || /^\d{2}:\d{2}\s*\/\s*\d{2}:\d{2}$/.test(l)) return false;
      return true;
    });

  // Group contiguous non-empty lines into blocks while respecting paragraph breaks
  const rawBlocks = lines.join('\n').split(/\n{2,}/).map((b) => b.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  const articleBlocks: string[] = [];
  let started = false;

  for (const b of rawBlocks) {
    if (isFooterCutoff(b)) {
      if (started) break;
      continue;
    }
    if (isEditorialFluff(b)) continue;

    if (!started) {
      // Wait for real multi-word article prose (avoids top nav, consent chrome, tracklist rows)
      const looksLikeProse = b.length >= 85 && /[.!?]["”']?(\s|$)/.test(b) && !/^\*/.test(b);
      if (!looksLikeProse) continue;
      started = true;
    }

    if (b.startsWith('## ') || b.startsWith('### ')) {
      articleBlocks.push(b);
    } else if (b.length >= 35 || /[.!?]["”']?$/.test(b)) {
      articleBlocks.push(b);
    }
  }

  return articleBlocks.join('\n\n').slice(0, 7500);
}

/** Fetch live music stories across public RSS feeds (no API keys needed). */
export async function fetchMusicRssFeeds(limitPerFeed = 4): Promise<MusicFeedLead[]> {
  const buckets: MusicFeedLead[][] = await Promise.all(
    MUSIC_RSS_FEEDS.map(async (feed) => {
      const feedItems: MusicFeedLead[] = [];
      try {
        const res = await fetch(feed.url, {
          headers: { 'User-Agent': 'GlobalMusicStudioBot/1.0' },
          signal: AbortSignal.timeout(5500),
        });
        if (!res.ok) return feedItems;
        const xml = await res.text();
        const items = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
        for (const item of items.slice(0, limitPerFeed)) {
          const title = stripHtml(item.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
          const link = stripHtml(item.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || '');
          const desc = stripHtml(item.match(/<description>([\s\S]*?)<\/description>/i)?.[1] || '');
          const pubDate = stripHtml(item.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || '');
          if (title && link) {
            feedItems.push({
              id: Buffer.from(link).toString('base64url').slice(0, 14),
              source: feed.name,
              title,
              url: link,
              summary: desc.slice(0, 260),
              pubDate,
            });
          }
        }
      } catch {
        // skip unreachable feed
      }
      return feedItems;
    }),
  );

  // Interleave sources round-robin so every global outlet surfaces near the top
  const interleaved: MusicFeedLead[] = [];
  for (let i = 0; i < limitPerFeed; i++) {
    for (const bucket of buckets) {
      if (bucket[i]) interleaved.push(bucket[i]);
    }
  }
  return interleaved;
}

/** Extract ONLY the core editorial article text using direct HTML Readability first, with Jina Reader fallback. */
export async function readSourceUrl(url: string, env: Env): Promise<SourceDoc> {
  if (!isSafePublicHttpUrl(url)) {
    return { title: 'Invalid URL', url, domain: domainOf(url), text: '' };
  }

  // 1. Direct HTML + Mozilla Readability (fast, immune to CCPA/cookie JS overlays and newsletter popups)
  try {
    const direct = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(6500),
    });
    if (direct.ok) {
      const html = await direct.text();
      const isChallenge = /just a moment\.\.\.|cf-browser-verification|enable javascript and cookies/i.test(html.slice(0, 2000));
      if (html.length >= 4000 && !isChallenge) {
        const htmlTitle = stripHtml(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || domainOf(url));
        const extracted = extractArticleFromHtml(html, htmlTitle);
        const combined = extracted?.blocks.join('\n\n') || '';
        if (combined.length >= 260) {
          return {
            title: extracted!.title || htmlTitle,
            url,
            domain: domainOf(url),
            text: combined.slice(0, 7500),
          };
        }
      }
    }
  } catch {
    // fall through to targeted Jina Reader
  }

  // 2. Targeted Jina Reader fallback (handles Cloudflare/SPA sites such as Bandcamp Daily)
  const jinaUrl = `https://r.jina.ai/${url}`;
  try {
    const headers: Record<string, string> = {
      Accept: 'text/plain',
      'X-Target-Selector': 'article, main, .article-body, .post-content',
      'X-Remove-Selector': 'header, footer, nav, aside, form, .newsletter, .related-posts, .mptralbum',
    };
    if (env.JINA_API_KEY) headers.Authorization = `Bearer ${env.JINA_API_KEY}`;

    const res = await fetch(jinaUrl, { headers, signal: AbortSignal.timeout(10000) });
    if (res.ok) {
      const txt = await res.text();
      const titleMatch = txt.match(/^Title:\s*(.+)$/m);
      return {
        title: titleMatch?.[1]?.trim() || domainOf(url),
        url,
        domain: domainOf(url),
        text: extractArticleFromJinaMarkdown(txt),
      };
    }
  } catch {
    // ignore
  }

  return { title: domainOf(url), url, domain: domainOf(url), text: '' };
}

/** Search for corroborating articles covering the exact same music topic using free search APIs. */
async function findCorroboratingUrls(
  query: string,
  excludeDomain: string,
  env: Env,
): Promise<{ title: string; url: string; snippet: string }[]> {
  const cleanQuery = query.replace(/[^\w\s-]/g, ' ').trim().slice(0, 110);
  if (!cleanQuery) return [];

  // 1. Tavily (1,000 free credits/mo, no card)
  if (env.TAVILY_API_KEY) {
    try {
      const res = await fetch('https://api.tavily.com/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_key: env.TAVILY_API_KEY,
          query: cleanQuery,
          max_results: 5,
          search_depth: 'basic',
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { results?: { title: string; url: string; content: string }[] };
        const hits = (data.results || [])
          .filter((r) => domainOf(r.url) !== excludeDomain)
          .slice(0, 3)
          .map((r) => ({ title: r.title, url: r.url, snippet: r.content }));
        if (hits.length > 0) return hits;
      }
    } catch {
      // fall through
    }
  }

  // 2. Brave Search ($5/mo free credits, 1 RPS)
  if (env.BRAVE_API_KEY) {
    try {
      const res = await fetch(
        `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(cleanQuery)}&count=5`,
        { headers: { 'X-Subscription-Token': env.BRAVE_API_KEY, Accept: 'application/json' } },
      );
      if (res.ok) {
        const data = (await res.json()) as { web?: { results?: { title: string; url: string; description: string }[] } };
        const hits = (data.web?.results || [])
          .filter((r) => domainOf(r.url) !== excludeDomain)
          .slice(0, 3)
          .map((r) => ({ title: r.title, url: r.url, snippet: r.description }));
        if (hits.length > 0) return hits;
      }
    } catch {
      // fall through
    }
  }

  // 3. Serper.dev (2,500 starter queries free, no card)
  if (env.SERPER_API_KEY) {
    try {
      const res = await fetch('https://google.serper.dev/search', {
        method: 'POST',
        headers: { 'X-API-KEY': env.SERPER_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: cleanQuery, num: 5 }),
      });
      if (res.ok) {
        const data = (await res.json()) as { organic?: { title: string; link: string; snippet: string }[] };
        const hits = (data.organic || [])
          .filter((r) => domainOf(r.link) !== excludeDomain)
          .slice(0, 3)
          .map((r) => ({ title: r.title, url: r.link, snippet: r.snippet }));
        if (hits.length > 0) return hits;
      }
    } catch {
      // fall through
    }
  }

  // 4. Keyless Music RSS keyword match fallback (require strong entity overlap)
  const rss = await fetchMusicRssFeeds(8);
  const stopWords = new Set(['about', 'after', 'their', 'there', 'which', 'these', 'music', 'album', 'songs', 'million', 'watch', 'listen']);
  const terms = cleanQuery
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !stopWords.has(w));
  const minMatches = Math.min(2, terms.length);
  return rss
    .filter((item) => {
      if (domainOf(item.url) === excludeDomain) return false;
      const hay = `${item.title} ${item.summary}`.toLowerCase();
      const hits = terms.filter((t) => hay.includes(t)).length;
      return hits >= minMatches;
    })
    .slice(0, 3)
    .map((item) => ({ title: item.title, url: item.url, snippet: item.summary }));
}

/** Measures 4-gram overlap % between generated body and source documents to detect copied phrasing. */
export function computeOriginalityScore(generatedText: string, sources: SourceDoc[]): number {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

  const genWords = normalize(generatedText);
  if (genWords.length < 12) return 100;

  const sourceNgrams = new Set<string>();
  for (const src of sources) {
    const words = normalize(src.text);
    for (let i = 0; i <= words.length - 4; i++) {
      sourceNgrams.add(`${words[i]} ${words[i + 1]} ${words[i + 2]} ${words[i + 3]}`);
    }
  }

  let total = 0;
  let matches = 0;
  for (let i = 0; i <= genWords.length - 4; i++) {
    total += 1;
    const gram = `${genWords[i]} ${genWords[i + 1]} ${genWords[i + 2]} ${genWords[i + 3]}`;
    if (sourceNgrams.has(gram)) matches += 1;
  }

  if (total === 0) return 100;
  const overlapPct = (matches / total) * 100;
  return Math.max(0, Math.round((100 - overlapPct) * 10) / 10);
}

function sanitizeJsonText(raw: string): Record<string, unknown> | null {
  const cleaned = raw.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function slugify(s: string): string {
  return (
    s
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 72) || `draft-${Date.now()}`
  );
}

function buildDeterministicFactDossier(topic: string, leadSummary: string, sources: SourceDoc[]): string {
  const bullets: string[] = [`• Topic: ${topic}`];
  if (leadSummary.trim()) {
    bullets.push(`• Lead Summary: ${leadSummary.trim()}`);
  }
  for (const src of sources) {
    const markerIdx = src.text.indexOf('Markdown Content:');
    const bodyText = markerIdx >= 0 ? src.text.slice(markerIdx + 17) : src.text;
    const cleanLines = bodyText
      .split(/\r?\n/)
      .filter((l) => {
        const t = l.trim();
        if (!t || t.length < 55) return false;
        if (/^([*#\-!>|]|\[)/.test(t)) return false;
        if (/cookie|privacy|subscribe|newsletter|sign in|log in|consent|advertisement|terms of service|condé nast|your privacy choices/i.test(t)) {
          return false;
        }
        return true;
      })
      .join(' ')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.replace(/\s+/g, ' ').trim())
      .filter((s) => s.length > 50 && s.length < 260 && !/cookie|privacy|subscribe|consent|newsletter/i.test(s));

    for (const fact of cleanLines.slice(0, 5)) {
      bullets.push(`• [${src.domain}] ${fact}`);
    }
  }
  return bullets.join('\n');
}

export async function runMultiSourceEditorialPipeline(
  input: { sourceUrl?: string; topic?: string; angle?: string; leadSummary?: string },
  env: Env,
): Promise<{ draft: ArticleDraft; dossier: string; searchMode: string; sourceDocs: SourceDoc[] }> {
  const sources: SourceDoc[] = [];
  let queryTopic = (input.topic || '').trim();

  if (input.sourceUrl) {
    const seed = await readSourceUrl(input.sourceUrl, env);
    sources.push(seed);
    if (!queryTopic) queryTopic = seed.title;
  }

  const searchMode = env.TAVILY_API_KEY
    ? 'Tavily Search API'
    : env.BRAVE_API_KEY
      ? 'Brave Search API'
      : env.SERPER_API_KEY
        ? 'Serper Google SERP'
        : 'Music RSS Corroboration (Keyless)';

  const extraHits = await findCorroboratingUrls(queryTopic, sources[0]?.domain || '', env);
  for (const hit of extraHits.slice(0, 2)) {
    const doc = await readSourceUrl(hit.url, env);
    sources.push({
      title: doc.title || hit.title,
      url: hit.url,
      domain: domainOf(hit.url),
      text: doc.text || hit.snippet,
    });
  }

  const sourceBlock = sources
    .map((s, idx) => `[SOURCE ${idx + 1}: ${s.domain}]\nTITLE: ${s.title}\nEXCERPT:\n${s.text.slice(0, 1600)}`)
    .join('\n\n---\n\n');

  // PASS 1: Extract neutral Fact Dossier (uses LLM pass only when a keyed provider is configured, saving rate budget in keyless mode)
  let dossier = '';
  if (hasKeyedLLM(env)) {
    const dossierPrompt = `Extract ONLY factual bullet points, dates, artist names, track/album titles, musical instrumentation, cities, and short verbatim quotes (strictly attributed to who said them) from the sources below and current verifiable reporting on this music topic. Do NOT write narrative paragraphs or copy stylistic phrasing.`;
    const dossierRes = await runFreeLLMCascade(
      env,
      'You are a meticulous music research assistant extracting verifiable facts only.',
      `${dossierPrompt}\n\n${sourceBlock || `TOPIC: ${queryTopic}`}`,
      { googleSearch: true },
    );
    if (dossierRes?.groundedUrls?.length) {
      for (const g of dossierRes.groundedUrls.slice(0, 3)) {
        if (!sources.some((s) => s.url === g.url)) {
          sources.push({ title: g.title, url: g.url, domain: domainOf(g.url), text: '' });
        }
      }
    }
    dossier = dossierRes?.text || '';
  }

  if (!dossier) {
    dossier = buildDeterministicFactDossier(queryTopic, input.leadSummary || '', sources);
  }

  // PASS 2: Write crisp, international music journalism strictly from the Fact Dossier
  const pubTitle = env.MAGAZINE_NAME || 'our international magazine for musicians and listeners worldwide';
  const writerSystem = `You are a senior music journalist writing for ${pubTitle}. Cover musicians, producers, bands, instruments, and scenes from every corner of the globe with equal editorial authority. Write crisp, human prose grounded ONLY in the supplied fact dossier.
STRUCTURE (INVERTED PYRAMID + SHORT-FORM CRAFT):
1. Lead immediately (sentences 1-2) using the Inverted Pyramid: put the core Who, What, Where, and Why Now up front with zero throat-clearing.
2. Follow cleanly with a tight Nut Graf explaining the musical, studio, or cultural stakes globally, then taper down through instrumentation, production choices, and supporting background.
3. Organize under 2 sharp ## subheadings and end with a resonant Kicker—a lingering concrete detail, striking contrast, or sharp closing observation (never a summary wrap-up).
UNIQUE JOURNALISTIC APPROACHES:
- Ladder of Abstraction (Roy Peter Clark): anchor at the concrete bottom (instruments, gear, tempo, vocal grain, room acoustics, lyrics) before climbing to broader cultural themes; avoid vague middle-ladder filler.
- Sonic Materialism & Spatial Physicality (The Wire / RA): treat percussion weight, timbre, frequency, tuning, and listening space as physical architecture rather than relying on shallow adjectives.
- Global Musician Lens & Cadence: highlight musicianship, arrangement, gear/studio choices, and cross-border scene context; pair analytical sentences with punchy declarative lines. Never copy source phrasing, never cite competitor magazines as primary authority, and strictly avoid banned AI clichés: ${BANNED_AI_PHRASES.join(', ')}.
- Return valid JSON ONLY with keys: title, artist, label, genre, ragaMood (concise sonic mood & tempo tag, e.g. "Warm Analog · 108 BPM"), bpm (number), score (number 6.0-9.8), excerpt (max 160 chars), bodyMdx (strictly 300-500 words in clean Markdown paragraphs with 2 ## subheadings).`;

  const writerUser = `ANGLE: ${input.angle || 'Musicianship, studio craft, instrumentation, and why this story matters to players and listeners worldwide.'}
FACT DOSSIER:
${dossier}`;

  const draftRes = await runFreeLLMCascade(env, writerSystem, writerUser);
  const parsed = draftRes ? sanitizeJsonText(draftRes.text) : null;

  const title = String(parsed?.title || queryTopic || 'New International Music Feature');
  const artist = String(parsed?.artist || 'Global Independent');
  const bodyMdx = String(
    parsed?.bodyMdx ||
      (draftRes?.text ? draftRes.text : null) ||
      `## Context & Sound\n\n${dossier
        .split('\n')
        .map((l) => l.replace(/^[•*-]\s*/, ''))
        .join(' ')}\n\n## Why It Matters\n\nConfigure a free-tier LLM API key in the FREE API STATUS tab to synthesize multi-source journalistic prose automatically.`,
  );

  const originalityScore = computeOriginalityScore(bodyMdx, sources);
  const now = new Date().toISOString();

  const draft: ArticleDraft = {
    id: `art-${Date.now()}`,
    slug: slugify(title),
    title,
    artist,
    label: String(parsed?.label || 'Independent'),
    genre: String(parsed?.genre || 'Global Independent'),
    ragaMood: String(parsed?.ragaMood || 'Warm Analog · Dusk'),
    bpm: Number(parsed?.bpm) || 108,
    score: Math.min(10, Math.max(5, Number(parsed?.score) || 8.6)),
    essential: Number(parsed?.score || 8.6) >= 8.8,
    excerpt: String(parsed?.excerpt || bodyMdx.replace(/[#*\n]/g, ' ').trim().slice(0, 155)),
    bodyMdx,
    coverUrl: '/images/cover-vinyl.jpg',
    spotifyUrl: '',
    author: 'OCTAVE Editorial Desk',
    keyMoments: [],
    tracklist: [],
    sources: sources.map((s) => ({ title: s.title, url: s.url, domain: s.domain })),
    originalityScore,
    llmProvider: draftRes ? `${draftRes.provider} (${draftRes.model})` : 'Offline Dossier Builder (Add Free LLM Keys)',
    status: 'draft',
    createdAt: now,
    updatedAt: now,
  };

  return { draft, dossier, searchMode, sourceDocs: sources };
}
