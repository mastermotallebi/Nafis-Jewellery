import type { CategoryId } from './categories';

import ringSolitaireSvg from '../assets/images/jewelry_ring_solitaire.svg';
import ringBandSvg from '../assets/images/jewelry_ring_band.svg';
import necklacePendantSvg from '../assets/images/jewelry_necklace_pendant.svg';
import necklaceChainSvg from '../assets/images/jewelry_necklace_chain.svg';
import necklacePearlSvg from '../assets/images/jewelry_necklace_pearl.svg';
import braceletBangleSvg from '../assets/images/jewelry_bracelet_bangle.svg';
import braceletTennisSvg from '../assets/images/jewelry_bracelet_tennis.svg';
import earringsStudSvg from '../assets/images/jewelry_earrings_stud.svg';
import earringsHoopSvg from '../assets/images/jewelry_earrings_hoop.svg';
import setRoyalSvg from '../assets/images/jewelry_set_royal.svg';
import giftBoxSvg from '../assets/images/jewelry_gift_box.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'nafis-solitaire-ring',
    title: 'انگشتر طلا سولیتر جواهری نفیس مدل آوا',
    englishModel: 'NAFIS Ava Solitaire 18K',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'rings',
    categoryLabel: 'انگشتر و حلقه',
    image: ringSolitaireSvg,
    gallery: [ringSolitaireSvg, ringBandSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'انتخاب نفیس',
    bestSellerRank: 1,
    shortDescription:
      'انگشتر تک‌نگین ظریف با تراش کلاسیک و رکاب خوش‌فرم، مناسب استایل مجلسی و هدیه‌های ماندگار.',
    fullDescription:
      'مدل نمونه «آوا» برای نمایش انتخاب دقیق رنگ طلا و سایز انگشتر در فروشگاه جواهری نفیس طراحی شده است. رکاب ظریف و پایه چنگه‌ای این مدل جلوه‌ای درخشان و متمایز روی دست ایجاد می‌کند. تمامی وزن‌ها و قیمت‌های درج‌شده در این صفحه نمایشی هستند.',
    variants: [
      {
        id: 'ava-yellow-52',
        label: 'طلای زرد · سایز ۵۲ (نمونه)',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'سایز انگشتر (نمونه)',
        optionValue: 'سایز ۵۲ · حدود ۲.۸ گرم',
        price: 24800000,
        originalPrice: 26900000,
        stock: 4,
        image: ringSolitaireSvg,
      },
      {
        id: 'ava-yellow-54',
        label: 'طلای زرد · سایز ۵۴ (نمونه)',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'سایز انگشتر (نمونه)',
        optionValue: 'سایز ۵۴ · حدود ۳.۰ گرم',
        price: 26200000,
        originalPrice: 28400000,
        stock: 3,
        image: ringSolitaireSvg,
      },
      {
        id: 'ava-rose-54',
        label: 'رزگلد · سایز ۵۴ (نمونه)',
        colorName: 'رزگلد',
        colorHex: '#d89b88',
        optionGroupLabel: 'سایز انگشتر (نمونه)',
        optionValue: 'سایز ۵۴ · حدود ۲.۹ گرم',
        price: 25600000,
        stock: 2,
        image: ringSolitaireSvg,
      },
      {
        id: 'ava-white-56',
        label: 'طلای سفید · سایز ۵۶ (نمونه)',
        colorName: 'طلای سفید',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'سایز انگشتر (نمونه)',
        optionValue: 'سایز ۵۶ · حدود ۳.۱ گرم',
        price: 27100000,
        stock: 0,
        image: ringSolitaireSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۱۸ عیار (۷۵۰) — مشخصات نمایشی' },
      { label: 'وزن تقریبی نمونه', value: '۲.۸ تا ۳.۱ گرم بسته به سایز' },
      { label: 'نگین', value: 'تک‌نگین تراش برلیان (اطلاعات نمایشی)' },
      { label: 'رنگ‌های قابل انتخاب', value: 'طلای زرد، رزگلد و طلای سفید' },
      { label: 'بسته‌بندی و ارسال', value: 'جعبه مخملی جواهری نفیس با ارسال امن سراسری' },
    ],
    faqs: [
      {
        question: 'چگونه سایز مناسب انگشتر را برای خرید آنلاین انتخاب کنیم؟',
        answer:
          'در این پیش‌نمایش می‌توانید سایزهای نمونه ۵۲، ۵۴ و ۵۶ را امتحان کنید. در سفارش واقعی، اندازه‌گیری دور انگشت با متر پارچه‌ای یا قطر داخلی حلقه فعلی راهنمای دقیقی است.',
      },
      {
        question: 'آیا تفاوت رنگی بین طلای زرد، رزگلد و طلای سفید در قیمت اثر دارد؟',
        answer:
          'بسته به وزن نهایی و پرداخت هر نسخه، قیمت‌های نمایشی متفاوتی در گزینه‌های این صفحه در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'nafis-pendant-luma',
    title: 'گردنبند آویز ظریف جواهری نفیس مدل لوما',
    englishModel: 'NAFIS Luma Pendant',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و آویز',
    image: necklacePendantSvg,
    gallery: [necklacePendantSvg, necklaceChainSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'گردنبند ظریف روزمره با آویز قاب‌دار درخشان و زنجیر بسیار لطیف مناسب گردن‌آویز تک یا لایه‌ای.',
    fullDescription:
      'گردنبند لوما با طراحی مینیمال و قاب گرد اطراف نگین مرکزی، هم برای استفاده روزمره بانوان و هم برای هدیه‌های ظریف و ارزشمند انتخابی شیک است. مشخصات و قیمت‌ها در این نسخه به‌صورت نمونه درج شده‌اند.',
    variants: [
      {
        id: 'luma-yellow-42',
        label: 'طلای زرد · زنجیر ۴۲ سانتی‌متر',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'طول زنجیر (نمونه)',
        optionValue: '۴۲ سانتی‌متر · حدود ۱.۹ گرم',
        price: 16400000,
        originalPrice: 17900000,
        stock: 6,
        image: necklacePendantSvg,
      },
      {
        id: 'luma-rose-45',
        label: 'رزگلد · زنجیر ۴۵ سانتی‌متر',
        colorName: 'رزگلد',
        colorHex: '#d89b88',
        optionGroupLabel: 'طول زنجیر (نمونه)',
        optionValue: '۴۵ سانتی‌متر · حدود ۲.۱ گرم',
        price: 17600000,
        stock: 4,
        image: necklacePendantSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۱۸ عیار (۷۵۰) — نمایشی' },
      { label: 'طول زنجیر', value: '۴۲ یا ۴۵ سانتی‌متر با حلقه تنظیم' },
      { label: 'وزن تقریبی نمونه', value: '۱.۹ تا ۲.۱ گرم' },
      { label: 'قفل زنجیر', value: 'قفل فنری ظریف و ایمن' },
    ],
    faqs: [
      {
        question: 'طول ۴۲ سانتی‌متر روی گردن در چه ارتفاعی قرار می‌گیرد؟',
        answer:
          'طول ۴۲ سانتی‌متر به‌طور معمول روی خط استخوان ترقوه می‌نشیند و برای لایه‌بندی با زنجیرهای بلندتر ایده‌آل است.',
      },
    ],
  },
  {
    id: 'nafis-bangle-sculpt',
    title: 'بنگل طلای مدرن جواهری نفیس مدل آریا',
    englishModel: 'NAFIS Aria Sculpt Bangle',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و بنگل',
    image: braceletBangleSvg,
    gallery: [braceletBangleSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'بنگل بیضی‌شکل قفل‌دار با پرداخت آینه‌ای و جزئیات نگین‌نشان برای تکمیل استایل روز و شب.',
    fullDescription:
      'بنگل آریا با فرم بیضی متناسب با مچ دست، هنگام حرکت نمی‌چرخد و در کنار ساعت یا دستبندهای ظریف جلوه‌ای لوکس دارد. تمامی اعداد وزن، قیمت و موجودی جهت پیش‌نمایش فروشگاه هستند.',
    variants: [
      {
        id: 'aria-yellow-s1',
        label: 'طلای زرد · سایز ۱ (مچ ظریف)',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'سایز بنگل (نمونه)',
        optionValue: 'سایز ۱ (قطر ۵۶ میلی‌متر)',
        price: 44500000,
        originalPrice: 47800000,
        stock: 3,
        image: braceletBangleSvg,
      },
      {
        id: 'aria-rose-s2',
        label: 'رزگلد · سایز ۲ (استاندارد)',
        colorName: 'رزگلد',
        colorHex: '#d89b88',
        optionGroupLabel: 'سایز بنگل (نمونه)',
        optionValue: 'سایز ۲ (قطر ۶۰ میلی‌متر)',
        price: 46200000,
        stock: 2,
        image: braceletBangleSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۱۸ عیار (۷۵۰) — نمایشی' },
      { label: 'وزن تقریبی نمونه', value: '۵.۶ تا ۶.۰ گرم' },
      { label: 'نوع قفل', value: 'لولای مخفی با قفل ضامن‌دار' },
      { label: 'پرداخت سطح', value: 'آینه‌ای براق با جزئیات تراش‌خورده' },
    ],
    faqs: [
      {
        question: 'آیا بنگل آریا لولا و قفل بازشو دارد؟',
        answer:
          'بله، در این مدل نمونه از طراحی لولادار استفاده شده تا بدون فشار به مچ به‌راحتی بسته شود.',
      },
    ],
  },
  {
    id: 'nafis-pearl-drop-earrings',
    title: 'گوشواره حلقه‌ای و مروارید نفیس مدل صدف',
    englishModel: 'NAFIS Sadaf Pearl Hoop',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره',
    image: earringsHoopSvg,
    gallery: [earringsHoopSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ترکیب حلقه طلای براق با آویز مروارید سفید لطیف، سبک و راحت برای استفاده طولانی‌مدت.',
    fullDescription:
      'گوشواره مدل صدف، لطافت مروارید را با درخشش طلای مدرن همراه می‌کند و گزینه‌ای محبوب برای استایل کلاسیک و مهمانی‌های خاص است. اطلاعات کالا به‌صورت نمونه نمایشی ارائه شده است.',
    variants: [
      {
        id: 'sadaf-yellow',
        label: 'طلای زرد · حلقه متوسط',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'جلوه و وزن نمونه',
        optionValue: '۱۸ عیار · حدود ۲.۷ گرم (نمونه)',
        price: 21500000,
        originalPrice: 23400000,
        stock: 5,
        image: earringsHoopSvg,
      },
      {
        id: 'sadaf-white',
        label: 'طلای سفید · حلقه متوسط',
        colorName: 'طلای سفید',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'جلوه و وزن نمونه',
        optionValue: '۱۸ عیار · حدود ۲.۷ گرم (نمونه)',
        price: 22100000,
        stock: 3,
        image: earringsHoopSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۱۸ عیار — اطلاعات نمایشی' },
      { label: 'آویز', value: 'مروارید سفید کروی با جلای طبیعی' },
      { label: 'قفل گوشواره', value: 'قفل کلیپسی ایمن پشت گوش' },
    ],
    faqs: [
      {
        question: 'آیا آویز مروارید هنگام استفاده روزمره سنگینی ایجاد می‌کند؟',
        answer:
          'خیر، طراحی این مدل سبک در نظر گرفته شده تا در طول روز فشار زیادی به گوش وارد نکند.',
      },
    ],
  },
  {
    id: 'nafis-royal-emerald-set',
    title: 'نیم‌ست طلا و سنگ سبز نفیس مدل الماس باغ',
    englishModel: 'NAFIS Emerald Garden Set',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'sets',
    categoryLabel: 'نیم‌ست و هدیه',
    image: setRoyalSvg,
    gallery: [setRoyalSvg, giftBoxSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'هدیه لوکس',
    bestSellerRank: 5,
    shortDescription:
      'ست هماهنگ گردنبند و یک جفت گوشواره با قاب طلایی و سنگ سبز زمردین در جعبه هدیه نفیس.',
    fullDescription:
      'نیم‌ست الماس باغ ترکیبی چشم‌نواز از طلا و رنگ سبز عمیق است که برای مناسبت‌های ویژه و تهیه هدایای ارزشمند انتخاب می‌شود. قیمت و وزن این نیم‌ست در این پیش‌نمایش نمایشی است.',
    variants: [
      {
        id: 'garden-yellow',
        label: 'طلای زرد · ست گردنبند و گوشواره',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'مشخصات ست (نمونه)',
        optionValue: 'وزن کل حدود ۵.۴ گرم (نمونه)',
        price: 43900000,
        originalPrice: 47500000,
        stock: 3,
        image: setRoyalSvg,
      },
      {
        id: 'garden-white',
        label: 'طلای سفید · ست گردنبند و گوشواره',
        colorName: 'طلای سفید',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'مشخصات ست (نمونه)',
        optionValue: 'وزن کل حدود ۵.۴ گرم (نمونه)',
        price: 44800000,
        stock: 2,
        image: setRoyalSvg,
      },
    ],
    specs: [
      { label: 'اقلام ست', value: '۱ عدد گردنبند آویز + ۱ جفت گوشواره هم‌طرح' },
      { label: 'عیار نمونه', value: '۱۸ عیار (۷۵۰) — نمایشی' },
      { label: 'تراش سنگ', value: 'تراش مستطیلی (Emerald Cut) نمایشی' },
      { label: 'ارسال', value: 'بسته‌بندی هدیه اختصاصی جواهری نفیس' },
    ],
    faqs: [
      {
        question: 'آیا این نیم‌ست همراه با جعبه کادویی ارسال می‌شود؟',
        answer:
          'بله، در الگوی فروشگاه جواهری نفیس تمامی نیم‌ست‌ها در جعبه هدیه مخملی قرار می‌گیرند.',
      },
    ],
  },
  {
    id: 'nafis-herringbone-chain',
    title: 'گردنبند زنجیر ماری و مدالیون نفیس مدل وستا',
    englishModel: 'NAFIS Vesta Layered Chain',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و آویز',
    image: necklaceChainSvg,
    gallery: [necklaceChainSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'گردنبند دولایه با ترکیب زنجیر تخت درخشان و مدالیون ستاره‌ای برای استایل مدرن و مینیمال.',
    fullDescription:
      'مدل وستا با الهام از ترند لایه‌بندی طلا طراحی شده است تا بدون نیاز به خرید دو زنجیر مجزا، جلوه‌ای شیک و هماهنگ روی گردن ایجاد کند.',
    variants: [
      {
        id: 'vesta-yellow-42',
        label: 'طلای زرد · ۴۲ سانتی‌متر',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'طول زنجیر (نمونه)',
        optionValue: '۴۲ سانتی‌متر · حدود ۴.۳ گرم',
        price: 34200000,
        originalPrice: 36800000,
        stock: 4,
        image: necklaceChainSvg,
      },
      {
        id: 'vesta-yellow-46',
        label: 'طلای زرد · ۴۶ سانتی‌متر',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'طول زنجیر (نمونه)',
        optionValue: '۴۶ سانتی‌متر · حدود ۴.۸ گرم',
        price: 37900000,
        stock: 2,
        image: necklaceChainSvg,
      },
    ],
    specs: [
      { label: 'نوع زنجیر', value: 'هرینگ‌بون تخت + زنجیر مدالیون ظریف' },
      { label: 'عیار نمونه', value: '۱۸ عیار — اطلاعات نمایشی' },
      { label: 'وزن تقریبی نمونه', value: '۴.۳ تا ۴.۸ گرم' },
    ],
    faqs: [
      {
        question: 'آیا دو زنجیر این مدل به هم متصل هستند؟',
        answer:
          'بله، در این مدل نمونه هر دو ردیف به یک قفل مشترک متصل‌اند تا از گره‌خوردن جلوگیری شود.',
      },
    ],
  },
  {
    id: 'nafis-eternity-band',
    title: 'حلقه ظریف تمام‌نگین و مینیمال نفیس مدل نغمه',
    englishModel: 'NAFIS Naghmeh Eternity Band',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'rings',
    categoryLabel: 'انگشتر و حلقه',
    image: ringBandSvg,
    gallery: [ringBandSvg, ringSolitaireSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'حلقه باریک و ظریف مناسب ست شدن با انگشتر سولیتر یا استفاده روزانه به‌صورت تک و چندتایی.',
    fullDescription:
      'حلقه نغمه با ردیف نگین‌های ظریف روی لبه باریک، جلوه‌ای درخشان و لطیف دارد و در سه رنگ طلا قابل بررسی در این پیش‌نمایش است.',
    variants: [
      {
        id: 'naghmeh-yellow-52',
        label: 'طلای زرد · سایز ۵۲',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'سایز حلقه (نمونه)',
        optionValue: 'سایز ۵۲ · حدود ۱.۷ گرم',
        price: 14900000,
        originalPrice: 16200000,
        stock: 6,
        image: ringBandSvg,
      },
      {
        id: 'naghmeh-rose-54',
        label: 'رزگلد · سایز ۵۴',
        colorName: 'رزگلد',
        colorHex: '#d89b88',
        optionGroupLabel: 'سایز حلقه (نمونه)',
        optionValue: 'سایز ۵۴ · حدود ۱.۸ گرم',
        price: 15600000,
        stock: 5,
        image: ringBandSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۱۸ عیار — اطلاعات نمایشی' },
      { label: 'سبک طراحی', value: 'باریک و مناسب استک‌کردن کنار حلقه سولیتر' },
      { label: 'وزن تقریبی نمونه', value: '۱.۷ تا ۱.۸ گرم' },
    ],
    faqs: [],
  },
  {
    id: 'nafis-station-bracelet',
    title: 'دستبند زنجیری تک‌نگین جواهری نفیس مدل ستاره',
    englishModel: 'NAFIS Star Station Bracelet',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و بنگل',
    image: braceletTennisSvg,
    gallery: [braceletTennisSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'دستبند زنجیری ظریف با آویزهای دایره‌ای نگین‌نشان، انتخابی لطیف برای استفاده روزانه.',
    fullDescription:
      'دستبند مدل ستاره با فواصل منظم نگین‌ها روی زنجیر ظریف، سبکی و درخشش را هم‌زمان به مچ دست می‌آورد و گزینه‌ای عالی برای هدیه دادن به دختران جوان و بانوان است.',
    variants: [
      {
        id: 'star-bracelet-std',
        label: 'طلای زرد · طول ۱۷.۵ تا ۱۹ سانتی‌متر',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'سایز استاندارد',
        optionValue: '۱۷.۵ سانتی‌متر + زنجیر تنظیم',
        price: 13800000,
        originalPrice: 15100000,
        stock: 7,
        image: braceletTennisSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۱۸ عیار (۷۵۰) — نمایشی' },
      { label: 'وزن تقریبی نمونه', value: '۱.۶۵ گرم' },
      { label: 'طول دستبند', value: '۱۷.۵ سانتی‌متر با حلقه اضافه تا ۱۹ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'nafis-marquise-studs',
    title: 'گوشواره میخی تراش مارکیز نفیس مدل درسا',
    englishModel: 'NAFIS Dorsa Studs',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره',
    image: earringsStudSvg,
    gallery: [earringsStudSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'گوشواره میخی ظریف و درخشان با چنگه‌های طلایی و قفل پروانه‌ای راحت برای استفاده روزمره.',
    fullDescription:
      'مدل درسا یک گوشواره میخی کلاسیک و همه‌کاره است که به‌تنهایی یا در کنار پیرسینگ‌های ظریف گوش جلوه‌ای مرتب و شیک می‌سازد.',
    variants: [
      {
        id: 'dorsa-stud-std',
        label: 'طلای زرد · جفت میخی',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'مشخصات',
        optionValue: 'حدود ۱.۳ گرم (نمونه)',
        price: 11400000,
        stock: 8,
        image: earringsStudSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۱۸ عیار — اطلاعات نمایشی' },
      { label: 'وزن تقریبی نمونه', value: '۱.۳ گرم (جفت)' },
      { label: 'نوع قفل', value: 'میخی با پشتی استاندارد طلا' },
    ],
    faqs: [],
  },
  {
    id: 'nafis-pearl-bar-necklace',
    title: 'گردنبند تک‌مروارید نفیس مدل مروارید شب',
    englishModel: 'NAFIS Pearl Solitaire Necklace',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و آویز',
    image: necklacePearlSvg,
    gallery: [necklacePearlSvg],
    hasVariants: true,
    shortDescription:
      'آویز تک‌مروارید سفید با پایه استوانه‌ای طلای ۱۸ عیار روی زنجیر ظریف و مقاوم.',
    fullDescription:
      'سادگی و اصالت در گردنبند مروارید شب به اوج می‌رسد؛ ترکیب مروارید روشن با طلای گرم جلوه‌ای آرام و اشرافی به استایل می‌بخشد.',
    variants: [
      {
        id: 'pearl-neck-42',
        label: 'طلای زرد · ۴۲ سانتی‌متر',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'طول زنجیر (نمونه)',
        optionValue: '۴۲ سانتی‌متر · حدود ۱.۸ گرم',
        price: 15200000,
        stock: 5,
        image: necklacePearlSvg,
      },
      {
        id: 'pearl-neck-45',
        label: 'رزگلد · ۴۵ سانتی‌متر',
        colorName: 'رزگلد',
        colorHex: '#d89b88',
        optionGroupLabel: 'طول زنجیر (نمونه)',
        optionValue: '۴۵ سانتی‌متر · حدود ۱.۹ گرم',
        price: 15900000,
        stock: 3,
        image: necklacePearlSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۱۸ عیار — اطلاعات نمایشی' },
      { label: 'گوهر مرکزی', value: 'تک‌مروارید سفید کروی (نمایشی)' },
      { label: 'طول زنجیر', value: '۴۲ یا ۴۵ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'nafis-gift-anklet-box',
    title: 'پک هدیه پابند و آویز ظریف جواهری نفیس',
    englishModel: 'NAFIS Signature Gift Box',
    brandName: 'NAFIS JEWELRY',
    categoryId: 'sets',
    categoryLabel: 'نیم‌ست و هدیه',
    image: giftBoxSvg,
    gallery: [giftBoxSvg],
    hasVariants: false,
    shortDescription:
      'پک هدیه آماده در جعبه مخملی جواهری نفیس شامل زنجیر ظریف با آویز دایره‌ای درخشان.',
    fullDescription:
      'اگر به دنبال یک هدیه نفیس، ظریف و آماده تقدیم هستید، این پک نمونه ترکیبی از بسته‌بندی اختصاصی جواهری نفیس و زیورآلات مینیمال است.',
    variants: [
      {
        id: 'nafis-gift-std',
        label: 'طلای زرد · بسته‌بندی هدیه نفیس',
        colorName: 'طلای زرد',
        colorHex: '#d4af37',
        optionGroupLabel: 'مشخصات پک',
        optionValue: 'حدود ۱.۵ گرم · جعبه مخملی (نمونه)',
        price: 12900000,
        originalPrice: 14100000,
        stock: 9,
        image: giftBoxSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۱۸ عیار — اطلاعات نمایشی' },
      { label: 'وزن تقریبی نمونه', value: '۱.۵ گرم' },
      { label: 'بسته‌بندی', value: 'جعبه مخملی مشکی-طلایی اختصاصی جواهری نفیس' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
