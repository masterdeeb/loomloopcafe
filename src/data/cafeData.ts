export type MenuCategory =
  | 'cold-drip'
  | 'hot-drip'
  | 'cold-drinks'
  | 'hot-drinks'
  | 'tea'
  | 'desserts'
  | 'fruit-desserts'
  | 'new-loom'
  | 'gatherings';

export interface MenuItem {
  id: string;
  nameAr: string;
  description?: string;
  price?: number;
  category: MenuCategory;
  image: string;
  featured?: boolean;
  badgeText?: string;
}

export const CAFE_INFO = {
  brandName: 'LOOM LOOP CAFE',
  brandNameAr: 'لوم لوب كافيه',
  tagline: 'قهوة لذيذة، أجواء فاخرة، تجربة مختلفة',
  vibeLine: 'Coffee & Luxury Car Vibes',
  cityAr: 'الأحساء، الهفوف',
  districtAr: 'جنوب منسوبي التعليم',
  plusCode: '8H6W+6CP, Al Hofuf',
  followersNote: '164K+ متابع على المنصات',
  instagramHandle: '@loomloop_',
  instagramUrl: 'https://www.instagram.com/loomloop_/',
  tiktokUrl: 'https://tiktok.com/@loomloop_',
  linktreeUrl: 'https://linktr.ee/loomloop',
  mapsUrl: 'https://maps.app.goo.gl/NPYYNehJ1Nwws3cw6?g_st=ic',
  yallaMenuUrl: 'https://loom-loop.yallaqrcodes.com/branch/1',
  whatsappUrl: 'https://wa.link/10d8ry',
  hungerstationUrl:
    'https://hungerstation.com/sa-ar/restaurants/regions/%D8%A7%D9%84%D9%87%D9%81%D9%88%D9%81/%D8%AC%D9%86%D9%88%D8%A8-%D9%85%D9%86%D8%B3%D9%88%D8%A8%D9%8A-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85/%d9%84%d9%88%d9%85-%d9%84%d9%88%d8%a8-191270',
  keetaUrl: 'https://url.mykeeta.com/HztaosGz',
  logoSrc: '/assets/aistudio/image_c6881d82.png',
  heroImageSrc: '/src/assets/images/hero_v60_carafe_still_1796280787756.jpg',
  storyImageSrc: '/src/assets/images/story_lounge_empty_coupe_1796280788771.jpg',
  coverSpreadSrc: '/assets/menu/cover-spread.webp',
  hours: [
    { days: 'السبت – الخميس', time: '6:00 ص – 2:00 ص' },
    { days: 'الجمعة', time: '12:00 م – 2:00 ص' },
  ],
};

