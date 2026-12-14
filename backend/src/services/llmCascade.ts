import type { Env } from '../types';

export interface ProviderStatus {
  id: string;
  name: string;
  model: string;
  freeTierLimit: string;
  configured: boolean;
  keyless?: boolean;
  callsToday: number;
  exhausted: boolean;
  lastError?: string;
}

export interface LLMCallResult {
  text: string;
  provider: string;
  model: string;
  groundedUrls?: { title: string; url: string }[];
}

interface UsageEntry {
  callsToday: number;
  dayKey: string;
  exhausted: boolean;
  cooldownUntilMs?: number;
  lastError?: string;
}

const usageMap = new Map<string, UsageEntry>();

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function getUsage(id: string): UsageEntry {
  const key = todayKey();
  const cur = usageMap.get(id);
  if (!cur || cur.dayKey !== key) {
    const fresh: UsageEntry = { callsToday: 0, dayKey: key, exhausted: false };
    usageMap.set(id, fresh);
    return fresh;
  }
  if (cur.cooldownUntilMs && Date.now() >= cur.cooldownUntilMs) {
    cur.exhausted = false;
    cur.cooldownUntilMs = undefined;
  }
  return cur;
}

function markSuccess(id: string) {
  const u = getUsage(id);
  u.callsToday += 1;
  u.exhausted = false;
  u.cooldownUntilMs = undefined;
  u.lastError = undefined;
}

function markFailure(id: string, status: number, errMsg: string) {
  const u = getUsage(id);
  u.lastError = errMsg.slice(0, 180);
  const retryMatch = errMsg.match(/retry after (\d+)\s*s/i);
  if (retryMatch) {
    u.exhausted = true;
    u.cooldownUntilMs = Date.now() + (Number(retryMatch[1]) + 2) * 1000;
    return;
  }
  if (status === 429 && /minute|second|rpm/i.test(errMsg)) {
    u.exhausted = true;
    u.cooldownUntilMs = Date.now() + 45_000;
    return;
  }
  if (status === 429 || status === 402 || /quota|limit|exhaust|leaked/i.test(errMsg)) {
    u.exhausted = true;
  }
}

export function hasKeyedLLM(env: Env): boolean {
  return Boolean(
    env.GEMINI_API_KEY ||
      env.GROQ_API_KEY ||
      env.OPENROUTER_API_KEY ||
      env.AI ||
      (env.CLOUDFLARE_ACCOUNT_ID && env.CLOUDFLARE_API_TOKEN) ||
      env.NVIDIA_API_KEY ||
      env.COHERE_API_KEY,
  );
}

/** Shared helper for OpenAI-compatible chat completion APIs (keyed or keyless). */
async function callOpenAICompatible(
  url: string,
  apiKey: string | null,
  model: string,
  systemPrompt: string,
  userPrompt: string,
  extraHeaders: Record<string, string> = {},
): Promise<{ ok: boolean; status: number; text: string; error?: string }> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...extraHeaders,
  };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  const res = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model,
      temperature: 0.72,
      max_tokens: 1400,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
    signal: AbortSignal.timeout(22000),
  });

  const data = (await res.json().catch(() => ({}))) as {
    choices?: { message?: { content?: string } }[];
    error?: { message?: string };
  };

  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      text: '',
      error: data?.error?.message || `HTTP ${res.status}`,
    };
  }

  const text = data?.choices?.[0]?.message?.content?.trim() || '';
  return { ok: Boolean(text), status: res.status, text, error: text ? undefined : 'Empty completion' };
}

async function callGemini(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
  withGoogleSearch = false,
): Promise<{ ok: boolean; status: number; text: string; error?: string; groundedUrls?: { title: string; url: string }[] }> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const bodyPayload: Record<string, unknown> = {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: { temperature: 0.72, maxOutputTokens: 2048 },
  };
  if (withGoogleSearch) bodyPayload.tools = [{ google_search: {} }];

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bodyPayload),
    signal: AbortSignal.timeout(25000),
  });

  const data = (await res.json().catch(() => ({}))) as {
    candidates?: {
      content?: { parts?: { text?: string }[] };
      groundingMetadata?: { groundingChunks?: { web?: { uri?: string; title?: string } }[] };
    }[];
    error?: { message?: string };
  };

  if (!res.ok) {
    return { ok: false, status: res.status, text: '', error: data?.error?.message || `HTTP ${res.status}` };
  }

  const candidate = data?.candidates?.[0];
  const text = candidate?.content?.parts?.map((p) => p.text || '').join('').trim() || '';
  const groundedUrls = (candidate?.groundingMetadata?.groundingChunks || [])
    .map((c) => ({ title: c.web?.title || 'Google Search Source', url: c.web?.uri || '' }))
    .filter((u) => u.url);

  return { ok: Boolean(text), status: res.status, text, groundedUrls, error: text ? undefined : 'Empty output' };
}

