import { useEffect, useState } from 'react';

export type OctaveTheme = 'light' | 'dark';

const STORAGE_KEY = 'octave-theme';

export function getStoredTheme(): OctaveTheme {
  if (typeof window === 'undefined') return 'dark';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {}
  return 'dark';
}

export function applyTheme(theme: OctaveTheme): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {}
  window.dispatchEvent(new CustomEvent('octave-theme-changed', { detail: theme }));
}

export function useOctaveTheme(): [OctaveTheme, (next: OctaveTheme) => void, () => void] {
  const [theme, setThemeState] = useState<OctaveTheme>('dark');

  useEffect(() => {
    const sync = () => {
      setThemeState(getStoredTheme());
    };
    sync();

    const onThemeEvent = (e: Event) => {
      const detail = (e as CustomEvent<OctaveTheme>).detail;
      if (detail === 'light' || detail === 'dark') {
        setThemeState(detail);
      } else {
        sync();
      }
    };

    const mo = new MutationObserver(() => {
      const attr = document.documentElement.getAttribute('data-theme');
      if (attr === 'light' || attr === 'dark') {
        setThemeState(attr);
      }
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('octave-theme-changed', onThemeEvent);
    document.addEventListener('astro:page-load', sync);
    document.addEventListener('astro:after-swap', sync);
    return () => {
      mo.disconnect();
      window.removeEventListener('octave-theme-changed', onThemeEvent);
      document.removeEventListener('astro:page-load', sync);
      document.removeEventListener('astro:after-swap', sync);
    };
  }, []);

  const setTheme = (next: OctaveTheme) => {
    setThemeState(next);
    applyTheme(next);
  };

  const toggleTheme = () => {
    const current = getStoredTheme();
    setTheme(current === 'dark' ? 'light' : 'dark');
  };

  return [theme, setTheme, toggleTheme];
}
