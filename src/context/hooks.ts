'use client';

import { useCallback, useContext, useEffect } from 'react';
import { AppContext, UiContext, type AppContextValue, type UiContextValue } from './app-provider';
import { getDictionary } from '@/i18n/get-dictionary';
import type { Dictionary } from '@/i18n/dictionaries/en';
import type { LocalizedString } from '@/types/app';

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}

export function useUi(): UiContextValue {
  const ctx = useContext(UiContext);
  if (!ctx) {
    throw new Error('useUi must be used within AppProvider');
  }
  return ctx;
}

export function useT(): (text: LocalizedString) => string {
  const { prefs } = useApp();
  return useCallback((text: LocalizedString) => text[prefs.lang], [prefs.lang]);
}

export function useDict(): Dictionary {
  const { prefs } = useApp();
  return getDictionary(prefs.lang);
}

export function useHotkey(
  key: string,
  handler: () => void,
  options: { readonly metaOrCtrl?: boolean } = {},
): void {
  useEffect(() => {
    const normalizedKey = key.toLowerCase();
    const expectedCode = /^[a-z]$/.test(normalizedKey) ? `Key${normalizedKey.toUpperCase()}` : null;

    const onKeyDown = (event: KeyboardEvent) => {
      const matchesKey =
        event.key.toLowerCase() === normalizedKey ||
        (expectedCode !== null && event.code === expectedCode);
      if (!matchesKey) return;
      if (options.metaOrCtrl && !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      handler();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [key, handler, options.metaOrCtrl]);
}
