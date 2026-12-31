(function () {
  var el = document.getElementById('cd');
  if (!el) return;
  var d = JSON.parse(el.textContent), P = null;
  var names = ['الفجر', 'الشروق', 'الظهر', 'العصر', 'المغرب', 'العشاء'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function parts(dt, o) { var p = {}; new Intl.DateTimeFormat('en-US', o).formatToParts(dt).forEach(function (x) { p[x.type] = x.value; }); return p; }
  function off(dt) {
    var p = parts(dt, { timeZone: d.tz, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    return (Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second) - dt.getTime()) / 3600000;
  }
  function ymd(dt) { var p = parts(dt, { timeZone: d.tz, year: 'numeric', month: '2-digit', day: '2-digit' }); return [+p.year, +p.month, +p.day]; }
  function nowMin(dt) { var p = parts(dt, { timeZone: d.tz, hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }); return (+p.hour % 24) * 60 + +p.minute + +p.second / 60; }
  function key(t) { return t[0] + '-' + pad(t[1]) + '-' + pad(t[2]); }
  // The month table is the single source of truth: the card reads today's row.
  function rowTimes(k) {
    var tr = document.querySelector('tr[data-date="' + k + '"]');
    if (!tr) return null;
    var tds = tr.querySelectorAll('td'), out = [];
    for (var i = 1; i < tds.length; i++) {
      var m = /^(\d{1,2}):(\d{2})$/.exec(tds[i].textContent.trim());
      if (!m) return null;
      out.push(+m[1] * 60 + +m[2]);
    }
    return out.length === 6 ? out : null;
  }
  function hhmm(mins) { var v = Math.round(mins) % 1440; if (v < 0) v += 1440; return pad(Math.floor(v / 60)) + ':' + pad(v % 60); }
  function tick() {
    var now = new Date(), t = ymd(now), nm = nowMin(now);
    var today = rowTimes(key(t));
    if (!today && P) today = P.times(t[0], t[1], t[2], d.lat, d.lon, off(now), 0);
    if (!today) return;
    var vals = today.map(hhmm);
    for (var i = 0; i < 6; i++) { var s = document.querySelector('[data-v="' + i + '"]'); if (s) s.textContent = vals[i]; }
    var idx = -1;
    for (var j = 0; j < 6; j++) { if (today[j] > nm) { idx = j; break; } }
    var at, name;
    if (idx < 0) {
      var tm = new Date(now.getTime() + 864e5), t2 = ymd(tm);
      var tom = rowTimes(key(t2));
      if (!tom && P) tom = P.times(t2[0], t2[1], t2[2], d.lat, d.lon, off(tm), 0);
      if (!tom) return;
      at = tom[0] + 1440 - nm; name = names[0] + ' (بكرة)';
    } else { at = today[idx] - nm; name = names[idx]; }
    var s1 = document.getElementById('nx-name'), s2 = document.getElementById('nx-at'), s3 = document.getElementById('nx-cd');
    if (s1) s1.textContent = name;
    if (s2) s2.textContent = vals[idx < 0 ? 0 : idx];
    if (s3) s3.textContent = 'باقي ' + Math.floor(at / 60) + ' ساعة و' + Math.floor(at % 60) + ' دقيقة';
  }
  tick();
  setInterval(tick, 1000);
  var sc = document.createElement('script');
  sc.src = '/prayer.js';
  sc.onload = function () { P = window.PrayerCalc; tick(); };
  document.body.appendChild(sc);
})();
