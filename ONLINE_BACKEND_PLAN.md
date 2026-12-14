# RAGA MAGAZINE — Free Always-Online Separated Backend & Implementation Plan

> **Scope**: Focused strictly on `E:\Coded Apps\Raga Magazine Website` (ignoring all other projects).  
> **Architecture Rule**: **Separated `frontend/` and `backend/`**, running **100% online 24/7 even when your laptop is off**, at **$0 / month**.  
> **Design Note**: Frontend art/visual redesign is paused until the separated backend and publishing pipeline are wired and live.

---

## 1. Localhost vs. Online 24/7 (Answering Your Query)

- **If it only runs on `localhost`:** Yes—the moment your laptop sleeps or shuts down, nobody on the internet can access either your website or your backend dashboard.
- **How to run BOTH Frontend and Backend online 24/7 for $0 (Laptop Off):**
  You deploy each half separately to free cloud/edge infrastructure:
  1. **Separated `frontend/` (Astro)** -> Deploy to **Cloudflare Pages** (Free: unlimited bandwidth, automatic SSL, 500 builds/month, custom domain `ragamagazine.com`).
  2. **Separated `backend/` (CMS Admin UI + Database + API + Media Storage)** -> Deploy to **Cloudflare Workers + D1 SQLite + R2 Storage** (Free: 100k requests/day, 5 GB D1 database, 10 GB R2 media storage with $0 bandwidth fees) **and/or** **Supabase Free Tier** + **GitHub-backed CMS** (`studio.ragamagazine.com`).
  - You open `studio.ragamagazine.com` (or your cloud admin URL) from **any phone or laptop**, write & publish articles 24/7, and `ragamagazine.com` updates online automatically.

---

## 2. Clean Target Folder Architecture (Inside `Raga Magazine Website`)

```text
E:\Coded Apps\Raga Magazine Website\
├── frontend/                 <── Separated Astro Public Magazine (ragamagazine.com)
│   ├── src/
│   ├── public/
│   └── package.json              Deploys to Cloudflare Pages ($0)
│
├── backend/                  <── Separated Headless Backend + Admin UI (studio.ragamagazine.com)
│   ├── src/                      Hono / SonicJS or Pages/Sveltia Admin + API Routes
│   ├── db/                       D1 SQLite / Supabase Schema (Articles, Videos, Top 10, Votes, Pitches)
│   └── wrangler.toml             Deploys to Cloudflare Workers ($0)
│
└── ONLINE_BACKEND_PLAN.md
```

