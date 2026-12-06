import ayreannaLogoImg from '../assets/images/ayreanna_logo.jpg';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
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
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'ayreanna-bijoux',
  persianName: 'اکسسوری آیریانا',
  latinName: 'Ayreanna Bijoux',
  domainTitle: 'زیورآلات و اکسسوری زنانه و دخترانه',
  slogan: 'ظرافت و درخشش، امضای استایل تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی اکسسوری آیریانا (Ayreanna Bijoux) برای ارائه گردنبند، دستبند، گوشواره، انگشتر و اکسسوری‌های شیک زنانه و دخترانه و پک‌های هدیه با تمرکز بر زیبایی، ظرافت و تکمیل استایل شخصی.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی نمایشی و نمونه هستند.',
  logoUrl: ayreannaLogoImg,
  palette: {
    primary: '#7e674d',
    primaryHover: '#68533d',
    primarySoft: 'rgba(126, 103, 77, 0.13)',
    secondary: '#5f4d3a',
    background: '#faf6f1',
    surface: '#ffffff',
    surfaceAlt: '#efe8df',
    text: '#3b3025',
    muted: '#756555',
    border: '#e2d7c9',
    dark: '#4e4033',
    darkElevated: '#5e4e3f',
  },
  searchKeywords: [
    'گردنبند مروارید',
    'گوشواره حلقه‌ای',
    'دستبند استیل',
    'انگشتر مینیمال',
    'گیره مو',
    'ست هدیه',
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
