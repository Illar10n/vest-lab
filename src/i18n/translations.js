import { ru } from './locales/ru';
import { uz } from './locales/uz';
import { en } from './locales/en';

export const translations = { ru, uz, en };

export function pickLang(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value[lang] ?? value.ru ?? value.en ?? '';
  }
  return value;
}