*(Note: During setup, we'll cleanly isolate the existing Astro files into `frontend/` and create the brand-new `backend/` service beside it—never touching outside folders.)*

---

## 3. Recommended GitHub Repositories (14 Verified Repos for Raga Magazine)

### A. Separated Headless Backends & Online CMS Admin UIs ($0 Friendly)
| # | Repository | What It Gives Raga Magazine | Free Hosting Fit |
| :- | :--- | :--- | :--- |
| 1 | **[SonicJs-Org/sonicjs](https://github.com/SonicJs-Org/sonicjs)** | Edge-native TypeScript headless CMS built specifically on **Hono + Cloudflare D1 (SQLite) + R2 storage** with a built-in Admin UI. | **$0/mo** on Cloudflare Workers Free Tier |
| 2 | **[sveltia/sveltia-cms](https://github.com/sveltia/sveltia-cms)** | Modern, fast, mobile-friendly browser CMS (successor to Decap CMS) that commits Markdown/JSON articles directly to GitHub via API. | **$0/mo** (static SPA + Cloudflare Worker OAuth proxy) |
| 3 | **[pages-cms/pages-cms](https://github.com/pages-cms/pages-cms)** | Clean Next.js + Postgres visual writing UI built specifically on top of Astro/Markdown GitHub repositories. | **$0/mo** via hosted Pages CMS or free Vercel + Supabase |
| 4 | **[Thinkmill/keystatic](https://github.com/Thinkmill/keystatic)** | Schema-first TypeScript CMS made for Astro Content Collections supporting GitHub mode for cloud editing without a database. | **$0/mo** in GitHub mode |
| 5 | **[payloadcms/payload](https://github.com/payloadcms/payload)** | Code-first TypeScript headless CMS with React admin UI, auth, media handling, and REST/GraphQL APIs. | Self-hostable on free/low-cost Node + Postgres |
| 6 | **[directus/directus](https://github.com/directus/directus)** | Database-first headless CMS with a polished no-code Vue admin dashboard layered directly over SQL/Postgres. | Self-hostable on Docker + Supabase Postgres |
| 7 | **[pocketbase/pocketbase](https://github.com/pocketbase/pocketbase)** | Single-file Go backend bundling SQLite, auth, file uploads, real-time subscriptions, and an Admin Dashboard. | **$0/mo** on Oracle Cloud Always Free VM (or tiny VPS) |

### B. Free API, Database & Auth Backbone
| # | Repository | What It Gives Raga Magazine | Free Hosting Fit |
| :- | :--- | :--- | :--- |
| 8 | **[honojs/hono](https://github.com/honojs/hono)** | Ultra-fast Web Standards TypeScript API framework for our separated `backend/` routes (Spotify sync, Top 10 votes, RSVPs, `/submit` inbox). | **$0/mo** on Cloudflare Workers (100k req/day) |
| 9 | **[supabase/supabase](https://github.com/supabase/supabase)** | Open-source Postgres + Auth + Storage + REST APIs for interactive user state (Top 10 votes, Crates, RSVPs, artist pitches). | **$0/mo** on Supabase Free Cloud Tier |
| 10 | **[tursodatabase/libsql](https://github.com/tursodatabase/libsql)** | Serverless edge SQLite fork over HTTP if you prefer lightweight edge SQL over Postgres. | **$0/mo** on Turso Starter / Cloudflare D1 |

### C. Music, Video, Search, Comments & Analytics Modules
| # | Repository | What It Gives Raga Magazine | Free Hosting Fit |
| :- | :--- | :--- | :--- |
| 11 | **[spotify/spotify-web-api-ts-sdk](https://github.com/spotify/spotify-web-api-ts-sdk)** | Official TypeScript Spotify SDK so the backend auto-pulls album covers, tracklists, release dates, and playlist tracks straight into Raga articles & Top 10. | **$0/mo** (Spotify Web API free) |
| 12 | **[vidstack/player](https://github.com/vidstack/player)** | Clean customizable media player supporting YouTube, HLS video streams, chapters, and captions for Raga's Video Vault. | **$0/mo** client-side |
| 13 | **[CloudCannon/pagefind](https://github.com/CloudCannon/pagefind)** | Static low-bandwidth search engine indexing every review, artist, and raga at build time—instant search without paying for Algolia. | **$0/mo** static bundle |
| 14 | **[giscus/giscus](https://github.com/giscus/giscus)** | Reader comments on reviews & articles powered by GitHub Discussions—zero database spam maintenance. | **$0/mo** via GitHub |
| 15 | **[umami-software/umami](https://github.com/umami-software/umami)** | Privacy-friendly open-source analytics showing top-read articles, video plays, and Top 10 traffic. | **$0/mo** (Umami Cloud free tier or Vercel + Supabase) |

---

## 4. Five Suggestions After These Repositories

1. **Pick the "$0 Always-On Serverless Edge Stack" (`SonicJS / Hono + Cloudflare D1/R2` + `Cloudflare Pages`)**:
   - Unlike free PaaS containers (which go to sleep after 15 minutes of inactivity and take 30–60s to wake up), **Cloudflare Pages + Cloudflare Workers + D1 + R2** have **zero cold-sleep**, generous free daily quotas (`100k` Worker requests/day, `5M` D1 row reads/day, `10 GB` R2 storage), and keep **both** `ragamagazine.com` and `studio.ragamagazine.com` fast 24/7 with your laptop shut off.
2. **Store Uploaded Cover Art & Media in Cloudflare R2 (Not Inside Git)**:
   - Committing dozens of high-res images or videos bloats your Git repository fast. Put an upload endpoint in `backend/` backed by **Cloudflare R2** (`10 GB` free, **$0 egress bandwidth fees**) and host full-length concert videos on YouTube/Vimeo rendered through **`vidstack/player`**.
3. **Turn Spotify Links into 1-Click Drafts with `spotify-web-api-ts-sdk`**:
   - Inside your separated Admin Backend, add a **"Paste Spotify Album / Playlist URL"** tool. It will fetch the official cover art, artist names, release date, tracklist, and embed links automatically so writing a review or updating the Weekly Top 10 takes seconds.
4. **Separate Static Editorial Reading from Dynamic Reader Actions**:
   - Let the `frontend/` load published articles, reviews, and Top 10 lists blazingly fast (with **`pagefind`** instant search + **`giscus`** comments), while dynamic mutations—like **People's Vote** on Top 10, **Listening Club RSVPs**, and **Artist Pitches (`/submit`)**—hit your separated `backend/` Hono API (`D1` or `Supabase`).
5. **Add a Deploy Webhook + Draft Preview Mode**:
   - Every time you click **Publish** in `backend/`, trigger a Cloudflare Pages Deploy Hook automatically (~20s static rebuild) **or** render Astro routes on demand via Cloudflare SSR so newly posted articles appear live on `ragamagazine.com` the instant you hit Publish from your phone.

---

## 5. Phased Implementation Plan

### Phase 1: Workspace Separation (`frontend/` + `backend/`)
- Move the Astro frontend cleanly into `frontend/` inside `E:\Coded Apps\Raga Magazine Website\`.
- Scaffold the standalone `backend/` folder (`Hono` + `SonicJS` or `Sveltia/Pages CMS` + `D1`/`Supabase`) with clean root scripts (`dev:frontend`, `dev:backend`, `dev:all` locally on two separate ports for testing before deploying to Cloudflare).

### Phase 2: Backend Admin UI, Auth & Media Uploads ($0 Cloud Ready)
- Set up secure Editor Auth (so only you can log in online and post).
- Build clean Backend Admin panels for **Articles/Reviews**, **Videos**, **Top 10 Charts**, **Spotify Playlist Sync**, **Clubs**, and **Artist Pitches**.
- Wire **Cloudflare R2** (with local fallback during dev) for drag-and-drop cover image uploads.

### Phase 3: Wire `frontend/` <-> `backend/` APIs & Spotify Automation
- Connect the `frontend/` to fetch published content and submit live Top 10 votes, RSVPs, and `/submit` pitches to `backend/`.
- Integrate `spotify-web-api-ts-sdk` to auto-populate tracklists and playlist rotations, plus `pagefind` search and `giscus` comments.

### Phase 4: Free 24/7 Deployment (`ragamagazine.com` + `studio.ragamagazine.com`)
- Deploy `backend/` to **Cloudflare Workers + D1 + R2** (free tier).
- Deploy `frontend/` to **Cloudflare Pages** (free tier) and point your custom domain `ragamagazine.com` + `studio.ragamagazine.com`.
- After the backend pipeline works end-to-end online, move on to a full **frontend design overhaul** together.
