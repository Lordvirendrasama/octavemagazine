# Raga Magazine (`ragamagazine.com`)

Separated **Frontend** + **Backend** architecture built inside `E:\Coded Apps\Raga Magazine Website\`.

## Workspace Layout
- `frontend/` — Astro 7 static/SSR public magazine (`http://localhost:4500/` locally -> deploys to **Cloudflare Pages** for `$0/mo`). Includes **Sveltia CMS** Git-backed admin UI at `/admin`.
- `backend/` — Hono TypeScript API + AI Multi-Source Editorial Studio UI (`http://localhost:4600/` locally -> deploys to **Cloudflare Workers + D1 + Workers AI + R2** for `$0/mo` 24/7).

## Quick Start (Local Development)
1. Copy `backend/.dev.vars.example` to `backend/.dev.vars` and add any free-tier keys you want (`GEMINI_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`, `TAVILY_API_KEY`, `BRAVE_API_KEY`, `SERPER_API_KEY`, `NVIDIA_API_KEY`, `COHERE_API_KEY`).
2. Start **Frontend + Backend together**:
   ```powershell
   npm run dev:all
   ```
   - Public Frontend: `http://localhost:4500/`
   - Backend AI Studio UI: `http://localhost:4600/`

## Deploying Online 24/7 for $0 (Laptop Off)
1. **Backend (`backend/`)**:
   ```powershell
   cd backend
   npx wrangler d1 create raga-db
   npx wrangler d1 execute raga-db --remote --file=./db/schema.sql
   npx wrangler secret put GEMINI_API_KEY
   npx wrangler secret put GROQ_API_KEY
   npx wrangler deploy
   ```
2. **Frontend (`frontend/`)**:
   - Connect your GitHub repo to **Cloudflare Pages** (`root directory: frontend`, build command: `npm run build`, output: `dist`) and point `ragamagazine.com`.
