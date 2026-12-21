export type Locale = 'en' | 'ar';
export type Dir = 'ltr' | 'rtl';
export type Mode = 'recruiter' | 'client';
export type Theme = 'dark' | 'light';
export type CaseTab = 'overview' | 'explorer' | 'gallery' | 'powerbi';

export interface LocalizedString {
  readonly en: string;
  readonly ar: string;
}

export interface AppPrefs {
  readonly lang: Locale;
  readonly dir: Dir;
  readonly mode: Mode;
  readonly theme: Theme;
}

export interface AppActions {
  setMode(next: Mode): void;
  toggleMode(): void;
  setTheme(next: Theme): void;
  toggleTheme(): void;
  switchLang(next: Locale): void;
}

export interface ActiveCase {
  readonly slug: string;
  readonly tab: CaseTab;
}

export interface UiState {
  readonly activeCase: ActiveCase | null;
  readonly paletteOpen: boolean;
  readonly assistantOpen: boolean;
}

export interface UiActions {
  openCase(slug: string, tab?: CaseTab): void;
  closeCase(): void;
  setPaletteOpen(open: boolean): void;
  setAssistantOpen(open: boolean): void;
}
