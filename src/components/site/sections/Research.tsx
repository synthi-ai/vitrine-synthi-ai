'use client';

import { useLang } from '../LangProvider';

export default function Research() {
  const { t } = useLang();
  const pubsTop = t.lab.pubs.slice(0, 3).map(([date, c, tt]) => ({ date, c, t: tt }));
  return (
    <section id="research" className="px-6 pb-[clamp(88px,10vw,140px)] [scroll-margin-top:52px]">
      <div data-reveal="0" className="relative mx-auto grid max-w-shell grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-x-[72px] gap-y-10 overflow-hidden rounded-[32px] bg-sa-mist p-[clamp(32px,5vw,72px)]">
        <div data-orb="1" className="pointer-events-none absolute right-[-15%] top-[-30%] aspect-square w-[60%] rounded-full bg-[radial-gradient(circle,rgba(18,199,240,0.18)_0%,rgba(21,86,240,0.08)_35%,rgba(245,245,247,0)_65%)]" />
        <div className="relative flex flex-col gap-[22px]">
          <div className="flex items-center gap-[18px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-spin="1" src="/assets/saar-mark-light.png" alt="SAAR Lab" className="h-20 w-20 object-contain [mix-blend-mode:multiply]" />
            <span className="h-14 w-px bg-sa-blue" />
            <span className="flex flex-col gap-1">
              <span className="text-[30px] font-bold leading-none tracking-[-0.01em]">SAAR <span className="font-medium text-sa-blue">Lab</span></span>
              <span className="text-[13px] text-sa-muted">SYNTHI-AI Advanced Research Lab</span>
            </span>
          </div>
          <h2 className="m-0 text-[clamp(34px,4.2vw,56px)] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance]">{t.lab.title}</h2>
          <p className="m-0 max-w-[520px] text-[18px] leading-[1.55] text-sa-muted">{t.lab.lead}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="https://saarlab.synthi-ai.com" target="_blank" rel="noopener" className="flex min-h-[44px] items-center rounded-full bg-sa-blue px-[22px] text-[17px] text-white">{t.lab.visit}</a>
            <a href="https://saarlab.synthi-ai.com" target="_blank" rel="noopener" className="text-[17px] text-sa-blue">{t.lab.pubs2} ›</a>
          </div>
        </div>
        <div id="publications" className="relative flex flex-col border-t border-sa-line">
          {pubsTop.map((p, i) => (
            <a key={i} href="https://saarlab.synthi-ai.com" target="_blank" rel="noopener" className="flex flex-col gap-[6px] border-b border-sa-line py-[22px] text-sa-ink">
              <span className="text-[13px] font-semibold text-sa-blue">{p.c} · {p.date}</span>
              <span className="text-[19px] leading-[1.35] tracking-[-0.01em]">{p.t} ↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
