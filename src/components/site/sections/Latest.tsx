'use client';

import { useLang } from '../LangProvider';

export default function Latest() {
  const { t } = useLang();
  const items = t.latest.items.map(([k, tt, mark, href], i) => ({ k, t: tt, mark, href, art: [0, 1, 4][i] }));
  return (
    <section id="news" className="px-6 py-[clamp(88px,10vw,140px)] [scroll-margin-top:64px]">
      <div className="mx-auto flex max-w-shell flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 data-reveal="0" className="m-0 text-[clamp(34px,4.4vw,60px)] font-medium tracking-[-0.015em]">{t.latest.title}</h2>
          <a href="#research" className="text-[15px] font-medium">{t.latest.all} ›</a>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
          {items.map((n, i) => (
            <a key={i} data-reveal="1" href={n.href} className="flex flex-col gap-[18px] text-sa-ink">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-black">
                <canvas data-art={n.art} aria-hidden="true" className="absolute inset-0 h-full w-full max-w-none" />
                <span className="absolute bottom-[18px] left-5 text-[clamp(22px,2.2vw,30px)] font-medium tracking-[-0.01em] text-white">{n.mark}</span>
              </div>
              <div className="flex flex-col gap-[10px]">
                <span className="text-sm font-semibold tracking-[-0.01em] text-sa-muted">{n.k}</span>
                <h3 className="m-0 text-[22px] font-medium leading-[1.3] tracking-[-0.02em] [text-wrap:pretty]">{n.t}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
