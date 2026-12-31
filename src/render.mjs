import { SITE, APP_WEB } from './consts.mjs';
import { page } from './shell.mjs';
import { COUNTRIES, CITIES } from './cities.mjs';
import { ar, dayTimes, cityToday, longDate, hijri, monthNameAr, PRAYER_AR, PRAYER_SLUG } from './lib.mjs';

const pad = (n) => String(n).padStart(2, '0');
const L = (x) => `<bdi dir="ltr">${x}</bdi>`;

export function monthTable(P, city, tz, y, m, todayD) {
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  let rows = '';
  for (let d = 1; d <= days; d++) {
    const t = dayTimes(P, city, tz, y, m, d).mins.map((v) => ar(P.hhmm(v)));
    const cls = d === todayD ? ' class="today"' : '';
    rows += `<tr${cls} data-date="${y}-${pad(m)}-${pad(d)}"><td>${ar(d)}</td>${t.map((v) => `<td>${v}</td>`).join('')}</tr>`;
  }
  return `<table><thead><tr><th>اليوم</th>${PRAYER_AR.map((n) => `<th>${n}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
}

export function cityBody(P, city, now) {
  const tz = COUNTRIES[city.c].tz;
  const { y, m, d } = cityToday(tz, now);
  const t = dayTimes(P, city, tz, y, m, d).mins;
  const times = t.map((v) => ar(P.hhmm(v)));
  const qibla = Math.round(P.qibla(city.lat, city.lon));
  const list = PRAYER_AR.map((n, i) =>
    `<li data-i="${i}"><span>${n}</span><span class="t" data-v="${i}">${times[i]}</span></li>`).join('');
  return `
<h1>مواقيت الصلاة في ${city.ar}</h1>
<p class="sub" id="date">${longDate(tz, y, m, d)} · ${hijri(tz, y, m, d)} · ${COUNTRIES[city.c].ar}</p>
<div class="card next">
  <div><div class="lbl">الصلاة الجاية</div><div class="name" id="nx-name">—</div></div>
  <div class="at" id="nx-at">—</div>
  <div class="cd" id="nx-cd">بتتحسب…</div>
</div>
<div class="card"><ul class="times">${list}</ul></div>
<p class="qibla">اتجاه القبلة من ${city.ar}: <b>${L(ar(qibla) + '°')}</b> من الشمال (${qibla >= 90 && qibla <= 180 ? 'بين الشرق والجنوب' : qibla > 180 && qibla <= 270 ? 'بين الجنوب والغرب' : 'ناحية الشرق'}).</p>
<h2>مواقيت شهر ${monthNameAr(y, m)} في ${city.ar}</h2>
<div class="card" style="overflow-x:auto">${monthTable(P, city, tz, y, m, d)}</div>
<p class="note">المواقيت محسوبة على طريقة الهيئة المصرية العامة للمساحة (الفجر ${L('19.5°')}، العشاء ${L('17.5°')})، وبتتحدّث كل يوم.</p>
${cityNav(city)}`;
}

export function cityNav(city) {
  const same = CITIES.filter((c) => c.c === city.c && c.slug !== city.slug);
  return `<h2>مدن تانية في ${COUNTRIES[city.c].ar}</h2>
<ul class="grid">${same.map((c) => `<li><a href="/prayer-times/${c.slug}/"><b>${c.ar}</b><span>مواقيت الصلاة</span></a></li>`).join('')}</ul>
<p><a href="/prayer-times/">كل المدن (${ar(CITIES.length)})</a></p>`;
}

export function cityPage(P, city, now) {
  const tz = COUNTRIES[city.c].tz;
  const { y, m, d } = cityToday(tz, now);
  const t = dayTimes(P, city, tz, y, m, d).mins.map((v) => ar(P.hhmm(v)));
  const desc = `مواقيت الصلاة اليوم في ${city.ar}، ${COUNTRIES[city.c].ar}: الفجر ${t[0]} · الشروق ${t[1]} · الظهر ${t[2]} · العصر ${t[3]} · المغرب ${t[4]} · العشاء ${t[5]}، وجدول مواقيت الشهر كامل.`;
  const cd = JSON.stringify({ tz, lat: city.lat, lon: city.lon });
  return page({
    title: `مواقيت الصلاة في ${city.ar} — مواقيتي`,
    desc,
    canonical: `${SITE}/prayer-times/${city.slug}/`,
    body: cityBody(P, city, now),
    extraHead: `<script type="application/json" id="cd">${cd}</script>\n`
  }).replace('</body>', `<script>${CLIENT}</script>\n</body>`);
}

import fs from 'node:fs';
export const CLIENT = fs.readFileSync(new URL('./client.js', import.meta.url), 'utf8');
