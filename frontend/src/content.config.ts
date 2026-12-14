import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string(),
    artist: z.string(),
    label: z.string(),
    city: z.string().optional(),
    releaseDate: z.string(),
    score: z.number().min(0).max(10),
    essential: z.boolean().default(false),
    format: z.enum(['ALBUM', 'EP', 'SINGLE', 'LIVE']).default('ALBUM'),
    genre: z.string(),
    ragaMood: z.string().default('Warm Analog · Studio'),
    prahar: z.enum(['morning', 'daylight', 'dusk', 'midnight']).default('dusk'),
    bpm: z.number(),
    cover: z.string(),
    author: z.string(),
    readTime: z.string(),
    excerpt: z.string(),
    spotifyUrl: z.string().optional(),
    accentColor: z.string().optional(),
    isDemo: z.boolean().default(true),
    keyMoments: z
      .array(
        z.object({
          cue: z.string(),
          time: z.string(),
          description: z.string(),
        }),
      )
      .default([]),
    splitVerdict: z
      .object({
        proCritic: z.string(),
        proTake: z.string(),
        counterCritic: z.string(),
        counterTake: z.string(),
      })
      .optional(),
    tracklist: z
      .array(
        z.object({
          no: z.string(),
          title: z.string(),
          duration: z.string(),
          highlight: z.boolean().optional(),
        }),
      )
      .default([]),
  }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    subheading: z.string(),
    category: z.enum(['INTERVIEW', 'CULTURE', 'NEWS', 'FEATURE', 'DISCOVER', 'MUSIC']),
    subCategory: z.string().optional(),
    heroImage: z.string(),
    galleryImages: z.array(z.string()).default([]),
    author: z.string(),
    authorRole: z.string().default('Staff Writer'),
    publishDate: z.string(),
    readTime: z.string(),
    pullQuote: z.string().optional(),
    embedVideoUrl: z.string().optional(),
    embedAudioUrl: z.string().optional(),
    artistSlug: z.string().optional(),
    issueNumber: z.number().default(2),
    featured: z.boolean().default(false),
    trending: z.boolean().default(false),
    atmosphereBg: z.string().default('#141414'),
    atmosphereInk: z.string().default('#ffffff'),
    relatedSlugs: z.array(z.string()).default([]),
    isDemo: z.boolean().default(true),
  }),
});

const artists = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/artists' }),
  schema: z.object({
    name: z.string(),
    location: z.string(),
    genres: z.array(z.string()),
    portrait: z.string(),
    atmosphereBg: z.string().default('#1b2e26'),
    tier: z.enum(['FEATURED', 'EMERGING', 'ESTABLISHED']).default('FEATURED'),
    bio: z.string(),
    isDemo: z.boolean().default(true),
    discography: z
      .array(
        z.object({
          title: z.string(),
          year: z.string(),
          format: z.string(),
          label: z.string(),
          cover: z.string().optional(),
        }),
      )
      .default([]),
    relatedArtists: z.array(z.string()).default([]),
    links: z
      .object({
        spotify: z.string().optional(),
        bandcamp: z.string().optional(),
        appleMusic: z.string().optional(),
      })
      .default({}),
  }),
});

const issues = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/issues' }),
  schema: z.object({
    issueNumber: z.number(),
    editionCode: z.string(),
    title: z.string(),
    subtitle: z.string(),
    coverImage: z.string(),
    atmosphereBg: z.string(),
    releaseDate: z.string(),
    description: z.string(),
    current: z.boolean().default(false),
    featuredStories: z.array(
      z.object({
        title: z.string(),
        category: z.string(),
        href: z.string(),
      }),
    ),
    isDemo: z.boolean().default(true),
  }),
});

const playlists = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/playlists' }),
  schema: z.object({
    title: z.string(),
    curator: z.string(),
    curatorRole: z.string(),
    genreTag: z.string(),
    description: z.string(),
    coverImage: z.string(),
    atmosphereBg: z.string().default('#111111'),
    spotifyUrl: z.string().optional(),
    bandcampUrl: z.string().optional(),
    featured: z.boolean().default(false),
    isDemo: z.boolean().default(true),
    tracks: z.array(
      z.object({
        title: z.string(),
        artist: z.string(),
        duration: z.string(),
      }),
    ),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/videos' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['LIVE SESSIONS', 'CRATE DIGS', 'STUDIO BREAKDOWNS', 'FESTIVAL DOCS']),
    city: z.string(),
    years: z.array(z.string()),
    durationLabel: z.string(),
    durationSec: z.number(),
    poster: z.string(),
    videoUrl: z.string().optional(),
    filmMode: z.enum(['concert', 'vinyl', 'studio', 'festival']).default('concert'),
    caption: z.string(),
    featured: z.boolean().default(false),
    chapters: z
      .array(
        z.object({
          time: z.string(),
          sec: numberOrZero(),
          label: z.string(),
        }),
      )
      .default([]),
    gear: z.array(z.string()).default([]),
  }),
});

function numberOrZero() {
  return z.number();
}

const top10 = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/top10' }),
  schema: z.object({
    issueNumber: z.number(),
    issueLabel: z.string(),
    dateLabel: z.string(),
    editorNote: z.string(),
    tracks: z.array(
      z.object({
        rank: z.number(),
        prevRank: z.number().nullable(),
        title: z.string(),
        artist: z.string(),
        album: z.string(),
        raga: z.string(),
        genre: z.string(),
        bpm: z.number(),
        cover: z.string(),
        blurb: z.string(),
        readerVotes: z.number(),
        spotifyUrl: z.string().optional(),
      }),
    ),
    canonLists: z
      .array(
        z.object({
          id: z.string(),
          title: z.string(),
          subtitle: z.string(),
          items: z.array(
            z.object({
              rank: z.number(),
              title: z.string(),
              artist: z.string(),
              year: z.string(),
              note: z.string(),
            }),
          ),
        }),
      )
      .default([]),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/events' }),
  schema: z.object({
    index: z.string(),
    dateLabel: z.string(),
    city: z.string(),
    venue: z.string(),
    title: z.string(),
    lat: z.string(),
    lng: z.string(),
    poster: z.string(),
    rsvpCount: z.number(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
  }),
});

export const collections = {
  reviews,
  stories,
  artists,
  issues,
  playlists,
  videos,
  top10,
  events,
};
