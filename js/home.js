/* Branford Weather: home page (tonight, 7-day, the week ahead). */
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
    if (name) BWIcons.mount(c, name, { seed, date });
    return c;
  }

  // "NWS update" tag: tap or click to show what changed
  function nwsTag(d, card) {
    if (!d.why || !d.why.length) return null;
    const t = el('button', 'tag', 'NWS update');
    t.type = 'button';
    t.setAttribute('aria-expanded', 'false');
    const box = el('div', 'why', 'The National Weather Service forecast has changed sharply since our 7-day. ' + d.why.join(' · ') + '.');
    box.hidden = true;
    t.addEventListener('click', () => { box.hidden = !box.hidden; t.setAttribute('aria-expanded', String(!box.hidden)); });
    card.append(box);
    return t;
  }

  function renderTonight(f) {
    const box = document.getElementById('tonight'), d = f.days[0];
    if (!d || d.low == null || !d.nightIcon) { box.hidden = true; return; }
    const temp = el('div', 'temp', d.low + '°');
    temp.append(el('span', null, 'Low'));
    const info = el('div');
    info.append(el('div', 'label', 'Tonight · ' + BW.fmtDay(d.date, { weekday: 'long' })), temp);
    const p = pill(d.wind, d.gust); if (p) info.append(p);
    const text = el('p', 'text', BW.iconText(d.nightIcon) + '.');
    box.replaceChildren(icon(BW.nightSlot(d.nightIcon), BW.nightOf(d.date), 1, BW.iconText(d.nightIcon)), info, text);
    if (d.changed && d.changed.includes('nightIcon')) text.append(' ', nwsTag(d, box));
    box.hidden = false;
  }

  function renderWeek(f) {
    const list = document.getElementById('week');
    list.replaceChildren(...f.days.map((d, i) => {
      const li = el('li', 'card day' + (d.src === 'bw' ? '' : ' from-nws'));
      const name = el('div', 'name', i === 0 ? 'Today' : BW.fmtDay(d.date, { weekday: 'short' }));
      name.append(el('span', 'date', BW.fmtDay(d.date, { month: 'short', day: 'numeric' })));
      if (d.src === 'none') {
        li.append(name, el('div', 'desc', 'Forecast not available right now.'));
        return li;
      }
      // high on top, then that night's icon beside the low, as on the 7-day graphic
      const temps = el('div', 'temps');
      temps.append(el('div', 'hi', d.high != null ? d.high + '°' : '–'));
      const night = el('div', 'night');
      if (d.nightIcon && d.dayIcon) night.append(icon(BW.nightSlot(d.nightIcon), BW.nightOf(d.date), 30 + i, BW.iconText(d.nightIcon)));
      night.append(el('span', 'lo', d.low != null ? d.low + '°' : '–'));
      temps.append(night);
      const desc = el('div', 'desc');
      desc.append(el('span', null, d.summary || BW.iconText(d.dayIcon || d.nightIcon)));
      const tags = el('span', 'tags');
      const p = pill(d.wind, d.gust); if (p) tags.append(p);
      const t = nwsTag(d, li); if (t) tags.append(t);
      if (d.src === 'nws') {
        const nbm = d.model && !/^nws/.test(d.model) ? d.model : null;   // past the end of the NWS forecast
        const s = el('span', 'tag src', nbm || 'NWS');
        s.title = 'Not in our latest 7-day yet: this day is from ' + (nbm ? 'the ' + (nbm === 'NBM' ? 'National Blend of Models (NBM)' : nbm) + ', since the National Weather Service forecast does not reach it yet.' : 'the National Weather Service forecast.');
        tags.append(s);
      }
      desc.append(tags);
      const ic = d.dayIcon ? icon(d.dayIcon, new Date(), 10 + i) : icon(BW.nightSlot(d.nightIcon), BW.nightOf(d.date), 10 + i, BW.iconText(d.nightIcon));
      li.prepend(name, ic, desc, temps);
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
    renderTonight(f);
    renderWeek(f);
    renderWeekAhead(f);
    document.getElementById('nws-note').hidden = f.days.every((d) => d.src === 'bw');
  }).catch((e) => {
    document.getElementById('week').replaceChildren(el('li', 'card', 'The forecast could not load. ' + e.message));
  });
})();
