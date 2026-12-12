/* Branford Weather: home page (alert banner, tonight, 7-day). */
(function () {
  'use strict';
  const tz = BW.config.timeZone;
  const fmt = (d, o) => d.toLocaleString('en-US', Object.assign({ timeZone: tz }, o));
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  function pill(gust) {
    const lvl = BW.windLevel(gust);
    const p = el('span', 'pill', lvl.label);
    p.style.background = lvl.color;
    p.title = 'Gusts up to ' + gust + ' mph';
    return p;
  }

  function icon(name, date, seed) {
    const c = document.createElement('canvas');
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', name.replace(/-/g, ' '));
    BWIcons.mount(c, name, { seed, date });
    return c;
  }

  function renderAlerts(alerts) {
    const b = document.getElementById('alert-banner');
    if (!alerts.length) { b.hidden = true; return; }
    const a = alerts[0];
    b.replaceChildren(
      el('div', 'head', a.event + (alerts.length > 1 ? '  +' + (alerts.length - 1) + ' more' : '')),
      el('div', 'meta', (a.headline || '') + (a.ends ? ' Until ' + fmt(a.ends, { weekday: 'short', hour: 'numeric', minute: '2-digit' }) + '.' : '')),
    );
    b.hidden = false;
  }

  function renderTonight(t) {
    const box = document.getElementById('tonight');
    const temp = el('div', 'temp', t.low + '°');
    temp.append(el('span', null, 'Low'));
    const info = el('div');
    info.append(el('div', 'label', 'Tonight · ' + fmt(t.date, { weekday: 'long' })), temp, pill(t.gust));
    box.replaceChildren(icon(t.icon, t.date, 1), info, el('p', 'text', t.text));
  }

  function renderWeek(days) {
    const list = document.getElementById('week');
    list.replaceChildren(...days.map((d, i) => {
      const li = el('li', 'card day');
      const name = el('div', 'name', i === 0 ? 'Today' : fmt(d.date, { weekday: 'short' }));
      name.append(el('span', 'date', fmt(d.date, { month: 'short', day: 'numeric' })));
      const temps = el('div', 'temps', d.high + '°');
      temps.append(el('span', 'lo', d.low + '°'));
      const desc = el('div', 'desc');
      desc.append(el('span', null, d.text));
      desc.append(pill(d.gust));
      li.append(name, icon(d.icon, d.date, 10 + i), desc, temps);
      return li;
    }));
  }

  async function load() {
    // TODO: live loader. Port the forecast logic from reference/BranfordWeather_7Day_Script.gs
    // (NWS forecast + grid gusts, bw7Icon_ wording-to-icon rules, BW_PACKNAME, NBM fill-in) and
    // return the same shape as BW.sampleForecast().
    if (BW.config.useSampleData) return BW.sampleForecast();
    throw new Error('Live forecast not wired yet');
  }

  load().then((f) => {
    document.getElementById('sample-note').hidden = !BW.config.useSampleData;
    document.getElementById('updated').textContent = 'Updated ' + fmt(f.updated, { weekday: 'short', hour: 'numeric', minute: '2-digit' });
    renderAlerts(f.alerts);
    renderTonight(f.tonight);
    renderWeek(f.days);
  }).catch((e) => {
    document.getElementById('week').replaceChildren(el('li', 'card', 'The forecast could not load. ' + e.message));
  });
})();
