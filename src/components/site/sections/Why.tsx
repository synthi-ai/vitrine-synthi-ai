'use client';

import { useLang } from '../LangProvider';

export default function Why() {
  const { t } = useLang();
  const items = t.why.items.map(([k, tt, d, art]) => ({ k, t: tt, d, art }));
  return (
    <section id="why" className="px-6 pb-[clamp(88px,10vw,140px)] pt-[clamp(56px,7vw,96px)] [scroll-margin-top:52px]">
      <div className="mx-auto flex max-w-shell flex-col gap-[clamp(48px,6vw,80px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-end gap-x-20 gap-y-6">
          <div className="flex flex-col gap-[18px]">
            <span data-reveal="0" className="text-[21px] font-semibold text-sa-blue">{t.why.eyebrow}</span>
            <h2 data-reveal="1" className="m-0 text-[clamp(36px,4.6vw,64px)] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance]">{t.why.title}</h2>
          </div>
          <p data-reveal="2" className="m-0 text-[clamp(19px,1.8vw,21px)] leading-[1.55] text-sa-muted [text-wrap:pretty]">{t.why.lead}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-14 gap-y-10 border-t border-sa-line pt-[clamp(36px,4vw,48px)]">
          {items.map((y, i) => (
            <div key={i} data-reveal="1" className="flex flex-col gap-[14px]">
              <span className="relative h-14 w-14 overflow-hidden rounded-2xl bg-black">
                <canvas data-art={y.art} aria-hidden="true" className="absolute inset-0 h-full w-full max-w-none" />
              </span>
              <span className="pt-[6px] text-sm font-semibold text-sa-blue">{y.k}</span>
              <strong className="text-[clamp(24px,2.2vw,30px)] font-semibold leading-[1.12] tracking-[-0.01em] [text-wrap:balance]">{y.t}</strong>
              <p className="m-0 text-[17px] leading-[1.55] text-sa-muted">{y.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
