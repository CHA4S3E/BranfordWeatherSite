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

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Home: alert banner, tonight, 7-day |
| `alerts/`, `maps/`, `storm-reports/`, `climate/`, `about/` | The other pages (placeholders for now) |
| `css/site.css` | All styles: colors, fonts, title block, cards, wind pills |
| `js/config.js` | Location, NWS endpoints, social links, wind levels |
| `js/home.js` | Renders the home page from a forecast object |
| `js/sample-forecast.js` | Sample data, and the forecast shape the live loader must return |
| `assets/icons/` | The animated icon renderer (`bwicons.js`) and still PNGs |
| `reference/` | The 7-day Apps Script: source of truth for forecast logic |

Each page carries its own copy of the header, nav and footer. If you change one, change all six.

## Status

- Done: page framework, shared header and nav, house styling, home layout with the animated
  icons and wind pills, running on sample data (a notice on the page says so).
- Next: live forecast loader ported from the Apps Script (NWS forecast and gusts, icon rules,
  NBM fill-in), then live NWS alerts.
