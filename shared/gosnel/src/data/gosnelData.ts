export type Lang = 'en' | 'ar' | 'ur';

export interface LocalizedText {
  en: string;
  ar: string;
  ur: string;
}

export interface CategoryItem {
  id: 'water' | 'grocery' | 'restaurants' | 'pharmacy' | 'laundry' | 'neighbors';
  image: string;
  title: LocalizedText;
  shortTag: LocalizedText;
  ctaHint: LocalizedText;
  quickItems: {
    label: LocalizedText;
    size: string;
  }[];
  imageAlt: string;
}

export const GOSNEL_LINKS = {
  install: 'https://user.gosnel.com/install',
  appStore: 'https://apps.apple.com/ae/app/gosnel/id6767580532',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.gosnel.user&pcampaignid=web_share',
  appGallery: 'https://appgallery.huawei.com/app/C117476197',
  chatgpt: 'https://chatgpt.com/apps/gosnel/asdk_app_69620b176f8481919c2ca068ff04f298?show_chat_button=true',
  partner: 'https://gosnel.com/partner/',
  about: 'https://gosnel.com/about-us',
  website: 'https://gosnel.com/',
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'water',
    image: '/src/assets/images/uae_water_gallons_1798024752270.jpg',
    title: {
      en: 'Water',
      ar: 'ماء',
      ur: 'پانی',
    },
    shortTag: {
      en: '5 Gallon · 1.5L',
      ar: '5 جالون · 1.5 لتر',
      ur: '5 گیلن · 1.5 لیٹر',
    },
    ctaHint: {
      en: 'Gallon & pack delivery',
      ar: 'جالونات وكراتين لباب الشقة',
      ur: 'گیلن اور بوتلیں دروازے پر',
    },
    quickItems: [
      { label: { en: '5-Gallon Refill', ar: 'تبديل 5 جالون', ur: '5 گیلن ری فل' }, size: '18.9L' },
      { label: { en: '5-Gallon New Bottle', ar: 'جالون جديد', ur: 'نیا 5 گیلن' }, size: '18.9L' },
      { label: { en: '1.5L Water Pack', ar: 'ربطة 1.5 لتر', ur: '1.5 لیٹر پیک' }, size: '6 × 1.5L' },
      { label: { en: '500ml Carton', ar: 'كرتون 500 مل', ur: '500ml کارٹن' }, size: '24 × 500ml' },
    ],
    imageAlt: 'Two large 5-gallon blue water dispenser jugs beside a shrink-wrapped pack of 1.5L drinking water bottles',
  },
  {
    id: 'grocery',
    image: '/src/assets/images/uae_grocery_bag_1798024753477.jpg',
    title: {
      en: 'Grocery',
      ar: 'بقالة',
      ur: 'گروسری',
    },
    shortTag: {
      en: 'Fresh · Daily',
      ar: 'طازج · يومي',
      ur: 'تازہ · روزانہ',
    },
    ctaHint: {
      en: 'Nearby shops, same price',
      ar: 'من بقالات حولك بنفس السعر',
      ur: 'قریبی دکان سے اسی قیمت پر',
    },
    quickItems: [
      { label: { en: 'Fruits & Veg', ar: 'خضار وفواكه', ur: 'پھل اور سبزیاں' }, size: 'Fresh' },
      { label: { en: 'Milk & Eggs', ar: 'حليب وبيض', ur: 'دودھ اور انڈے' }, size: 'Daily' },
      { label: { en: 'Bread & Bakery', ar: 'خبز ومخبوزات', ur: 'روٹی اور بیکری' }, size: 'Warm' },
      { label: { en: 'Snacks & Drinks', ar: 'عصائر وسناكس', ur: 'سنیکس اور ڈرنکس' }, size: 'Cold' },
    ],
    imageAlt: 'Kraft grocery bag filled with tomatoes, cucumbers, bananas, apples, pita bread, eggs, milk, and mint',
  },
  {
    id: 'restaurants',
    image: '/src/assets/images/uae_restaurant_meal_1798024755369.jpg',
    title: {
      en: 'Restaurants',
      ar: 'مطاعم',
      ur: 'ریسٹورنٹ',
    },
    shortTag: {
      en: 'Hot · Nearby',
      ar: 'ساخن · قريب',
      ur: 'گرم · قریب',
    },
    ctaHint: {
      en: 'Meals & daily offers',
      ar: 'وجبات وعروض يومية',
      ur: 'کھانا اور روزانہ آفرز',
    },
    quickItems: [
      { label: { en: 'Shawarma & Wraps', ar: 'شاورما وسندويش', ur: 'شاورما اور رول' }, size: 'Hot' },
      { label: { en: 'Grills & Meals', ar: 'مشاوي ووجبات', ur: 'گرل اور کھانے' }, size: 'Fresh' },
      { label: { en: 'Breakfast', ar: 'فطور صباحي', ur: 'ناشتہ' }, size: 'AM' },
      { label: { en: 'Juice & Coffee', ar: 'عصائر وقهوة', ur: 'جوس اور کافی' }, size: 'Fast' },
    ],
    imageAlt: 'Freshly wrapped chicken shawarma meal with crispy fries, hummus, and chilled drink',
  },
  {
    id: 'pharmacy',
    image: '/src/assets/images/uae_pharmacy_pack_1798024753859.jpg',
    title: {
      en: 'Pharmacy',
      ar: 'صيدلية',
      ur: 'فارمیسی',
    },
    shortTag: {
      en: 'Medicine · Care',
      ar: 'أدوية · عناية',
      ur: 'ادویات · خیال',
    },
    ctaHint: {
      en: 'Trusted local pharmacy',
      ar: 'من أقرب صيدلية لبنايتك',
      ur: 'قریبی فارمیسی سے تیزی سے',
    },
    quickItems: [
      { label: { en: 'Medicine', ar: 'أدوية', ur: 'ادویات' }, size: '24/7' },
      { label: { en: 'Vitamins', ar: 'فيتامينات', ur: 'وٹامنز' }, size: 'Daily' },
      { label: { en: 'Baby Care', ar: 'عناية بالأطفال', ur: 'بیبی کیئر' }, size: 'Care' },
      { label: { en: 'First Aid', ar: 'إسعافات أولية', ur: 'فرسٹ ایڈ' }, size: 'Kit' },
    ],
    imageAlt: 'White sealed pharmacy delivery bag with teal medical cross, first-aid box, thermometer, and vitamins',
  },
  {
    id: 'laundry',
    image: '/src/assets/images/uae_laundry_fresh_1798024753491.jpg',
    title: {
      en: 'Laundry',
      ar: 'غسيل وكوي',
      ur: 'لانڈری',
    },
    shortTag: {
      en: 'Pickup · Doorstep',
      ar: 'استلام · توصيل',
      ur: 'پک اپ · ڈراپ',
    },
    ctaHint: {
      en: 'Clean & pressed to your flat',
      ar: 'ملابس نظيفة ومكوية لشقتك',
      ur: 'صاف اور استری کپڑے گھر پر',
    },
    quickItems: [
      { label: { en: 'Wash & Fold', ar: 'غسيل وطي', ur: 'دھلائی اور فولڈ' }, size: 'Bag' },
      { label: { en: 'Iron / Press', ar: 'كوي فقط', ur: 'استری' }, size: 'Hanger' },
      { label: { en: 'Dry Clean', ar: 'تنظيف جاف', ur: 'ڈرائی کلین' }, size: 'Suit' },
      { label: { en: 'Blankets', ar: 'بطانيات ومفارش', ur: 'کمبل اور بیڈشیٹ' }, size: 'Large' },
    ],
    imageAlt: 'Freshly pressed shirts in a clear garment bag beside folded cotton clothes and white towels with a teal ribbon',
  },
  {
    id: 'neighbors',
    image: '/src/assets/images/uae_neighbors_items_1798024755877.jpg',
    title: {
      en: 'Neighbors',
      ar: 'الجيران',
      ur: 'پڑوسی',
    },
    shortTag: {
      en: 'Buy · Sell · Swap',
      ar: 'بيع · شراء · تبادل',
      ur: 'خریدیں · بیچیں',
    },
    ctaHint: {
      en: 'Inside your building',
      ar: 'داخل نفس البناية',
      ur: 'اپنی ہی عمارت میں',
    },
    quickItems: [
      { label: { en: 'Furniture', ar: 'أثاث منزلي', ur: 'فرنیچر' }, size: 'Tower' },
      { label: { en: 'Appliances', ar: 'أجهزة منزلية', ur: 'اپلائنسز' }, size: 'Nearby' },
      { label: { en: 'Kids & Bikes', ar: 'ألعاب ودراجات', ur: 'بچوں کا سامان' }, size: 'Local' },
      { label: { en: 'Plants & Books', ar: 'نباتات وكتب', ur: 'پودے اور کتابیں' }, size: 'Swap' },
    ],
    imageAlt: 'Everyday apartment items including a compact coffee machine, houseplant, books, and kids bike',
  },
];

