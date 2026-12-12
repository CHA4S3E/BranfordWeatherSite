/* Branford Weather: forecast discussion archive (data/discussions.json, written by the 7-day Apps Script). */
(function () {
  'use strict';
  const el = BW.el, list = document.getElementById('discussions');
  // no file yet (before the first 7-day is published) means no discussions yet
  BW.getJSON('../data/discussions.json').catch((e) => { if (/404/.test(e.message)) return []; throw e; }).then((all) => {
    const now = BW.now();
    const live = all.filter((d) => !d.releaseAt || new Date(d.releaseAt) <= now);
    if (!live.length) { list.replaceChildren(el('p', 'card muted', 'No forecast discussions yet. The first one arrives with the next 7-day forecast.')); return; }
    list.replaceChildren(...live.map((d, i) => {
      const a = el('article', 'card discussion');
      a.id = 'week-' + d.start;
      a.append(
        el('h2', null, (i === 0 ? 'Latest · ' : '') + 'Week of ' + BW.fmtDay(d.start, { month: 'long', day: 'numeric' }) + ' – ' + BW.fmtDay(BW7.addDays(d.start, 6), { month: 'long', day: 'numeric', year: 'numeric' })),
        el('div', 'posted', 'Posted ' + BW.fmtIssued(d.releaseAt || d.issued)),
        ...BW.paragraphs(d.text));
      return a;
    }));
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }).catch(() => list.replaceChildren(el('p', 'card muted', 'The forecast discussions could not load. Try again in a minute.')));
})();
