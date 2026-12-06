import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'gem'
  | 'sparkles'
  | 'crown'
  | 'heart'
  | 'gift'
  | 'sun'
  | 'star'
  | 'circle';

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
    id: 'story-pransa',
    title: 'گردنبند مروارید',
    icon: 'gem',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'گردنبند دولاین پرنسا با آویز مروارید',
        caption: 'ترکیب دو ردیف زنجیر ظریف برای جلوه بیشتر روی یقه‌های باز و استایل‌های مینیمال.',
        accentLabel: 'معرفی کالکشن',
        targetProductId: 'ayreanna-pearl-necklace',
        gradientClass: 'from-[#4e4033] via-[#735d47] to-[#4e4033]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ شامپاینی، رزگلد و سایز زنجیر',
        caption: 'در صفحه محصول می‌توانید رنگ و طول زنجیر دلخواه خود را با نمایش موجودی نمونه انتخاب کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'ayreanna-pearl-necklace',
        gradientClass: 'from-[#564637] via-[#7e674d] to-[#4e4033]',
      },
    ],
  },
  {
    id: 'story-earrings',
    title: 'گوشواره باروک',
    icon: 'sparkles',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-2-1',
        headline: 'درخشش طبیعی مروارید باروک',
        caption: 'حلقه بافت‌دار طلایی همراه با قفل چفتی راحت در دو قطر ۲۰ و ۲۸ میلی‌متر.',
        accentLabel: 'کالکشن گوشواره',
        targetProductId: 'ayreanna-baroque-earrings',
        gradientClass: 'from-[#4e4033] via-[#6f5a46] to-[#46392d]',
      },
    ],
  },
  {
    id: 'story-bracelets',
    title: 'ست دستبند',
    icon: 'crown',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ست دستبند ماری و زنجیر مرواریدی',
        caption: 'هر دو دستبند را با هم برای استایل لایه‌ای یا به‌صورت تکی کنار ساعت مچی ببندید.',
        accentLabel: 'استایل مچ دست',
        targetProductId: 'ayreanna-herringbone-bracelet',
        gradientClass: 'from-[#524335] via-[#77614b] to-[#4e4033]',
      },
    ],
  },
  {
    id: 'story-rings',
    title: 'انگشتر ساینت',
    icon: 'heart',
    badge: 'ترند',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست دوعددی ساینت مات و تک‌نگین',
        caption: 'قابل انتخاب در سایزهای ۶، ۷ و ۸ با پرداخت برس‌خورده مینیمال.',
        accentLabel: 'کالکشن انگشتر',
        targetProductId: 'ayreanna-signet-ring-set',
        gradientClass: 'from-[#4b3e31] via-[#6e5945] to-[#4b3e31]',
      },
    ],
  },
  {
    id: 'story-giftbox',
    title: 'پک هدیه',
    icon: 'gift',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-5-1',
        headline: 'جعبه مخمل شامپاینی با کلیپس مرواریدی',
        caption: 'بسته‌بندی‌شده با روبان ساتن؛ انتخابی شیک و آماده برای هدیه‌های خاص و تولد.',
        accentLabel: 'هدیه آیریانا',
        targetProductId: 'ayreanna-velvet-giftbox',
        gradientClass: 'from-[#554536] via-[#836b53] to-[#4e4033]',
      },
    ],
  },
  {
    id: 'story-anklet',
    title: 'پابند ظریف',
    icon: 'sun',
    slides: [
      {
        id: 'st-6-1',
        headline: 'پابند زنجیری با سه مروارید کلاسیک',
        caption: 'طول تنظیم‌پذیر ۲۲ تا ۲۶ سانتی‌متر در دو رنگ طلایی و نقره‌ای.',
        accentLabel: 'استایل تابستانی',
        targetProductId: 'ayreanna-pearl-anklet',
        gradientClass: 'from-[#4e4033] via-[#745e48] to-[#473a2e]',
      },
    ],
  },
  {
    id: 'story-choker',
    title: 'چوکر ستاره',
    icon: 'star',
    slides: [
      {
        id: 'st-7-1',
        headline: 'چوکر زنجیری مدل اتوال با پلاک سکه',
        caption: 'لایه اول ایده‌آل برای ترکیب‌کردن با گردنبندهای بلندتر در استایل روزانه.',
        accentLabel: 'ترکیب گردنبند',
        targetProductId: 'ayreanna-coin-choker',
        gradientClass: 'from-[#534436] via-[#79634c] to-[#4e4033]',
      },
    ],
  },
  {
    id: 'story-earcuff',
    title: 'ایرکاف',
    icon: 'circle',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ایرکاف نگین‌دار بدون نیاز به سوراخ گوش',
        caption: 'قرارگیری راحت روی لبه گوش همراه با درخشش ظریف میکرو زیرکونیا.',
        accentLabel: 'اکسسوری ترند',
        targetProductId: 'ayreanna-crystal-earcuff',
        gradientClass: 'from-[#4b3e31] via-[#6d5844] to-[#46392d]',
      },
    ],
  },
];
