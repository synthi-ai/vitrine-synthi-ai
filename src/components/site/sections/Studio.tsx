'use client';

import { useLang } from '../LangProvider';

export default function Studio() {
  const { t } = useLang();
  const steps = t.studio.steps.map(([n, tt, d]) => ({ n, t: tt, d }));
  return (
    <section id="studio" className="px-6 pb-[clamp(96px,12vw,170px)] [scroll-margin-top:60px]">
      <div className="mx-auto flex max-w-shell flex-col gap-[clamp(48px,6vw,72px)]">
        <div className="flex flex-col items-center gap-[18px] text-center">
          <span data-reveal="0" className="text-[21px] font-semibold text-sa-blue">{t.studio.eyebrow}</span>
          <h2 data-reveal="1" className="m-0 max-w-[1000px] text-[clamp(40px,5.6vw,80px)] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance]">{t.studio.title}</h2>
          <p data-reveal="2" className="m-0 max-w-[720px] text-[clamp(19px,1.8vw,21px)] leading-[1.55] text-sa-muted [text-wrap:balance]">{t.studio.lead}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-px overflow-hidden rounded-[28px] border border-sa-line bg-sa-line">
          {steps.map((s, i) => (
            <div key={i} data-reveal="1" className="flex min-h-[300px] flex-col gap-[14px] bg-white p-[clamp(28px,3vw,40px)] transition-colors hover:bg-sa-mist">
              <span className="bg-[linear-gradient(90deg,#1556F0_0%,#12C7F0_100%)] bg-clip-text text-[48px] font-semibold leading-none tracking-[-0.02em] text-transparent">{s.n}</span>
              <h3 className="m-0 mt-auto text-[26px] font-semibold tracking-[-0.015em]">{s.t}</h3>
              <p className="m-0 text-base leading-[1.55] text-sa-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