async function callCohere(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string,
): Promise<{ ok: boolean; status: number; text: string; error?: string }> {
  const res = await fetch('https://api.cohere.com/v2/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      temperature: 0.72,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
    signal: AbortSignal.timeout(20000),
  });

  const data = (await res.json().catch(() => ({}))) as { message?: { content?: { text?: string }[] } };
  if (!res.ok) return { ok: false, status: res.status, text: '', error: JSON.stringify(data).slice(0, 140) };
  const text = data?.message?.content?.[0]?.text?.trim() || '';
  return { ok: Boolean(text), status: res.status, text, error: text ? undefined : 'Empty Cohere output' };
}

/** Return status list of all free-tier & keyless LLM providers for the Admin Dashboard. */
export function getProviderStatuses(env: Env): ProviderStatus[] {
  const defs = [
    {
      id: 'kilo',
      name: 'Kilo AI Gateway (Zero-Key)',
      model: 'meta/muse-ember-1.1:free',
      freeTierLimit: 'Works out of the box · Zero API key needed',
      configured: true,
      keyless: true,
    },
    {
      id: 'pollinations',
      name: 'Pollinations OpenAI (Zero-Key)',
      model: 'openai (GPT-6 Luna)',
      freeTierLimit: 'Works out of the box · 1 req / 45s per IP anonymous',
      configured: true,
      keyless: true,
    },
    {
      id: 'cloudflare',
      name: 'Cloudflare Workers AI',
      model: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
      freeTierLimit: '10,000 Neurons/day FREE natively when deployed on Cloudflare',
      configured: Boolean(env.AI || (env.CLOUDFLARE_ACCOUNT_ID && env.CLOUDFLARE_API_TOKEN)),
    },
    {
      id: 'gemini',
      name: 'Google AI Studio (Optional Boost)',
      model: 'gemini-2.5-flash',
      freeTierLimit: 'No card · Dynamic project RPD + Google Search Grounding',
      configured: Boolean(env.GEMINI_API_KEY),
    },
    {
      id: 'groq',
      name: 'GroqCloud (Optional Boost)',
      model: 'llama-3.3-70b-versatile',
      freeTierLimit: 'No card · ~30 RPM / 1,000 RPD / 200K TPD',
      configured: Boolean(env.GROQ_API_KEY),
    },
    {
      id: 'openrouter',
      name: 'OpenRouter (:free)',
      model: 'meta-llama/llama-3.3-70b-instruct:free',
      freeTierLimit: 'No card · 20 RPM / 50 RPD free',
      configured: Boolean(env.OPENROUTER_API_KEY),
    },
    {
      id: 'nvidia',
      name: 'NVIDIA NIM',
      model: 'meta/llama-3.3-70b-instruct',
      freeTierLimit: 'No card · Rate-limited developer prototyping',
      configured: Boolean(env.NVIDIA_API_KEY),
    },
    {
      id: 'cohere',
      name: 'Cohere Trial API',
      model: 'command-a-03-2025',
      freeTierLimit: 'No card · 1,000 calls/month / 20 RPM',
      configured: Boolean(env.COHERE_API_KEY),
    },
    {
      id: 'llm7',
      name: 'LLM7.io Gateway (Keyless Backup)',
      model: 'gpt-oss:20b',
      freeTierLimit: 'Anonymous community quota (rate-limited)',
      configured: true,
      keyless: true,
    },
  ];

  return defs.map((d) => {
    const u = getUsage(d.id);
    return { ...d, callsToday: u.callsToday, exhausted: u.exhausted, lastError: u.lastError };
  });
}

/**
 * Cascading multi-provider free LLM call.
 * Runs user's keyed free providers first, then falls through automatically to verified keyless gateways.
 */
