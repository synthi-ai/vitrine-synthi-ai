'use client';

import { useEffect, useState } from 'react';
import { useLang } from './LangProvider';

// Header fixe clair translucide. Navigation, bascule de langue, CTA et menu mobile.
// L'onglet actif suit le défilement (IntersectionObserver).
export default function Header() {
  const { t, toggle } = useLang();
  const [menu, setMenu] = useState(false);
  const [chapter, setChapter] = useState('');

  useEffect(() => {
    const ids = ['studio', 'products', 'technology', 'enterprise', 'research', 'company'];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setChapter(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.08] bg-[#FBFBFD]/80 backdrop-blur-[18px] [transition:background_.4s_ease,border-color_.4s_ease]">
      <div className="mx-auto flex h-[60px] max-w-shell items-center justify-between gap-6 px-6">
        <a href="#top" aria-label="SYNTHI-AI" className="flex items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/synthi-logo.png" alt="SYNTHI-AI" className="h-8 w-auto" />
        </a>

        <nav className="hidden items-center gap-1 nav:flex">
          {t.nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`rounded-lg px-[11px] py-2 text-sm font-medium transition-colors ${chapter === href.slice(1) ? 'text-sa-ink' : 'text-sa-muted'}`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label="Language" className="h-9 w-11 cursor-pointer rounded-full border border-sa-silver bg-transparent text-[13px] font-semibold text-black">
            {t.langSwitch}
          </button>
          <a href="#contact" className="whitespace-nowrap rounded-full bg-sa-blue px-4 py-[9px] text-sm font-semibold text-white">
            {t.cta}
          </a>
          <button onClick={() => setMenu((m) => !m)} aria-label="Menu" className="flex h-9 w-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-sa-silver bg-transparent nav:hidden">
            <span className="h-[1.5px] w-4 bg-black" />
            <span className="h-[1.5px] w-4 bg-black" />
          </button>
        </div>
      </div>

      {menu && (
        <nav className="flex flex-col bg-black px-6 pb-6 pt-2 nav:hidden">
          {t.nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenu(false)} className="border-b border-[#333336] py-[14px] text-[22px] font-medium tracking-[-0.02em] text-white">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
