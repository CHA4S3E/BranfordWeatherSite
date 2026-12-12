/* Branford Weather: site-wide settings and shared rules. */
window.BW = window.BW || {};

BW.config = {
  place: 'Branford, CT',
  lat: 41.2795,
  lon: -72.8151,
  timeZone: 'America/New_York',
  nwsPoint: 'https://api.weather.gov/points/41.2795,-72.8151',
  nwsAlerts: 'https://api.weather.gov/alerts/active?point=41.2795,-72.8151',
  // when true the home page renders js/sample-forecast.js instead of live data
  useSampleData: true,
  social: {
    facebook: 'https://www.facebook.com/BranfordCTWeather',
    instagram: 'https://www.instagram.com/branfordctweather',
    x: 'https://x.com/BranfordCTWx',
  },
};

/* Wind level pills, from the 7-day graphic (BW7_WIND in reference/BranfordWeather_7Day_Script.gs):
   a day's level is the highest level whose lowest gust (mph) the day's top gust reaches.
   Same rule as bw7WindLevel_; the day's gust is the highest from 6 AM to 6 AM the next morning. */
BW.windLevels = [
  { min: 0,  label: 'Calm Winds',      color: '#C8D8FF' },
  { min: 8,  label: 'Small Breeze',    color: '#CFEACF' },
  { min: 17, label: 'Moderate Breeze', color: '#98C888' },
  { min: 25, label: 'Moderate Winds',  color: '#F2C94C' },
  { min: 36, label: 'Strong Winds',    color: '#EE9650' },
  { min: 59, label: 'Extreme Winds',   color: '#E86A6A' },
  { min: 74, label: 'Hurricane Winds', color: '#A68FE0' },
];

BW.windLevel = function (gustMph) {
  let level = BW.windLevels[0];
  for (const l of BW.windLevels) if (gustMph >= l.min) level = l;
  return level;
};
