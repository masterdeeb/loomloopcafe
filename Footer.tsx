import { CAFE_INFO } from '../data/cafeData';

export function Footer() {
  return (
    <footer className="border-t border-[#f1ebdc]/10 bg-[#1f271f] py-10 text-[#f1ebdc]">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <img
              src={CAFE_INFO.logoSrc}
              alt="شعار لوم لوب كافيه"
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-full object-cover ring-1 ring-[#f1ebdc]/20"
            />
            <div>
              <p className="font-latin text-[14px] font-bold tracking-wider text-[#f6f3eb]">
                {CAFE_INFO.brandName}
              </p>
              <p className="text-[12px] text-[#aeb7a8]">
                {CAFE_INFO.cityAr} · {CAFE_INFO.districtAr}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-[13px] text-[#d3d8cc]">
            <a
              href={CAFE_INFO.hungerstationUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#d8b06a]"
            >
              هنقرستيشن
            </a>
            <a
              href={CAFE_INFO.keetaUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#d8b06a]"
            >
              كيتا
            </a>
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#d8b06a]"
            >
              إنستغرام
            </a>
            <a
              href={CAFE_INFO.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#d8b06a]"
            >
              تيك توك
            </a>
            <a
              href={CAFE_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#d8b06a]"
            >
              واتساب
            </a>
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#d8b06a]"
            >
              خرائط جوجل
            </a>
          </div>
        </div>

        <div className="mt-7 border-t border-[#f1ebdc]/10 pt-5 text-center text-[12px] text-[#aeb7a8]">
          © {new Date().getFullYear()} {CAFE_INFO.brandName} — الهفوف، الأحساء.
          جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
