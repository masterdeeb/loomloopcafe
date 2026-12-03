import type { MenuCategory, MenuItem } from '../data/cafeData';

export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategory | 'all',
  query: string
): MenuItem[] {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    return (
      item.nameAr.toLowerCase().includes(normalized) ||
      (item.description?.toLowerCase().includes(normalized) ?? false)
    );
  });
}

export function formatPriceSar(price?: number): string {
  if (typeof price !== 'number') {
    return 'متوفر في الفرع';
  }
  return `${price.toFixed(2)} ر.س`;
}

export function groupItemsByCategory(
  items: MenuItem[]
): Map<MenuCategory, MenuItem[]> {
  const grouped = new Map<MenuCategory, MenuItem[]>();
  for (const item of items) {
    const list = grouped.get(item.category);
    if (list) {
      list.push(item);
    } else {
      grouped.set(item.category, [item]);
    }
  }
  return grouped;
}
