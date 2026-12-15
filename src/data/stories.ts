import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'gem'
  | 'sparkles'
  | 'circle'
  | 'star'
  | 'gift'
  | 'heart'
  | 'crown'
  | 'shield';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-solitaire',
    title: 'سولیتر آوا',
    icon: 'gem',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'انگشتر سولیتر جواهری نفیس مدل آوا',
        caption: 'تراش درخشان و رکاب ظریف؛ خاص بودن اتفاقی نیست.',
        accentLabel: 'کالکشن سولیتر',
        targetProductId: 'nafis-solitaire-ring',
        gradientClass: 'from-[#12100e] via-[#2b2113] to-[#111114]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ طلا و سایز دقیق',
        caption: 'در صفحه محصول می‌توانید رنگ طلای زرد، رزگلد یا سفید و سایزهای نمونه را مقایسه کنید.',
        accentLabel: 'تنوع رنگ و سایز',
        targetProductId: 'nafis-solitaire-ring',
        gradientClass: 'from-[#161412] via-[#342716] to-[#111114]',
      },
    ],
  },
  {
    id: 'story-pendant',
    title: 'آویز ظریف',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-2-1',
        headline: 'گردنبند لوما برای درخشش روزمره',
        caption: 'زنجیر ظریف ۴۲ و ۴۵ سانتی‌متری با قاب دایره‌ای نگین مرکزی.',
        accentLabel: 'گردنبند و آویز',
        targetProductId: 'nafis-pendant-luma',
        gradientClass: 'from-[#141312] via-[#272017] to-[#121110]',
      },
    ],
  },
  {
    id: 'story-bangle',
    title: 'بنگل مدرن',
    icon: 'circle',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-3-1',
        headline: 'بنگل طلای آریا با طراحی بیضی',
        caption: 'پرداخت آینه‌ای و قفل لولادار ایمن برای استایل شیک روز و شب.',
        accentLabel: 'دستبند و بنگل',
        targetProductId: 'nafis-bangle-sculpt',
        gradientClass: 'from-[#111114] via-[#292015] to-[#0f1f1b]',
      },
    ],
  },
  {
    id: 'story-pearl',
    title: 'مروارید صدف',
    icon: 'star',
    slides: [
      {
        id: 'st-4-1',
        headline: 'گوشواره حلقه و مروارید مدل صدف',
        caption: 'ترکیب اصالت مروارید سفید با درخشش طلای زرد یا سفید.',
        accentLabel: 'گوشواره لوکس',
        targetProductId: 'nafis-pearl-drop-earrings',
        gradientClass: 'from-[#171412] via-[#2b231c] to-[#121110]',
      },
    ],
  },
  {
    id: 'story-set',
    title: 'نیم‌ست هدیه',
    icon: 'gift',
    badge: 'هدیه',
    slides: [
      {
        id: 'st-5-1',
        headline: 'نیم‌ست الماس باغ در جعبه مخملی',
        caption: 'انتخابی ماندگار و ارزشمند برای هدیه دادن با بسته‌بندی اختصاصی.',
        accentLabel: 'هدایای نفیس',
        targetProductId: 'nafis-royal-emerald-set',
        gradientClass: 'from-[#0f1b18] via-[#13382e] to-[#141312]',
      },
    ],
  },
  {
    id: 'story-rosegold',
    title: 'طلای رزگلد',
    icon: 'heart',
    slides: [
      {
        id: 'st-6-1',
        headline: 'لطافت رزگلد در حلقه‌های تمام‌نگین',
        caption: 'حلقه نغمه با درخشش گرم رزگلد برای استایل مدرن و دخترانه.',
        accentLabel: 'طراحی رزگلد',
        targetProductId: 'nafis-eternity-band',
        gradientClass: 'from-[#1b1413] via-[#36221e] to-[#121110]',
      },
    ],
  },
  {
    id: 'story-layered',
    title: 'زنجیر لایه‌ای',
    icon: 'crown',
    slides: [
      {
        id: 'st-7-1',
        headline: 'گردنبند دولایه وستا',
        caption: 'ترکیب زنجیر ماری تخت و مدالیون ظریف بدون گره‌خوردن.',
        accentLabel: 'ترند مدرن',
        targetProductId: 'nafis-herringbone-chain',
        gradientClass: 'from-[#131210] via-[#2c2214] to-[#111114]',
      },
    ],
  },
  {
    id: 'story-shipping',
    title: 'ارسال امن',
    icon: 'shield',
    slides: [
      {
        id: 'st-8-1',
        headline: 'خرید آنلاین طلا با ارسال امن سراسری',
        caption: 'بسته‌بندی اختصاصی جواهری نفیس و ارسال مطمئن به سراسر کشور.',
        accentLabel: 'مزیت جواهری نفیس',
        targetProductId: 'nafis-gift-anklet-box',
        gradientClass: 'from-[#121214] via-[#241e16] to-[#111114]',
      },
    ],
  },
];