export const MENU_CATEGORIES: { id: MenuCategory | 'all'; label: string }[] = [
  { id: 'cold-drip', label: 'القهوة المقطرة الباردة' },
  { id: 'hot-drip', label: 'القهوة المقطرة الحارة' },
  { id: 'cold-drinks', label: 'المشروبات الباردة' },
  { id: 'hot-drinks', label: 'المشروبات الحارة' },
  { id: 'tea', label: 'شاي' },
  { id: 'desserts', label: 'الحلا' },
  { id: 'fruit-desserts', label: 'حلا الفواكه' },
  { id: 'new-loom', label: 'جديد لوم لوب' },
  { id: 'gatherings', label: 'لمة لوم لوب' },
  { id: 'all', label: 'كل الأصناف' },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. القهوة المقطرة الباردة
  {
    id: 'v60-brazilian-cold',
    nameAr: 'قهوة مقطرة في 60 برازيلي بارد',
    description: 'الإيحاءات: مكسرات - شوكولاتة - كراميل',
    price: 17,
    category: 'cold-drip',
    image: '/assets/menu/v60-brazilian-cold.webp',
  },
  {
    id: 'v60-aladham-cold',
    nameAr: 'قهوة مقطرة في 60 الأدهم بارد',
    description: 'الإيحاءات: عسل - كراميل - مكسرات',
    price: 18,
    category: 'cold-drip',
    image: '/assets/menu/v60-aladham-cold.webp',
  },
  {
    id: 'v60-ethiopian-cold',
    nameAr: 'قهوة مقطرة في 60 إثيوبي بارد',
    description: 'الإيحاءات: توت أحمر - عنب - عطرية',
    price: 19,
    category: 'cold-drip',
    image: '/assets/menu/v60-ethiopian-cold.webp',
  },
  {
    id: 'v60-berries-cold',
    nameAr: 'قهوة مقطرة في 60 تويتات',
    description: 'الإيحاءات: عنب - حلاوة عالية - قهوة مقطرة V60',
    price: 21,
    category: 'cold-drip',
    image: '/assets/menu/v60-berries-cold.webp',
  },
  {
    id: 'v60-grape-cold',
    nameAr: 'قهوة مقطرة في 60 عنب بارد',
    description: 'الإيحاءات: عنب - عسل',
    price: 21,
    category: 'cold-drip',
    image: '/assets/menu/v60-grape-cold.webp',
  },
  {
    id: 'coconut-v60-cold',
    nameAr: 'كوكنت V60 بارد',
    description: 'تقطير بارد بنكهة جوز الهند المنعشة',
    price: 20,
    category: 'cold-drip',
    image: '/assets/menu/coconut-v60-cold.webp',
  },

  // 2. القهوة المقطرة الحارة
  {
    id: 'v60-brazilian-hot',
    nameAr: 'قهوة مقطرة في 60 برازيلي',
    description: 'الإيحاءات: مكسرات - شوكولاتة - كراميل',
    price: 17,
    category: 'hot-drip',
    image: '/assets/menu/v60-brazilian-hot.webp',
  },
  {
    id: 'v60-aladham-hot',
    nameAr: 'قهوة مقطرة في 60 الأدهم',
    description: 'الإيحاءات: عسل - كراميل - مكسرات',
    price: 18,
    category: 'hot-drip',
    image: '/assets/menu/v60-aladham-hot.webp',
  },
  {
    id: 'v60-ethiopian-hot',
    nameAr: 'قهوة مقطرة في 60 إثيوبي',
    description: 'الإيحاءات: توت أحمر - عنب - عطرية',
    price: 19,
    category: 'hot-drip',
    image: '/assets/menu/v60-ethiopian-hot.webp',
  },
  {
    id: 'v60-berries-hot',
    nameAr: 'التوتيات',
    description: 'الإيحاءات: عنب - حلاوة عالية - قهوة مقطرة V60',
    price: 21,
    category: 'hot-drip',
    image: '/assets/menu/v60-berries-hot.webp',
  },
  {
    id: 'v60-grape-hot',
    nameAr: 'قهوة مقطرة في 60 عنب حار',
    description: 'الإيحاءات: عنب - عسل',
    price: 21,
    category: 'hot-drip',
    image: '/assets/menu/v60-grape-hot.webp',
  },
  {
    id: 'coconut-v60-hot',
    nameAr: 'كوكنت V60 حار',
    description: 'قهوة مقطرة حارة بنكهة جوز الهند',
    category: 'hot-drip',
    image: '/assets/menu/coconut-v60-hot.webp',
  },

  // 3. المشروبات الباردة
  {
    id: 'matcha-cold-vanilla',
    nameAr: 'الماتشا باردة فانيلا',
    description: 'ماتشا باردة ممزوجة بنكهة الفانيلا الناعمة',
    price: 20,
    category: 'cold-drinks',
    image: '/assets/menu/matcha-cold-vanilla.webp',
  },
  {
    id: 'cloud-matcha',
    nameAr: 'كلاود ماتشا',
    description: 'ماتشا باردة تعلوها رغوة كريمية خفيفة',
    price: 22,
    category: 'cold-drinks',
    image: '/assets/menu/cloud-matcha.webp',
    featured: true,
    badgeText: 'المشروبات الباردة',
  },
  {
    id: 'cherry-matcha',
    nameAr: 'تشيري ماتشا',
    description: 'مزيج الماتشا الباردة مع نكهة الكرز المنعشة',
    price: 22,
    category: 'cold-drinks',
    image: '/assets/menu/cherry-matcha.webp',
  },
  {
    id: 'matcha-frapp-vanilla',
    nameAr: 'ماتشا فرابتشينو فانيلا',
    price: 20,
    category: 'cold-drinks',
    image: '/assets/menu/matcha-frapp-vanilla.webp',
  },
  {
    id: 'matcha-frapp-strawberry',
    nameAr: 'ماتشا فرابتشينو فراولة',
    price: 20,
    category: 'cold-drinks',
    image: '/assets/menu/matcha-frapp-strawberry.webp',
  },
  {
    id: 'matcha-frapp-mix',
    nameAr: 'ماتشا فرابتشينو مكس فانيلا فراولة',
    price: 20,
    category: 'cold-drinks',
    image: '/assets/menu/matcha-frapp-mix.webp',
  },
  {
    id: 'cold-coffee-day',
    nameAr: 'قهوة اليوم بارد',
    category: 'cold-drinks',
    image: '/assets/menu/cold-coffee-day.webp',
  },
  {
    id: 'iced-spanish-latte',
    nameAr: 'سبانش لاتيه بارد',
    description: 'إسبريسو مزدوج مع حليب بارد محلى وقوام متوازن',
    price: 22,
    category: 'cold-drinks',
    image: '/assets/menu/iced-spanish-latte.webp',
    featured: true,
    badgeText: 'الأكثر طلبًا',
  },
  {
    id: 'iced-tea-blueberry',
    nameAr: 'آيس تي بلوبيري',
    description: 'حجم كبير',
    price: 17,
    category: 'cold-drinks',
    image: '/assets/menu/iced-tea-blueberry.webp',
  },
  {
    id: 'iced-tea-passion',
    nameAr: 'آيس تي باشن فروت',
    price: 18,
    category: 'cold-drinks',
    image: '/assets/menu/iced-tea-passion.webp',
  },
  {
    id: 'mojito-strawberry',
    nameAr: 'مهيتو ستروبيري',
    price: 18,
    category: 'cold-drinks',
    image: '/assets/menu/mojito-strawberry.webp',
  },
  {
    id: 'hibiscus',
    nameAr: 'كركديه',
    category: 'cold-drinks',
    image: '/assets/menu/hibiscus.webp',
  },
  {
    id: 'iced-latte',
    nameAr: 'لاتيه بارد',
    price: 17,
    category: 'cold-drinks',
    image: '/assets/menu/iced-latte.webp',
  },
  {
    id: 'iced-caramel-macchiato',
    nameAr: 'آيس كراميل ماكياتو',
    category: 'cold-drinks',
    image: '/assets/menu/iced-caramel-macchiato.webp',
  },

  // 4. المشروبات الحارة
  {
    id: 'hot-coffee-day',
    nameAr: 'قهوة اليوم حار',
    category: 'hot-drinks',
    image: '/assets/menu/hot-coffee-day.webp',
  },
  {
    id: 'americano',
    nameAr: 'أمريكانو',
    price: 14,
    category: 'hot-drinks',
    image: '/assets/menu/americano.webp',
  },
  {
    id: 'espresso-classic',
    nameAr: 'إسبريسو كلاسيك',
    description: 'كاكاو - مكسرات - كراميل',
    price: 15,
    category: 'hot-drinks',
    image: '/assets/menu/espresso-classic.webp',
  },
  {
    id: 'cappuccino',
    nameAr: 'كابتشينو',
    price: 16,
    category: 'hot-drinks',
    image: '/assets/menu/cappuccino.webp',
  },
  {
    id: 'hot-latte',
    nameAr: 'لاتيه حار',
    price: 17,
    category: 'hot-drinks',
    image: '/assets/menu/hot-latte.webp',
  },
  {
    id: 'freddo-classic',
    nameAr: 'فريدو كلاسيك',
    description: 'كاكاو - مكسرات - كراميل',
    price: 16,
    category: 'hot-drinks',
    image: '/assets/menu/freddo-classic.webp',
  },
  {
    id: 'freddo-passion-mango',
    nameAr: 'فريدو باشن فروت مانجو',
    price: 18,
    category: 'hot-drinks',
    image: '/assets/menu/freddo-passion-mango.webp',
  },

  // 5. شاي
  {
    id: 'american-tea',
    nameAr: 'شاي أمريكي',
    price: 5,
    category: 'tea',
    image: '/assets/menu/american-tea.webp',
  },
  {
    id: 'green-tea',
    nameAr: 'شاي أخضر',
    price: 5,
    category: 'tea',
    image: '/assets/menu/green-tea.webp',
  },
  {
    id: 'green-tea-mint',
    nameAr: 'شاي أخضر بالنعناع',
    price: 5,
    category: 'tea',
    image: '/assets/menu/green-tea-mint.webp',
  },

  // 6. الحلا
  {
    id: 'chocolate-dream',
    nameAr: 'شوكليت دريم',
    price: 25,
    category: 'desserts',
    image: '/assets/menu/chocolate-dream.webp',
  },
  {
    id: 'dolce',
    nameAr: 'دولتشي',
    price: 25,
    category: 'desserts',
    image: '/assets/menu/dolce.webp',
  },
  {
    id: 'cheese-pecan',
    nameAr: 'تشيز بيكان',
    description: 'تشيز كيك كريمي بصلصة الكراميل وجوز البيكان المحمص',
    price: 26,
    category: 'desserts',
    image: '/assets/menu/cheese-pecan.webp',
    featured: true,
    badgeText: 'الحلا',
  },
  {
    id: 'cookie-pudding',
    nameAr: 'بودينغ كوكيز',
    price: 25,
    category: 'desserts',
    image: '/assets/menu/cookie-pudding.webp',
  },
  {
    id: 'kinder-bar',
    nameAr: 'كندر بار',
    price: 14,
    category: 'desserts',
    image: '/assets/menu/kinder-bar.webp',
  },
  {
    id: 'cookie-melt',
    nameAr: 'كوكي ميلت',
    price: 19,
    category: 'desserts',
    image: '/assets/menu/cookie-melt.webp',
  },
  {
    id: 'cookies',
    nameAr: 'كوكيز',
    price: 12,
    category: 'desserts',
    image: '/assets/menu/cookies.webp',
  },
  {
    id: 'cloudy-cake',
    nameAr: 'كلاودي كيك',
    price: 25,
    category: 'desserts',
    image: '/assets/menu/cloudy-cake.webp',
  },

  // 7. حلا الفواكه
  {
    id: 'berry-trifle',
    nameAr: 'ترافيل التوت',
    price: 27,
    category: 'fruit-desserts',
    image: '/assets/menu/berry-trifle.webp',
  },

  // 8. جديد لوم لوب
  {
    id: 'hasawi-lemon-smoothie',
    nameAr: 'ليمون حساوي سموذي',
    description: 'من قسم جديد لوم لوب — منعش بالليمون الحساوي الطبيعي',
    price: 16,
    category: 'new-loom',
    image: '/assets/menu/hasawi-lemon-smoothie.webp',
  },

  // 9. لمة لوم لوب
  {
    id: 'coffee-day-box',
    nameAr: 'بوكس قهوة اليوم',
    description: 'بوكس قهوة 1.5 لتر مخصص للجمعات والرحلات',
    price: 59,
    category: 'gatherings',
    image: '/assets/menu/coffee-day-box.webp',
  },
];
