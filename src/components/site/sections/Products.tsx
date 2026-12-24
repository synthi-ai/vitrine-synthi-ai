'use client';

import { useLang } from '../LangProvider';
import { PRODUCT_META } from '@/content/site';

export default function Products() {
  const { t } = useLang();
  const flagship = t.prod.flagship;
  const products = t.prod.items.map(([sector, name, d], i) => ({ sector, name, d, url: PRODUCT_META[i][0], art: PRODUCT_META[i][1] }));

  return (
    <section id="products" className="px-6 pb-[clamp(96px,12vw,170px)] [scroll-margin-top:64px]">
      <div className="mx-auto flex max-w-shell flex-col gap-12">
        <div className="flex max-w-[900px] flex-col gap-[22px]">
          <span data-reveal="0" className="text-[21px] font-semibold tracking-[0.01em] text-sa-blue">{t.prod.eyebrow}</span>
          <h2 data-reveal="1" className="m-0 text-[clamp(40px,5.6vw,84px)] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance]">{t.prod.title}</h2>
          <p data-reveal="2" className="m-0 max-w-[640px] text-[19px] font-normal leading-[1.6] text-sa-muted">{t.prod.lead}</p>
        </div>

        <a data-reveal="1" href="https://www.farmstomarket.io" target="_blank" rel="noopener" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-center gap-x-14 gap-y-8 overflow-hidden rounded-[32px] bg-[#E6FDEB] p-[clamp(28px,4vw,56px)] text-[#040405]">
          <div className="flex flex-col gap-[18px]">
            <span className="text-sm font-semibold tracking-[-0.01em] text-[#006116]">{flagship.sector}</span>
            <strong className="text-[clamp(36px,4.4vw,60px)] font-semibold leading-none tracking-[-0.015em]">{flagship.name}</strong>
            <span className="text-[18px] font-normal leading-[1.6] text-[#232731]">{flagship.d}</span>
            <div className="flex flex-wrap gap-2">
              {flagship.tags.map((tg) => (
                <span key={tg} className="rounded-full bg-white px-[14px] py-2 text-sm font-medium">{tg}</span>
              ))}
            </div>
            <span className="text-base font-medium text-[#006116]">farmstomarket.io ↗</span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-float="0" src="/assets/m-17.png" alt="Farm'sToMarket" loading="lazy" className="h-auto w-full" />
        </a>

        <div data-reveal="1" className="flex flex-col gap-2">
          <span className="px-1 pb-2 text-sm font-semibold text-sa-muted">{t.prod.more}</span>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,520px),1fr))] gap-x-14 border-t border-sa-line">
            {products.map((p, i) => {
              const Row = p.url ? 'a' : 'div';
              return (
              <Row key={i} {...(p.url && { href: p.url, target: '_blank', rel: 'noopener' })} className={`grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-5 border-b border-sa-line px-1 py-[22px] text-sa-ink${p.url ? ' transition-colors hover:bg-sa-fog' : ''}`}>
                <span className="relative h-16 w-16 overflow-hidden rounded-2xl bg-black">
                  <canvas data-art={p.art} aria-hidden="true" className="absolute inset-0 h-full w-full max-w-none" />
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <strong className="text-[21px] font-semibold tracking-[-0.01em]">{p.name}</strong>
                    <span className="text-[13px] font-medium text-sa-muted">{p.sector}</span>
                  </span>
                  <span className="text-[15px] leading-[1.45] text-sa-muted">{p.d}</span>
                </span>
                {p.url && <span className="whitespace-nowrap text-[17px] text-sa-blue">{t.prod.visit} ›</span>}
              </Row>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
