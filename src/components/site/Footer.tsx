'use client';

import { useLang } from './LangProvider';

export default function SiteFooter() {
  const { t } = useLang();
  const footCols = t.foot.cols.map(([title, links]) => ({ title, links: links.map(([label, href]) => ({ label, href })) }));

  return (
    <footer className="bg-sa-mist text-sa-muted">
      <div className="mx-auto grid max-w-shell grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-x-8 gap-y-10 px-6 pb-[clamp(40px,5vw,56px)] pt-[clamp(56px,7vw,88px)]">
        <div className="flex flex-col gap-[18px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/synthi-logo.png" alt="SYNTHI-AI" className="h-10 w-auto self-start" />
          <p className="m-0 max-w-[260px] text-sm font-normal leading-[1.6]">{t.foot.tagline}</p>
          <span className="flex items-center gap-[10px] text-[13px] text-sa-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/saar-mark-dark.png" alt="" className="h-7 w-7 rounded-[7px]" />SAAR Lab
          </span>
        </div>
        {footCols.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <span className="text-[13px] font-medium text-sa-ink">{col.title}</span>
            {col.links.map((l) => (
              <a key={l.href + l.label} href={l.href} className="text-sm text-sa-muted transition-colors hover:text-sa-ink">{l.label}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="border-t border-sa-line">
        <div className="mx-auto flex max-w-shell flex-wrap justify-between gap-x-6 gap-y-3 px-6 py-[22px] text-[13px]">
          <span>© 2026 SYNTHI-AI, Inc. · synthi-ai.com · {t.foot.entities}</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="https://www.linkedin.com/company/synthi-ai/" target="_blank" rel="noopener" className="text-sa-muted">LinkedIn</a>
            <a href="https://www.youtube.com/@SYNTHIAI-y2o" target="_blank" rel="noopener" className="text-sa-muted">YouTube</a>
            <a href="https://www.instagram.com/synthiai4/" target="_blank" rel="noopener" className="text-sa-muted">Instagram</a>
            <a href="https://www.tiktok.com/@synthi_ai" target="_blank" rel="noopener" className="text-sa-muted">TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
