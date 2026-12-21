import type { Locale } from '@/types/app';
import { en, type Dictionary } from './dictionaries/en';
import { ar } from './dictionaries/ar';

const DICTIONARIES: Readonly<Record<Locale, Dictionary>> = {
  en,
  ar,
};

export function getDictionary(lang: Locale): Dictionary {
  return DICTIONARIES[lang];
}
