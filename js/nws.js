/* Branford Weather: live NWS forecast days, built the same way the 7-day script's bw7Nws does
   (same icon, summary and wind rules from js/bw7-rules.js), with the NBM fill-in for days the NWS
   forecast does not reach yet. Returns { days: {iso: day}, updated, ok } and never throws. */
(function () {
  'use strict';
  const C = BW.config;
  const getGeo = async (url) => {
    const r = await fetch(url, { headers: { Accept: 'application/geo+json' } });
    if (!r.ok) throw new Error('NWS ' + r.status);
    return r.json();
  };

  // forecast and grid URLs for Branford, remembered for a week
  async function points() {
    const key = 'bw:points:' + C.lat + ',' + C.lon;
    try { const v = JSON.parse(localStorage.getItem(key) || 'null'); if (v && Date.now() - v.at < 7 * 864e5) return v; } catch (e) { /* no storage */ }
    const p = (await getGeo(C.nwsPoint)).properties;
    const v = { fc: p.forecast, grid: p.forecastGridData, at: Date.now() };
    try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* no storage */ }
    return v;
  }

  function dayFrom(iso, D, N, grid) {
    const o = { date: iso, src: 'nws' };
    if (D) { o.high = D.temperature; o.dayIcon = BW7.icon(D, true); }
    if (N) { o.low = N.temperature; o.nightIcon = BW7.icon(N, false); }
    const g = grid ? BW7.gustDay(grid, iso) : null;
    let gtxt = 0, sus = 0;
    [D, N].forEach((p) => {
      if (!p) return;
      const m = /gusts? (?:as high as|up to|around|of) (\d+)/i.exec(p.detailedForecast || ''); if (m) gtxt = Math.max(gtxt, +m[1]);
      const w = String(p.windSpeed || '').match(/\d+/g); if (w) sus = Math.max(sus, ...w.map(Number));
    });
    if (D || N) { o.gust = g !== null ? Math.max(g, gtxt) : (gtxt || Math.round(sus * 1.35)); o.wind = BW7.windLevel(o.gust); }
    o.summary = BW7.summary(D, N);
    return o;
  }

  async function nbm(dates) {
    const base = 'https://api.open-meteo.com/v1/forecast?latitude=' + C.lat + '&longitude=' + C.lon +
      '&hourly=temperature_2m,cloud_cover,precipitation_probability,precipitation,snowfall,wind_gusts_10m,wind_speed_10m' +
      '&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America%2FNew_York&start_date=' + dates[0] + '&end_date=' + BW7.addDays(dates[dates.length - 1], 1);
    for (const [model, label] of [['ncep_nbm_conus', 'NBM'], ['gfs_seamless', 'GFS'], ['', 'model blend']]) {
      try {
        const r = await fetch(base + (model ? '&models=' + model : ''));
        if (!r.ok) continue;
        const h = (await r.json()).hourly;
        if (!h || !h.time || !h.temperature_2m || h.temperature_2m.filter((v) => v !== null).length < 24) continue;
        return { h, label };
      } catch (e) { /* try the next model */ }
    }
    return null;
  }

  // days: list of 'YYYY-MM-DD' wanted
  BW.nwsDays = async function (dates) {
    const out = { days: {}, ok: false, updated: null };
    let fc = null, grid = null;
    try {
      const pts = await points();
      [fc, grid] = await Promise.all([getGeo(pts.fc), getGeo(pts.grid).catch(() => null)]);
    } catch (e) { return out; }
    out.ok = true;
    out.updated = fc.properties.updateTime || fc.properties.updated || null;
    const per = fc.properties.periods || [];
    const miss = [];
    dates.forEach((iso) => {
      let D = null, N = null;
      per.forEach((p) => { if (String(p.startTime).substr(0, 10) === iso) { if (p.isDaytime) D = D || p; else N = N || p; } });
      if (D || N) out.days[iso] = Object.assign(dayFrom(iso, D, N, grid), { hasDay: !!D, hasNight: !!N, nwsDay: !!D, nwsNight: !!N });
      if (!D || !N) miss.push(iso);
    });
    // days past the end of the NWS forecast: NBM, shaped like NWS periods so the same rules apply
    if (miss.length) {
      const nb = await nbm(miss).catch(() => null);
      // (as in bw7Nws: only the half of the day the NWS is missing is filled)
      if (nb) miss.forEach((iso) => {
        const o = out.days[iso] || { date: iso, src: nb.label, hasDay: false, hasNight: false };
        const D = o.hasDay ? null : BW7.nbmPeriod(nb.h, iso, true), N = o.hasNight ? null : BW7.nbmPeriod(nb.h, iso, false);
        if (!D && !N) return;
        if (D) { o.high = D.temperature; o.dayIcon = BW7.icon(D, true); o.hasDay = true; }
        if (N) { o.low = N.temperature; o.nightIcon = BW7.icon(N, false); o.hasNight = true; }
        o.gust = Math.max(o.gust || 0, ...[D, N].filter(Boolean).map((p) => p._gust)); o.wind = BW7.windLevel(o.gust);
        if (!o.summary || D) o.summary = BW7.summary(D, N);
        if (o.src === 'nws') o.src = 'nws+' + nb.label;
        out.days[iso] = o;
      });
    }
    return out;
  };
})();
