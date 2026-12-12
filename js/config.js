/* Branford Weather: site-wide settings and shared helpers. */
window.BW = window.BW || {};

BW.config = {
  place: 'Branford, CT',
  lat: 41.2795,
  lon: -72.8151,
  timeZone: 'America/New_York',
  nwsPoint: 'https://api.weather.gov/points/41.2795,-72.8151',
  nwsAlerts: 'https://api.weather.gov/alerts/active?point=41.2795,-72.8151',
  // current conditions: the closest NWS observing station, Tweed-New Haven Airport
  station: { id: 'KHVN', name: 'Tweed-New Haven' },
  social: {
    facebook: 'https://www.facebook.com/BranfordCTWeather',
    instagram: 'https://www.instagram.com/branfordctweather',
    x: 'https://x.com/BranfordCTWx',
  },
};

/* Wind level pills, from the 7-day graphic (BW7_WIND in reference/BranfordWeather_7Day_Script.gs).
   The forecast file carries the level name the slide shows; this table gives its color. */
BW.windLevels = [
  { min: 0,  label: 'Calm Winds',      color: '#C8D8FF' },
  { min: 8,  label: 'Small Breeze',    color: '#CFEACF' },
  { min: 17, label: 'Moderate Breeze', color: '#98C888' },
  { min: 25, label: 'Moderate Winds',  color: '#F2C94C' },
  { min: 36, label: 'Strong Winds',    color: '#EE9650' },
  { min: 59, label: 'Extreme Winds',   color: '#E86A6A' },
  { min: 74, label: 'Hurricane Winds', color: '#A68FE0' },
];
/* When the NWS breaks sharply from Branford Weather's own 7-day, the site shows the NWS for that part of
   the day (and marks the card). Only real NWS periods can do this, never the NBM fill-in. */
BW.overrideRules = {
  tempDiff: 10,      // °F: a high or low this far from ours is replaced
  windLevels: 2,     // wind pill this many levels away from ours is replaced
  // conditions: replaced when the NWS has likely precipitation (no "chance") of a different kind than ours
  // (rain, snow, ice, storms), or when ours has likely precipitation and the NWS has none at all
};
// '#RRGGBB' helpers for the wind pills (same math as bw7Tint_ in the script)
BW.hexAlpha = (h, a) => 'rgba(' + [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)).join(',') + ',' + a + ')';
BW.tint = (h, a) => '#' + [1, 3, 5].map((i) => { const v = parseInt(h.substr(i, 2), 16); return ('0' + Math.round(v + (255 - v) * a).toString(16)).slice(-2); }).join('');
// an any-time icon (rain, snow, cloudy...) in a night spot uses its night-shaded twin ('night-rain') when the
// icon set has one: the same rule as bwPackBlob_ in the 7-day script
BW.nightSlot = (icon) => (icon && !/-(day|night)$/.test(icon) && window.BWIcons && BWIcons.names.includes('night-' + icon) ? 'night-' + icon : icon);
BW.windByLabel = (label) => BW.windLevels.find((l) => l.label.toLowerCase() === String(label || '').toLowerCase()) || null;

/* ---- dates: forecast dates are 'YYYY-MM-DD' calendar days in Branford ---- */
// the time the page treats as now; ?now=2026-12-13T07:30-05:00 in the address previews another moment (for testing)
BW.now = () => { const q = new URLSearchParams(location.search).get('now'); const d = q ? new Date(q) : null; return d && !isNaN(d) ? d : new Date(); };
BW.todayISO = () => BW.now().toLocaleDateString('en-CA', { timeZone: BW.config.timeZone });
BW.isoDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d, 12)); };
BW.addDays = (iso, n) => new Date(BW.isoDate(iso).getTime() + n * 864e5).toISOString().slice(0, 10);
BW.fmtDay = (iso, opts) => BW.isoDate(iso).toLocaleDateString('en-US', Object.assign({ timeZone: 'UTC' }, opts));
// that night's date for the moon phase (about 10 PM in Branford)
BW.nightOf = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + 1, 3)); };
BW.fmtIssued = (s) => new Date(s).toLocaleString('en-US', { timeZone: BW.config.timeZone, weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

/* ---- small DOM helpers (all text goes in as text, never as markup) ---- */
BW.el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
BW.paragraphs = (text) => String(text || '').split(/\n\s*\n|\n/).map((t) => t.trim()).filter(Boolean).map((t) => BW.el('p', null, t));
BW.getJSON = async (path) => {
  const r = await fetch(path, { cache: 'no-cache' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
};