export const UI_COPY = {
  nav: {
    services: { en: 'Services', ar: 'الخدمات', ur: 'سروسز' },
    how: { en: 'How it works', ar: 'كيف يعمل', ur: 'کیسے کام کرتا ہے' },
    download: { en: 'Download', ar: 'التطبيق', ur: 'ڈاؤن لوڈ' },
    partners: { en: 'Partners', ar: 'للمتاجر', ur: 'دکاندار' },
    cta: { en: 'Get app', ar: 'حمّل التطبيق', ur: 'ایپ حاصل کریں' },
  },
  hero: {
    headlineTop: {
      en: 'Cheap • Fresh • Local',
      ar: 'رخيص • طازج • محلي',
      ur: 'سستا • تازہ • مقامی',
    },
    headlineHighlight: {
      en: 'Same shop price',
      ar: 'نفس سعر المحل',
      ur: 'وہی دکان کی قیمت',
    },
    tagline: {
      en: 'Direct order from shops around your building.',
      ar: 'اطلب مباشرة من المتاجر حول بنايتك حتى باب شقتك.',
      ur: 'اپنی عمارت کے قریبی دکانوں سے سیدھا دروازے پر منگوائیں۔',
    },
    scanLabel: {
      en: 'SCAN ME',
      ar: 'امسح الكود',
      ur: 'اسکین کریں',
    },
    scanHint: {
      en: 'Point phone camera',
      ar: 'وجّه كاميرا الهاتف',
      ur: 'فون کیمرہ رکھیں',
    },
    promises: [
      { value: '0 AED', label: { en: 'Free delivery', ar: 'توصيل مجاني', ur: 'مفت ڈیلیوری' } },
      { value: '=', label: { en: 'Same price', ar: 'نفس السعر', ur: 'وہی قیمت' } },
      { value: '24/7', label: { en: 'Easy track', ar: 'تتبع سهل', ur: 'آسان ٹریکنگ' } },
    ],
    phoneAddress: {
      en: 'Home · Your Flat',
      ar: 'المنزل · شقتك',
      ur: 'گھر · آپ کا فلیٹ',
    },
    phoneSearch: {
      en: 'Water, grocery, food...',
      ar: 'ماء، بقالة، مطاعم...',
      ur: 'پانی، گروسری، کھانا...',
    },
    phoneQuickTitle: {
      en: 'Tap to preview',
      ar: 'اضغط للمعاينة',
      ur: 'دیکھنے کے لیے ٹیپ کریں',
    },
  },
  stores: {
    googlePlayTop: 'GET IT ON',
    googlePlay: 'Google Play',
    appStoreTop: 'GET IT ON',
    appStore: 'App Store',
    appGalleryTop: 'GET IT ON',
    appGallery: 'AppGallery',
    chatgptTop: 'Restaurants',
    chatgpt: 'ChatGPT',
  },
  servicesSection: {
    eyebrow: { en: 'SHOP LOCAL, FASTER', ar: 'تسوق محلي أسرع', ur: 'مقامی خریداری تیز تر' },
    heading: {
      en: 'Everything your flat needs',
      ar: 'كل احتياجات شقتك بنظرة واحدة',
      ur: 'آپ کے فلیٹ کی ہر ضرورت',
    },
    tapNote: {
      en: 'Tap any photo to see items',
      ar: 'اضغط على أي صورة لرؤية الخيارات',
      ur: 'آئٹمز دیکھنے کے لیے کسی تصویر پر کلک کریں',
    },
  },
  steps: {
    heading: {
      en: '3 simple steps',
      ar: '3 خطوات سهلة',
      ur: '3 آسان مراحل',
    },
    items: [
      { num: '1', title: { en: 'Scan or download', ar: 'امسح الكود أو حمّل', ur: 'اسکین یا ڈاؤن لوڈ کریں' } },
      { num: '2', title: { en: 'Tap what you need', ar: 'اختر طلبك بضغطة', ur: 'اپنی ضرورت منتخب کریں' } },
      { num: '3', title: { en: 'Free to your door', ar: 'توصيل مجاني لباب شقتك', ur: 'مفت آپ کے دروازے پر' } },
    ],
  },
  banner: {
    title: {
      en: 'Free delivery to your door',
      ar: 'توصيل مجاني حتى باب شقتك',
      ur: 'آپ کے دروازے تک مفت ڈیلیوری',
    },
    sub: {
      en: 'Same shop price. Easy order tracking.',
      ar: 'نفس سعر المحل. تتبع طلبك بسهولة.',
      ur: 'وہی دکان کی قیمت۔ آسان ٹریکنگ۔',
    },
    partnerCta: {
      en: 'Own a shop? Join GoSnel',
      ar: 'لديك متجر؟ انضم إلى GoSnel',
      ur: 'دکان ہے؟ GoSnel سے جڑیں',
    },
  },
  footer: {
    codeBtn: { en: 'View HTML code', ar: 'عرض كود HTML', ur: 'HTML کوڈ دیکھیں' },
    aboutLink: { en: 'About', ar: 'عن GoSnel', ur: 'ہمارے بارے میں' },
    partnerLink: { en: 'Partners', ar: 'الشركاء', ur: 'پارٹنرز' },
    rights: '© 2026 GoSnel · Life, simplified',
  },
  modal: {
    openApp: { en: 'Order on GoSnel', ar: 'اطلب عبر GoSnel', ur: 'GoSnel پر آرڈر کریں' },
    freeDelivery: { en: 'Free delivery · Same shop price', ar: 'توصيل مجاني · نفس سعر المحل', ur: 'مفت ڈیلیوری · وہی دکان کی قیمت' },
  },
};
