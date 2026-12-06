export type CategoryId =
  | 'all'
  | 'necklaces'
  | 'earrings'
  | 'bracelets'
  | 'rings'
  | 'hair-gifts';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام زیورآلات و اکسسوری‌های نمونه در فروشگاه اکسسوری آیریانا',
  },
  {
    id: 'necklaces',
    title: 'گردنبند و چوکر',
    shortTitle: 'گردنبند',
    description: 'گردنبندهای دولاین مرواریدی، زنجیرهای ظریف و چوکرهای پلاک‌دار',
  },
  {
    id: 'earrings',
    title: 'گوشواره و ایرکاف',
    shortTitle: 'گوشواره',
    description: 'گوشواره‌های حلقه‌ای، آویز مروارید باروک و ایرکاف‌های نگین‌دار',
  },
  {
    id: 'bracelets',
    title: 'دستبند و پابند',
    shortTitle: 'دستبند',
    description: 'دستبندهای ماری هرینگ‌بون، زنجیر مرواریدی و پابندهای ظریف',
  },
  {
    id: 'rings',
    title: 'انگشتر و بندانگشتی',
    shortTitle: 'انگشتر',
    description: 'انگشترهای ساینت مینیمال، تک‌نگین و ست‌های قابل چیدمان',
  },
  {
    id: 'hair-gifts',
    title: 'اکسسوری مو و ست هدیه',
    shortTitle: 'هدیه و مو',
    description: 'کلیپس مرواریدی، گل‌سینه پاپیونی و جعبه‌های مخمل هدیه',
  },
];
