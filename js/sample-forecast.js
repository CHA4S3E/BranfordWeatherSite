/* SAMPLE DATA ONLY: placeholder forecast so the layout can be built and reviewed before the
   live NWS / NBM data is wired in. Dates are generated from today so night icons show the real
   moon phase. Delete this file (and set BW.config.useSampleData = false) once live data is in.

   Shape the live loader must return (keep it this way so the page code does not change):
   {
     updated: Date,
     alerts: [{ event, headline, ends: Date, url }],
     tonight: { date: Date, icon, low, text, gust },
     days: [{ date: Date, icon, nightIcon, high, low, text, gust }]   // 7 days
   }
   Icon names are BWIcons names (see BWIcons.names). */
window.BW = window.BW || {};

BW.sampleForecast = function () {
  // today's date in Branford, at noon, so the day names match Branford's calendar
  const [y, m, d] = new Date().toLocaleDateString('en-CA', { timeZone: BW.config.timeZone }).split('-').map(Number);
  const today = new Date(y, m - 1, d, 12);
  const day = (n) => new Date(today.getTime() + n * 864e5);
  const rows = [
    ['mostly-sunny',      'mostly-clear-night',  41, 29, 'Mostly sunny and seasonable.', 14],
    ['partly-cloudy-day', 'mostly-cloudy-night', 44, 33, 'Clouds increase in the afternoon.', 18],
    ['rain',              'rain-night',          47, 38, 'Rain, heavy at times in the afternoon.', 31],
    ['showers-day',       'partly-cloudy-night', 45, 30, 'A few morning showers, then clearing.', 27],
    ['clear-day',         'clear-night',         38, 24, 'Sunny and colder.', 12],
    ['snow-day',          'snow-night',          34, 26, 'Chance of light snow late.', 20],
    ['cloudy',            'mostly-cloudy-night', 36, 27, 'Mostly cloudy.', 9],
  ];
  return {
    updated: new Date(),
    alerts: [],
    tonight: { date: day(0), icon: 'mostly-clear-night', low: 29, text: 'Mostly clear and cold. Light northwest wind.', gust: 10 },
    days: rows.map(([icon, nightIcon, high, low, text, gust], i) => ({ date: day(i), icon, nightIcon, high, low, text, gust })),
  };
};
