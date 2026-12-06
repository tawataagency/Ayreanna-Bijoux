import type { CategoryId } from './categories';

import heroJewelryImg from '../assets/images/hero_ayreanna_jewelry_1796562182757.jpg';
import necklacePearlImg from '../assets/images/jewelry_necklace_pearl_1796562183627.jpg';
import earringsHoopImg from '../assets/images/jewelry_earrings_hoop_1796562183462.jpg';
import braceletChainImg from '../assets/images/jewelry_bracelet_chain_1796562182933.jpg';
import ringStackImg from '../assets/images/jewelry_ring_stack_1796562183252.jpg';
import hairGiftsetImg from '../assets/images/jewelry_hair_giftset_1796562184145.jpg';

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

export interface StyleHighlightItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    eyebrow: 'کالکشن جدید اکسسوری آیریانا',
    title: 'ظرافت طلایی در کنار درخشش مروارید',
    subtitle:
      'گردنبندهای دولاین، گوشواره‌های باروک و انگشترهای مینیمال برای درخشش استایل روزمره و مهمانی — ظرافت و درخشش، امضای استایل تو',
    ctaLabel: 'مشاهده گردنبند پرنسا',
    targetProductId: 'ayreanna-pearl-necklace',
    image: heroJewelryImg,
    gradientBg: 'from-[#4e4033] via-[#675544] to-[#877159]',
  },
  {
    id: 'slide-earrings',
    eyebrow: 'انتخاب محبوب بانوان',
    title: 'گوشواره‌های حلقه‌ای و مروارید باروک',
    subtitle:
      'طراحی سبک و خوش‌فرم در دو سایز متفاوت برای ست‌کردن با یقه باز، شومیز و استایل‌های پاییزی و بهاری',
    ctaLabel: 'بررسی گوشواره باروک',
    targetProductId: 'ayreanna-baroque-earrings',
    image: earringsHoopImg,
    gradientBg: 'from-[#4e4033] via-[#6f5b47] to-[#5a4939]',
  },
  {
    id: 'slide-gifts',
    eyebrow: 'ایده هدیه شیک و متفاوت',
    title: 'پک‌های مخمل شامپاینی و اکسسوری مو',
    subtitle:
      'جعبه جواهرات مخملی با روبان ساتن همراه کلیپس مرواریدی؛ هدیه‌ای آماده تقدیم برای تولد و مناسبت‌های خاص',
    ctaLabel: 'مشاهده ست‌های هدیه',
    targetCategory: 'hair-gifts',
    image: hairGiftsetImg,
    gradientBg: 'from-[#4a3c2f] via-[#76604b] to-[#564536]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-necklaces',
    tag: 'چیدمان لایه‌ای',
    title: 'گردنبند و چوکرهای ظریف',
    subtitle: 'مدل‌های مرواریدی و مدالیون',
    categoryId: 'necklaces',
    image: necklacePearlImg,
    surfaceGradient: 'from-[#564637] via-[#705b47] to-[#8e765d]',
  },
  {
    id: 'quad-earrings',
    tag: 'جزئیات درخشان',
    title: 'گوشواره و ایرکاف',
    subtitle: 'حلقه‌ای، باروک و بدون پیرسینگ',
    categoryId: 'earrings',
    image: earringsHoopImg,
    surfaceGradient: 'from-[#4e4033] via-[#685442] to-[#846d56]',
  },
  {
    id: 'quad-bracelets',
    tag: 'مچ و قوزک پا',
    title: 'دستبند و پابند استیل',
    subtitle: 'بافت هرینگ‌بون و مروارید',
    categoryId: 'bracelets',
    image: braceletChainImg,
    surfaceGradient: 'from-[#5b4a3a] via-[#75604c] to-[#917860]',
  },
  {
    id: 'quad-rings',
    tag: 'استایل دست',
    title: 'انگشترهای ساینت و تک‌نگین',
    subtitle: 'مناسب ست‌کردن چندتایی',
    categoryId: 'rings',
    image: ringStackImg,
    surfaceGradient: 'from-[#4c3e31] via-[#655240] to-[#7e674d]',
  },
];

export const STYLE_HIGHLIGHTS_ROW_1: StyleHighlightItem[] = [
  { id: 'c-pearl', name: 'Pearl Line', subtitle: 'مروارید پرورشی و باروک' },
  { id: 'c-layer', name: 'Layered Gold', subtitle: 'گردنبندهای چندردیفه' },
  { id: 'c-minimal', name: 'Daily Minimal', subtitle: 'طراحی ظریف روزمره' },
  { id: 'c-signet', name: 'Signet Edit', subtitle: 'انگشترهای ساینت و تک‌نگین' },
  { id: 'c-velvet', name: 'Velvet Gift', subtitle: 'پک‌های مخمل شامپاینی' },
  { id: 'c-baroque', name: 'Baroque Drop', subtitle: 'گوشواره‌های آویزدار' },
];

export const STYLE_HIGHLIGHTS_ROW_2: StyleHighlightItem[] = [
  { id: 'c-herring', name: 'Herringbone', subtitle: 'زنجیرهای ماری و کارتیه' },
  { id: 'c-earcuff', name: 'No-Pierce Cuff', subtitle: 'ایرکاف بدون نیاز به سوراخ' },
  { id: 'c-hair', name: 'Hair Atelier', subtitle: 'کلیپس مرواریدی و پاپیون' },
  { id: 'c-anklet', name: 'Summer Anklet', subtitle: 'پابندهای زنجیری ظریف' },
  { id: 'c-champagne', name: 'Champagne Tone', subtitle: 'رنگ‌بندی طلایی و رزگلد' },
  { id: 'c-bijoux', name: 'Ayreanna Bijoux', subtitle: 'اکسسوری خاص زنانه و دخترانه' },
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
    title: 'گردنبندهای دولاین و چوکرهای مدرن',
    subtitle: 'تنوع رنگ شامپاینی، رزگلد و نقره‌ای برای استایل لایه‌ای',
    categoryId: 'necklaces',
    image: necklacePearlImg,
  },
  {
    id: 'spot-gifts',
    title: 'اکسسوری مو و پک‌های آماده هدیه',
    subtitle: 'کلیپس مرواریدی، گل‌سینه پاپیونی و جعبه مخمل با روبان ساتن',
    categoryId: 'hair-gifts',
    image: hairGiftsetImg,
  },
];
