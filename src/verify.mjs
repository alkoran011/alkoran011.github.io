import fs from 'node:fs';
import { loadPrayer } from './lib.mjs';
const P = loadPrayer('../prayer.js');
const CITIES = {
  'cairo': [30.0444, 31.2357],
  'alexandria': [31.2001, 29.9187],
  'aswan': [24.0889, 32.8998]
};
// What the app does on a phone set to Africa/Cairo:
//   PrayerCalc.times(y, m, d, lat, lon, -new Date().getTimezoneOffset()/60, 0)
function deviceOffsetHours(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d, 9, 0, 0)); // 12:00 in Cairo
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Cairo', hour12: false, year: 'numeric', month: '2-digit',
    day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).formatToParts(dt).map((x) => [x.type, x.value]));
  return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - dt.getTime()) / 3600000;
}
const AD = { '٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9' };
const toLatin = (s) => s.replace(/[٠-٩]/g, (c) => AD[c]);

const cases = [
  { label: 'النهاردة', out: 'site-today', date: null },
  { label: 'أغسطس', out: 'site-aug', date: [2027, 8, 15] }
];
let fails = 0;
for (const cs of cases) {
  for (const [slug, [lat, lon]] of Object.entries(CITIES)) {
    const html = fs.readFileSync(`${cs.out}/prayer-times/${slug}/index.html`, 'utf8');
    // site: the six rendered values in the times list
    const siteVals = [...html.matchAll(/data-v="\d">([^<]+)</g)].map((m) => toLatin(m[1].trim()));
    // app: exact same call the app makes
    let y, m, d;
    if (cs.date) [y, m, d] = cs.date;
    else {
      const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' })
        .formatToParts(new Date(process.env.NOW || Date.now())).map((x) => [x.type, x.value]));
      [y, m, d] = [+p.year, +p.month, +p.day];
    }
    const off = deviceOffsetHours(y, m, d);
    const appVals = P.times(y, m, d, lat, lon, off, 0).map((v) => P.hhmm(v));
    const same = siteVals.length === 6 && siteVals.every((v, i) => v === appVals[i]);
    if (!same) fails++;
    console.log(`${cs.label} ${slug} tz+${off} | app ${appVals.join(' ')} | site ${siteVals.join(' ')} | ${same ? 'MATCH' : 'MISMATCH'}`);
  }
}
console.log(fails === 0 ? 'ALL MATCH' : `FAILURES: ${fails}`);
process.exit(fails === 0 ? 0 : 1);
