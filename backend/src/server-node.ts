import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { serve } from '@hono/node-server';
import app from './index';
import type { Env } from './types';

// Load `.dev.vars` (Cloudflare Wrangler standard) or `.env`
const devVarsPath = path.resolve(process.cwd(), '.dev.vars');
if (fs.existsSync(devVarsPath)) {
  dotenv.config({ path: devVarsPath });
} else {
  dotenv.config();
}

const port = Number(process.env.PORT || 4600);

serve(
  {
    port,
    fetch: (request) => app.fetch(request, process.env as unknown as Env),
  },
  (info) => {
    console.log(`Global Music Magazine Backend Studio running at http://localhost:${info.port}/`);
  },
);
