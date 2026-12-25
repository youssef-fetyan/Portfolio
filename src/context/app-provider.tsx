'use client';

import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { LazyMotion, MotionConfig, domMax } from 'motion/react';
import { getProjectBySlug } from '@/data/projects';
import { pathFor, workSlugFromPathname } from '@/i18n/config';
import type {
  ActiveCase,
  AppActions,
  AppPrefs,
  CaseTab,
  Locale,
  Mode,
  Theme,
  UiActions,
  UiState,
} from '@/types/app';

export interface AppContextValue {
  readonly prefs: AppPrefs;
  readonly actions: AppActions;
}

export interface UiContextValue {
  readonly ui: UiState;
  readonly actions: UiActions;
}

export const AppContext = createContext<AppContextValue | null>(null);
export const UiContext = createContext<UiContextValue | null>(null);

export interface AppProviderProps {
  readonly children: ReactNode;
}

const FIXED_PREFS: AppPrefs = {
  lang: 'en',
  dir: 'ltr',
  mode: 'recruiter',
  theme: 'dark',
};

export function AppProvider({ children }: AppProviderProps) {
  const router = useRouter();
  const [activeCase, setActiveCase] = useState<ActiveCase | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  // Redirect legacy ?case=<slug> deep links to the static case study page
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const legacySlug = params.get('case');
    if (
      legacySlug &&
      !workSlugFromPathname(window.location.pathname) &&
      getProjectBySlug(legacySlug)
    ) {
      router.replace(pathFor('en', 'recruiter', legacySlug));
    }
  }, [router]);

  const noopMode = useCallback((next: Mode) => {
    void next;
  }, []);
  const noopToggle = useCallback(() => {}, []);
  const noopTheme = useCallback((next: Theme) => {
    void next;
  }, []);
  const noopLang = useCallback((next: Locale) => {
    void next;
  }, []);

  const openCase = useCallback(
    (slug: string, tab: CaseTab = 'overview') => {
      setActiveCase({ slug, tab });
      router.push(pathFor('en', 'recruiter', slug));
    },
    [router],
  );

  const closeCase = useCallback(() => {
    setActiveCase(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('case');
    url.searchParams.delete('tab');
    const search = url.searchParams.toString();
    const nextUrl = `${url.pathname}${search ? `?${search}` : ''}${url.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }, []);

  const appValue = useMemo<AppContextValue>(
    () => ({
      prefs: FIXED_PREFS,
      actions: {
        setMode: noopMode,
        toggleMode: noopToggle,
        setTheme: noopTheme,
        toggleTheme: noopToggle,
        switchLang: noopLang,
      },
    }),
    [noopMode, noopToggle, noopTheme, noopLang],
  );

  const uiValue = useMemo<UiContextValue>(
    () => ({
      ui: { activeCase, paletteOpen, assistantOpen },
      actions: { openCase, closeCase, setPaletteOpen, setAssistantOpen },
    }),
    [activeCase, paletteOpen, assistantOpen, openCase, closeCase],
  );

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <AppContext.Provider value={appValue}>
          <UiContext.Provider value={uiValue}>{children}</UiContext.Provider>
        </AppContext.Provider>
      </LazyMotion>
    </MotionConfig>
  );
}
