/* Reports a finished session to the coach's sheet. No login: the page carries a
   token for this client only. Nothing here changes the program or its look. */
(function () {
  var EP = 'https://script.google.com/macros/s/AKfycbwGrE68OCtVH4y_fxwP_O2dC_PhKBIeTlWA1W6WgLYWWPOBCb6aixoKlKwhWRHygHCi/exec';
  var CLIENT = 'cli-mahmoud';
  var TOKEN = '3980ad08a61562270439676a29724f7e';
  var KEY = 'ms_mahmoud_v2';
  var OPEN_KEY = 'ms_report_open_v1';

  function dayKey(d) {
    var x = d || new Date();
    return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2);
  }
  function send(payload) {
    try {
      fetch(EP, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
    } catch (e) {}
  }
  function state() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; }
  }
  /* Once a day: proves the page was opened, so a missed session is never
     confused with a client who never looked at his program. */
  function pingOpen() {
    var today = dayKey(), seen = '';
    try { seen = localStorage.getItem(OPEN_KEY) || ''; } catch (e) {}
    if (seen === today) return;
    send({ app: 'session', c: CLIENT, k: TOKEN, kind: 'open', date: today });
    try { localStorage.setItem(OPEN_KEY, today); } catch (e) {}
  }
  /* Every finished session, from the Finish button or from a fully ticked day. */
  var reported = '';
  function scanDone() {
    var s = state(), done = s.done || {}, today = dayKey(), hit = '';
    for (var k in done) {
      if (!Object.prototype.hasOwnProperty.call(done, k)) continue;
      var when = new Date(Number(done[k]) || 0);
      if (dayKey(when) === today) hit = k;
    }
    if (!hit || hit === reported) return;
    var m = /^w(\d+)-(.+)$/.exec(hit);
    if (!m) return;
    reported = hit;
    send({ app: 'session', c: CLIENT, k: TOKEN, kind: 'done', date: today, week: Number(m[1]), day: m[2] });
  }
  function boot() {
    pingOpen();
    scanDone();
    setInterval(scanDone, 4000);
    window.addEventListener('storage', scanDone);
    document.addEventListener('visibilitychange', scanDone);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
