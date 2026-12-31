import fs from 'node:fs';
import path from 'node:path';
import { SITE, APP_WEB, APP_APK } from './consts.mjs';
import { page } from './shell.mjs';
import { COUNTRIES, CITIES } from './cities.mjs';
import { loadPrayer, ar, dayTimes, cityToday, longDate, hijri, monthNameAr, PRAYER_AR } from './lib.mjs';
import { cityPage, cityBody, CLIENT } from './render.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = process.env.OUT || ROOT;
const P = loadPrayer(process.env.PRAYER_JS || path.join(ROOT, 'prayer.js'));
const now = process.env.NOW ? new Date(process.env.NOW) : new Date();
const pad = (n) => String(n).padStart(2, '0');

function write(rel, html) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

// ---------- home ----------
const home = CITIES[0]; // القاهرة
const tz = COUNTRIES[home.c].tz;
const { y, m, d } = cityToday(tz, now);
const t = dayTimes(P, home, tz, y, m, d).mins.map((v) => ar(P.hhmm(v)));

const groups = Object.keys(COUNTRIES).map((k) => {
  const list = CITIES.filter((c) => c.c === k);
  return `<h2>مواقيت الصلاة في ${COUNTRIES[k].ar}</h2>
<ul class="grid">${list.map((c) => `<li><a href="/prayer-times/${c.slug}/"><b>${c.ar}</b><span>مواقيت الصلاة</span></a></li>`).join('')}</ul>`;
}).join('\n');

const homeBody = `
<h1>مواقيت الصلاة اليوم</h1>
<p class="sub" id="date">${longDate(tz, y, m, d)} · ${hijri(tz, y, m, d)}</p>
<div class="card next">
  <div><div class="lbl">الصلاة الجاية في ${home.ar}</div><div class="name" id="nx-name">—</div></div>
  <div class="at" id="nx-at">—</div>
  <div class="cd" id="nx-cd">بتتحسب…</div>
</div>
<div class="card"><ul class="times">${PRAYER_AR.map((n, i) => `<li data-i="${i}"><span>${n}</span><span class="t" data-v="${i}">${t[i]}</span></li>`).join('')}</ul></div>
<p class="note">دي مواقيت ${home.ar}، مصر. اختار مدينتك من تحت.</p>
${groups}
<h2>الموقع ده إيه؟</h2>
<div class="card">
<p>مواقيتي موقع مجاني لمواقيت الصلاة في مدن مصر والسعودية والخليج. المواقيت بتتحسب بالكود نفسه اللي في تطبيق مواقيتي، على طريقة الهيئة المصرية العامة للمساحة.</p>
<p>بدون إعلانات، وبدون تتبّع، وبدون حساب تسجّل بيه. والصفحة بتفتح من غير أي طلب لخدمة خارجية.</p>
<p><a href="${APP_WEB}">نسخة الويب من التطبيق</a> · <a href="${APP_APK}">تحميل التطبيق للأندرويد</a></p>
</div>`;

write('index.html', page({
  title: 'مواقيت الصلاة اليوم — مواقيتي',
  desc: `مواقيت الصلاة اليوم في ${home.ar} وجميع مدن مصر والسعودية والخليج، محسوبة على طريقة الهيئة المصرية العامة للمساحة.`,
  canonical: `${SITE}/`,
  body: homeBody,
  extraHead: `<script type="application/json" id="cd">${JSON.stringify({ tz, lat: home.lat, lon: home.lon })}</script>\n`
}).replace('</body>', `<script>${CLIENT}</script>\n</body>`));

// ---------- city pages ----------
for (const c of CITIES) {
  write(`prayer-times/${c.slug}/index.html`, cityPage(P, c, now));
}

// ---------- cities index ----------
write('prayer-times/index.html', page({
  title: `مواقيت الصلاة في ${ar(CITIES.length)} مدينة — مواقيتي`,
  desc: `اختر مدينتك: مواقيت الصلاة في ${ar(CITIES.length)} مدينة في مصر والسعودية والإمارات وقطر والكويت والبحرين وعُمان، بجدول الشهر كامل.`,
  canonical: `${SITE}/prayer-times/`,
  body: `<h1>مواقيت الصلاة في ${ar(CITIES.length)} مدينة</h1>
<p class="sub">مصر · السعودية · الإمارات · قطر · الكويت · البحرين · عُمان</p>
${groups}`
}));
console.log('pages written');

