import { SITE, DEDICATION_PLACEHOLDER } from './consts.mjs';

export const CSS = `
:root{--bg:#f6f7f9;--card:#fff;--line:#e3e7ec;--fg:#16202b;--mut:#5d6b7a;--acc:#0d6b52;--acc2:#0a5540}
@media(prefers-color-scheme:dark){:root{--bg:#0d141c;--card:#131c26;--line:#22303f;--fg:#e7eef6;--mut:#9aabbd;--acc:#4fd1a5;--acc2:#3fb98f}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.65 system-ui,-apple-system,"Segoe UI",Tahoma,"Noto Naskh Arabic",Arial,sans-serif}
a{color:var(--acc);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:720px;margin:0 auto;padding:0 16px}
header{background:var(--card);border-bottom:1px solid var(--line)}
header .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;padding-bottom:12px}
.brand{font-weight:700;font-size:1.15rem;color:var(--fg)}
header nav{display:flex;gap:18px}
header nav a{font-size:.95rem;color:var(--mut)}
h1{font-size:1.5rem;line-height:1.35;margin:22px 0 6px}
h2{font-size:1.15rem;margin:28px 0 10px}
.sub{color:var(--mut);margin:0 0 18px;font-size:.95rem}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin:0 0 16px}
.next{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap}
.next .lbl{color:var(--mut);font-size:.9rem}
.next .name{font-size:1.25rem;font-weight:700;color:var(--acc2)}
.next .at{font-size:1.6rem;font-weight:700;font-variant-numeric:tabular-nums}
.next .cd{color:var(--mut);font-size:.9rem;width:100%}
ul.times{list-style:none;margin:0;padding:0}
ul.times li{display:flex;justify-content:space-between;padding:11px 2px;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
ul.times li:last-child{border-bottom:0}
ul.times li.now{color:var(--acc2);font-weight:700}
ul.times .t{font-size:1.05rem}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;font-size:.9rem}
th,td{padding:7px 4px;text-align:center;border-bottom:1px solid var(--line)}
th{color:var(--mut);font-weight:600;font-size:.8rem}
tr.today td{background:rgba(13,107,82,.10);font-weight:700}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;padding:0;list-style:none;margin:0 0 8px}
.grid a{display:block;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px;color:var(--fg)}
.grid a:hover{border-color:var(--acc);text-decoration:none}
.grid a b{display:block;font-size:1rem}
.grid a span{color:var(--mut);font-size:.8rem}
.qibla{color:var(--mut);font-size:.95rem}
footer{border-top:1px solid var(--line);margin-top:34px;padding:22px 0 34px;color:var(--mut);font-size:.88rem}
footer p{margin:0 0 10px}
.note{font-size:.85rem;color:var(--mut)}
details{margin-top:10px}
@media(max-width:430px){table{font-size:.72rem}th,td{padding:6px 1px}th{font-size:.66rem}h1{font-size:1.3rem}.next .at{font-size:1.4rem}}
summary{cursor:pointer;color:var(--acc);font-size:.95rem}
`;

export function page({ title, desc, canonical, body, extraHead = '' }) {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:locale" content="ar_EG">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0d6b52">
${extraHead}<style>${CSS}</style>
</head>
<body>
<header><div class="wrap">
<a class="brand" href="/">مواقيتي</a>
<nav><a href="/prayer-times/">المدن</a><a href="/about/">عن الموقع</a></nav>
</div></header>
<main class="wrap">
${body}
</main>
<footer><div class="wrap">
${DEDICATION_PLACEHOLDER}
<p>الحساب: الهيئة المصرية العامة للمساحة (الفجر <bdi dir="ltr">19.5°</bdi>، العشاء <bdi dir="ltr">17.5°</bdi>) — نفس حساب تطبيق مواقيتي، من غير أي اتصال بشبكة وقت الحساب.</p>
<p><a href="/about/">عن الموقع</a> · <a href="/privacy/">الخصوصية</a> · <a href="/prayer-times/">كل المدن</a> · <a href="${'https://alkoran011.github.io/mawaqit-misr/'}">نسخة الويب من التطبيق</a></p>
<p class="note">بدون إعلانات، وبدون تتبّع، وبدون كوكيز.</p>
</div></footer>
</body>
</html>`;
}
