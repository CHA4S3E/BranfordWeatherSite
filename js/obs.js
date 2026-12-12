/* Branford Weather: the latest report from the closest airport (Tweed-New Haven, KHVN).
   Two sources, and the newer report wins:
   1. The Iowa Environmental Mesonet (Iowa State), which carries the raw airport report (METAR) within minutes,
      including the extra reports the airport sends when the weather changes quickly. Decoded here.
   2. The NWS observations API, which can run up to an hour behind.
   BW.observation() returns { time, tempF, dewF, text, feelsF, windMph, gustMph, dir, isDay, src } or null. */
(function () {
  'use strict';
  const C = BW.config;

  /* ---- is the sun up at Branford (sun above -0.83°, as for sunrise and sunset) ---- */
  function sunUp(date) {
    const rad = Math.PI / 180, d = date.getTime() / 864e5 - 10957.5;          // days since 2000-01-01 12:00 UTC
    const g = (357.529 + 0.98560028 * d) * rad, q = 280.459 + 0.98564736 * d;
    const L = (q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * rad, e = (23.439 - 0.00000036 * d) * rad;
    const dec = Math.asin(Math.sin(e) * Math.sin(L)), ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
    const gmst = (18.697374558 + 24.06570982441908 * d) % 24, ha = (gmst * 15 + C.lon) * rad - ra;
    const alt = Math.asin(Math.sin(C.lat * rad) * Math.sin(dec) + Math.cos(C.lat * rad) * Math.cos(dec) * Math.cos(ha));
    return alt / rad > -0.83;
  }

  /* ---- feels like: NWS wind chill and heat index ---- */
  function feelsLike(t, dew, wind) {
    if (t == null) return null;
    if (t <= 50 && wind > 3) return Math.round(35.74 + 0.6215 * t - 35.75 * wind ** 0.16 + 0.4275 * t * wind ** 0.16);
    if (t >= 80 && dew != null) {
      const tc = (t - 32) / 1.8, dc = (dew - 32) / 1.8;
      const rh = 100 * Math.exp(17.625 * dc / (243.04 + dc)) / Math.exp(17.625 * tc / (243.04 + tc));
      let hi = 0.5 * (t + 61 + (t - 68) * 1.2 + rh * 0.094);
      if (hi >= 80) hi = -42.379 + 2.04901523 * t + 10.14333127 * rh - 0.22475541 * t * rh - 0.00683783 * t * t - 0.05481717 * rh * rh +
        0.00122874 * t * t * rh + 0.00085282 * t * rh * rh - 0.00000199 * t * t * rh * rh;
      return Math.round(hi);
    }
    return null;
  }

  /* ---- METAR decoding ---- */
  const PHEN = { DZ: 'Drizzle', RA: 'Rain', SN: 'Snow', SG: 'Snow Grains', PL: 'Ice Pellets', GR: 'Hail', GS: 'Small Hail',
    IC: 'Ice Crystals', UP: 'Precipitation', BR: 'Mist', FG: 'Fog', HZ: 'Haze', FU: 'Smoke', DU: 'Dust', SA: 'Sand', VA: 'Ash', SQ: 'Squalls' };
  const WX = /^(\+|-)?(MI|PR|BC|DR|BL|SH|TS|FZ)?((?:DZ|RA|SN|SG|IC|PL|GR|GS|UP|BR|FG|FU|VA|DU|SA|HZ|PY|SQ|FC|SS|DS)*)$/;
  const F = (c) => c * 9 / 5 + 32;

  function wxWords(tok) {
    const m = WX.exec(tok);
    if (!m || (!m[2] && !m[3])) return null;
    const ph = (m[3].match(/../g) || []).map((p) => PHEN[p]).filter(Boolean);
    if (m[2] === 'TS') return (m[1] === '+' ? 'Heavy ' : '') + 'Thunderstorm' + (ph.length ? 's and ' + ph.join(' and ') : '');
    if (!ph.length) return null;
    let s = ph.join(' and ');
    if (m[2] === 'FZ') s = 'Freezing ' + s;
    if (m[2] === 'SH') s += ' Showers';
    if (m[2] === 'BL') s = 'Blowing ' + s;
    if (m[2] === 'MI' || m[2] === 'BC' || m[2] === 'PR') s = 'Patchy ' + s;
    return (m[1] === '-' ? 'Light ' : m[1] === '+' ? 'Heavy ' : '') + s;
  }

  BW.decodeMetar = function (raw, now) {
    const all = String(raw || '').trim().split(/\s+/), rmk = all.indexOf('RMK'), body = rmk < 0 ? all : all.slice(0, rmk), rem = rmk < 0 ? [] : all.slice(rmk + 1);
    const o = { src: 'metar' };
    now = now || new Date();
    let sky = -1, wx = [];
    body.forEach((t) => {
      let m;
      if ((m = /^(\d{2})(\d{2})(\d{2})Z$/.exec(t))) {
        let d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), +m[1], +m[2], +m[3]));
        if (d - now > 864e5) d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, +m[1], +m[2], +m[3]));   // last month's report
        o.time = d.toISOString();
      } else if ((m = /^(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT$/.exec(t))) {
        o.windMph = Math.round(+m[2] * 1.15078); o.gustMph = m[3] ? Math.round(+m[3] * 1.15078) : null;
        o.dir = m[1] === 'VRB' ? null : +m[1];
      } else if ((m = /^(M?)(\d{2})\/(M?)(\d{2})?$/.exec(t))) {
        o.tempF = Math.round(F((m[1] ? -1 : 1) * +m[2])); if (m[4]) o.dewF = Math.round(F((m[3] ? -1 : 1) * +m[4]));
      } else if ((m = /^(FEW|SCT|BKN|OVC|VV)\d{3}/.exec(t))) {
        sky = Math.max(sky, { FEW: 1, SCT: 2, BKN: 3, OVC: 4, VV: 4 }[m[1]]);
      } else if (/^(CLR|SKC|NCD|NSC)$/.test(t)) {
        sky = Math.max(sky, 0);
      } else if (!/^VC/.test(t)) {
        const w = wxWords(t); if (w) wx.push(w);
      }
    });
    // the remarks' T group has temperature and dew point to a tenth of a degree
    rem.forEach((t) => {
      const m = /^T([01])(\d{3})([01])(\d{3})$/.exec(t);
      if (m) { o.tempF = Math.round(F((m[1] === '1' ? -1 : 1) * m[2] / 10)); o.dewF = Math.round(F((m[3] === '1' ? -1 : 1) * m[4] / 10)); }
    });
    if (!o.time || o.tempF == null) return null;
    o.isDay = sunUp(new Date(o.time));
    const skyText = sky < 0 ? '' : [o.isDay ? 'Sunny' : 'Clear', o.isDay ? 'Mostly Sunny' : 'Mostly Clear', 'Partly Cloudy', 'Mostly Cloudy', 'Overcast'][sky];
    // weather first (rain, snow...); mist and haze on their own go after the sky ("Mostly Cloudy, Mist")
    const precip = wx.filter((w) => !/^(Mist|Haze)$/.test(w));
    o.text = precip.length ? precip.join(', ') : [skyText, ...wx].filter(Boolean).join(', ');
    o.feelsF = feelsLike(o.tempF, o.dewF, o.windMph || 0);
    return o;
  };

  // find the METAR in an IEM answer, wherever it sits ("raw" field)
  function findRaw(x) {
    if (typeof x === 'string') return /^(METAR |SPECI )?K[A-Z0-9]{3} \d{6}Z/.test(x) ? x : null;
    if (x && typeof x === 'object') for (const k of Object.keys(x)) { const r = findRaw(x[k]); if (r) return r; }
    return null;
  }

  async function fromIEM() {
    const id = C.station.id.replace(/^K/, ''), net = 'CT_ASOS';
    for (const url of ['https://mesonet.agron.iastate.edu/json/current.py?station=' + id + '&network=' + net,
      'https://mesonet.agron.iastate.edu/api/1/currents.json?station=' + id + '&network=' + net]) {
      try {
        const r = await fetch(url, { cache: 'no-store' });
        if (!r.ok) continue;
        const raw = findRaw(await r.json());
        const o = raw && BW.decodeMetar(raw.replace(/^(METAR|SPECI) /, ''), new Date());
        if (o) return Object.assign(o, { src: 'iem' });
      } catch (e) { /* try the next */ }
    }
    return null;
  }

  async function fromNWS() {
    const r = await fetch('https://api.weather.gov/stations/' + C.station.id + '/observations?limit=6', { headers: { Accept: 'application/geo+json' } });
    if (!r.ok) return null;
    const p = ((await r.json()).features || []).map((x) => x.properties).find((q) => q.temperature && q.temperature.value != null);
    if (!p) return null;
    const cF = (c) => (c == null ? null : Math.round(F(c))), mph = (k) => (k == null ? null : Math.round(k / 1.609344));
    // the NWS carries the raw report too: decode it so both sources read the same way
    const dec = p.rawMessage ? BW.decodeMetar(p.rawMessage.replace(/^(METAR|SPECI) /, ''), new Date(p.timestamp)) : null;
    const o = { src: 'nws', time: p.timestamp, tempF: cF(p.temperature.value), dewF: cF(p.dewpoint && p.dewpoint.value),
      text: p.textDescription || (dec && dec.text) || '', windMph: mph(p.windSpeed && p.windSpeed.value), gustMph: mph(p.windGust && p.windGust.value),
      dir: p.windDirection ? p.windDirection.value : null,
      isDay: p.icon ? /\/day\//.test(p.icon) : sunUp(new Date(p.timestamp)) };
    o.feelsF = cF((p.windChill && p.windChill.value) != null ? p.windChill.value : (p.heatIndex && p.heatIndex.value));
    return o;
  }

  // the newer of the two, if it is less than 3 hours old
  BW.observation = async function () {
    const got = (await Promise.all([fromIEM().catch(() => null), fromNWS().catch(() => null)])).filter(Boolean);
    got.sort((a, b) => new Date(b.time) - new Date(a.time));
    const o = got[0];
    return o && Date.now() - new Date(o.time) < 3 * 36e5 ? o : null;
  };
})();
