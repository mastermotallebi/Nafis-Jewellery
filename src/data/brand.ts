export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  goldAccent: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const NAFIS_LOGO_URL = `${import.meta.env.BASE_URL}assets/aistudio/939489335_17904483051609074_3325088535851111894_n_54c5b539.jpg`;

export const BRAND: BrandConfig = {
  id: 'nafis-jewelry',
  persianName: 'جواهری نفیس',
  latinName: 'NAFIS JEWELRY',
  domainTitle: 'طلا، جواهرات و زیورآلات ظریف و لوکس',
  slogan: 'خاص بودن اتفاقی نیست',
  description:
    'فروشگاه اینترنتی جواهری نفیس با تمرکز بر عرضه انواع طلا و جواهرات ظریف، شیک و مدرن برای بانوان و علاقه‌مندان به زیورآلات خاص، همراه با امکان خرید آنلاین و ارسال امن به سراسر کشور.',
  previewNotice: 'پیش‌نمایش طراحی جواهری نفیس؛ محصولات، قیمت‌ها، وزن‌ها و مشخصات نمونه هستند.',
  logoUrl: NAFIS_LOGO_URL,
  palette: {
    primary: '#946b22',
    primaryHover: '#7a5618',
    primarySoft: 'rgba(148, 107, 34, 0.11)',
    goldAccent: '#d4b06a',
    secondary: '#0f5c4d',
    background: '#faf8f4',
    surface: '#ffffff',
    surfaceAlt: '#f3efe7',
    text: '#181512',
    muted: '#686056',
    border: '#e6dfd3',
    dark: '#111114',
    darkElevated: '#1c1b20',
  },
  searchKeywords: [
    'انگشتر سولیتر',
    'گردنبند ظریف',
    'بنگل طلا',
    'گوشواره مروارید',
    'نیم‌ست هدیه',
    'رزگلد',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-gold-accent', palette.goldAccent);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
