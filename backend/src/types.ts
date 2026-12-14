export interface Env {
  PORT?: string;
  MAGAZINE_NAME?: string;
  ADMIN_SECRET?: string;
  PUBLIC_FRONTEND_URL?: string;
  ALLOWED_ORIGINS?: string;

  // Free-tier LLM APIs
  GEMINI_API_KEY?: string;
  GROQ_API_KEY?: string;
  OPENROUTER_API_KEY?: string;
  CLOUDFLARE_ACCOUNT_ID?: string;
  CLOUDFLARE_API_TOKEN?: string;
  NVIDIA_API_KEY?: string;
  COHERE_API_KEY?: string;

  // Free Search & Reader APIs
  TAVILY_API_KEY?: string;
  BRAVE_API_KEY?: string;
  SERPER_API_KEY?: string;
  JINA_API_KEY?: string;

  // Spotify & GitHub
  SPOTIFY_CLIENT_ID?: string;
  SPOTIFY_CLIENT_SECRET?: string;
  GITHUB_TOKEN?: string;
  GITHUB_OWNER?: string;
  GITHUB_REPO?: string;
  GITHUB_BRANCH?: string;

  // Cloudflare Bindings (populated when deployed to Workers)
  AI?: { run: (model: string, input: unknown) => Promise<{ response?: string }> };
  DB?: D1Database;
  MEDIA?: R2Bucket;
}

export interface ArticleDraft {
  id: string;
  slug: string;
  title: string;
  artist: string;
  label: string;
  genre: string;
  ragaMood: string;
  bpm: number;
  score: number;
  essential: boolean;
  excerpt: string;
  bodyMdx: string;
  coverUrl: string;
  spotifyUrl: string;
  author: string;
  keyMoments: { cue: string; time: string; description: string }[];
  tracklist: { no: string; title: string; duration: string; highlight?: boolean }[];
  sources: { title: string; url: string; domain: string }[];
  originalityScore: number;
  llmProvider: string;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
}

export interface SubmissionItem {
  id: string;
  artist: string;
  title: string;
  format: string;
  city: string;
  raga: string;
  link: string;
  notes: string;
  status: 'pending' | 'shortlisted' | 'converted' | 'archived';
  createdAt: string;
}
