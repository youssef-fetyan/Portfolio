'use client';

import {
  createContext,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LazyMotion, MotionConfig, domMax } from 'motion/react';
import { DEFAULT_THEME, SITE_META, STORAGE_KEYS } from '@/config/site';
import { getProjectBySlug } from '@/data/projects';
import { dirFor, modeFromPathname, pathFor, workSlugFromPathname } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { stripBackticks } from '@/lib/project-helpers';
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

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const AppContext = createContext<AppContextValue | null>(null);
export const UiContext = createContext<UiContextValue | null>(null);

const themeListeners = new Set<() => void>();

function notifyThemeListeners(): void {
  themeListeners.forEach((listener) => listener());
}

function subscribeTheme(listener: () => void): () => void {
  themeListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEYS.theme) return;
    const next: Theme = event.newValue === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    document.documentElement.style.colorScheme = next;
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    themeListeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getThemeSnapshot(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function getThemeServerSnapshot(): Theme {
  return DEFAULT_THEME;
}

function setCookie(name: string, value: string): void {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=31536000; SameSite=Lax`;
}

export interface AppProviderProps {
  readonly lang: Locale;
  readonly children: ReactNode;
}

export function AppProvider({ lang, children }: AppProviderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const dir = dirFor(lang);

  const routeMode = modeFromPathname(pathname);
  const [modeOverride, setModeOverride] = useState<{
    readonly forPath: string;
    readonly mode: Mode;
  } | null>(null);
  const mode: Mode = modeOverride?.forPath === pathname ? modeOverride.mode : routeMode;
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const [activeCase, setActiveCase] = useState<ActiveCase | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  // Preserve stored theme across Next.js SPA root-layout locale switches before paint
  useIsomorphicLayoutEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEYS.theme);
      if (stored === 'light' || stored === 'dark') {
        document.documentElement.setAttribute('data-theme', stored);
        document.documentElement.style.colorScheme = stored;
        notifyThemeListeners();
      }
    } catch {
      // Ignore storage errors in private browsing contexts
    }
  }, [lang]);

  // Sync DOM data-mode attribute & home document title when mode or lang changes
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    if (!workSlugFromPathname(pathname)) {
      const dict = getDictionary(lang);
      const role = mode === 'client' ? dict.hero.clientRole : dict.hero.recruiterRole;
      document.title = `${SITE_META.ownerName[lang]} — ${stripBackticks(role)}`;
    }
  }, [lang, mode, pathname]);

  // Keep mode in sync with browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const next = modeFromPathname(window.location.pathname);
      document.documentElement.setAttribute('data-mode', next);
      setModeOverride({ forPath: pathname, mode: next });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [pathname]);

  // Redirect legacy ?case=<slug> deep links to the static case study page
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const legacySlug = params.get('case');
    if (legacySlug && !workSlugFromPathname(window.location.pathname) && getProjectBySlug(legacySlug)) {
      const currentMode = modeFromPathname(window.location.pathname);
      router.replace(pathFor(lang, currentMode, legacySlug));
    }
  }, [lang, router]);

  const setMode = useCallback(
    (next: Mode) => {
      setModeOverride({ forPath: pathname, mode: next });
      document.documentElement.setAttribute('data-mode', next);
      setCookie(STORAGE_KEYS.modeCookie, next);
      const activeSlug = workSlugFromPathname(window.location.pathname);
      const target = `${pathFor(lang, next, activeSlug)}${window.location.search}${window.location.hash}`;
      if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== target) {
        if (activeSlug) {
          router.push(target);
        } else {
          window.history.pushState(null, '', target);
        }
      }
    },
    [lang, pathname, router],
  );

  const toggleMode = useCallback(() => {
    setMode(mode === 'recruiter' ? 'client' : 'recruiter');
  }, [mode, setMode]);

  const setTheme = useCallback((next: Theme) => {
    const root = document.documentElement;
    root.setAttribute('data-theme-switching', '');
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch {
      // Ignore storage errors in private browsing contexts
    }
    // Commit new theme tokens synchronously before re-enabling hover transitions
    void window.getComputedStyle(root).backgroundColor;
    window.requestAnimationFrame(() => {
      root.removeAttribute('data-theme-switching');
    });
    notifyThemeListeners();
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(getThemeSnapshot() === 'dark' ? 'light' : 'dark');
  }, [setTheme]);

  const switchLang = useCallback(
    (next: Locale) => {
      setCookie(STORAGE_KEYS.langCookie, next);
      const activeSlug = workSlugFromPathname(window.location.pathname);
      const search = window.location.search;
      const hash = window.location.hash;
      router.push(`${pathFor(next, mode, activeSlug)}${search}${hash}`);
    },
    [mode, router],
  );

  const openCase = useCallback(
    (slug: string, tab: CaseTab = 'overview') => {
      setActiveCase({ slug, tab });
      router.push(pathFor(lang, mode, slug));
    },
    [lang, mode, router],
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
      prefs: { lang, dir, mode, theme },
      actions: { setMode, toggleMode, setTheme, toggleTheme, switchLang },
    }),
    [lang, dir, mode, theme, setMode, toggleMode, setTheme, toggleTheme, switchLang],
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
