/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { UI } from '../content/translations';

const STORAGE_KEY = 'tb-lang';
const LanguageContext = createContext(null);

function readStoredLang() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'bn' || stored === 'en' ? stored : 'en';
  } catch {
    return 'en';
  }
}

/** Picks the right language from a content value: 'text' or { en, bn }. */
export function pickText(value, lang) {
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  return value[lang] ?? value.en ?? '';
}

/** Converts 0-9 to Bangla digits (০-৯). */
export function toBanglaDigits(str) {
  return String(str).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
}

function lookup(lang, key) {
  const walk = (dict) => key.split('.').reduce((obj, k) => (obj ? obj[k] : undefined), dict);
  return walk(UI[lang]) ?? walk(UI.en) ?? key;
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable — ignore */
    }
  }, [lang]);

  const setLang = useCallback((next) => setLangState(next === 'bn' ? 'bn' : 'en'), []);

  const value = useMemo(() => {
    /** Translate a UI key, e.g. t('nav.home') or t('common.call', { phone }) */
    const t = (key, vars) => {
      let text = lookup(lang, key);
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          const shown = lang === 'bn' && typeof v === 'number' ? toBanglaDigits(v) : v;
          text = text.replaceAll(`{${k}}`, shown);
        }
      }
      return text;
    };
    /** Localize a content value from /src/content */
    const L = (contentValue) => pickText(contentValue, lang);
    /** Format a plain number with the right digits */
    const num = (n) => (lang === 'bn' ? toBanglaDigits(n) : String(n));
    return { lang, setLang, t, L, num };
  }, [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}
