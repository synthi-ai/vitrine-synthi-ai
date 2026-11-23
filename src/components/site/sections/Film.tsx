'use client';

import { useLang } from '../LangProvider';

export default function Film() {
  const { t } = useLang();
  return (
    <section id="film" className="pb-[clamp(56px,7vw,96px)]">
      <div className="flex justify-center">
        <div data-heroimg="1" className="relative aspect-[16/8] min-h-[340px] w-[88%] overflow-hidden rounded-[28px] bg-black">
          <video data-video="1" autoPlay muted loop playsInline className="absolute inset-0 h-full w-full max-w-none object-cover">
            <source src="https://cdn.prod.website-files.com/63c52559b778cc3f23684b69/655382c93a7499c677d6e2ad_RENDER-site-HEVC-HEVC-transcode.mp4" type="video/mp4" />
            <source src="https://cdn.coverr.co/videos/coverr-blue-particles-floating/1080p.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.6)_100%)] p-[clamp(20px,3vw,40px)] text-white">
            <span className="max-w-[620px] text-[clamp(18px,2vw,26px)] font-semibold tracking-[-0.01em]">{t.film.caption}</span>
            <span className="text-sm text-[#E8E8ED]">Delaware · Douala</span>
          </div>
        </div>
      </div>
    </section>
  );
}
