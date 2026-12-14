# RAGA MAGAZINE — Backend & Editorial Admin Plan (`BACKEND_PLAN.md`)

> **Frontend URL**: `http://localhost:4500/` (Astro 7 — Public Magazine & Reader Experience)  
> **Backend Admin UI URL**: `http://localhost:4600/` (Dedicated Editorial Studio & API Server)  
> **Domain**: `ragamagazine.com`  
> **Zero WordPress**: Pure TypeScript/Node backend + Astro integration.

---

## 1. Clarifying "Astra" vs. Astro & Your Backend

- **Astro** (`astro.build`) is the frontend framework running on `http://localhost:4500/`—it renders pages quickly from `src/content/` Markdown/MDX files, **but Astro does not include a visual admin dashboard UI by itself**.
- To write reviews, upload videos/covers, curate weekly Top 10 charts, connect your Spotify playlist, and manage reader RSVPs/artist submissions **without editing code files**, we build a **standalone Backend Server + Admin Dashboard UI** running on its own localhost port (`http://localhost:4600/`).

---

## 2. Recommended Architecture (Dual-Port Monorepo)

```text
e:\Coded Apps\Raga Magazine Website\
├── src/                  <── Astro Frontend (http://localhost:4500/)
│   ├── content/              Synced MDX/JSON content OR live API fetch
│   └── ...
├── backend/              <── Standalone Backend + Admin UI (http://localhost:4600/)
│   ├── server/               Hono / Express API + Auth + File Upload + SQLite (Drizzle ORM)
│   ├── admin-ui/             React + Tailwind v4 Editorial Studio (Tiranga Brand UI)
│   ├── data/raga.db          SQLite database (swappable to Postgres for production)
│   └── uploads/              Uploaded album covers, portraits, and .mp4 videos
└── package.json          <── Single `npm run dev:all` runs BOTH :4500 and :4600 together
```

### Why This Hybrid Architecture Wins
1. **Real Interactive Backend Data**: Reader Top 10 votes, Listening Club RSVPs (`I'LL BE THERE`), and `/submit` artist pitches persist in a real database (`raga.db`), not browser `localStorage`.
2. **Visual Publishing Without Code**: Write essays in a rich editor, upload images/videos via drag-and-drop, and publish straight to the magazine.
3. **Instant Sync to Astro**: Whenever you click **Publish** inside `http://localhost:4600/`, the backend writes/updates the corresponding `.mdx`/`.json` file in `src/content/` AND exposes live JSON endpoints—giving you instant local preview on `:4500` plus static-fast SEO builds on `ragamagazine.com`.
4. **Alternative Off-the-Shelf Headless CMS Options** (if preferred over a custom Raga Studio):
   - **Payload CMS** (`http://localhost:3001/admin`) — Node/TypeScript headless CMS with React admin UI & Postgres/SQLite.
   - **Strapi** (`http://localhost:1337/admin`) — Full-featured open-source headless CMS with REST/GraphQL & Media Library.

---

## 3. Database Schema (`SQLite` via Drizzle ORM -> Postgres Ready)

| Table | Purpose & Key Columns |
| :--- | :--- |
| **`users`** | Admin login (`id`, `email`, `name`, `password_hash`, `role`: `'chief_editor' \| 'writer'`, `created_at`) |
| **`site_settings`** | Live config (`spotify_playlist_url`, `hero_title`, `hero_subtitle`, `active_issue_number`, `featured_video_slug`) |
| **`reviews`** | `id`, `slug`, `title`, `artist`, `label`, `release_date`, `score`, `essential`, `genre`, `raga_mood`, `prahar`, `bpm`, `cover_url`, `spotify_url`, `author`, `read_time`, `excerpt`, `body_mdx`, `key_moments_json`, `split_verdict_json`, `tracklist_json`, `status` (`draft \| published`), `updated_at` |
| **`videos`** | `id`, `slug`, `title`, `category`, `city`, `years_json`, `duration_label`, `duration_sec`, `poster_url`, `video_url`, `film_mode`, `caption`, `chapters_json`, `gear_json`, `featured`, `status` |
| **`top10_issues`** | `id`, `issue_number`, `issue_label`, `date_label`, `editor_note`, `published` |
| **`top10_tracks`** | `id`, `issue_id`, `rank`, `prev_rank`, `title`, `artist`, `album`, `raga`, `genre`, `bpm`, `cover_url`, `blurb`, `spotify_url`, `reader_votes` |
| **`top10_votes`** | `id`, `issue_id`, `track_id`, `voter_token`, `created_at` (enforces 1 vote per track per session/day) |
| **`events`** | `id`, `slug`, `index_no`, `date_label`, `city`, `venue`, `title`, `lat`, `lng`, `poster_url`, `tags_json`, `summary`, `status` |
| **`event_rsvps`** | `id`, `event_id`, `attendee_name`, `attendee_email`, `created_at` |
| **`submissions`** | Artist pitches from `/submit` (`id`, `artist`, `title`, `format`, `city`, `raga`, `stream_link`, `notes`, `status`: `'pending' \| 'shortlisted' \| 'converted' \| 'archived'`, `created_at`) |
| **`media_assets`** | Uploaded files (`id`, `filename`, `url`, `mime_type`, `size_bytes`, `created_at`) |