export async function runFreeLLMCascade(
  env: Env,
  systemPrompt: string,
  userPrompt: string,
  options: { googleSearch?: boolean } = {},
): Promise<LLMCallResult | null> {
  const slimPrompt = userPrompt.length > 3200 ? userPrompt.slice(0, 3200) : userPrompt;

  const attempts: {
    id: string;
    name: string;
    model: string;
    enabled: boolean;
    fn: () => Promise<{
      ok: boolean;
      status: number;
      text: string;
      error?: string;
      groundedUrls?: { title: string; url: string }[];
    }>;
  }[] = [
    {
      id: 'gemini',
      name: 'Google AI Studio',
      model: 'gemini-2.5-flash',
      enabled: Boolean(env.GEMINI_API_KEY),
      fn: async () => {
        if (options.googleSearch) {
          const g = await callGemini(env.GEMINI_API_KEY!, 'gemini-2.5-flash', systemPrompt, userPrompt, true);
          if (g.ok) return g;
        }
        return callGemini(env.GEMINI_API_KEY!, 'gemini-2.5-flash', systemPrompt, userPrompt, false);
      },
    },
    {
      id: 'groq',
      name: 'GroqCloud',
      model: 'llama-3.3-70b-versatile',
      enabled: Boolean(env.GROQ_API_KEY),
      fn: () =>
        callOpenAICompatible(
          'https://api.groq.com/openai/v1/chat/completions',
          env.GROQ_API_KEY!,
          'llama-3.3-70b-versatile',
          systemPrompt,
          userPrompt,
        ),
    },
    {
      id: 'openrouter',
      name: 'OpenRouter Free',
      model: 'meta-llama/llama-3.3-70b-instruct:free',
      enabled: Boolean(env.OPENROUTER_API_KEY),
      fn: () =>
        callOpenAICompatible(
          'https://openrouter.ai/api/v1/chat/completions',
          env.OPENROUTER_API_KEY!,
          'meta-llama/llama-3.3-70b-instruct:free',
          systemPrompt,
          userPrompt,
          { 'HTTP-Referer': env.PUBLIC_FRONTEND_URL || 'http://localhost:4500', 'X-Title': env.MAGAZINE_NAME || 'Global Music Studio' },
        ),
    },
    {
      id: 'cloudflare',
      name: 'Cloudflare Workers AI',
      model: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
      enabled: Boolean(env.AI || (env.CLOUDFLARE_ACCOUNT_ID && env.CLOUDFLARE_API_TOKEN)),
      fn: async () => {
        if (env.AI) {
          const out = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt },
            ],
          });
          const text = out?.response?.trim() || '';
          return { ok: Boolean(text), status: 200, text };
        }
        return callOpenAICompatible(
          `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/ai/v1/chat/completions`,
          env.CLOUDFLARE_API_TOKEN!,
          '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
          systemPrompt,
          userPrompt,
        );
      },
    },
    {
      id: 'nvidia',
      name: 'NVIDIA NIM',
      model: 'meta/llama-3.3-70b-instruct',
      enabled: Boolean(env.NVIDIA_API_KEY),
      fn: () =>
        callOpenAICompatible(
          'https://integrate.api.nvidia.com/v1/chat/completions',
          env.NVIDIA_API_KEY!,
          'meta/llama-3.3-70b-instruct',
          systemPrompt,
          userPrompt,
        ),
    },
    {
      id: 'cohere',
      name: 'Cohere Trial',
      model: 'command-a-03-2025',
      enabled: Boolean(env.COHERE_API_KEY),
      fn: () => callCohere(env.COHERE_API_KEY!, 'command-a-03-2025', systemPrompt, userPrompt),
    },
    {
      id: 'kilo',
      name: 'Kilo AI Gateway',
      model: 'meta/muse-ember-1.1:free',
      enabled: true,
      fn: () =>
        callOpenAICompatible(
          'https://ai-gateway.kilo.ai/api/v1/chat/completions',
          null,
          'meta/muse-ember-1.1:free',
          systemPrompt,
          slimPrompt,
        ),
    },
    {
      id: 'pollinations',
      name: 'Pollinations OpenAI',
      model: 'openai',
      enabled: true,
      fn: () =>
        callOpenAICompatible(
          'https://text.pollinations.ai/openai',
          null,
          'openai',
          systemPrompt,
          slimPrompt,
        ),
    },
    {
      id: 'llm7',
      name: 'LLM7.io Gateway',
      model: 'gpt-oss:20b',
      enabled: true,
      fn: () =>
        callOpenAICompatible(
          'https://api.llm7.io/v1/chat/completions',
          null,
          'gpt-oss:20b',
          systemPrompt,
          slimPrompt,
        ),
    },
  ];

  for (const provider of attempts) {
    if (!provider.enabled) continue;
    const u = getUsage(provider.id);
    if (u.exhausted) continue;

    try {
      const res = await provider.fn();
      if (res.ok && res.text) {
        markSuccess(provider.id);
        return {
          text: res.text,
          provider: provider.name,
          model: provider.model,
          groundedUrls: res.groundedUrls,
        };
      }
      markFailure(provider.id, res.status, res.error || 'Unknown failure');
    } catch (err) {
      markFailure(provider.id, 500, err instanceof Error ? err.message : String(err));
    }
  }

  return null;
}
