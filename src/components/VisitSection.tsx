import { ArrowUpLeft, Clock, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export function VisitSection() {
  return (
    <section id="visit" className="bg-[#f6f3eb] py-20 text-[#222821] lg:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        {/* Visit Banner */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#354333] p-8 text-[#f6f3eb] sm:p-12 lg:flex-row lg:items-center">
          <div>
            <p className="text-[13px] font-medium text-[#d8b06a]">
              {CAFE_INFO.cityAr} · {CAFE_INFO.districtAr}
            </p>
            <h2 className="mt-1.5 text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight">
              فنجانك ينتظرك في لوم لوب
            </h2>
            <p className="mt-2 max-w-[46ch] text-[15px] text-[#f1ebdc]/80">
              زُر فرعنا في الهفوف جنوب منسوبي التعليم، أو اطلب عبر هنقرستيشن
              وكيتا وتصفّح منيو الكافيه الرسمي في أي وقت.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#f6f3eb] px-6 py-3 text-[14px] font-semibold text-[#1f271f] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white"
            >
              <span>موقعنا على الخريطة</span>
              <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={CAFE_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#f1ebdc]/35 px-5 py-3 text-[14px] font-semibold text-[#f6f3eb] transition-colors hover:bg-[#263327]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>خدمة العملاء</span>
            </a>
          </div>
        </div>

        {/* 3-Column Info Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-[24px] border border-[#354333]/12 bg-[#fffdf8] p-7">
            <div className="flex items-center gap-2.5 text-[#354333]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-[19px] font-bold text-[#222821]">الموقع</h3>
            </div>
            <p className="mt-3 text-[15px] text-[#454c41]">
              {CAFE_INFO.cityAr}
              <br />
              {CAFE_INFO.districtAr}
            </p>
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="font-latin mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#354333] hover:text-[#c77b4d]"
            >
              <span>{CAFE_INFO.plusCode}</span>
              <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-[24px] border border-[#354333]/12 bg-[#fffdf8] p-7">
            <div className="flex items-center gap-2.5 text-[#354333]">
              <Clock className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-[19px] font-bold text-[#222821]">
                ساعات العمل
              </h3>
            </div>
            <div className="mt-3 space-y-2 text-[14px]">
              {CAFE_INFO.hours.map((slot) => (
                <div
                  key={slot.days}
                  className="flex items-center justify-between gap-3 border-b border-[#354333]/10 pb-2 last:border-b-0 last:pb-0"
                >
                  <span className="font-medium text-[#222821]">{slot.days}</span>
                  <span className="tabular-nums text-[#646a5f]">{slot.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-[#354333]/12 bg-[#fffdf8] p-7">
            <div className="flex items-center gap-2.5 text-[#354333]">
              <Instagram className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-[19px] font-bold text-[#222821]">
                حساباتنا والتطبيقات
              </h3>
            </div>
            <p className="mt-3 text-[14px] text-[#454c41]">
              تواصل معنا أو اطلب مباشرة عبر قنوات لوم لوب الرسمية:
            </p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[14px] font-semibold text-[#354333]">
              <a
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-latin hover:text-[#c77b4d]"
              >
                <span>{CAFE_INFO.instagramHandle}</span>
                <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={CAFE_INFO.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#c77b4d]"
              >
                <span>تيك توك</span>
                <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={CAFE_INFO.linktreeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#c77b4d]"
              >
                <span>Linktree</span>
                <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
