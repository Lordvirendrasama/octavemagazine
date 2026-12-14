export interface CrateEntry {
  id: string;
  type: 'review' | 'track' | 'video' | 'event';
  title: string;
  subtitle: string;
  cover: string;
  href: string;
  spotifyUrl?: string;
}

const KEY = 'raga-crate';

export function getCrate(): CrateEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function isInCrate(id: string): boolean {
  return getCrate().some((item) => item.id === id);
}

export function toggleCrateItem(entry: CrateEntry): boolean {
  if (typeof window === 'undefined') return false;
  const list = getCrate();
  const exists = list.some((i) => i.id === entry.id);
  const next = exists ? list.filter((i) => i.id !== entry.id) : [entry, ...list];
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent('raga-crate-updated'));
  return !exists;
}
