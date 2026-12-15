export type CategoryId =
  | 'all'
  | 'necklaces'
  | 'rings'
  | 'bracelets'
  | 'earrings'
  | 'sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه زیورآلات',
    shortTitle: 'همه',
    description: 'نمایش تمامی طلاها و زیورآلات منتخب در فروشگاه نمونه جواهری نفیس',
  },
  {
    id: 'necklaces',
    title: 'گردنبند و آویز',
    shortTitle: 'گردنبند',
    description: 'زنجیرهای ظریف، آویزهای تک‌نگین و گردنبندهای مروارید مدرن',
  },
  {
    id: 'rings',
    title: 'انگشتر و حلقه',
    shortTitle: 'انگشتر',
    description: 'انگشترهای سولیتر، حلقه‌های تمام‌نگین و طراحی‌های مینیمال',
  },
  {
    id: 'bracelets',
    title: 'دستبند و بنگل',
    shortTitle: 'دستبند',
    description: 'بنگل‌های مدرن، دستبندهای زنجیری ظریف و تک‌نگین روزمره',
  },
  {
    id: 'earrings',
    title: 'گوشواره',
    shortTitle: 'گوشواره',
    description: 'گوشواره‌های میخی، حلقه‌ای و آویزهای مروارید و برلیان',
  },
  {
    id: 'sets',
    title: 'نیم‌ست و هدیه',
    shortTitle: 'نیم‌ست',
    description: 'نیم‌ست‌های هماهنگ و پک‌های کادویی لوکس برای هدیه‌های ارزشمند',
  },
];
