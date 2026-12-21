'use client';

import { useApp, useDict } from '@/context/hooks';
import { oppositeLocale } from '@/i18n/config';

export function LangToggle() {
  const { prefs, actions } = useApp();
  const dict = useDict();
  const next = oppositeLocale(prefs.lang);

  return (
    <button
      type="button"
      onClick={() => actions.switchLang(next)}
      aria-label={dict.controls.switchLanguage}
      title={dict.controls.switchLanguage}
      className="inline-flex min-h-[44px] min-w-[40px] sm:min-h-9 sm:min-w-9 items-center justify-center rounded-[6px] border border-line bg-surface px-2 text-xs font-medium text-fg-muted transition-colors duration-150 hover:border-line-strong hover:text-fg cursor-pointer sm:px-2.5"
    >
      <span lang={next}>{next === 'ar' ? 'عربي' : 'EN'}</span>
    </button>
  );
}
