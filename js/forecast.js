/* Branford Weather: the forecast the site shows.
   1. Our own 7-day (data/forecast.json, written by the 7-day Apps Script) always comes first, from the
      moment it goes live (8 AM on its first day if it was made the night before).
   2. Days it does not cover (the days revealed as the week moves on) come from the NWS, run through the
      same rules as the graphic, until the next 7-day goes live.
   3. If the NWS breaks sharply from our forecast on a day (BW.overrideRules), that part of the day shows
      the NWS and the card says so. */
(function () {
  'use strict';

  // the newest of our forecasts that has gone live
  function liveForecast(file, now) {
    const list = (file && file.forecasts) || [];
    return list.filter((f) => new Date(f.releaseAt) <= now)
      .sort((a, b) => (a.releaseAt < b.releaseAt ? 1 : -1))[0] || null;
  }

  // kind of weather an icon shows, and whether it is likely (no -day/-night "chance" suffix)
  function kind(icon) {
    const s = String(icon || '');
    const k = /tstorms|tropical/.test(s) ? 'storms' : /snow|flurries|blizzard/.test(s) ? 'snow'
      : /sleet|freezing|wintry/.test(s) ? 'ice' : /rain|showers/.test(s) ? 'rain' : 'dry';
    return { k, likely: k !== 'dry' && !/-(day|night)$/.test(s) };
  }
  // should the NWS icon replace ours?
  function iconBreaks(ours, nws) {
    if (!ours || !nws) return false;
    const a = kind(ours), b = kind(nws);
    if (b.likely && b.k !== a.k) return true;           // NWS: likely rain/snow/ice/storms of another kind (or where we have none)
    if (a.likely && b.k === 'dry') return true;          // ours: likely precipitation, NWS: dry
    return false;
  }
  const level = (label) => BW.windLevels.findIndex((l) => l.label === label);

  function merge(ours, n) {
    const R = BW.overrideRules, d = Object.assign({}, ours, { src: 'bw', changed: [] });
    if (!n) return d;
    // our blanks are filled from the NWS
    if (d.high == null && n.hasDay) d.high = n.high;
    if (d.low == null && n.hasNight) d.low = n.low;
    if (!d.dayIcon && n.hasDay) d.dayIcon = BW7.packName(n.dayIcon);
    if (!d.nightIcon && n.hasNight) d.nightIcon = BW7.packName(n.nightIcon);
    if (!d.wind) { d.wind = n.wind; d.gust = n.gust; }
    if (!d.summary) d.summary = n.summary;
    if (!n.nwsDay && !n.nwsNight) return d;           // only real NWS periods override us, never the NBM fill-in
    const why = [];
    if (n.nwsDay && d.high != null && Math.abs(n.high - d.high) >= R.tempDiff) { why.push('High ' + d.high + '° → ' + n.high + '°'); d.high = n.high; d.changed.push('high'); }
    if (n.nwsNight && d.low != null && Math.abs(n.low - d.low) >= R.tempDiff) { why.push('Low ' + d.low + '° → ' + n.low + '°'); d.low = n.low; d.changed.push('low'); }
    const nd = n.nwsDay ? BW7.packName(n.dayIcon) : null, nn = n.nwsNight ? BW7.packName(n.nightIcon) : null;
    if (iconBreaks(d.dayIcon, nd)) { why.push('Daytime: ' + BW.iconText(nd)); d.dayIcon = nd; d.summary = n.summary; d.changed.push('dayIcon'); }
    if (iconBreaks(d.nightIcon, nn)) { why.push('Night: ' + BW.iconText(nn)); d.nightIcon = nn; d.changed.push('nightIcon'); }
    if (d.wind && n.wind && Math.abs(level(n.wind) - level(d.wind)) >= R.windLevels) { why.push(d.wind + ' → ' + n.wind); d.wind = n.wind; d.gust = n.gust; d.changed.push('wind'); }
    d.why = why;
    return d;
  }

  // plain words for an icon name ('snow-night' -> 'Chance of snow')
  const WORDS = { 'clear-day': 'Sunny', 'clear-night': 'Clear', 'mostly-sunny': 'Mostly sunny', 'mostly-clear-night': 'Mostly clear',
    'partly-cloudy-day': 'Partly cloudy', 'partly-cloudy-night': 'Partly cloudy', 'mostly-cloudy-day': 'Mostly cloudy',
    'mostly-cloudy-night': 'Mostly cloudy', cloudy: 'Cloudy', fog: 'Fog', smoke: 'Smoke', windy: 'Windy', 'tropical-system': 'Tropical system',
    'heavy-rain': 'Heavy rain', 'heavy-snow': 'Heavy snow', blizzard: 'Blizzard', 'freezing-rain': 'Freezing rain', 'tstorms-rain': 'Storms and rain' };
  const BASE = { showers: 'showers', rain: 'rain', tstorms: 'storms', 'tstorms-rain': 'storms and rain', flurries: 'flurries', snow: 'snow', 'wintry-mix': 'a wintry mix', sleet: 'sleet' };
  BW.iconText = function (icon) {
    if (!icon) return '';
    if (WORDS[icon]) return WORDS[icon];
    const m = /^(.*?)(-day|-night)?$/.exec(icon), b = BASE[m[1]];
    if (!b) return icon.replace(/-/g, ' ');
    return m[2] ? 'Chance of ' + b : b.charAt(0).toUpperCase() + b.slice(1);
  };

  BW.loadForecast = async function () {
    const now = BW.now(), today = BW.todayISO();
    const dates = Array.from({ length: 7 }, (_, i) => BW7.addDays(today, i));
    const [file, nws] = await Promise.all([BW.getJSON('data/forecast.json').catch(() => null), BW.nwsDays(dates)]);
    const ours = liveForecast(file, now);
    const days = dates.map((iso) => {
      const o = ours && ours.days.find((d) => d.date === iso);
      const n = nws.days[iso];
      if (o) return merge(o, n);
      if (!n) return { date: iso, src: 'none' };
      return { date: iso, src: 'nws', high: n.hasDay ? n.high : null, low: n.hasNight ? n.low : null,
        dayIcon: n.hasDay ? BW7.packName(n.dayIcon) : null, nightIcon: n.hasNight ? BW7.packName(n.nightIcon) : null,
        wind: n.wind, gust: n.gust, summary: n.summary, model: n.src };
    });
    // our forecast counts as current only while it still covers today
    const current = !!(ours && ours.days.some((d) => d.date === today));
    return { now, today, ours, current, days, nwsOk: nws.ok, nwsUpdated: nws.updated };
  };
})();
