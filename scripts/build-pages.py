#!/usr/bin/env python3
"""Writes every page's index.html with the same header, nav and footer.
Run after changing the nav or a page:  python3 scripts/build-pages.py"""
import sys, os
root = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
NAV = [('', 'Home'), ('discussion/', 'Discussion'), ('alerts/', 'Alerts'), ('maps/', 'Maps'), ('storm-reports/', 'Storm Reports'), ('climate/', 'Climate'), ('about/', 'About')]

def page(slug, title, desc, body, scripts=''):
    up = '' if slug == '' else '../'
    nav = '\n'.join(f'      <li><a href="{up}{s or "./"}"{" aria-current=\"page\"" if s == slug else ""}>{n}</a></li>' for s, n in NAV)
    full = 'Branford Weather' if slug == '' else f'{title} · Branford Weather'
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{full}</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#0E2142">
  <link rel="icon" type="image/png" href="{up}assets/logo/branford-weather-logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&family=Oswald:wght@700&display=swap">
  <link rel="stylesheet" href="{up}css/site.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="bar">
      <a class="title-block" href="{up or './'}">
        <span class="brand">Branford Weather<small>Branford &amp; the CT Shoreline</small></span>
      </a>
      <img class="logo" src="{up}assets/logo/branford-weather-logo.png" alt="Branford Weather logo" width="400" height="368">
    </div>
  </header>
  <nav class="nav-strip" aria-label="Main">
    <ul>
{nav}
    </ul>
  </nav>
  <main id="main">
{body}
  </main>
  <footer class="site-footer">
    <div class="inner">
      <span>&copy; <span class="yr">2027</span> Branford Weather · Branford, Connecticut</span>
      <span><a href="https://www.facebook.com/BranfordCTWeather">Facebook</a> · <a href="https://www.instagram.com/branfordctweather">Instagram</a> · <a href="https://x.com/BranfordCTWx">X</a></span>
    </div>
  </footer>
  <script>document.querySelector('.yr').textContent = new Date().getFullYear();</script>
{scripts}</body>
</html>
'''

def title(h, sub): return f'''    <div class="page-title">
      <h1>{h}</h1>
      <div class="sub">{sub}</div>
    </div>'''

def soon(items):
    return '\n'.join(f'''      <section class="card">
        <h2>{h}</h2>
        <p>{p}</p>
      </section>''' for h, p in items)

pages = {
 '': ('Home', 'Hyperlocal forecasts for Branford, Connecticut and the shoreline: tonight, the 7-day, and active alerts.',
  '''    <a class="alert-banner" id="alert-banner" href="alerts/" hidden></a>
''' + title('Branford Forecast', '<span id="updated">Loading…</span>') + '''
    <section class="card tonight" id="tonight" aria-label="Tonight" hidden></section>
    <h2 class="section-head">7-Day Forecast <span class="muted">High · Low · Wind</span></h2>
    <ol class="week" id="week" style="list-style:none;padding:0;margin:0"></ol>
    <p class="nws-note" id="nws-note" hidden>Days marked NWS are not in our latest 7-day yet and come from the National Weather Service (NBM where the NWS forecast does not reach yet). An NWS update tag means the NWS forecast has changed sharply since we posted; tap it to see what changed.</p>
    <section class="card" id="week-ahead" hidden></section>''',
  '  <script src="assets/icons/bwicons.js"></script>\n  <script src="js/config.js"></script>\n  <script src="js/bw7-rules.js"></script>\n  <script src="js/nws.js"></script>\n  <script src="js/forecast.js"></script>\n  <script src="js/home.js"></script>\n'),
 'discussion/': ('Discussion', 'Forecast discussions from Branford Weather: the week ahead in our own words, with an archive of past weeks.',
  title('Forecast Discussion', 'The week ahead, in our words') + '''
    <div class="stack" id="discussions"><p class="muted">Loading…</p></div>''',
  '  <script src="../js/config.js"></script>\n  <script src="../js/bw7-rules.js"></script>\n  <script src="../js/discussion.js"></script>\n'),
 'alerts/': ('Alerts', 'Active National Weather Service alerts for Branford and New Haven County, in plain language.',
  title('Weather Alerts', 'Branford &amp; New Haven County') + '\n    <div class="stack">\n' + soon([
   ('Active alerts', 'Active National Weather Service watches, warnings and advisories for Branford and New Haven County will be listed here, in plain language.'),
   ('No alerts?', 'When nothing is in effect, this page will say so clearly.')]) + '\n    </div>', ''),
 'maps/': ('Maps', 'Branford Weather alert, ice, snow and forecast maps.',
  title('Forecast Maps', 'Alerts · Snow · Ice · More') + '\n    <div class="grid two">\n' + soon([
   ('Snow maps', 'Our snowfall forecast maps for upcoming storms.'),
   ('Ice maps', 'Ice accumulation forecasts.'),
   ('Alert maps', 'Where watches and warnings are in effect.'),
   ('Other maps', 'Other forecast maps as we post them.')]) + '\n    </div>', ''),
 'storm-reports/': ('Storm Reports', 'Snow totals and storm recaps for Branford and the shoreline.',
  title('Storm Reports', 'Totals · Recaps · Archive') + '\n    <div class="stack">\n' + soon([
   ('Latest storm', 'Snow totals and a recap of the most recent storm.'),
   ('Archive', 'Past storms, building into an archive over time.')]) + '\n    </div>', ''),
 'climate/': ('Climate', 'Branford climate normals and records: record highs and lows and biggest snowstorms.',
  title('Branford Climate', 'Normals &amp; Records') + '\n    <div class="grid three">\n' + soon([
   ('Normals', 'Average highs, lows, rain and snow by month.'),
   ('Records', 'Record highs and lows for each day.'),
   ('Biggest snowstorms', 'The largest snowstorms on record.')]) + '\n    </div>', ''),
 'about/': ('About', 'Who runs Branford Weather and how the forecasts are made.',
  title('About', 'Branford Weather') + '''
    <div class="stack">
      <section class="card">
        <h2>Who we are</h2>
        <p>Branford Weather is a hyperlocal forecast for Branford, Connecticut and the surrounding shoreline, run by Chase Barone, a Penn State meteorology student.</p>
      </section>
      <section class="card">
        <h2>How forecasts are made</h2>
        <p>Coming soon: how the forecast is put together, from National Weather Service data and the National Blend of Models to the final local call.</p>
      </section>
      <section class="card">
        <h2>Follow along</h2>
        <ul class="social">
          <li><a href="https://www.facebook.com/BranfordCTWeather">Facebook</a></li>
          <li><a href="https://www.instagram.com/branfordctweather">Instagram</a></li>
          <li><a href="https://x.com/BranfordCTWx">X</a></li>
        </ul>
      </section>
    </div>''', ''),
}
for slug, (t, d, b, s) in pages.items():
    os.makedirs(os.path.join(root, slug), exist_ok=True)
    open(os.path.join(root, slug, 'index.html'), 'w').write(page(slug, t, d, b, s))
