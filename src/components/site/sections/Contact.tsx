'use client';

import { useNewsletter } from '@/hooks/use-newsletter';
import { useLang } from '../LangProvider';

export default function Contact() {
  const { t, lang } = useLang();
  const { status, subscribe } = useNewsletter(lang);

  return (
    <section id="contact" className="px-6 py-[clamp(96px,12vw,170px)] [scroll-margin-top:64px]">
      <div className="mx-auto flex max-w-shell flex-col gap-[clamp(48px,6vw,72px)]">
        <div className="flex flex-col gap-7">
          <h2 data-reveal="0" className="m-0 max-w-[1200px] text-[clamp(48px,8.4vw,132px)] font-semibold leading-[1.05] tracking-[-0.015em] [text-wrap:balance]">{t.contact.title}</h2>
          <div data-reveal="1" className="flex flex-wrap gap-3">
            <a href="mailto:contact@synthi-ai.com" className="flex min-h-[56px] items-center rounded-full bg-sa-blue px-7 text-[17px] font-normal text-white">contact@synthi-ai.com</a>
            <a href="#research" className="flex min-h-[56px] items-center rounded-full px-7 text-[17px] font-normal text-sa-blue">{t.contact.b} ›</a>
          </div>
        </div>
        <div data-reveal="1" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-center gap-x-12 gap-y-5 border-t border-sa-line pt-8">
          <div className="flex flex-col gap-[6px]">
            <strong className="text-[22px] font-medium tracking-[-0.02em]">{t.news.title}</strong>
            <span className="text-[15px] font-normal text-sa-muted">{t.news.note}</span>
          </div>
          {status === 'sent' ? (
            <span role="status" className="text-[17px] font-medium text-sa-blue">{t.news.ok}</span>
          ) : (
            <form onSubmit={subscribe} className="flex flex-wrap gap-2">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <input name="email" type="email" required maxLength={200} autoComplete="email" aria-label={t.news.ph} placeholder={t.news.ph} className="min-h-[52px] flex-[1_1_220px] rounded-full border border-sa-silver bg-white px-5 text-base [outline-color:#1556F0]" />
              <button type="submit" disabled={status === 'sending'} className="min-h-[52px] cursor-pointer disabled:opacity-60 rounded-full border-0 bg-sa-blue px-6 text-base font-medium text-white">{t.news.btn}</button>
              {status === 'failed' && (
                <p role="alert" className="m-0 basis-full text-[15px] text-sa-ink">{t.news.fail} <a href="mailto:contact@synthi-ai.com?subject=Newsletter" className="text-sa-blue underline">contact@synthi-ai.com</a></p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
