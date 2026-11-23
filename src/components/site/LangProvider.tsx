'use client';

import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { T, type Dict, type Lang } from '@/content/site';

interface LangContextValue {
  lang: Lang;
  t: Dict;
  toggle: () => void;
  setLang: (l: Lang) => void;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children, initial = 'en' }: { children: React.ReactNode; initial?: Lang }) {
  const [lang, setLang] = useState<Lang>(initial);
  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'fr' : 'en')), []);
  const value = useMemo(() => ({ lang, t: T[lang], toggle, setLang }), [lang, toggle]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within <LangProvider>');
  return ctx;
}
