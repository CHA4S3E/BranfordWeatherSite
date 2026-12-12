# Branford Weather website

## What this is

Branford Weather is a hyperlocal forecasting brand for Branford, Connecticut and the surrounding shoreline, run by Chase Barone, a Penn State meteorology student. Until now it has lived on social media (Facebook: BranfordCTWeather, Instagram: @branfordctweather, X: @BranfordCTWx), where it posts a weekly 7-day forecast graphic, weather alerts, maps, snow-type and hazard graphics, and storm coverage. This website is the "something bigger coming in 2027" we have been teasing: a single home for Branford Weather that is faster and more detailed than any post. It should feel like the social graphics come to life. The same navy-and-royal look, the same bold Oswald headlines and, most of all, the same animated weather icons, moving on the page instead of frozen in a picture. Someone in Branford should open it and, in a few seconds, know tonight's weather, the next seven days, and whether anything is coming that they need to prepare for. It should be built by a forecaster for his town: local, trustworthy, clean and fast on a phone, never a generic weather portal full of ads and clutter. The forecast on the site must always match what we post, because both come from the same data and the same icon rules.

## Pages (first version; open to change)

- **Home**: Tonight and the 7-day forecast with the animated icons, high and low temps, wind level pills, and any active alert as a banner at the top.
- **Alerts**: active National Weather Service alerts for Branford and New Haven County, in plain language.
- **Maps**: our alerts, ice, snow and other forecast maps.
- **Storm reports**: snow totals and storm recaps, building into an archive over time.
- **Branford climate**: normals and records (record highs and lows, biggest snowstorms).
- **About**: who runs Branford Weather and how forecasts are made, plus links to our social accounts.

Domain, hosting and framework are not decided yet. Lean toward a simple, fast, mostly static site that is cheap to host. Ask before committing to something heavy.

## Look and feel (house rules)

- **Square corners by default.** Boxes, cards, buttons and images are square-cornered. Some things are rounded, as on the graphics: the wind pills are fully rounded. Match the graphics when in doubt.
- Colors: royal `#1F5CC8`, navy `#0E2142`. Page background is a dark navy gradient (`#132C5C` to `#081329`). Accent sky blue `#7CC4FF`, secondary text `#AFC6EC`.
- Fonts (Google Fonts): **Oswald** 700, uppercase for headlines and numbers; **Open Sans** for body text.
- "Design A Navy" signature: a royal title block with a slanted right edge, with a darker navy strip under it, and the logo at top right.
- Depth, not flatness: cards get a subtle top-to-bottom gradient, a thin light-blue border and a soft drop shadow, with square corners kept.
- Wind level pills, from the 7-day graphic (by lowest gust, in mph): Calm Winds 0 `#C8D8FF`, Small Breeze 8 `#CFEACF`, Moderate Breeze 17 `#98C888`, Moderate Winds 25 `#F2C94C`, Strong Winds 36 `#EE9650`, Extreme Winds 59 `#E86A6A`, Hurricane Winds 74 `#A68FE0`.
- Must work well on a phone first: most visitors come from social links.

## The animated icons (`assets/icons/`)

- `bwicons.js` is our own canvas icon renderer, the same one behind the social graphics and videos. Do not redesign the icons, and do not change their drawing code unless asked. They have been carefully centered and tuned.
- Usage: include the script, then `BWIcons.mount(canvas, 'rain-day', { seed, date })` animates an icon in a canvas. It handles device pixel ratio and respects `prefers-reduced-motion`, drawing a still frame instead. `BWIcons.draw(ctx, size, name, t, opt)` draws a single frame. `BWIcons.names` lists every icon. `BWIcons.LOOP` is 8.4: every motion loops seamlessly every 8.4 seconds.
- Night icons draw the real moon phase for the date passed as `opt.date`, or today if none is given (`BWIcons.moonPhase(date)` returns 0-1). For a night forecast, pass that night's date.
- Every icon is centered on its square by its solid shape, so a box of the same size always lines up.
- Icon names: clear-day, clear-night, mostly-sunny, mostly-clear-night, partly-cloudy-day/-night, mostly-cloudy-day/-night, cloudy, fog, smoke, windy, tropical-system, showers(-day/-night), rain(-day/-night), heavy-rain, tstorms(-day/-night), tstorms-rain(-day/-night), flurries(-day/-night), snow(-day/-night), heavy-snow, wintry-mix(-day/-night), sleet(-day/-night), freezing-rain, blizzard, plus graphics-only art: hazard-travel, hazard-flood, snow-type-heavy/-standard/-fluffy. A "-day"/"-night" suffix means a chance of that weather (sun or moon behind the cloud); no suffix means it is the main weather. A "night-" prefix (night-cloudy, night-fog, night-showers, night-rain, night-heavy-rain, night-tstorms, night-tstorms-rain, night-flurries, night-snow, night-heavy-snow, night-wintry-mix, night-sleet, night-freezing-rain, night-blizzard) is the same any-time icon under night-shaded cloud: use it when the main weather happens at night (for example, rain all night tonight).
- `static/` holds 512 px still PNGs of every icon (60, including the night- versions) (fallbacks, social previews). `moon-phases/<phase>/` holds the night icons at each of the 8 phases. `demo.html` shows them all animating.

## Forecast data

- Location: Branford, CT, lat 41.2795, lon -72.8151, time zone America/New_York.
- Source: the NWS API (`api.weather.gov/points/41.2795,-72.8151` gives the forecast, grid data and hourly URLs). Days past the end of the NWS forecast are filled from the National Blend of Models via Open-Meteo.
- `reference/BranfordWeather_7Day_Script.gs` is the Google Apps Script that builds our weekly 7-day graphic. It is the source of truth for the forecast logic: how NWS wording maps to an icon (`bw7IconRaw_`, `bw7Icon_`), the library-name-to-icon-name mapping (`BW_PACKNAME`), wind levels, and the NBM fill-in. Port that logic to the site instead of inventing new rules, so the site and the posts agree.

## Hosting and automation

- Hosting: GitHub Pages from `main`. `data/forecast.json` and `data/discussions.json` are written only by the 7-day Apps Script (website publishing); don't edit or commit them by hand.
- Scheduled jobs: use **cron-job.org** for anything that has to run on a schedule (not GitHub Actions cron or Apps Script triggers).

## Standing rules

- Never post or publish to Facebook (or any social account) from code or automation.
- Never delete or overwrite existing posts or content without asking first.
- Do not copy other weather companies' logos, artwork or code. PolarWx and similar sites are inspiration only; we write our own.
- Do not put Chase's personal email address anywhere on the site. Ask what contact method to use.
