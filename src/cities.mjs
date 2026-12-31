// 45 cities. Egypt coordinates are copied verbatim from the app (docs/app.js CITIES)
// so site times match the app exactly. Others: city-centre points from Wikipedia / OSM.
export const COUNTRIES = {
  eg: { ar: 'مصر', tz: 'Africa/Cairo' },
  sa: { ar: 'السعودية', tz: 'Asia/Riyadh' },
  ae: { ar: 'الإمارات', tz: 'Asia/Dubai' },
  qa: { ar: 'قطر', tz: 'Asia/Qatar' },
  kw: { ar: 'الكويت', tz: 'Asia/Kuwait' },
  bh: { ar: 'البحرين', tz: 'Asia/Bahrain' },
  om: { ar: 'عُمان', tz: 'Asia/Muscat' }
};

export const CITIES = [
  // ---- مصر (٢٠) ----
  { slug: 'cairo',        ar: 'القاهرة',      c: 'eg', lat: 30.0444, lon: 31.2357, app: true },
  { slug: 'giza',         ar: 'الجيزة',       c: 'eg', lat: 30.0131, lon: 31.2089, app: true },
  { slug: 'alexandria',   ar: 'الإسكندرية',   c: 'eg', lat: 31.2001, lon: 29.9187, app: true },
  { slug: 'shubra-el-kheima', ar: 'شبرا الخيمة', c: 'eg', lat: 30.1286, lon: 31.2422 },
  { slug: 'mansoura',     ar: 'المنصورة',     c: 'eg', lat: 31.0409, lon: 31.3785, app: true },
  { slug: 'tanta',        ar: 'طنطا',         c: 'eg', lat: 30.7865, lon: 31.0004, app: true },
  { slug: 'zagazig',      ar: 'الزقازيق',     c: 'eg', lat: 30.5877, lon: 31.5020, app: true },
  { slug: 'asyut',        ar: 'أسيوط',        c: 'eg', lat: 27.1809, lon: 31.1837, app: true },
  { slug: 'sohag',        ar: 'سوهاج',        c: 'eg', lat: 26.5569, lon: 31.6948, app: true },
  { slug: 'minya',        ar: 'المنيا',       c: 'eg', lat: 28.1099, lon: 30.7503, app: true },
  { slug: 'beni-suef',    ar: 'بني سويف',     c: 'eg', lat: 29.0661, lon: 31.0994, app: true },
  { slug: 'fayoum',       ar: 'الفيوم',       c: 'eg', lat: 29.3084, lon: 30.8428, app: true },
  { slug: 'damietta',     ar: 'دمياط',        c: 'eg', lat: 31.4165, lon: 31.8133, app: true },
  { slug: 'kafr-el-sheikh', ar: 'كفر الشيخ',  c: 'eg', lat: 31.1107, lon: 30.9388, app: true },
  { slug: 'ismailia',     ar: 'الإسماعيلية',  c: 'eg', lat: 30.5965, lon: 32.2715, app: true },
  { slug: 'port-said',    ar: 'بورسعيد',      c: 'eg', lat: 31.2653, lon: 32.3019, app: true },
  { slug: 'suez',         ar: 'السويس',       c: 'eg', lat: 29.9668, lon: 32.5498, app: true },
  { slug: 'luxor',        ar: 'الأقصر',       c: 'eg', lat: 25.6872, lon: 32.6396, app: true },
  { slug: 'aswan',        ar: 'أسوان',        c: 'eg', lat: 24.0889, lon: 32.8998, app: true },
  { slug: 'hurghada',     ar: 'الغردقة',      c: 'eg', lat: 27.2579, lon: 33.8116, app: true },
  // ---- السعودية (١٨) ----
  { slug: 'makkah',       ar: 'مكة المكرمة',  c: 'sa', lat: 21.4225, lon: 39.8233 },
  { slug: 'madinah',      ar: 'المدينة المنورة', c: 'sa', lat: 24.47, lon: 39.61 },
  { slug: 'riyadh',       ar: 'الرياض',       c: 'sa', lat: 24.6383, lon: 46.715 },
  { slug: 'jeddah',       ar: 'جدة',          c: 'sa', lat: 21.5433, lon: 39.1728 },
  { slug: 'dammam',       ar: 'الدمام',       c: 'sa', lat: 26.4333, lon: 50.1 },
  { slug: 'khobar',       ar: 'الخبر',        c: 'sa', lat: 26.2833, lon: 50.2 },
  { slug: 'taif',         ar: 'الطائف',       c: 'sa', lat: 21.2751, lon: 40.4062 },
  { slug: 'abha',         ar: 'أبها',         c: 'sa', lat: 18.2169, lon: 42.5053 },
  { slug: 'tabuk',        ar: 'تبوك',         c: 'sa', lat: 28.4013, lon: 36.567 },
  { slug: 'buraydah',     ar: 'بريدة',        c: 'sa', lat: 26.3333, lon: 43.9667 },
  { slug: 'khamis-mushait', ar: 'خميس مشيط',  c: 'sa', lat: 18.3, lon: 42.7333 },
  { slug: 'hail',         ar: 'حائل',         c: 'sa', lat: 27.5167, lon: 41.6833 },
  { slug: 'najran',       ar: 'نجران',        c: 'sa', lat: 17.4917, lon: 44.1322 },
  { slug: 'jubail',       ar: 'الجبيل',       c: 'sa', lat: 27.0, lon: 49.6544 },
  { slug: 'yanbu',        ar: 'ينبع',         c: 'sa', lat: 24.0894, lon: 38.0619 },
  { slug: 'hofuf',        ar: 'الأحساء',      c: 'sa', lat: 25.3697, lon: 49.5865 },
  { slug: 'sakakah',      ar: 'سكاكا',        c: 'sa', lat: 29.9697, lon: 40.2 },
  { slug: 'al-bahah',     ar: 'الباحة',       c: 'sa', lat: 20.0125, lon: 41.4653 },
  // ---- خليج (٧) ----
  { slug: 'dubai',        ar: 'دبي',          c: 'ae', lat: 25.2047, lon: 55.2708 },
  { slug: 'abu-dhabi',    ar: 'أبوظبي',       c: 'ae', lat: 24.4667, lon: 54.3667 },
  { slug: 'sharjah',      ar: 'الشارقة',      c: 'ae', lat: 25.3575, lon: 55.3908 },
  { slug: 'doha',         ar: 'الدوحة',       c: 'qa', lat: 25.2867, lon: 51.5333 },
  { slug: 'kuwait-city',  ar: 'مدينة الكويت', c: 'kw', lat: 29.3697, lon: 47.9783 },
  { slug: 'manama',       ar: 'المنامة',      c: 'bh', lat: 26.2233, lon: 50.5875 },
  { slug: 'muscat',       ar: 'مسقط',         c: 'om', lat: 23.5889, lon: 58.4083 }
];

export const DEDICATION =
  'التطبيق صدقة جارية على روح زوجتي حسناء عزت سعد عبدالعزيز عوض، رحمها الله. ' +
  'نسأل الله أن يجعله في ميزان حسناتها، وأن ينفع به من يقرأ أو يذكر أو يدعو.';
