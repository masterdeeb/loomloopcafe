import { useMemo, useState } from 'react';
import { ArrowUpLeft, Coffee, Search, X } from 'lucide-react';
import {
  CAFE_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
} from '../data/cafeData';
import { filterMenuItems, formatPriceSar } from '../utils/cafeLogic';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>(
    'cold-drip'
  );
  const [query, setQuery] = useState('');
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const featuredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.featured),
    []
  );

  const filteredItems = useMemo(
    () =>
      filterMenuItems(
        MENU_ITEMS,
        query.trim().length > 0 ? 'all' : activeCategory,
        query
      ),
    [activeCategory, query]
  );

  const markBroken = (id: string) => {
    setBrokenIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="menu" className="bg-[#f6f3eb] py-20 text-[#222821] lg:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-[13px] font-semibold text-[#c77b4d]">
            منيو لوم لوب الرسمي
          </p>
          <h2 className="mt-2 text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold leading-[1.25] text-[#263327]">
            نكهات تُحضّر على مهل
          </h2>
          <p className="mt-3 text-[15px] text-[#646a5f]">
            تشكيلة لوم لوب المعتمدة من القهوة المقطرة V60 الباردة والحارة،
            الماتشا، المشروبات المنعشة، والحلويات المختارة.
          </p>
        </div>

        {/* 3 Featured Cards using Loom Loop's REAL item photos */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-[22px] bg-[#fffdf8] p-3.5 shadow-[0_10px_30px_rgba(35,44,34,0.06)] transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] bg-[#dce2d3]">
                {!brokenIds[`feat-${item.id}`] ? (
                  <img
                    src={item.image}
                    alt={item.nameAr}
                    referrerPolicy="no-referrer"
                    onError={() => markBroken(`feat-${item.id}`)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#dce2d3] to-[#f6f3eb] p-4 text-[#354333]">
                    <Coffee className="h-8 w-8" aria-hidden="true" />
                    <span className="font-display text-sm font-semibold">
                      {item.nameAr}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between px-1.5 pb-1 pt-4">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[12px] font-medium text-[#646a5f]">
                      {item.badgeText ?? 'من القائمة'}
                    </span>
                    <span
                      dir="ltr"
                      className="font-latin tabular-nums shrink-0 text-[16px] font-bold text-[#c77b4d]"
                    >
                      {typeof item.price === 'number'
                        ? `${item.price.toFixed(2)} SAR`
                        : ''}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-[18px] font-bold text-[#222821]">
                    {item.nameAr}
                  </h3>
                  {item.description && (
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#646a5f]">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full Authentic Store Menu with Real Item Photos */}
        <div className="mt-16 rounded-[28px] border border-[#354333]/10 bg-[#fffdf8] p-5 sm:p-10">
          <div className="flex flex-col justify-between gap-5 border-b border-[#354333]/10 pb-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-[22px] font-bold text-[#263327]">
                القائمة الكاملة للمحل
              </h3>
              <p className="mt-1 text-[13px] text-[#646a5f]">
                الأسعار والصور مطابقة لمنيو لوم لوب في فرع الهفوف
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-[270px]">
                <label htmlFor="menu-search" className="sr-only">
                  ابحث في القائمة
                </label>
                <Search
                  className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#646a5f]"
                  aria-hidden="true"
                />
                <input
                  id="menu-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث عن قهوة، ماتشا، حلا..."
                  className="min-h-[42px] w-full rounded-full border border-[#354333]/15 bg-[#f6f3eb] pl-9 pr-10 text-[14px] text-[#222821] placeholder:text-[#777b70] focus:border-[#354333] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="مسح البحث"
                    className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#646a5f] hover:text-[#222821]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <a
                href={CAFE_INFO.yallaMenuUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#354333]/20 px-4 text-[13px] font-semibold text-[#354333] transition-colors hover:bg-[#dce2d3]/50"
              >
                <span>منيو YallaQR</span>
                <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 9 Real Store Categories + All */}
          <div
            role="tablist"
            aria-label="أقسام منيو لوم لوب"
            className="mt-6 flex flex-wrap gap-2"
          >
            {MENU_CATEGORIES.map((category) => {
              const selected =
                query.trim().length === 0 && activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setQuery('');
                    setActiveCategory(category.id);
                  }}
                  className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-150 ${
                    selected
                      ? 'bg-[#354333] text-[#f6f3eb]'
                      : 'border border-[#354333]/20 bg-transparent text-[#263327] hover:bg-[#dce2d3]/60'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Menu Items with Real Store Photos */}
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[16px] font-medium text-[#263327]">
                لم نعثر على نتائج مطابقة لـ «{query}»
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('cold-drip');
                }}
                className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-[#354333]/25 px-5 py-2 text-[13px] font-semibold text-[#354333] hover:bg-[#dce2d3]/50"
              >
                العودة إلى القائمة
              </button>
            </div>
          ) : (
            <div
              role="tabpanel"
              className="mt-6 grid gap-4 md:grid-cols-2 md:gap-x-8"
              data-testid="menu-items-list"
            >
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-2xl border border-[#354333]/10 bg-[#f6f3eb]/55 p-3 transition-colors hover:bg-[#f6f3eb]"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#dce2d3]">
                    {!brokenIds[item.id] ? (
                      <img
                        src={item.image}
                        alt={item.nameAr}
                        referrerPolicy="no-referrer"
                        onError={() => markBroken(item.id)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#354333]">
                        <Coffee className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-[16px] font-semibold text-[#222821]">
                        {item.nameAr}
                      </h4>
                      <span
                        dir="ltr"
                        className="font-latin tabular-nums shrink-0 text-[14px] font-bold text-[#c77b4d]"
                      >
                        {formatPriceSar(item.price)}
                      </span>
                    </div>
                    {item.description && (
                      <p className="mt-1 text-[13px] leading-[1.55] text-[#646a5f]">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Direct Delivery CTA strip at bottom of Menu */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#354333]/12 pt-6 sm:flex-row sm:items-center">
            <p className="text-[14px] text-[#454c41]">
              اطلب مشروباتك وحلاك المفضل الآن ليصلك أينما كنت في الأحساء
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CAFE_INFO.hungerstationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#354333] px-5 py-2 text-[13px] font-semibold text-[#f6f3eb] transition-colors hover:bg-[#263327]"
              >
                <span>اطلب من هنقرستيشن</span>
                <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={CAFE_INFO.keetaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#354333]/25 px-5 py-2 text-[13px] font-semibold text-[#354333] transition-colors hover:bg-[#dce2d3]/60"
              >
                <span>اطلب من كيتا</span>
                <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
