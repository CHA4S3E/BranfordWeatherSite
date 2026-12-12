# Branford Weather website

The website for Branford Weather. See `CLAUDE.md` for the project brief and house rules.

## Stack

Plain static HTML, CSS and JavaScript. No framework and no build step, so it can be hosted
anywhere that serves files (GitHub Pages, Cloudflare Pages, Netlify) for free or close to it.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Pages are folders (`/alerts/`, `/maps/` and so on), so use a
local server rather than opening the files directly.

## How the forecast works

1. **Our 7-day comes first.** Clicking *Apply to slide* in the 7-day Apps Script also saves the finished
   forecast to `data/forecast.json` in this repo (read back from the slide, so the site matches the graphic)
   and the "Week Ahead" text to `data/discussions.json`. GitHub Pages then rebuilds, in about a minute.
2. **Goes live when it's posted.** A 7-day made before 8 AM on its first day (usually the night before) goes
   live on the site at 8 AM; one made later goes live right away. Until then the previous one stays up.
   (`BW_SITE_RELEASE_HOUR` in the script.)
3. **Revealed days come from the NWS.** Days our latest 7-day no longer covers are filled from the NWS forecast
   (and the NBM where the NWS doesn't reach yet), using the script's own icon, summary and wind rules.
   Those cards are tagged NWS or NBM.
4. **Big NWS changes win.** If the NWS breaks sharply from our call on a day (a high or low 10°+ off, likely
   precipitation of another kind, or wind 2+ levels off), that part shows the NWS and the card gets an
   *NWS update* tag that explains what changed. Tune this in `BW.overrideRules` in `js/config.js`.

Add `?now=2026-12-20T07:30-05:00` to a page address to preview how it looks at another moment.

### One-time setup in the Apps Script

1. Paste the updated `reference/BranfordWeather_7Day_Script.gs` into the presentation's Apps Script
   (replace everything), save, and reload the presentation.
2. On GitHub, create a fine-grained personal access token: *Settings → Developer settings → Fine-grained tokens*.
   Repository access: only `CHA4S3E/BranfordWeatherSite`. Permissions: *Contents: Read and write*.
3. In the presentation: *Branford Weather → Set up website publishing…* and paste the token. It is checked
   and stored in the script's properties, never in the code. Type OFF there to stop publishing.

From then on, every *Apply to slide* updates the website too; the panel's message says when it goes live.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Home: alert banner, tonight, 7-day |
| `alerts/`, `maps/`, `storm-reports/`, `climate/`, `about/` | The other pages (placeholders for now) |
| `css/site.css` | All styles: colors, fonts, title block, cards, wind pills |
| `discussion/` | Forecast discussion archive |
| `data/forecast.json`, `data/discussions.json` | Written by the 7-day Apps Script on `main` (not in the repo until the first 7-day is published); don't edit by hand |
| `js/config.js` | Location, social links, wind levels, NWS override rules, shared helpers |
| `js/bw7-rules.js` | Icon, summary and wind rules copied from the Apps Script (generated) |
| `js/nws.js` | Live NWS forecast days, with the NBM fill-in |
| `js/forecast.js` | Picks the live 7-day and merges it with the NWS |
| `js/home.js`, `js/discussion.js` | Render the home and discussion pages |
| `scripts/build-rules.js` | Regenerates `js/bw7-rules.js` after the script's rules change: `node scripts/build-rules.js` |
| `scripts/build-pages.py` | Regenerates every page's header, nav and footer: `python3 scripts/build-pages.py` |
| `assets/icons/` | The animated icon renderer (`bwicons.js`) and still PNGs |
| `reference/` | The 7-day Apps Script: source of truth for forecast logic |

Each page carries its own copy of the header, nav and footer, written by `scripts/build-pages.py`: change the nav there and run it.

## Status

- Done: page framework, live 7-day (ours first, NWS for revealed days and big changes), forecast discussions.
- Next: active watches, warnings and advisories, and the map.