---

## 4. Backend Admin UI Screens (`http://localhost:4600/`)

Styled in the exact unified 4-color **Tiranga (`#F7F3EB`, `#0B1538`, `#FF671F`, `#046A38`)** brand system, mobile-first:

1. **`/login` — Editorial Gate**
   - Email + password login with HTTP-only JWT session cookie (`POST /api/auth/login`).
2. **`/` — Newsroom Dashboard**
   - Live counters: Published Reviews, Video Sessions, Current Top 10 Votes, Upcoming Club RSVPs, Pending Artist Pitches, and Spotify Playlist connection status.
3. **`/reviews` & `/reviews/[id]` — Review Composer**
   - Split live Markdown/MDX editor + preview.
   - Drag-and-drop cover uploader, Score slider (`0.0–10.0`), `ESSENTIAL` toggle, Spotify track URL field, dynamic **Key Timestamps** builder, **Split Critic Verdict** fields, and **Tracklist** table.
   - **Save Draft** or **Publish to Astro (`src/content/reviews/*.mdx`)**.
4. **`/videos` — Video Vault Studio**
   - Upload `.mp4` / `.webm` directly (or paste YouTube/Mux/Cloudflare URL) + poster upload.
   - Interactive builders for **Chapters** (`00:00`, label) and **Gear & Signal Chain** items.
5. **`/top-10` — Chart Builder & Vote Monitor**
   - Create a new weekly issue (auto-calculates `prevRank` deltas `▲ +2` / `▼ -1` / `NEW` from the previous issue!).
   - Reorder `#01` to `#10` with up/down arrows, attach Spotify links, and view live **Reader Votes**.
6. **`/clubs` — Events & RSVP Roster**
   - Add/edit city listening sessions, map GPS coordinates, view RSVP attendee count, and export guest list CSV.
7. **`/pitches` — Artist Submissions Inbox**
   - Inspect incoming submissions sent by artists from `http://localhost:4500/submit`.
   - Status workflow (`Pending` -> `Shortlisted` -> **1-Click "Convert to Review Draft"**).
8. **`/settings` — Spotify & Site Config**
   - Paste your official Spotify Playlist link once -> updates `src/config/site.ts` and live DB immediately across both `:4500` and `:4600`.

---

## 5. REST API Contract (`http://localhost:4600/api/*`)

### Public Endpoints (consumed by Astro Frontend `:4500`)
- `GET  /api/health` — Server status check
- `GET  /api/settings` — Public Spotify playlist URL & issue metadata
- `GET  /api/top10/latest` — Live Top 10 with real-time reader vote counts
- `POST /api/top10/vote` — Cast reader vote (`{ issueNumber, trackTitle }`)
- `GET  /api/events` — Club list with live RSVP headcount
- `POST /api/events/:id/rsvp` — Submit RSVP (`{ name, email }`)
- `POST /api/submissions` — Submit artist pitch from `/submit`

### Protected Editor Endpoints (Cookie Auth Required)
- `POST /api/auth/login` & `POST /api/auth/logout` & `GET /api/auth/me`
- `CRUD /api/admin/reviews` (+ automatic sync to `src/content/reviews/*.mdx`)
- `CRUD /api/admin/videos` (+ automatic sync to `src/content/videos/*.md`)
- `CRUD /api/admin/top10` (+ automatic sync to `src/content/top10/*.json`)
- `CRUD /api/admin/events` (+ automatic sync to `src/content/events/*.md`)
- `GET/PATCH /api/admin/submissions` (manage & convert artist pitches)
- `POST /api/admin/upload` (multipart file upload to `public/uploads/` + `media_assets` table)
- `PUT  /api/admin/settings` (update Spotify Playlist URL & site settings)

---

## 6. Deployment Path When Going Live on `ragamagazine.com`
1. **Frontend (`ragamagazine.com`)**: Deploy Astro to Vercel, Cloudflare Pages, or Netlify (or Node SSR).
2. **Backend (`studio.ragamagazine.com` or `/api`)**: Swap SQLite connection string to PostgreSQL (Neon / Supabase / Railway) and point media uploads to Cloudflare R2 / S3—zero schema rewrites needed with Drizzle ORM.
