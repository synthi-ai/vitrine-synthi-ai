'use client';

import { useEffect, useState } from 'react';
import { useLang } from '../LangProvider';
import { TEAM_PHOTO } from '@/content/site';

export default function Company() {
  const { t, lang } = useLang();
  const [member, setMember] = useState(0);
  // null jusqu'au montage pour éviter un mismatch d'hydratation sur l'heure locale.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const offices = t.co.offices.map(([k, city, d, phone, tel, tz]) => ({
    k, city, d, phone, tel,
    time: now == null ? '' : new Date(now).toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'en-US', { hour: '2-digit', minute: '2-digit', timeZone: tz }),
  }));

  return (
    <section id="company" className="bg-white px-6 py-[clamp(96px,12vw,170px)] text-sa-ink [scroll-margin-top:64px]">
      <div className="mx-auto flex max-w-shell flex-col gap-[clamp(64px,8vw,112px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-start gap-x-20 gap-y-12">
          <div className="flex flex-col gap-[22px]">
            <span data-reveal="0" className="text-[21px] font-semibold tracking-[0.01em] text-sa-blue">{t.co.eyebrow}</span>
            <h2 data-reveal="1" className="m-0 text-[clamp(40px,5.6vw,84px)] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance]">{t.co.title}</h2>
            <p data-reveal="2" className="m-0 max-w-[520px] text-[18px] font-normal leading-[1.6] text-sa-muted">{t.co.lead}</p>
          </div>
          <div className="flex flex-col border-t border-sa-line">
            {t.co.people.map(([n, r, b], i) => {
              const on = i === member;
              const ini = n.split(' ').map((s) => s[0]).slice(0, 2).join('');
              const photo = TEAM_PHOTO[i];
              return (
                <button key={i} onMouseEnter={() => setMember(i)} onClick={() => setMember(i)} className="grid cursor-pointer grid-cols-[64px_minmax(0,1fr)] items-start gap-4 border-b border-sa-line bg-transparent py-5 text-left">
                  <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-sa-mist text-xl font-medium text-sa-blue">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {photo ? <img src={photo} alt={n} className="h-full w-full object-cover" /> : <span>{ini}</span>}
                  </span>
                  <span className="flex flex-col gap-[6px]">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-[2px]">
                      <strong className={`text-xl font-medium tracking-[-0.02em] transition-colors ${on ? 'text-sa-ink' : 'text-sa-muted'}`}>{n}</strong>
                      <span className="text-sm font-semibold tracking-[-0.01em] text-sa-blue">{r}</span>
                    </span>
                    <span className={`grid transition-[grid-template-rows] duration-[450ms] ease-in-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <span className="overflow-hidden text-[15px] font-normal leading-[1.55] text-sa-muted">{b}</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
          {offices.map((o, i) => (
            <div key={i} data-reveal="1" className="flex min-h-[260px] flex-col gap-[14px] rounded-3xl border border-sa-line p-8">
              <div className="flex justify-between gap-3">
                <span className="text-sm font-semibold tracking-[-0.01em] text-sa-steel">{o.k}</span>
                <span className="flex items-center gap-2 text-[13px] text-sa-muted [font-variant-numeric:tabular-nums]"><span data-pulse="1" className="h-[7px] w-[7px] rounded-full bg-sa-cyan" />{o.time}</span>
              </div>
              <strong className="mt-auto text-[clamp(36px,4vw,52px)] font-medium tracking-[-0.015em]">{o.city}</strong>
              <span className="text-[15px] font-normal text-sa-muted">{o.d}</span>
              <a href={o.tel} className="text-[15px] text-sa-ink">{o.phone}</a>
            </div>
          ))}
          <a data-reveal="2" href="mailto:contact@synthi-ai.com?subject=Careers" className="relative flex min-h-[260px] flex-col gap-[14px] overflow-hidden rounded-3xl bg-sa-ink p-8 text-white">
            <canvas data-art="2" aria-hidden="true" className="absolute inset-0 h-full w-full max-w-none" />
            <span className="relative text-sm font-semibold tracking-[-0.01em] text-white">{t.co.careersK}</span>
            <strong className="relative mt-auto text-[clamp(30px,3.4vw,44px)] font-medium leading-[1.05] tracking-[-0.015em]">{t.co.careersT}</strong>
            <span className="relative text-[15px] font-medium">{t.co.careersCta} ›</span>
          </a>
        </div>
      </div>
    </section>
  );
}
