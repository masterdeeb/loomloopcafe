import { useState } from 'react';
import { ArrowLeft, ArrowUpLeft, Coffee } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#2b352b] pb-16 pt-12 text-[#f6f3eb] lg:pb-24 lg:pt-16"
    >
      {/* Signature Loom Loop animated continuous thread */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-[6%] h-[68%] w-full opacity-80"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="loom-thread-path"
          fill="none"
          stroke="#f1ebdc"
          strokeOpacity="0.32"
          strokeWidth="2.2"
          strokeLinecap="round"
          d="M-20 320 C 140 320 200 120 340 150 C 470 180 440 330 330 300 C 220 270 300 80 470 70 C 660 60 700 300 880 270 C 1020 245 1010 120 930 140 C 850 160 900 300 1040 290 C 1120 285 1170 230 1230 210"
        />
        <path
          className="loom-thread-path-secondary"
          fill="none"
          stroke="#d8b06a"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M-20 350 C 160 350 240 180 380 210 C 500 235 470 340 380 320 C 290 300 360 130 520 120 C 700 110 750 330 920 300 C 1060 275 1100 190 1230 170"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Right column in RTL */}
          <div className="text-center lg:text-right">
            <p className="text-[13px] font-medium text-[#d8b06a]">
              {CAFE_INFO.cityAr}
              <span className="mx-2 text-[#f1ebdc]/40" aria-hidden="true">
                ·
              </span>
              {CAFE_INFO.districtAr}
            </p>

            <h1 className="mx-auto mt-4 max-w-[13ch] text-[clamp(2.65rem,5.4vw,4.5rem)] font-bold leading-[1.15] tracking-tight text-[#f6f3eb] lg:mx-0">
              قهوة تُنسج
              <br />
              <span className="text-[#d8b06a]">على مهل.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-[46ch] text-[16px] leading-[1.85] text-[#f1ebdc]/80 sm:text-[17px] lg:mx-0">
              {CAFE_INFO.tagline} — محاصيل مقطرة، ماتشا مختصة، وحلويات مختارة في
              مساحة أحسائية تجمع هدوء القهوة وأناقة{' '}
              <span className="font-latin text-[#f6f3eb]" dir="ltr">
                {CAFE_INFO.vibeLine}
              </span>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
              <a
                href="#menu"
                className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#f6f3eb] px-6 py-3 text-[15px] font-semibold text-[#1f271f] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white"
              >
                <span>تصفّح القائمة</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#delivery"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-[#f1ebdc]/30 py-1 text-[14px] font-medium text-[#f1ebdc]/90 transition-colors hover:border-[#d8b06a] hover:text-[#d8b06a]"
              >
                <span>اطلب عبر هنقرستيشن وكيتا</span>
                <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-[#f1ebdc]/65 lg:justify-start">
              <span>السبت – الخميس: 6:00 ص – 2:00 ص</span>
              <span aria-hidden="true">·</span>
              <span>الجمعة: 12:00 م – 2:00 ص</span>
            </div>
          </div>

          {/* Left column in RTL: Signature Arched Photo Frame (zero people) */}
          <div className="relative mx-auto w-full max-w-[430px] px-4 pb-6 sm:pl-6 sm:pr-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[28px] bg-[#232c24] shadow-[0_24px_64px_rgba(0,0,0,0.35)] ring-1 ring-[#f1ebdc]/15">
              {!imgError ? (
                <img
                  src={CAFE_INFO.heroImageSrc}
                  alt="إبريق قهوة مقطرة V60 وأكواب سيراميك زيتونية في لوم لوب كافيه"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#354333] to-[#232c24] p-6 text-center text-[#f6f3eb]">
                  <Coffee className="h-12 w-12 text-[#d8b06a]" aria-hidden="true" />
                  <span className="font-display text-lg font-semibold">
                    تحضير يدوي على مهل
                  </span>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f271f]/55 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            <div
              className="absolute right-0 top-6 flex h-24 w-24 -rotate-6 flex-col items-center justify-center rounded-full bg-[#354333] text-center text-[#f6f3eb] shadow-lg ring-[6px] ring-[#2b352b]"
              aria-hidden="true"
            >
              <span className="font-latin text-[20px] font-bold leading-none tracking-wider">
                LOOM
              </span>
              <span className="font-latin mt-1 text-[9px] tracking-[0.14em] text-[#d8b06a]">
                AL-AHSA
              </span>
            </div>

            <div className="absolute bottom-0 left-0 flex items-center gap-3.5 rounded-2xl bg-[#fffdf8] px-4 py-3 text-[#222821] shadow-[0_18px_40px_rgba(18,24,18,0.28)]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#dce2d3] text-[#354333]">
                <Coffee className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-[13px] font-semibold leading-tight text-[#222821]">
                  قهوة مقطرة V60 وماتشا
                </p>
                <p className="mt-0.5 text-[11px] text-[#646a5f]">
                  {CAFE_INFO.cityAr} · {CAFE_INFO.districtAr}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
