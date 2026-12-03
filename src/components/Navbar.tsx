import { useState } from 'react';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

const NAV_LINKS = [
  { href: '#menu', label: 'القائمة' },
  { href: '#story', label: 'حكايتنا' },
  { href: '#delivery', label: 'التوصيل' },
  { href: '#visit', label: 'زورونا' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#f1ebdc]/10 bg-[#2b352b]/95 text-[#f6f3eb] backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1160px] items-center justify-between gap-3 px-4 sm:px-6 md:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          aria-label="Loom Loop Cafe - الرئيسية"
        >
          <img
            src={CAFE_INFO.logoSrc}
            alt="شعار لوم لوب كافيه"
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full object-cover ring-1 ring-[#f1ebdc]/20 sm:h-9 sm:w-9"
          />
          <span className="font-latin shrink-0 whitespace-nowrap text-[14px] font-bold tracking-[0.05em] text-[#f6f3eb] sm:text-[15px]">
            {CAFE_INFO.brandName}
          </span>
        </a>

        {/* Zone 2: Clean typography nav links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 text-[14px] font-medium text-[#f1ebdc]/80 transition-colors duration-150 hover:border-[#d8b06a] hover:text-[#f6f3eb]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary delivery CTA + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#delivery"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#f6f3eb] px-4 py-2 text-[13px] font-semibold text-[#1f271f] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-white"
          >
            <span>اطلب للتوصيل</span>
            <ArrowLeft className="h-3.5 w-3.5 text-[#354333]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f1ebdc]/20 text-[#f6f3eb] transition-colors hover:bg-[#384436] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="تنقل الجوال"
          className="border-t border-[#f1ebdc]/10 bg-[#232c24] px-5 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-[15px] font-medium text-[#f1ebdc]/90 hover:bg-[#384436]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
