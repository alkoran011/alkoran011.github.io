import fs from 'node:fs';
import path from 'node:path';

// prayer.js is loaded verbatim from the app repo (docs/prayer.js)
export function loadPrayer(file) {
  const src = fs.readFileSync(file, 'utf8');
  const mod = { exports: {} };
  new Function('module', 'exports', src)(mod, mod.exports);
  return mod.exports;
}

export const SITE = 'https://alkoran011.github.io';
export const APP_WEB = 'https://alkoran011.github.io/mawaqit-misr/';
export const APP_APK = 'https://github.com/alkoran011/mawaqit-misr/releases/latest/download/mawaqit-latest.apk';

const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
export const ar = (s) => String(s).replace(/[0-9]/g, (d) => AR_DIGITS[+d]);

// Offset (hours) of an IANA zone on a given date, taken at 12:00 UTC.
export function tzOffsetHours(zone, y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
  const p = Object.fromEntries(fmt.formatToParts(dt).map((x) => [x.type, x.value]));
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
  return (asUTC - dt.getTime()) / 3600000;
}

// minutes after local midnight, for one city-day
export function dayTimes(P, city, tz, y, m, d) {
  const off = tzOffsetHours(tz, y, m, d);
  return { off, mins: P.times(y, m, d, city.lat, city.lon, off, 0) };
}

export function cityToday(tz, now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(now).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day };
}

export function cityNowMinutes(tz, now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: tz, hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).formatToParts(now).map((x) => [x.type, x.value]));
  return (+p.hour % 24) * 60 + +p.minute + +p.second / 60;
}

export const dateUTC = (y, m, d) => new Date(Date.UTC(y, m - 1, d, 12, 0, 0));

export function longDate(tz, y, m, d) {
  const dt = dateUTC(y, m, d);
  return new Intl.DateTimeFormat('ar-EG', {
    timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).format(dt);
}

export function hijri(tz, y, m, d) {
  const dt = dateUTC(y, m, d);
  return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
    timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric'
  }).format(dt);
}

export function monthNameAr(y, m) {
  return new Intl.DateTimeFormat('ar-EG', { timeZone: 'UTC', month: 'long' })
    .format(new Date(Date.UTC(y, m - 1, 15)));
}

export const PRAYER_AR = ['الفجر', 'الشروق', 'الظهر', 'العصر', 'المغرب', 'العشاء'];
export const PRAYER_SLUG = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];

export function out(rel, html) {
  const f = path.join(process.env.OUT || 'site', rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  return f;
}
