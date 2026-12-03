import { useState } from 'react';
import { ArrowUpLeft, Car, Coffee, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

const CRAFT_PILLARS = [
  {
    icon: Coffee,
    title: 'محاصيل V60 مختارة',
    detail: 'قهوة مقطرة باردة وحارة بإيحاءات برازيلية وإثيوبية والأدهم وعنب وكوكنت.',
  },
  {
    icon: Sparkles,
    title: 'تشكيلة الماتشا والحلا',
    detail: 'كلاود ماتشا، تشيري ماتشا، فرابتشينو الماتشا، وتشيز بيكان وشوكليت دريم.',
  },
  {
    icon: Car,
    title: 'Coffee & Luxury Car Vibes',
    detail: 'تجربة مختلفة في الهفوف تجمع القهوة الفاخرة وأجواء السيارات الأنيقة.',
  },
];

export function StoryAndVibeSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="story"
      className="bg-[#dce2d3] py-20 text-[#222821] lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Empty Architectural Lounge & Luxury Coupe Photo (zero people) */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[26px] bg-[#2b352b] shadow-[0_18px_45px_rgba(35,44,34,0.12)]">
            <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden">
              {!imgError ? (
                <img
                  src={CAFE_INFO.storyImageSrc}
                  alt="تصميم مقهى لوم لوب الداخلي الهادئ وإطلالة السيارة الكوبيه في الأحساء"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center gap-3 bg-[#2b352b] p-6 text-center text-[#f6f3eb]">
                  <Car className="h-10 w-10 text-[#d8b06a]" aria-hidden="true" />
                  <span className="font-display text-lg font-semibold">
                    {CAFE_INFO.vibeLine}
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#232c24] px-6 py-4 text-[13px] text-[#f1ebdc]/85">
              <span>{CAFE_INFO.cityAr} · {CAFE_INFO.districtAr}</span>
              <div className="flex items-center gap-4">
                <a
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-latin font-medium text-[#d8b06a] hover:underline"
                >
                  <span>{CAFE_INFO.instagramHandle}</span>
                  <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={CAFE_INFO.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#f1ebdc] hover:text-[#d8b06a]"
                >
                  <span>تيك توك</span>
                  <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Story Copy + 3 Pillars */}
          <div className="flex flex-col justify-center">
            <p className="text-[13px] font-semibold text-[#354333]">
              حكاية لوم لوب · {CAFE_INFO.followersNote}
            </p>
            <h2 className="mt-2 text-[clamp(1.85rem,3.6vw,2.65rem)] font-bold leading-[1.3] text-[#1f271f]">
              قهوة لذيذة، أجواء فاخرة، تجربة مختلفة
            </h2>
            <p className="mt-4 text-[15px] leading-[1.85] text-[#454c41]">
              في قلب الهفوف بالأحساء، يصنع لوم لوب مساحة تستمتع فيها بالقهوة
              المختصة على مهل وسط تفاصيل معمارية هادئة وأجواء سيارات راقية
              أحبها أكثر من 164 ألف متابع عبر منصات التواصل.
            </p>

            <div className="mt-6 divide-y divide-[#1f271f]/12 border-t border-[#1f271f]/12">
              {CRAFT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-start gap-4 py-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#fffdf8] text-[#354333]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#1f271f]">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-[#4e564a]">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
