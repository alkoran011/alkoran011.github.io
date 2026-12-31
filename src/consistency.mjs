import fs from 'node:fs';
import path from 'node:path';
import { loadPrayer } from './lib.mjs';
import { CITIES, COUNTRIES } from './cities.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const P = loadPrayer(path.join(ROOT, 'prayer.js'));
let fails = 0, checked = 0;
const arabicDigits = /[٠-٩]/;

for (const c of CITIES) {
  const f = path.join(ROOT, 'prayer-times', c.slug, 'index.html');
  const html = fs.readFileSync(f, 'utf8');
  const card = [...html.matchAll(/data-v="\d">([^<]+)</g)].map((m) => m[1].trim());
  const row = html.match(/<tr class="today" data-date="([^"]+)">([\s\S]*?)<\/tr>/);
  if (!row) { console.log(`NO TODAY ROW: ${c.slug}`); fails++; continue; }
  const cells = [...row[2].matchAll(/<td>([^<]*)<\/td>/g)].map((m) => m[1].trim());
  const rowTimes = cells.slice(1);
  const same = card.length === 6 && rowTimes.length === 6 && card.every((v, i) => v === rowTimes[i]);
  const clean = !arabicDigits.test(html);
  checked++;
  if (!same) { fails++; console.log(`CARD!=ROW ${c.slug}: card=${card} row=${rowTimes}`); }
  if (!clean) { fails++; console.log(`ARABIC DIGITS REMAIN: ${c.slug}`); }
  if (c.slug === 'cairo' || c.slug === 'alexandria' || c.slug === 'aswan') {
    // app formula: same code, device tz offset for the city's date
    const [y, m, d] = row[1].split('-').map(Number);
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: COUNTRIES[c.c].tz, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date(Date.UTC(y, m - 1, d, 9, 0, 0))).map((x) => [x.type, x.value]));
    const off = (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - Date.UTC(y, m - 1, d, 9, 0, 0)) / 3600000;
    const app = P.times(y, m, d, c.lat, c.lon, off, 0).map((v) => P.hhmm(v));
    const ok = app.every((v, i) => v === card[i]);
    console.log(`${c.slug} tz+${off} | app ${app.join(' ')} | card ${card.join(' ')} | ${ok ? 'MATCH' : 'MISMATCH'}`);
    if (!ok) fails++;
  }
}
console.log(`cities checked: ${checked} | failures: ${fails}`);
process.exit(fails ? 1 : 0);
