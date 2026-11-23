'use client';

import { useState } from 'react';
import { useLang } from '../LangProvider';
import { BOX_POS } from '@/content/site';

export default function Technology() {
  const { t } = useLang();
  const [cap, setCap] = useState(0);

  const boxes = BOX_POS.map(([x, y, bw, bh], i) => ({ i, x, y, w: bw, h: bh, label: t.tech.boxes[i] }));
  const langs = t.tech.langs.map(([code, text], i) => ({ i, code, text }));
  const capLabel = t.tech.caps[cap][0];

  return (
    <section id="technology" className="px-6 py-[clamp(96px,12vw,170px)] [scroll-margin-top:64px]">
      <div className="mx-auto flex max-w-shell flex-col gap-[clamp(48px,6vw,72px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-end gap-x-20 gap-y-6">
          <div className="flex flex-col gap-[22px]">
            <span data-reveal="0" className="text-[21px] font-semibold tracking-[0.01em] text-sa-blue">{t.tech.eyebrow}</span>
            <h2 data-reveal="1" className="m-0 text-[clamp(40px,5.6vw,84px)] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance]">{t.tech.title}</h2>
          </div>
          <p data-reveal="2" className="m-0 text-[19px] font-normal leading-[1.6] text-sa-muted">{t.tech.lead}</p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
          {t.tech.caps.map(([k, tt, d], i) => {
            const on = i === cap;
            return (
              <button key={i} onClick={() => setCap(i)} className={`flex cursor-pointer flex-col gap-[10px] rounded-[20px] border p-[26px] text-left [transition:background_.4s_ease,color_.4s_ease,border-color_.4s_ease] ${on ? 'border-black bg-black text-white' : 'border-sa-line bg-white text-black'}`}>
                <span className={`text-sm font-semibold tracking-[-0.01em] ${on ? 'text-sa-cyan' : 'text-sa-blue'}`}>{k}</span>
                <strong className="text-[22px] font-medium tracking-[-0.02em]">{tt}</strong>
                <span className={`text-[15px] font-normal leading-[1.55] ${on ? 'text-[#A1A1A6]' : 'text-sa-muted'}`}>{d}</span>
              </button>
            );
          })}
        </div>

        <div data-reveal="1" className="relative aspect-[16/8] min-h-[420px] overflow-hidden rounded-[28px] bg-black">
          <canvas data-art="5" aria-hidden="true" className="absolute inset-0 h-full w-full max-w-none" />

          {cap === 0 && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1800&q=80&fit=crop" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/25" />
              <div data-scan="1" className="absolute inset-y-0 left-0 w-0.5 bg-sa-cyan shadow-[0_0_30px_8px_rgba(18,199,240,0.55)]" />
              {boxes.map((b) => (
                <div key={b.i} data-box={b.i} className="absolute rounded-lg border-2 border-sa-cyan" style={{ left: b.x, top: b.y, width: b.w, height: b.h }}>
                  <span className="absolute left-[-2px] top-[-32px] whitespace-nowrap rounded-md bg-sa-cyan px-[9px] py-[6px] text-xs text-black [font-variant-numeric:tabular-nums]">{b.label}</span>
                </div>
              ))}
            </>
          )}

          {cap === 1 && (
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <div className="flex w-[min(100%,660px)] flex-col gap-[14px] rounded-[22px] border border-[#333336] bg-black/80 p-[clamp(20px,3vw,32px)] text-white backdrop-blur-[16px]">
                {langs.map((l) => (
                  <div key={l.i} data-line={l.i} className="grid grid-cols-[72px_minmax(0,1fr)] items-baseline gap-4 border-b border-[#333336] pb-[14px]">
                    <span className="text-sm font-semibold tracking-[-0.01em] text-sa-cyan">{l.code}</span>
                    <span className="text-[clamp(17px,1.8vw,22px)]">{l.text}</span>
                  </div>
                ))}
                <span className="text-[13px] text-sa-steel">{t.tech.langNote}</span>
              </div>
            </div>
          )}

          {cap === 2 && (
            <div className="absolute inset-0 flex items-end p-[clamp(20px,3vw,40px)]">
              <div className="flex w-full flex-col gap-3 rounded-[22px] border border-[#333336] bg-black/80 p-[clamp(18px,2.4vw,28px)] text-white backdrop-blur-[16px]">
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#A1A1A6]">
                  <span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-white" />{t.tech.obs}</span>
                  <span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-sa-cyan" />{t.tech.fc}</span>
                </div>
                <svg viewBox="0 0 600 160" preserveAspectRatio="none" className="block h-[clamp(110px,14vw,170px)] w-full" aria-hidden="true">
                  <path d="M300 32 L360 18 L420 30 L480 14 L540 26 L600 8 L600 70 L540 84 L480 76 L420 92 L360 80 L300 92 Z" fill="rgba(18,199,240,0.14)" />
                  <path data-chartline="1" d="M0 120 L40 112 L80 118 L120 96 L160 104 L200 80 L240 88 L280 66 L300 62" fill="none" stroke="#FFFFFF" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                  <path data-chartline="2" d="M300 62 L360 50 L420 60 L480 44 L540 54 L600 38" fill="none" stroke="#12C7F0" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                  <line x1="300" y1="0" x2="300" y2="160" stroke="#424245" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="text-[13px] text-sa-steel">{t.tech.predNote}</span>
              </div>
            </div>
          )}

          <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-[14px] py-[9px] text-[13px] font-medium text-black">
            <span data-pulse="1" className="h-[7px] w-[7px] rounded-full bg-sa-blue" />{capLabel}
          </span>
        </div>
      </div>
    </section>
  );
}
