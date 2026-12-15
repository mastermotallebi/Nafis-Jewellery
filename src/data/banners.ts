import type { CategoryId } from './categories';

import heroSignatureSvg from '../assets/images/hero_nafis_signature.svg';
import heroBanglesSvg from '../assets/images/hero_nafis_bangles.svg';
import heroGiftSvg from '../assets/images/hero_nafis_gift.svg';
import necklacePendantSvg from '../assets/images/jewelry_necklace_pendant.svg';
import ringSolitaireSvg from '../assets/images/jewelry_ring_solitaire.svg';
import braceletBangleSvg from '../assets/images/jewelry_bracelet_bangle.svg';
import earringsHoopSvg from '../assets/images/jewelry_earrings_hoop.svg';
import setRoyalSvg from '../assets/images/jewelry_set_royal.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    eyebrow: 'کالکشن ویژه جواهری نفیس',
    title: 'خاص بودن اتفاقی نیست',
    subtitle: 'زیورآلات ظریف، طراحی‌های مدرن و متمایز طلا و جواهر با خرید آنلاین و ارسال امن به سراسر کشور',
    ctaLabel: 'مشاهده انگشتر سولیتر',
    targetProductId: 'nafis-solitaire-ring',
    image: heroSignatureSvg,
    gradientBg: 'from-[#0d0c0b] via-[#171411] to-[#282015]',
  },
  {
    id: 'slide-bangles',
    eyebrow: 'طراحی‌های مدرن و دست‌ساز',
    title: 'درخشش طلای زرد و رزگلد',
    subtitle: 'بنگل‌ها و زنجیرهای ظریف برای تکمیل استایل روزمره بانوان و دختران خوش‌سلیقه',
    ctaLabel: 'بررسی دستبند و بنگل',
    targetCategory: 'bracelets',
    image: heroBanglesSvg,
    gradientBg: 'from-[#12100e] via-[#211b14] to-[#111114]',
  },
  {
    id: 'slide-gift',
    eyebrow: 'انتخاب هدایای نفیس و ارزشمند',
    title: 'هدیه‌ای ماندگار با ارسال امن',
    subtitle: 'نیم‌ست‌ها و پک‌های کادویی لوکس همراه با بسته‌بندی اختصاصی جواهری نفیس',
    ctaLabel: 'مشاهده نیم‌ست و هدیه',
    targetCategory: 'sets',
    image: heroGiftSvg,
    gradientBg: 'from-[#11100f] via-[#241c14] to-[#0f1f1b]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-necklaces',
    tag: 'ظرافت روزمره',
    title: 'گردنبند و آویز طلا',
    subtitle: 'تک‌نگین، مروارید و زنجیر ماری',
    categoryId: 'necklaces',
    image: necklacePendantSvg,
    surfaceGradient: 'from-[#141312] via-[#231d16] to-[#3a2c18]',
  },
  {
    id: 'quad-rings',
    tag: 'درخشش متمایز',
    title: 'انگشتر و حلقه سولیتر',
    subtitle: 'رنگ‌های زرد، رزگلد و سفید',
    categoryId: 'rings',
    image: ringSolitaireSvg,
    surfaceGradient: 'from-[#161412] via-[#28211a] to-[#42321b]',
  },
  {
    id: 'quad-bracelets',
    tag: 'استایل مدرن',
    title: 'دستبند و بنگل',
    subtitle: 'طراحی‌های ظریف و قفل ایمن',
    categoryId: 'bracelets',
    image: braceletBangleSvg,
    surfaceGradient: 'from-[#111214] via-[#1e2421] to-[#0f382e]',
  },
  {
    id: 'quad-earrings',
    tag: 'لطافت و وقار',
    title: 'گوشواره مروارید و میخی',
    subtitle: 'سبک و مناسب تمام روز',
    categoryId: 'earrings',
    image: earringsHoopSvg,
    surfaceGradient: 'from-[#181513] via-[#29201b] to-[#3c2822]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-solitaire', name: 'Solitaire Edit', subtitle: 'انگشترهای تک‌نگین کلاسیک' },
  { id: 'c-delicate', name: 'Delicate 18K', subtitle: 'زیورآلات ظریف و روزمره' },
  { id: 'c-rosecraft', name: 'Rose Craft', subtitle: 'مجموعه رزگلد مدرن' },
  { id: 'c-pearl', name: 'Pearl Atelier', subtitle: 'طراحی با مروارید سفید' },
  { id: 'c-emerald', name: 'Royal Emerald', subtitle: 'ترکیب طلا و سنگ‌های قیمتی' },
  { id: 'c-bangle', name: 'Aria Bangle', subtitle: 'بنگل‌های مدرن قفل‌دار' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-minimal', name: 'Minimal Band', subtitle: 'حلقه‌های باریک و ست' },
  { id: 'c-chain', name: 'Vesta Chain', subtitle: 'زنجیرهای تخت و لایه‌ای' },
  { id: 'c-marquise', name: 'Marquise Cut', subtitle: 'تراش‌های ظریف و درخشان' },
  { id: 'c-gift', name: 'Nafis Gift Box', subtitle: 'بسته‌بندی هدیه لوکس' },
  { id: 'c-bridal', name: 'Bridal Touch', subtitle: 'انتخاب‌های مجلسی و ویژه' },
  { id: 'c-signature', name: 'Nafis Signature', subtitle: 'خاص بودن اتفاقی نیست' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-necklaces',
    title: 'گردنبندها و آویزهای ظریف',
    subtitle: 'طراحی‌های شیک برای استفاده روزانه و تکمیل استایل',
    categoryId: 'necklaces',
    image: necklacePendantSvg,
  },
  {
    id: 'spot-sets',
    title: 'نیم‌ست‌ها و پک‌های هدیه نفیس',
    subtitle: 'انتخابی ارزشمند همراه با ارسال امن سراسری',
    categoryId: 'sets',
    image: setRoyalSvg,
  },
];
