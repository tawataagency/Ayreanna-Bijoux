import type { CategoryId } from './categories';

import heroJewelryImg from '../assets/images/hero_ayreanna_jewelry_1796562182757.jpg';
import necklacePearlImg from '../assets/images/jewelry_necklace_pearl_1796562183627.jpg';
import earringsHoopImg from '../assets/images/jewelry_earrings_hoop_1796562183462.jpg';
import braceletChainImg from '../assets/images/jewelry_bracelet_chain_1796562182933.jpg';
import ringStackImg from '../assets/images/jewelry_ring_stack_1796562183252.jpg';
import hairGiftsetImg from '../assets/images/jewelry_hair_giftset_1796562184145.jpg';
import ankletPearlSvg from '../assets/images/jewelry_anklet_pearl.svg';
import chokerCoinSvg from '../assets/images/jewelry_choker_coin.svg';
import earcuffCrystalSvg from '../assets/images/jewelry_earcuff_crystal.svg';
import broochBowSvg from '../assets/images/jewelry_brooch_bow.svg';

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
    id: 'ayreanna-pearl-necklace',
    title: 'گردنبند دولاین مرواریدی آیریانا مدل پرنسا',
    englishModel: 'Ayreanna Pransa Pearl Necklace',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و چوکر',
    image: necklacePearlImg,
    gallery: [necklacePearlImg, heroJewelryImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'گردنبند دولاین ظریف با آویز مروارید پرورشی و زنجیر استیل ضدحساسیت برای استایل روزمره و مجلسی.',
    fullDescription:
      'این مدل نمونه برای نمایش انتخاب رنگ آبکاری و طول زنجیر در فروشگاه اکسسوری آیریانا طراحی شده است. ترکیب دو ردیف زنجیر ظریف با آویز مرواریدی درخشان، جلوه‌ای شیک روی یقه باز و پیراهن‌های مینیمال ایجاد می‌کند.',
    variants: [
      {
        id: 'pransa-gold-40',
        label: 'طلایی شامپاینی · ۴۰+۵ سانتی‌متر',
        colorName: 'طلایی شامپاینی',
        colorHex: '#c69a58',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '40 + 5 cm',
        price: 685000,
        originalPrice: 790000,
        stock: 9,
        image: necklacePearlImg,
      },
      {
        id: 'pransa-rosegold-45',
        label: 'رزگلد ملایم · ۴۵+۵ سانتی‌متر',
        colorName: 'رزگلد ملایم',
        colorHex: '#c98d7d',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '45 + 5 cm',
        price: 720000,
        originalPrice: 790000,
        stock: 5,
        image: necklacePearlImg,
      },
      {
        id: 'pransa-silver-45',
        label: 'نقره‌ای روشن · ۴۵+۵ سانتی‌متر',
        colorName: 'نقره‌ای روشن',
        colorHex: '#b8bec7',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '45 + 5 cm',
        price: 660000,
        stock: 0,
        image: necklacePearlImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'استیل ۳۱۶ با آبکاری ظریف رنگ طلایی یا نقره‌ای' },
      { label: 'نگین و آویز', value: 'مروارید صدفی گرد با سرپلاک نگین‌دار ظریف' },
      { label: 'نوع قفل', value: 'قفل خرچنگی همراه با ۵ سانتی‌متر زنجیر تنظیم سایز' },
      { label: 'سبک استفاده', value: 'مناسب استایل روزمره، قرارهای دوستانه و مهمانی‌های عصر' },
      { label: 'نکته نگهداری', value: 'دور از تماس مستقیم عطر، ادکلن و مواد شوینده نگهداری شود' },
    ],
    faqs: [
      {
        question: 'آیا طول زنجیر این گردنبند قابل تنظیم است؟',
        answer: 'بله، در انتهای زنجیر ۵ سانتی‌متر زنجیر اضافه برای تنظیم ارتفاع روی گردن در نظر گرفته شده است.',
      },
      {
        question: 'آیا رنگ آبکاری در مشخصات این صفحه قطعی است؟',
        answer: 'اطلاعات و موجودی نمایش‌داده‌شده در این صفحه به‌صورت نمونه برای پیش‌نمایش فروشگاه تنظیم شده‌اند.',
      },
    ],
  },
  {
    id: 'ayreanna-baroque-earrings',
    title: 'گوشواره حلقه‌ای آیریانا با آویز مروارید باروک',
    englishModel: 'Ayreanna Baroque Hoop Earrings',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره و ایرکاف',
    image: earringsHoopImg,
    gallery: [earringsHoopImg, heroJewelryImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'گوشواره حلقه‌ای بافت‌دار با آویز مروارید نامنظم باروک؛ سبک، خوش‌فرم و قابل ست‌کردن با گردنبند مرواریدی.',
    fullDescription:
      'گوشواره حلقه‌ای مدل باروک ترکیبی از بافت دست‌ساز حلقه طلایی و درخشش ملایم مروارید است. قفل چفتی ایمن و وزن متعادل آن باعث می‌شود در استفاده چندساعته احساس سنگینی روی لاله گوش نداشته باشید.',
    variants: [
      {
        id: 'baroque-gold-20',
        label: 'طلایی بافت‌دار · قطر ۲۰ میلی‌متر',
        colorName: 'طلایی بافت‌دار',
        colorHex: '#cfa157',
        optionGroupLabel: 'قطر حلقه',
        optionValue: '20 mm',
        price: 540000,
        originalPrice: 630000,
        stock: 12,
        image: earringsHoopImg,
      },
      {
        id: 'baroque-champagne-28',
        label: 'شامپاینی مات · قطر ۲۸ میلی‌متر',
        colorName: 'شامپاینی مات',
        colorHex: '#b38d5d',
        optionGroupLabel: 'قطر حلقه',
        optionValue: '28 mm',
        price: 595000,
        stock: 6,
        image: earringsHoopImg,
      },
    ],
    specs: [
      { label: 'قطر حلقه', value: 'قابل انتخاب در دو اندازه ۲۰ و ۲۸ میلی‌متر' },
      { label: 'نوع آویز', value: 'مروارید باروک صدفی با حلقه اتصال ظریف' },
      { label: 'قفل گوشواره', value: 'قفل لولایی چفتی بدون نیاز به پشت‌گوشی جداگانه' },
      { label: 'وزن تقریبی', value: 'حدود ۶ گرم برای یک جفت (سبک و راحت)' },
    ],
    faqs: [
      {
        question: 'آیا آویز مروارید از حلقه جدا می‌شود؟',
        answer: 'در طراحی نمونه این مدل، آویز مروارید به‌صورت آزاد روی حلقه قرار گرفته و جلوه‌ای متحرک دارد.',
      },
    ],
  },
  {
    id: 'ayreanna-herringbone-bracelet',
    title: 'ست دستبند ماری هرینگ‌بون و زنجیر مروارید آیریانا',
    englishModel: 'Ayreanna Herringbone & Pearl Duo',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و پابند',
    image: braceletChainImg,
    gallery: [braceletChainImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ست دوعددی شامل دستبند ماری براق هرینگ‌بون و دستبند زنجیری ظریف مرواریددار؛ قابل استفاده تکی یا لایه‌ای.',
    fullDescription:
      'ست دستبند دوعددی آیریانا برای علاقه‌مندان به استایل‌های لایه‌ای روی مچ دست طراحی شده است. بافت صاف هرینگ‌بون نور را به‌زیبایی بازتاب می‌دهد و در کنار دستبند مرواریددار، تعادلی دلنشین میان سادگی و ظرافت می‌سازد.',
    variants: [
      {
        id: 'hb-gold-16',
        label: 'طلایی براق · سایز ۱۶+۳ سانتی‌متر',
        colorName: 'طلایی براق',
        colorHex: '#d4ab60',
        optionGroupLabel: 'اندازه مچ',
        optionValue: '16 + 3 cm (Standard)',
        price: 620000,
        originalPrice: 710000,
        stock: 11,
        image: braceletChainImg,
      },
      {
        id: 'hb-silver-18',
        label: 'نقره‌ای استیل · سایز ۱۸+۳ سانتی‌متر',
        colorName: 'نقره‌ای استیل',
        colorHex: '#a9b1bc',
        optionGroupLabel: 'اندازه مچ',
        optionValue: '18 + 3 cm (Relaxed)',
        price: 590000,
        stock: 4,
        image: braceletChainImg,
      },
    ],
    specs: [
      { label: 'تعداد در ست', value: '۲ عدد دستبند مجزا (هرینگ‌بون + زنجیر مرواریدی)' },
      { label: 'جنس نمونه', value: 'استیل ضدحساسیت با پرداخت آینه‌ای' },
      { label: 'زنجیر افزایش سایز', value: '۳ سانتی‌متر زنجیر تنظیم‌پذیر در هر دستبند' },
      { label: 'نکته نگهداری', value: 'دستبند ماری را به‌صورت صاف در جعبه قرار دهید تا خم نشود' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان هر دو دستبند را جداگانه هم استفاده کرد؟',
        answer: 'بله، هر دو دستبند دارای قفل مجزا هستند و هم به‌صورت تکی و هم در کنار ساعت قابل استفاده‌اند.',
      },
    ],
  },
  {
    id: 'ayreanna-signet-ring-set',
    title: 'ست انگشتر ساینت مینیمال و تک‌نگین زیرکونیا',
    englishModel: 'Ayreanna Signet & Solitaire Ring Set',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'rings',
    categoryLabel: 'انگشتر و بندانگشتی',
    image: ringStackImg,
    gallery: [ringStackImg, heroJewelryImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'دو انگشتر هم‌ست شامل ساینت بیضی مات و حلقه ظریف تک‌نگین شفاف برای چیدمان چندتایی روی انگشتان.',
    fullDescription:
      'این ست دوعددی یکی از محبوب‌ترین ترکیب‌های مینیمال برای استایل دست است. سطح برس‌خورده انگشتر ساینت در کنار درخشش ریز تک‌نگین، ظاهری مرتب و مدرن برای استفاده روزانه یا هدیه‌دادن فراهم می‌کند.',
    variants: [
      {
        id: 'ring-gold-6',
        label: 'طلایی برس‌خورده · سایز ۶',
        colorName: 'طلایی برس‌خورده',
        colorHex: '#c89b54',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'Size 6 (16.5 mm)',
        price: 495000,
        originalPrice: 580000,
        stock: 8,
        image: ringStackImg,
      },
      {
        id: 'ring-gold-7',
        label: 'طلایی برس‌خورده · سایز ۷',
        colorName: 'طلایی برس‌خورده',
        colorHex: '#c89b54',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'Size 7 (17.3 mm)',
        price: 495000,
        originalPrice: 580000,
        stock: 10,
        image: ringStackImg,
      },
      {
        id: 'ring-rosegold-8',
        label: 'رزگلد · سایز ۸',
        colorName: 'رزگلد',
        colorHex: '#c48675',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'Size 8 (18.1 mm)',
        price: 515000,
        stock: 0,
        image: ringStackImg,
      },
    ],
    specs: [
      { label: 'تعداد در بسته', value: '۲ عدد انگشتر (ساینت بیضی + حلقه تک‌نگین)' },
      { label: 'نوع نگین', value: 'زیرکونیای شفاف برش‌خورده با چنگه ظریف' },
      { label: 'پرداخت سطح', value: 'مات برس‌خورده و براق ترکیبی' },
      { label: 'راهنمای سایز', value: 'سایز ۶ معادل قطر داخلی ۱۶.۵ میلی‌متر و سایز ۷ معادل ۱۷.۳ میلی‌متر' },
    ],
    faqs: [
      {
        question: 'چطور سایز مناسب انگشتر را انتخاب کنم؟',
        answer: 'قطر داخلی یک انگشتر اندازه خود را با خط‌کش میلی‌متری اندازه بگیرید و با راهنمای سایز داخل مشخصات مطابقت دهید.',
      },
    ],
  },
  {
    id: 'ayreanna-velvet-giftbox',
    title: 'پک هدیه مخمل شامپاینی و کلیپس مو مرواریدی آیریانا',
    englishModel: 'Ayreanna Velvet Gift Box & Hair Claw',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'hair-gifts',
    categoryLabel: 'اکسسوری مو و ست هدیه',
    image: hairGiftsetImg,
    gallery: [hairGiftsetImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پک هدیه',
    bestSellerRank: 5,
    shortDescription:
      'جعبه جواهرات مخملی با روبان ساتن همراه کلیپس فلزی مرواریدکاری‌شده؛ گزینه‌ای آماده و شیک برای هدیه.',
    fullDescription:
      'اگر به دنبال یک هدیه ظریف و آماده تقدیم هستید، این پک شامل جعبه مخملی جیرمانند با ردیف‌بندی داخلی نگهداری زیورآلات و یک کلیپس موی فلزی مزین به ردیف مرواریدهای یکدست است.',
    variants: [
      {
        id: 'gift-champagne-full',
        label: 'کرم شامپاینی · پک کامل با کارت هدیه',
        colorName: 'کرم شامپاینی',
        colorHex: '#d9c5ae',
        optionGroupLabel: 'نوع پک',
        optionValue: 'جعبه مخمل + کلیپس + کارت هدیه',
        price: 780000,
        originalPrice: 890000,
        stock: 7,
        image: hairGiftsetImg,
      },
      {
        id: 'gift-taupe-std',
        label: 'بژ نسکافه‌ای · پک استاندارد',
        colorName: 'بژ نسکافه‌ای',
        colorHex: '#a98e73',
        optionGroupLabel: 'نوع پک',
        optionValue: 'جعبه مخمل + کلیپس مو',
        price: 690000,
        stock: 13,
        image: hairGiftsetImg,
      },
    ],
    specs: [
      { label: 'ابعاد جعبه', value: '۱۰ × ۱۰ × ۵ سانتی‌متر با روکش مخمل نرم' },
      { label: 'طول کلیپس مو', value: '۱۱ سانتی‌متر مناسب موهای متوسط تا پرحجم' },
      { label: 'تزئینات', value: 'بدنه فلزی طلایی با ردیف مرواریدهای چفت‌شده' },
      { label: 'بسته‌بندی', value: 'همراه با روبان ساتن هماهنگ با رنگ جعبه' },
    ],
    faqs: [
      {
        question: 'آیا جعبه مخمل برای نگهداری زیورآلات دیگر هم مناسب است؟',
        answer: 'بله، بخش داخلی جعبه دارای شیار انگشتر و محفظه نگهداری گردنبند و گوشواره است.',
      },
    ],
  },
  {
    id: 'ayreanna-pearl-anklet',
    title: 'پابند زنجیری ظریف آیریانا با سه مروارید کلاسیک',
    englishModel: 'Ayreanna Trio Pearl Anklet',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و پابند',
    image: ankletPearlSvg,
    gallery: [ankletPearlSvg, braceletChainImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'پابند سبک با زنجیر حلقه‌ای ظریف و سه مروارید متقارن، مناسب استایل بهار و تابستان و صندل‌های مینیمال.',
    fullDescription:
      'پابند تریو مروارید با طراحی ساده و متعادل، مچ پا را ظریف‌تر نشان می‌دهد و به‌لطف زنجیر تنظیم سایز در انتهای قفل، به‌راحتی با اندازه‌های مختلف هماهنگ می‌شود.',
    variants: [
      {
        id: 'anklet-gold-22',
        label: 'طلایی · ۲۲+۴ سانتی‌متر',
        colorName: 'طلایی',
        colorHex: '#c99b55',
        optionGroupLabel: 'طول پابند',
        optionValue: '22 + 4 cm',
        price: 365000,
        originalPrice: 420000,
        stock: 14,
        image: ankletPearlSvg,
      },
      {
        id: 'anklet-silver-22',
        label: 'نقره‌ای · ۲۲+۴ سانتی‌متر',
        colorName: 'نقره‌ای',
        colorHex: '#aeb5bf',
        optionGroupLabel: 'طول پابند',
        optionValue: '22 + 4 cm',
        price: 350000,
        stock: 9,
        image: ankletPearlSvg,
      },
    ],
    specs: [
      { label: 'طول استاندارد', value: '۲۲ سانتی‌متر + ۴ سانتی‌متر زنجیر افزایش سایز' },
      { label: 'جنس نمونه', value: 'استیل سبک با قفل ظریف' },
      { label: 'کاربرد', value: 'مناسب استایل روزمره و سفر' },
    ],
    faqs: [
      {
        question: 'آیا پابند برای مچ پای پهن‌تر هم اندازه می‌شود؟',
        answer: 'بله، زنجیر ۴ سانتی‌متری انتهای پابند امکان تنظیم طول تا ۲۶ سانتی‌متر را می‌دهد.',
      },
    ],
  },
  {
    id: 'ayreanna-coin-choker',
    title: 'چوکر زنجیری و پلاک سکه ستاره‌ای مدل اتوال',
    englishModel: 'Ayreanna Étoile Medallion Choker',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و چوکر',
    image: chokerCoinSvg,
    gallery: [chokerCoinSvg, necklacePearlImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'چوکر نزدیک به گردن با پلاک سکه حکاکی‌شده و نقش ستاره چهارپر؛ ایده‌آل برای ترکیب با گردنبندهای بلندتر.',
    fullDescription:
      'چوکر مدل اتوال به‌عنوان لایه اول در چیدمان گردنبندها کاربرد دارد و پلاک سکه حکاکی‌شده آن نقطه‌ای کانونی و مدرن روی ترقوه ایجاد می‌کند.',
    variants: [
      {
        id: 'choker-antique-35',
        label: 'طلایی آنتیک · ۳۵+۶ سانتی‌متر',
        colorName: 'طلایی آنتیک',
        colorHex: '#b3864b',
        optionGroupLabel: 'طول چوکر',
        optionValue: '35 + 6 cm',
        price: 480000,
        originalPrice: 550000,
        stock: 15,
        image: chokerCoinSvg,
      },
      {
        id: 'choker-rosegold-35',
        label: 'رزگلد · ۳۵+۶ سانتی‌متر',
        colorName: 'رزگلد',
        colorHex: '#c68978',
        optionGroupLabel: 'طول چوکر',
        optionValue: '35 + 6 cm',
        price: 495000,
        stock: 7,
        image: chokerCoinSvg,
      },
    ],
    specs: [
      { label: 'قطر پلاک', value: '۱۵ میلی‌متر با نقش ستاره برجسته' },
      { label: 'طول زنجیر', value: '۳۵ سانتی‌متر به همراه ۶ سانتی‌متر زنجیر تنظیم' },
      { label: 'ست پیشنهادی', value: 'قابل ست‌شدن با گردنبند دولاین پرنسا' },
    ],
    faqs: [],
  },
  {
    id: 'ayreanna-crystal-earcuff',
    title: 'جفت ایرکاف نگین‌دار آیریانا بدون نیاز به سوراخ گوش',
    englishModel: 'Ayreanna Crystal Earcuff Pair',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره و ایرکاف',
    image: earcuffCrystalSvg,
    gallery: [earcuffCrystalSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ایركاف دولاین ظریف مزین به نگین‌های ریز شفاف که بدون نیاز به پیرسینگ روی غضروف گوش قرار می‌گیرد.',
    fullDescription:
      'اگر دوست دارید جلوه چند گوشواره هم‌زمان را بدون سوراخ‌کردن بخش بالایی گوش تجربه کنید، جفت ایرکاف نگین‌دار آیریانا به‌نرمی روی لبه گوش قفل می‌شود و درخشش ملایمی ایجاد می‌کند.',
    variants: [
      {
        id: 'earcuff-gold-std',
        label: 'طلایی نگین‌دار · بدون پیرسینگ',
        colorName: 'طلایی نگین‌دار',
        colorHex: '#c99c57',
        optionGroupLabel: 'مدل نصب',
        optionValue: 'کلیپسی روی غضروف گوش',
        price: 320000,
        stock: 18,
        image: earcuffCrystalSvg,
      },
    ],
    specs: [
      { label: 'تعداد در بسته', value: 'یک جفت (۲ عدد)' },
      { label: 'نوع نگین', value: 'میکرو زیرکونیا شفاف' },
      { label: 'نحوه استفاده', value: 'فشاری ملایم بدون نیاز به سوراخ‌کردن گوش' },
    ],
    faqs: [],
  },
  {
    id: 'ayreanna-bow-brooch',
    title: 'گل‌سینه و گیره پاپیونی مرواریددار آیریانا',
    englishModel: 'Ayreanna Pearl Bow Brooch',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'hair-gifts',
    categoryLabel: 'اکسسوری مو و ست هدیه',
    image: broochBowSvg,
    gallery: [broochBowSvg, hairGiftsetImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'اکسسوری دوکاره پاپیونی با مروارید مرکزی؛ قابل استفاده روی یقه کت، مانتو، شال یا مدل مو.',
    fullDescription:
      'این گل‌سینه پاپیونی با خطوط طلایی متقارن و مروارید مرکزی ظریف، استایل‌های رسمی و کژوال را در چند ثانیه کامل می‌کند و برای هدیه‌های خاص دخترانه بسیار پرطرفدار است.',
    variants: [
      {
        id: 'brooch-gold-std',
        label: 'طلایی مات با مروارید مرکزی',
        colorName: 'طلایی مات',
        colorHex: '#b98b4e',
        optionGroupLabel: 'نوع گیره',
        optionValue: 'سنجاق ایمن پشت‌دار',
        price: 390000,
        originalPrice: 450000,
        stock: 11,
        image: broochBowSvg,
      },
    ],
    specs: [
      { label: 'ابعاد تقریبی', value: '۴.۵ × ۳.۵ سانتی‌متر' },
      { label: 'نوع اتصال', value: 'سنجاق سینه قفل‌دار ضدبازشدن' },
      { label: 'کاربرد', value: 'مناسب یقه کت، پالتو، شال و کیف دستی' },
    ],
    faqs: [],
  },
  {
    id: 'ayreanna-lumiere-ring',
    title: 'انگشتر تک‌نگین ظریف لومیر مناسب بندانگشتی و حلقه',
    englishModel: 'Ayreanna Lumière Solitaire Ring',
    brandName: 'Ayreanna Bijoux',
    categoryId: 'rings',
    categoryLabel: 'انگشتر و بندانگشتی',
    image: ringStackImg,
    gallery: [ringStackImg],
    hasVariants: true,
    shortDescription:
      'انگشتر باریک و سبک با یک نگین درخشان برش‌خورده، قابل استفاده به‌صورت تکی یا همراه با انگشترهای دیگر.',
    fullDescription:
      'مدل لومیر یک قطعه پایه و کاربردی در جعبه جواهرات هر خانم است که هم به‌عنوان حلقه ظریف روزمره و هم به‌عنوان انگشتر بندانگشتی جلوه‌ای چشم‌نواز دارد.',
    variants: [
      {
        id: 'lumiere-gold-5',
        label: 'طلایی ظریف · سایز ۵',
        colorName: 'طلایی ظریف',
        colorHex: '#cfa157',
        optionGroupLabel: 'سایز',
        optionValue: 'Size 5 (بندانگشتی / ظریف)',
        price: 295000,
        stock: 10,
        image: ringStackImg,
      },
      {
        id: 'lumiere-silver-6',
        label: 'نقره‌ای · سایز ۶',
        colorName: 'نقره‌ای',
        colorHex: '#b5bcc6',
        optionGroupLabel: 'سایز',
        optionValue: 'Size 6 (استاندارد)',
        price: 295000,
        stock: 8,
        image: ringStackImg,
      },
    ],
    specs: [
      { label: 'پهنای رکاب', value: '۱.۶ میلی‌متر ظریف' },
      { label: 'نگین مرکزی', value: 'تک‌نگین زیرکونیا با پایه ۴ شاخه' },
      { label: 'وزن نمونه', value: 'حدود ۲.۱ گرم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
