/* Branford Weather: home page (right now and tonight, the 7-day, the week ahead). */
(function () {
  'use strict';
  const el = BW.el;

  function pill(label, gust) {
    const lvl = BW.windByLabel(label);
    if (!lvl) return null;
    // styled like the graphic's wind pills: the level color at 24% over navy as the fill, a solid border
    // in that color, and near-white text with a light tint of it
    const p = el('span', 'pill', lvl.label);
    p.style.background = BW.hexAlpha(lvl.color, 0.24);
    p.style.borderColor = lvl.color;
    p.style.color = BW.tint(lvl.color, 0.8);
    if (gust != null) p.title = 'Gusts up to ' + gust + ' mph';
    return p;
  }

  function icon(name, date, seed, label) {
    const c = document.createElement('canvas');
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', label || BW.iconText(name));
    if (name) c.bwIcon = BWIcons.mount(c, name, { seed, date });   // (.stop() ends its animation)
    return c;
  }

  // "NWS update" tag: tap or click to show what changed
  // (returns [tag, box] to put in place, or [])
  function nwsTag(d) {
    if (!d.why || !d.why.length) return [];
    const t = el('button', 'tag', 'NWS update');
    t.type = 'button';
    t.setAttribute('aria-expanded', 'false');
    const box = el('div', 'why', 'The National Weather Service forecast has changed sharply since our 7-day. ' + d.why.join(' · ') + '.');
    box.hidden = true;
    t.addEventListener('click', () => { box.hidden = !box.hidden; t.setAttribute('aria-expanded', String(!box.hidden)); });
    return [t, box];
  }

  /* ---- the top bar: right now (latest observation at the closest NWS station) and tonight ---- */
  const cToF = (c) => (c == null ? null : Math.round(c * 9 / 5 + 32));
  const kmhToMph = (k) => (k == null ? null : Math.round(k / 1.609344));
  const compass = (deg) => (deg == null ? '' : ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(deg / 45) % 8]);

  async function observation() {
    const st = BW.config.station;
    const r = await fetch('https://api.weather.gov/stations/' + st.id + '/observations?limit=6', { headers: { Accept: 'application/geo+json' } });
    if (!r.ok) throw new Error('NWS ' + r.status);
    // the newest report with a temperature, if it is less than 3 hours old
    const o = ((await r.json()).features || []).map((x) => x.properties).find((p) => p.temperature && p.temperature.value != null);
    if (!o || Date.now() - new Date(o.timestamp) > 3 * 36e5) return null;
    return o;
  }

  function nowPanel(o) {
    const temp = cToF(o.temperature.value);
    const feels = cToF((o.windChill && o.windChill.value) != null ? o.windChill.value : (o.heatIndex && o.heatIndex.value));
    const text = o.textDescription || '';
    const isDay = /\/day\//.test(o.icon || '') || (!o.icon && (() => { const h = +BW.now().toLocaleString('en-US', { timeZone: BW.config.timeZone, hour: 'numeric', hour12: false }); return h >= 7 && h < 17; })());
    const name = text ? BW7.packName(BW7.icon({ shortForecast: text, probabilityOfPrecipitation: { value: 80 } }, isDay)) : null;
    const box = el('div', 'panel now');
    box.append(el('div', 'label', 'Right now'));
    const row = el('div', 'row');
    if (name) row.append(icon(isDay ? name : BW.nightSlot(name), isDay ? new Date() : BW.nightOf(BW.todayISO()), 2, text));
    const info = el('div', 'info');
    info.append(el('div', 'temp', temp + '°'), el('div', 'cond', text || '–'));
    if (feels != null && Math.abs(feels - temp) >= 2) info.append(el('div', 'meta', 'Feels like ' + feels + '°'));
    const spd = kmhToMph(o.windSpeed && o.windSpeed.value), gst = kmhToMph(o.windGust && o.windGust.value);
    info.append(el('div', 'meta', !spd ? 'Wind calm' : 'Wind ' + compass(o.windDirection && o.windDirection.value) + ' ' + spd + ' mph' + (gst ? ', gusts ' + gst : '')));
    row.append(info);
    box.append(row, el('div', 'src', BW.config.station.name + ' · ' + new Date(o.timestamp).toLocaleTimeString('en-US', { timeZone: BW.config.timeZone, hour: 'numeric', minute: '2-digit' })));
    return box;
  }

  function tonightPanel(d) {
    if (!d || d.low == null || !d.nightIcon) return null;
    const box = el('div', 'panel tonight');
    box.append(el('div', 'label', 'Tonight'));
    const row = el('div', 'row');
    row.append(icon(BW.nightSlot(d.nightIcon), BW.nightOf(d.date), 1, BW.iconText(d.nightIcon)));
    const info = el('div', 'info');
    const temp = el('div', 'temp lo', d.low + '°');
    temp.append(el('span', null, 'Low'));
    info.append(temp, el('div', 'cond', BW.iconText(d.nightIcon)));
    const p = pill(d.wind, d.gust); if (p) info.append(p);
    row.append(info);
    box.append(row);
    if (d.changed && d.changed.includes('nightIcon')) box.append(...nwsTag(d));
    return box;
  }

  function renderTop(f) {
    const bar = document.getElementById('topbar');
    const tonight = tonightPanel(f.days[0]);
    let shown = null, nowBox = null;
    const show = () => {
      bar.replaceChildren(...[nowBox, tonight].filter(Boolean));
      bar.classList.toggle('one', bar.children.length === 1);
      bar.hidden = !bar.children.length;
    };
    show();
    // Tweed reports about once an hour, plus extra reports when the weather changes quickly,
    // so check every 5 minutes while the page is open (and right away when it comes back into view)
    const check = () => observation().then((o) => {
      const stamp = o ? o.timestamp : null;
      if (stamp === shown) return;
      if (nowBox) nowBox.querySelectorAll('canvas').forEach((c) => c.bwIcon && c.bwIcon.stop());   // the old reading's icon
      shown = stamp; nowBox = o ? nowPanel(o) : null; show();
    }).catch(() => {});
    check();
    setInterval(() => { if (!document.hidden) check(); }, 5 * 60e3);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  }

  /* ---- the 7-day: cards laid out like the 7-day graphic ---- */
  function renderWeek(f) {
    const list = document.getElementById('week');
    list.replaceChildren(...f.days.map((d, i) => {
      const li = el('li', 'card day');
      const head = el('div', 'head');
      head.append(el('div', 'name', i === 0 ? 'Today' : BW.fmtDay(d.date, { weekday: 'short' })),
        el('div', 'date', BW.fmtDay(d.date, { month: 'numeric', day: 'numeric' })));
      li.append(head);
      if (d.src === 'none') { li.append(el('div', 'sum', 'Forecast not available right now.')); return li; }
      const body = el('div', 'body');
      // big day icon and the high; later in the evening, when today has no daytime left, tonight's icon
      body.append(d.dayIcon ? icon(d.dayIcon, new Date(), 10 + i) : icon(BW.nightSlot(d.nightIcon), BW.nightOf(d.date), 10 + i, BW.iconText(d.nightIcon)));
      body.append(el('div', 'hi', d.high != null ? d.high + '°' : '–'));
      // then a line, and that night: icon on the left, "Tonight" and the low on the right
      const night = el('div', 'night');
      if (d.nightIcon && d.dayIcon) night.append(icon(BW.nightSlot(d.nightIcon), BW.nightOf(d.date), 30 + i, BW.iconText(d.nightIcon)));
      const lo = el('div', 'lo');
      lo.append(el('span', 'k', 'Tonight'), el('span', 'v', d.low != null ? d.low + '°' : '–'));
      night.append(lo);
      body.append(night);
      const p = pill(d.wind, d.gust); if (p) body.append(p);
      body.append(el('div', 'sum', d.summary || BW.iconText(d.dayIcon || d.nightIcon)));
      body.append(...nwsTag(d));
      li.append(body);
      return li;
    }));
  }

  function renderPosted(f) {
    const u = document.getElementById('updated');
    if (f.current) u.textContent = 'Our 7-day, posted ' + BW.fmtIssued(f.ours.releaseAt);
    else if (!f.nwsOk) u.textContent = 'Forecast unavailable right now';
    else u.textContent = 'From the National Weather Service' + (f.ours ? ' until our next 7-day' : '');
  }

  function renderWeekAhead(f) {
    const box = document.getElementById('week-ahead');
    const o = f.ours;
    if (!f.current || !o.week) { box.hidden = true; return; }
    const stats = el('div', 'stats');
    const stat = (label, val, sub) => { const s = el('div', 'stat'); s.append(el('div', 'k', label), el('div', 'v', val), el('div', 'sub', sub)); return s; };
    const hs = o.days.filter((d) => d.high != null), ls = o.days.filter((d) => d.low != null);
    if (hs.length) { const mx = Math.max(...hs.map((d) => d.high)); stats.append(stat('Warmest', mx + '°', BW.fmtDay(hs.find((d) => d.high === mx).date, { weekday: 'long' }))); }
    if (ls.length) { const mn = Math.min(...ls.map((d) => d.low)); stats.append(stat('Coolest', mn + '°', BW.fmtDay(ls.find((d) => d.low === mn).date, { weekday: 'long' }) + ' night')); }
    if (o.normals) stats.append(stat('Normal', o.normals.high + '° / ' + o.normals.low + '°', 'High / low this week'));
    const more = el('a', 'more', 'All forecast discussions');
    more.href = 'discussion/';
    box.replaceChildren(el('h2', null, 'The Week Ahead'), ...BW.paragraphs(o.week), stats, more);
    box.hidden = false;
  }

  BW.loadForecast().then((f) => {
    renderPosted(f);
    renderTop(f);
    renderWeek(f);
    renderWeekAhead(f);
    document.getElementById('nws-note').hidden = !f.days.some((d) => d.why && d.why.length);
  }).catch((e) => {
    document.getElementById('week').replaceChildren(el('li', 'card', 'The forecast could not load. ' + e.message));
  });
})();
