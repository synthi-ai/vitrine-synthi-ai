'use client';

import { useLang } from '../LangProvider';

export default function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden bg-white text-sa-ink">
      <canvas data-net="1" aria-hidden="true" className="absolute inset-0 h-full w-full max-w-none" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.55)_45%,rgba(255,255,255,0)_75%),linear-gradient(180deg,rgba(255,255,255,0)_70%,#FFFFFF_100%)]" />
      <div className="pointer-events-none relative mx-auto flex w-full max-w-shell flex-1 flex-col items-center justify-center gap-[clamp(20px,2.4vw,28px)] p-[clamp(140px,18vh,200px)_24px_48px] text-center">
        <span data-reveal="0" className="text-[21px] font-semibold text-sa-blue">{t.hero.eyebrow}</span>
        <h1 className="m-0 max-w-[1200px] text-[clamp(46px,8vw,124px)] font-semibold leading-[1.1] tracking-[-0.015em]">
          <span data-reveal="1" className="block">{t.hero.l1}</span>
          <span data-reveal="2" className="block bg-[linear-gradient(90deg,#1556F0_0%,#12C7F0_100%)] bg-clip-text text-transparent">{t.hero.l2}</span>
        </h1>
        <p data-reveal="3" className="m-0 max-w-[680px] text-[clamp(18px,1.7vw,21px)] font-normal leading-[1.6] text-sa-muted [text-wrap:balance]">{t.hero.lead}</p>
        <div data-reveal="4" className="pointer-events-auto flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          <a href="#research" className="flex min-h-[44px] items-center rounded-full bg-sa-blue px-[22px] text-[17px] font-normal text-white">{t.hero.a}</a>
          <a href="#products" className="flex min-h-[44px] items-center text-[17px] font-normal text-sa-blue">{t.hero.b} ›</a>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-shell px-6 pb-8">
        <a href="#research" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-[10px] py-[18px] text-sa-ink">
          <span className="rounded-[4px] bg-sa-cyan px-[9px] py-[5px] text-sm font-semibold tracking-[-0.01em] text-black">{t.hero.newTag}</span>
          <span className="text-[15px] text-sa-ink">{t.hero.newText}</span>
          <span className="text-[15px] text-sa-blue">{t.hero.newCta} ›</span>
        </a>
      </div>
    </section>
  );
}
