'use client';

import { useState } from 'react';
import { useLang } from '../LangProvider';

export default function Enterprise() {
  const { t } = useLang();
  const [ent, setEnt] = useState(0);

  const offers = t.ent.items.map(([k, tt, d, list, cta, subj, badge, art], i) => ({
    i, k, t: tt, d, list, cta, badge, art,
    short: tt.replace('SYNTHI-AI ', '').replace(' Advisory', ''),
    mail: 'mailto:contact@synthi-ai.com?subject=' + encodeURIComponent('Inquiry - ' + subj),
  }));
  const entSteps = t.ent.steps.map(([tt, d], i) => ({ n: i + 1, t: tt, d }));

  return (
    <section id="enterprise" className="bg-sa-mist px-6 py-[clamp(96px,12vw,170px)] [scroll-margin-top:52px]">
      <div className="mx-auto flex max-w-shell flex-col gap-[clamp(56px,7vw,96px)]">
        <div className="flex flex-col items-center gap-[18px] text-center">
          <span data-reveal="0" className="text-[21px] font-semibold text-sa-blue">{t.ent.eyebrow}</span>
          <h2 data-reveal="1" className="m-0 max-w-[1000px] text-[clamp(40px,5.6vw,80px)] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance]">{t.ent.title}</h2>
          <p data-reveal="2" className="m-0 max-w-[720px] text-[clamp(19px,1.8vw,21px)] leading-[1.55] text-sa-muted [text-wrap:balance]">{t.ent.lead}</p>
          <div data-reveal="3" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <a href="mailto:contact@synthi-ai.com?subject=Enterprise" className="flex min-h-[44px] items-center rounded-full bg-sa-blue px-[22px] text-[17px] text-white">{t.ent.cta}</a>
            <a href="#ent-how" className="text-[17px] text-sa-blue">{t.ent.cta2} ›</a>
          </div>
        </div>

        <div className="flex flex-col gap-7">
          <div data-reveal="1" className="flex justify-center">
            <div className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-[#E8E8ED] p-1 [scrollbar-width:none]">
              {offers.map((o) => {
                const on = o.i === ent;
                return (
                  <button key={o.i} onClick={() => setEnt(o.i)} className={`min-h-[44px] flex-none cursor-pointer rounded-full border-0 px-5 text-[15px] font-medium [transition:background_.3s_ease,color_.3s_ease] ${on ? 'bg-white text-sa-ink shadow-[0_2px_8px_rgba(0,0,0,0.08)]' : 'bg-transparent text-sa-muted'}`}>{o.short}</button>
                );
              })}
            </div>
          </div>
          <div data-reveal="2" className="grid">
            {offers.map((o) => {
              const on = o.i === ent;
              return (
                <div key={o.i} className={`grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] overflow-hidden rounded-[32px] bg-white [grid-area:1/1] [transition:opacity_.6s_ease,transform_.8s_cubic-bezier(.2,.7,.2,1)] ${on ? 'pointer-events-auto scale-100 opacity-100' : 'pointer-events-none scale-[.98] opacity-0'}`}>
                  <div className="relative min-h-[clamp(320px,36vw,520px)] overflow-hidden bg-black">
                    <canvas data-art={o.art} aria-hidden="true" className="absolute inset-0 h-full w-full max-w-none" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-center text-[clamp(40px,5vw,72px)] font-semibold leading-none tracking-[-0.02em] text-white">{o.short}</span>
                    </div>
                    <span className="absolute bottom-[22px] left-6 text-[13px] font-semibold text-[#E8E8ED]">{o.t}</span>
                  </div>
                  <div className="flex flex-col justify-center gap-4 p-[clamp(28px,4vw,56px)]">
                    <div className="flex items-center gap-[10px]">
                      <span className="text-sm font-semibold text-sa-blue">{o.k}</span>
                      {o.badge && <span className="rounded-full bg-sa-blue px-[10px] py-1 text-xs font-semibold text-white">{o.badge}</span>}
                    </div>
                    <h3 className="m-0 text-[clamp(30px,3.2vw,44px)] font-semibold leading-[1.08] tracking-[-0.015em]">{o.t}</h3>
                    <p className="m-0 text-[18px] leading-[1.55] text-sa-muted">{o.d}</p>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-[10px] pt-[6px]">
                      {o.list.map((li, k) => (
                        <span key={k} className="flex items-baseline gap-[10px] text-[15px] leading-[1.45] text-sa-ink"><span className="flex-none text-sa-blue">✓</span>{li}</span>
                      ))}
                    </div>
                    <a href={o.mail} className="mt-[10px] self-start text-[17px] text-sa-blue">{o.cta} ›</a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div id="ent-how" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-x-20 gap-y-10 [scroll-margin-top:80px]">
          <div className="flex flex-col gap-[18px]">
            <h3 data-reveal="0" className="m-0 text-[clamp(32px,3.6vw,48px)] font-semibold leading-[1.08] tracking-[-0.015em] [text-wrap:balance]">{t.ent.howTitle}</h3>
            <p data-reveal="1" className="m-0 text-[18px] leading-[1.55] text-sa-muted">{t.ent.howLead}</p>
            <div data-reveal="2" className="flex flex-wrap gap-2 pt-[6px]">
              {t.ent.sectors.map((s) => (
                <span key={s} className="rounded-full bg-white px-[14px] py-[9px] text-sm font-medium text-sa-ink">{s}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col">
            {entSteps.map((s) => (
              <div key={s.n} data-reveal="1" className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 border-t border-sa-line py-[22px]">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sa-blue text-[15px] font-semibold text-white">{s.n}</span>
                <span className="flex flex-col gap-[6px]">
                  <strong className="text-[21px] font-semibold tracking-[-0.01em]">{s.t}</strong>
                  <span className="text-base leading-[1.55] text-sa-muted">{s.d}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