// ---------- about / privacy / 404 / sitemap ----------
write('about/index.html', page({
  title: 'عن الموقع — مواقيتي',
  desc: 'مواقيتي: موقع مجاني لمواقيت الصلاة في مدن مصر والسعودية والخليج، بنفس حساب تطبيق مواقيتي، بدون إعلانات وبدون تتبّع.',
  canonical: `${SITE}/about/`,
  body: `<h1>عن الموقع</h1>
<div class="card">
<p>مواقيتي موقع لمواقيت الصلاة في ${ar(CITIES.length)} مدينة في مصر والسعودية والإمارات وقطر والكويت والبحرين وعُمان. الموقع مجاني بالكامل: بدون إعلانات، وبدون اشتراك، وبدون حساب تسجّل بيه.</p>
<p>المواقيت بتتحسب بكود التطبيق نفسه، على طريقة الهيئة المصرية العامة للمساحة (الفجر <bdi dir="ltr">19.5°</bdi>، العشاء <bdi dir="ltr">17.5°</bdi>). كل الحساب بيتم عندنا وقت بناء الصفحة، والصفحة اللي بتفتحها فيها الأرقام جاهزة — مفيش أي طلب لخدمة مواقيت خارجية.</p>
<p>فرق التوقيت بيتحسب لكل مدينة ولكل يوم من قاعدة بيانات المناطق الزمنية، عشان التوقيت الصيفي ما يغلطش المواعيد.</p>
</div>
<h2>التطبيق</h2>
<div class="card">
<p>الموقع ده بيقدّم نفس حساب <a href="${APP_WEB}">نسخة الويب من تطبيق مواقيتي</a>. التطبيق فيه كمان المصحف والتفسير والأذكار والأدعية والقبلة، وبيشتغل من غير إنترنت.</p>
<p><a href="${APP_APK}">تحميل التطبيق للأندرويد</a></p>
</div>
<h2>المواقيت محسوبة إزاي</h2>
<div class="card">
<p>الحساب فلكي بحت: موضع الشمس لكل يوم ولكل إحداثيات، من غير أي تدخّل بشري ومن غير تعديل. لو لقيت فرق بين الموقع والتطبيق على نفس الجهاز، ده خطأ ولازم يتصلّح.</p>
</div>`
}));

write('privacy/index.html', page({
  title: 'الخصوصية — مواقيتي',
  desc: 'سياسة الخصوصية: الموقع بدون كوكيز وبدون تتبّع وبدون حسابات، وكل الحساب بيتم محليًا.',
  canonical: `${SITE}/privacy/`,
  body: `<h1>الخصوصية</h1>
<div class="card">
<p><b>مفيش كوكيز.</b> الموقع مش بيحفظ أي حاجة على جهازك.</p>
<p><b>مفيش تتبّع.</b> مفيش أدوات تحليل ولا بكسل ولا إعلانات.</p>
<p><b>مفيش حسابات.</b> مفيش تسجيل ولا إيميل ولا رقم تليفون.</p>
<p><b>مفيش طلبات لخدمات تانية.</b> الصفحة والخطوط والكود كله من نفس الموقع.</p>
<p><b>الاستضافة:</b> الموقع مستضاف مجانًا على GitHub Pages. المنصة بتسجّل بيانات تقنية أساسية (زي عنوان الشبكة) لأغراض الأمان وتشغيل الخدمة، وده بره إيدينا ومش بنشوفه.</p>
</div>`
}));

write('404.html', page({
  title: 'الصفحة مش موجودة — مواقيتي',
  desc: 'الصفحة اللي بتدور عليها مش موجودة.',
  canonical: `${SITE}/404.html`,
  body: `<h1>الصفحة مش موجودة</h1>
<p class="sub">يمكن اللينك قديم أو فيه غلطة.</p>
<p><a href="/">الرئيسية</a> · <a href="/prayer-times/">كل المدن</a></p>`
}));

const urls = [`${SITE}/`, `${SITE}/prayer-times/`, `${SITE}/about/`, `${SITE}/privacy/`,
  ...CITIES.map((c) => `${SITE}/prayer-times/${c.slug}/`)];
const today = `${now.getUTCFullYear()}-${pad(now.getUTCMonth() + 1)}-${pad(now.getUTCDate())}`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq></url>`).join('\n')}
</urlset>`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('extra pages written:', urls.length, 'urls');
