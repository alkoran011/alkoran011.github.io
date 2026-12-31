import { SITE, APP_WEB } from './consts.mjs';
import { page } from './shell.mjs';
import { COUNTRIES, CITIES } from './cities.mjs';
import { ar, dayTimes, cityToday, longDate, hijri, monthNameAr, PRAYER_AR, PRAYER_SLUG } from './lib.mjs';

const pad = (n) => String(n).padStart(2, '0');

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
<p class="qibla">اتجاه القبلة من ${city.ar}: <b>${ar(qibla)}°</b> من الشمال (${qibla >= 90 && qibla <= 180 ? 'بين الشرق والجنوب' : qibla > 180 && qibla <= 270 ? 'بين الجنوب والغرب' : 'ناحية الشرق'}).</p>
<h2>مواقيت شهر ${monthNameAr(y, m)} في ${city.ar}</h2>
<div class="card" style="overflow-x:auto">${monthTable(P, city, tz, y, m, d)}</div>
<p class="note">المواقيت محسوبة على طريقة الهيئة المصرية العامة للمساحة (الفجر ١٩٫٥°، العشاء ١٧٫٥°)، وبتتحدّث كل يوم.</p>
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

export const CLIENT = `(function(){
var el=document.getElementById('cd'); if(!el) return;
var d=JSON.parse(el.textContent), P=null;
function parts(dt,o){var p={};new Intl.DateTimeFormat('en-US',o).formatToParts(dt).forEach(function(x){p[x.type]=x.value});return p}
function off(dt){var p=parts(dt,{timeZone:d.tz,hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});return (Date.UTC(+p.year,+p.month-1,+p.day,(+p.hour)%24,+p.minute,+p.second)-dt.getTime())/3600000}
function ymd(dt){var p=parts(dt,{timeZone:d.tz,year:'numeric',month:'2-digit',day:'2-digit'});return [+p.year,+p.month,+p.day]}
function nowMin(dt){var p=parts(dt,{timeZone:d.tz,hour12:false,hour:'2-digit',minute:'2-digit',second:'2-digit'});return (+p.hour%24)*60+ +p.minute+ +p.second/60}
var AD=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function ar(s){return String(s).replace(/[0-9]/g,function(x){return AD[+x]})}
function tick(){
  if(!P) return;
  var now=new Date(), ymdT=ymd(now), nm=nowMin(now);
  var today=P.times(ymdT[0],ymdT[1],ymdT[2],d.lat,d.lon,off(now),0);
  var names=['الفجر','الشروق','الظهر','العصر','المغرب','العشاء'];
  var vals=today.map(function(v){return ar(P.hhmm(v))});
  for(var i=0;i<6;i++){var s=document.querySelector('[data-v="'+i+'"]'); if(s) s.textContent=vals[i];}
  var idx=-1;
  for(var j=0;j<6;j++){ if(today[j]>nm){idx=j;break;} }
  var at, name;
  if(idx<0){var tm=new Date(now.getTime()+864e5),t2=ymd(tm);
    var tt=P.times(t2[0],t2[1],t2[2],d.lat,d.lon,off(tm),0);
    at=tt[0]+1440-nm; name='الفجر (بكرة)'; }
  else { at=today[idx]-nm; name=names[idx]; }
  var h=Math.floor(at/60), mi=Math.floor(at%60);
  var s1=document.getElementById('nx-name'), s2=document.getElementById('nx-at'), s3=document.getElementById('nx-cd');
  if(s1) s1.textContent=name;
  if(s2) s2.textContent=vals[idx<0?0:idx];
  if(s3) s3.textContent='باقي '+ar(h)+' ساعة و'+ar(mi)+' دقيقة';
}
var sc=document.createElement('script'); sc.src='/prayer.js';
sc.onload=function(){P=window.PrayerCalc; tick(); setInterval(tick,1000);};
document.body.appendChild(sc);
})();`;
