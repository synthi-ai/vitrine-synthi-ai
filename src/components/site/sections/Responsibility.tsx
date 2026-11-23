'use client';

import { useLang } from '../LangProvider';

export default function Responsibility() {
  const { t } = useLang();
  return (
    <section id="responsibility" className="px-6 py-[clamp(96px,12vw,170px)] [scroll-margin-top:64px]">
      <div className="mx-auto grid max-w-shell grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-start gap-x-20 gap-y-12">
        <div className="sticky top-[110px] flex flex-col gap-[22px]">
          <span data-reveal="0" className="text-[21px] font-semibold tracking-[0.01em] text-sa-blue">{t.resp.eyebrow}</span>
          <h2 data-reveal="1" className="m-0 text-[clamp(40px,5.6vw,84px)] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance]">{t.resp.title}</h2>
        </div>
        <div className="flex flex-col border-t border-sa-line">
          {t.resp.items.map((r, i) => (
            <div key={i} data-reveal="1" className="flex flex-col gap-2 border-b border-sa-line py-[26px]">
              <strong className="text-[22px] font-medium tracking-[-0.02em]">{r.t}</strong>
              <span className="text-base font-normal leading-[1.6] text-sa-muted">{r.d}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
