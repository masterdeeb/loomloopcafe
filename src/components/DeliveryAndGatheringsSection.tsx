import { useState } from 'react';
import { ArrowUpLeft, Coffee, MessageCircle, Package, Truck } from 'lucide-react';
import { CAFE_INFO, MENU_ITEMS } from '../data/cafeData';
import { formatPriceSar } from '../utils/cafeLogic';

export function DeliveryAndGatheringsSection() {
  const [coverError, setCoverError] = useState(false);

  const boxItem = MENU_ITEMS.find((i) => i.id === 'coffee-day-box');
  const newItem = MENU_ITEMS.find((i) => i.id === 'hasawi-lemon-smoothie');

  return (
    <section
      id="delivery"
      className="bg-[#232c24] py-20 text-[#f6f3eb] lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* Right column in RTL: Official Delivery Channels (HungerStation, Keeta, WhatsApp) */}
          <div>
            <p className="text-[13px] font-semibold text-[#d8b06a]">
              تطبيقات التوصيل وخدمة العملاء
            </p>
            <h2 className="mt-2 text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold leading-[1.3]">
              اطلب من هنقرستيشن وكيتا
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.85] text-[#f1ebdc]/80">
              لتجهيز الطلبات والتوصيل السريع في الهفوف والأحساء، اطلب مباشرة
              عبر تطبيقات التوصيل المعتمدة لدى لوم لوب، أو تواصل مع خدمة العملاء
              عبر واتساب.
            </p>

            <div className="mt-8 space-y-3.5">
              <a
                href={CAFE_INFO.hungerstationUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[64px] items-center justify-between gap-4 rounded-2xl bg-[#f6f3eb] px-5 py-4 text-[#1f271f] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f2b705]/20 text-[#9b6500]">
                    <Truck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-[16px] font-bold">
                      الطلب عبر هنقرستيشن (HungerStation)
                    </span>
                    <span className="block text-[12px] text-[#555c50]">
                      توصيل مباشر من فرع الهفوف · جنوب منسوبي التعليم
                    </span>
                  </div>
                </div>
                <ArrowUpLeft className="h-5 w-5 shrink-0 text-[#354333]" aria-hidden="true" />
              </a>

              <a
                href={CAFE_INFO.keetaUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[64px] items-center justify-between gap-4 rounded-2xl border border-[#f1ebdc]/20 bg-[#2e392e] px-5 py-4 text-[#f6f3eb] transition-colors duration-150 hover:border-[#d8b06a] hover:bg-[#354333]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d8b06a]/15 text-[#d8b06a]">
                    <Truck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-[16px] font-bold">
                      الطلب عبر كيتا (Keeta)
                    </span>
                    <span className="block text-[12px] text-[#f1ebdc]/70">
                      تصفّح القائمة الكاملة واطلب للتوصيل عبر تطبيق كيتا
                    </span>
                  </div>
                </div>
                <ArrowUpLeft className="h-5 w-5 shrink-0 text-[#d8b06a]" aria-hidden="true" />
              </a>

              <a
                href={CAFE_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[60px] items-center justify-between gap-4 rounded-2xl border border-[#f1ebdc]/15 bg-transparent px-5 py-3.5 text-[#f6f3eb] transition-colors duration-150 hover:bg-[#2e392e]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9fb39a]/15 text-[#9fb39a]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-[15px] font-semibold">
                      خدمة عملاء لوم لوب (واتساب)
                    </span>
                    <span className="block text-[12px] text-[#f1ebdc]/65">
                      للاستفسارات وطلبات البوكسات والجمعـات
                    </span>
                  </div>
                </div>
                <ArrowUpLeft className="h-4 w-4 shrink-0 text-[#9fb39a]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Left column in RTL: Real Cover Flatlay + Gatherings & New Signatures */}
          <div className="overflow-hidden rounded-[28px] border border-[#f1ebdc]/15 bg-[#2e392e]">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1f271f]">
              {!coverError ? (
                <img
                  src={CAFE_INFO.coverSpreadSrc}
                  alt="تشكيلة مشروبات وحلويات لوم لوب كافيه في فرع الهفوف"
                  referrerPolicy="no-referrer"
                  onError={() => setCoverError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[#d8b06a]">
                  <Coffee className="h-10 w-10" aria-hidden="true" />
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#232c24] via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-4 p-6">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#d8b06a]">
                <Package className="h-4 w-4" aria-hidden="true" />
                <span>لمّة وجديد لوم لوب</span>
              </div>

              {boxItem && (
                <div className="flex items-center gap-4 rounded-2xl bg-[#232c24]/85 p-3.5">
                  <img
                    src={boxItem.image}
                    alt={boxItem.nameAr}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[15px] font-bold text-[#f6f3eb]">
                        {boxItem.nameAr}
                      </h3>
                      <span
                        dir="ltr"
                        className="font-latin tabular-nums shrink-0 text-[14px] font-bold text-[#d8b06a]"
                      >
                        {formatPriceSar(boxItem.price)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#f1ebdc]/70">
                      {boxItem.description}
                    </p>
                  </div>
                </div>
              )}

              {newItem && (
                <div className="flex items-center gap-4 rounded-2xl bg-[#232c24]/85 p-3.5">
                  <img
                    src={newItem.image}
                    alt={newItem.nameAr}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[15px] font-bold text-[#f6f3eb]">
                        {newItem.nameAr}
                      </h3>
                      <span
                        dir="ltr"
                        className="font-latin tabular-nums shrink-0 text-[14px] font-bold text-[#d8b06a]"
                      >
                        {formatPriceSar(newItem.price)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#f1ebdc]/70">
                      {newItem.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
