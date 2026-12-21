/**
 * Branford Weather - 7-Day Forecast helper for Google Slides
 * One script for your whole presentation. Paste this whole file into Extensions > Apps Script
 * (replace everything there), save, then reload the presentation. No deployment needed.
 *
 * Select the slide you want to update (Standard, Fall or Christmas 7-day), then use the
 * Branford Weather menu. All slides share the one Icon Library (keep those two slides anywhere in the deck).
 */
function onOpen() {
  SlidesApp.getUi().createMenu('Branford Weather')
    .addItem('Update 7-Day Forecast', 'bw7Open')
    .addSeparator()
    .addItem('Score past forecasts', 'bw7ScoreMenu')
    .addItem('Open forecast log', 'bw7OpenLog')
    .addSeparator()
    .addItem('Set icon pack folder (moon phases, new icons)…', 'bwIconFolderMenu')
    .addSeparator()
    .addItem('Set up website publishing…', 'bwSiteSetupMenu')
    .addToUi();
}

// ---------------------------------------------------------------- shared helpers
// Reading shapes is slow in big presentations, so each slide is read once into a plain list and cached.
function bwcDesc_(el) { try { return el.getDescription() || ''; } catch (e) { return ''; } }
var BWC_G = {};
function bwcGeom_(sl) {
  var id = sl.getObjectId(); if (BWC_G[id]) return BWC_G[id];
  return (BWC_G[id] = sl.getPageElements().map(function (el) { return { el: el, d: bwcDesc_(el), x: el.getLeft(), y: el.getTop(), w: el.getWidth(), h: el.getHeight() }; }));
}
function bwcAtG_(G, b, sc) {
  var tol = 4 * sc + 1;
  for (var i = 0; i < G.length; i++) { var g = G[i]; if (Math.abs(g.x - b[0] * sc) < tol && Math.abs(g.y - b[1] * sc) < tol && Math.abs(g.w - b[2] * sc) < tol + 2 && (b[3] === undefined || Math.abs(g.h - b[3] * sc) < tol + 2)) return g.el; }
  return null;
}
function bwcSlideText_(sl) {
  var t = '';
  sl.getShapes().forEach(function (sh) { try { t += sh.getText().asString() + ' '; } catch (e) { } });
  return t;
}
function bwcSlideById_(id) {
  if (!id) return null;
  try { var s = SlidesApp.getActivePresentation().getSlideById(id); if (s) return s; } catch (e) { }
  return null;
}
function bwcSlideNum_(sl) {
  var id = sl.getObjectId(), n = 0;
  SlidesApp.getActivePresentation().getSlides().some(function (s, i) { if (s.getObjectId() === id) { n = i + 1; return true; } return false; });
  return n;
}
// which slide to update: the selected slide if it is the right kind, else the last one used, else search
function bwcTarget_(probe, layouts, propKey) {
  var pres = SlidesApp.getActivePresentation(), sc = pres.getPageWidth() / 1920, props = PropertiesService.getDocumentProperties();
  var hasTag = function (sl) { return bwcGeom_(sl).some(function (g) { return g.d === probe; }); };
  var hasPos = function (sl) {   // two pieces of the layout sit in the right spots
    var G = bwcGeom_(sl);
    return layouts.some(function (L) { var ks = Object.keys(L).filter(function (k) { return k.indexOf('bw:src') !== 0; }), k2 = ks[ks.length - 1]; return L[probe] && bwcAtG_(G, L[probe], sc) && (!k2 || bwcAtG_(G, L[k2], sc)); });
  };
  var ok = function (sl) { return sl && (hasTag(sl) || hasPos(sl)); };
  var cur = null; try { var pg = pres.getSelection().getCurrentPage(); if (pg) cur = pg.asSlide(); } catch (e) { cur = null; }
  var pick = null, selected = false;
  if (ok(cur)) { pick = cur; selected = true; }
  if (!pick) { var last = bwcSlideById_(props.getProperty(propKey)); if (ok(last)) pick = last; }
  if (!pick) {
    var slides = pres.getSlides();
    for (var i = 0; i < slides.length && !pick; i++) if (slides[i].getPageElements().some(function (el) { return bwcDesc_(el) === probe; })) pick = slides[i];
    for (var j = 0; j < slides.length && !pick; j++) if (hasPos(slides[j])) pick = slides[j];
  }
  if (!pick) return null;
  props.setProperty(propKey, pick.getObjectId());
  return { slide: pick, id: pick.getObjectId(), num: bwcSlideNum_(pick), selected: selected };
}
// shared icon library: tagged images (slide ids remembered after the first search)
function bwcLib_() {
  var pres = SlidesApp.getActivePresentation(), props = PropertiesService.getDocumentProperties(), idx = {}, libSlides = [];
  var scan = function (sl) {
    var any = false;
    bwcGeom_(sl).forEach(function (g) { if (/^bw:(src|hol):/.test(g.d)) { any = true; if (!idx[g.d]) idx[g.d] = g.el; } });
    if (any) libSlides.push(sl);
  };
  var cached = []; try { cached = JSON.parse(props.getProperty('bwlib') || '[]'); } catch (e) { }
  cached.map(bwcSlideById_).filter(Boolean).forEach(scan);
  var count = function (re) { return Object.keys(idx).filter(function (k) { return re.test(k); }).length; };
  var noHol = props.getProperty('bwlibnohol') === '1';   // older library without the badge row
  if (count(/^bw:src:/) < 30 || (!noHol && count(/^bw:hol:/) < 21)) {
    idx = {}; libSlides = [];
    var slides = pres.getSlides();
    slides.forEach(function (sl) {
      var any = false;
      sl.getImages().forEach(function (im) { var d = bwcDesc_(im); if (/^bw:(src|hol):/.test(d)) { any = true; if (!idx[d]) idx[d] = im; } });
      if (any) libSlides.push(sl);
    });
    if (Object.keys(idx).length < 30) {   // alt text lost: find the two library slides by their titles, then icons by position
      var sc = pres.getPageWidth() / 1920, L = BW7.layouts.standard;
      slides.forEach(function (sl) {
        var t = bwcSlideText_(sl), which = /ICON LIBRARY\s*·\s*DAY/.test(t) ? 1 : (/ICON LIBRARY\s*·\s*ANY TIME/.test(t) ? 2 : (/ICON LIBRARY\s*·\s*HOLIDAY/.test(t) ? 3 : 0));
        if (!which) return; libSlides.push(sl); var G = bwcGeom_(sl);
        Object.keys(L).forEach(function (k) {
          if (!/^bw:(src|hol):/.test(k) || L[k][4] !== which || idx[k]) return;
          var el = bwcAtG_(G, L[k], sc); if (el) { idx[k] = el; try { el.setDescription(k); el.setTitle(k.replace(/^bw:(src|hol):/, '')); } catch (e) { } }
        });
      });
    }
    props.setProperty('bwlib', JSON.stringify(libSlides.map(function (s) { return s.getObjectId(); })));
    props.setProperty('bwlibnohol', count(/^bw:hol:/) ? '0' : '1');
  }
  return { idx: idx, slides: libSlides };
}
function bwcSkipLib_(lib) { (lib || bwcLib_()).slides.forEach(function (s) { try { s.setSkipped(true); } catch (e) { } }); }
// tagged shapes on one slide (+ library icons when withLib); falls back to positions if alt text was lost
function bwcIndex_(sl, layouts, minFound, withLib) {
  var idx = {}, pres = SlidesApp.getActivePresentation(), sc = pres.getPageWidth() / 1920, G = bwcGeom_(sl);
  G.forEach(function (g) { if (g.d.indexOf('bw:') === 0 && !idx[g.d]) idx[g.d] = g.el; });
  if (Object.keys(idx).length < minFound) {
    var best = null;
    layouts.forEach(function (L) {
      var found = {}, n = 0;
      Object.keys(L).forEach(function (k) {
        if (k.indexOf('bw:src') === 0 || (L[k].length > 4 && L[k][4] !== 0)) return;
        var el = idx[k] || bwcAtG_(G, L[k], sc); if (el) { found[k] = el; n++; }
      });
      if (!best || n > best.n) best = { n: n, found: found };
    });
    if (best) Object.keys(best.found).forEach(function (k) { if (!idx[k]) { idx[k] = best.found[k]; try { idx[k].setDescription(k); } catch (e) { } } });
  }
  if (withLib) { var lib = bwcLib_(); Object.keys(lib.idx).forEach(function (k) { idx[k] = lib.idx[k]; }); idx.__lib = lib; }
  return idx;
}

// ================================================================ 7-DAY FORECAST
var BW7 = {"lat":41.2795,"lon":-72.8151,"icons":["Clear","Cloudy","Flurries","Flurries_Day","Flurries_Night","Fog","Freezing_Rain","Heavy_Rain","Heavy_Snow","Blizzard","Sleet","Sleet_Day","Sleet_Night","Mostly_Clear","Mostly_Cloudy","Mostly_Cloudy_Night","Mostly_Sunny","Partly_Cloudy","Partly_Cloudy_Night","Rain","Rain_Day","Rain_Night","Showers","Showers_Day","Showers_Night","Smoke","Snow","Snow_Day","Snow_Night","Sunny","TStorms","TStorms_Day","TStorms_Night","TStorms_and_Rain","TStorms_and_Rain_Day","TStorms_and_Rain_Night","Tropical_System","Windy","Wintry_Mix","Wintry_Mix_Day","Wintry_Mix_Night"],"layouts":{"standard":{"bw:daterange":[28.0,124.0,340.0,32.0,0],"bw:cpc:temp:dot":[810.0,52.0,12.0,12.0,0],"bw:cpc:temp:value":[810.0,70.0,357.0,34.0,0],"bw:cpc:precip:dot":[1213.0,52.0,12.0,12.0,0],"bw:cpc:precip:value":[1213.0,70.0,357.0,34.0,0],"bw:d1:head":[50.0,192.0,248.0,86.0,0],"bw:d1:day":[50.0,200.0,248.0,56.0,0],"bw:d1:date":[50.0,252.0,248.0,22.0,0],"bw:d1:dayicon":[84.0,288.0,180.0,180.0,0],"bw:d1:high":[50.0,454.0,248.0,106.0,0],"bw:d1:nighticon":[64.0,576.0,104.0,104.0,0],"bw:d1:low":[160.0,610.0,114.0,62.0,0],"bw:d1:wind":[72.0,692.0,204.0,40.0,0],"bw:d1:summary":[66.0,748.0,216.0,96.0,0],"bw:d2:head":[312.0,192.0,248.0,86.0,0],"bw:d2:day":[312.0,200.0,248.0,56.0,0],"bw:d2:date":[312.0,252.0,248.0,22.0,0],"bw:d2:dayicon":[346.0,288.0,180.0,180.0,0],"bw:d2:high":[312.0,454.0,248.0,106.0,0],"bw:d2:nighticon":[326.0,576.0,104.0,104.0,0],"bw:d2:low":[422.0,610.0,114.0,62.0,0],"bw:d2:wind":[334.0,692.0,204.0,40.0,0],"bw:d2:summary":[328.0,748.0,216.0,96.0,0],"bw:d3:head":[574.0,192.0,248.0,86.0,0],"bw:d3:day":[574.0,200.0,248.0,56.0,0],"bw:d3:date":[574.0,252.0,248.0,22.0,0],"bw:d3:dayicon":[608.0,288.0,180.0,180.0,0],"bw:d3:high":[574.0,454.0,248.0,106.0,0],"bw:d3:nighticon":[588.0,576.0,104.0,104.0,0],"bw:d3:low":[684.0,610.0,114.0,62.0,0],"bw:d3:wind":[596.0,692.0,204.0,40.0,0],"bw:d3:summary":[590.0,748.0,216.0,96.0,0],"bw:d4:head":[836.0,192.0,248.0,86.0,0],"bw:d4:day":[836.0,200.0,248.0,56.0,0],"bw:d4:date":[836.0,252.0,248.0,22.0,0],"bw:d4:dayicon":[870.0,288.0,180.0,180.0,0],"bw:d4:high":[836.0,454.0,248.0,106.0,0],"bw:d4:nighticon":[850.0,576.0,104.0,104.0,0],"bw:d4:low":[946.0,610.0,114.0,62.0,0],"bw:d4:wind":[858.0,692.0,204.0,40.0,0],"bw:d4:summary":[852.0,748.0,216.0,96.0,0],"bw:d5:head":[1098.0,192.0,248.0,86.0,0],"bw:d5:day":[1098.0,200.0,248.0,56.0,0],"bw:d5:date":[1098.0,252.0,248.0,22.0,0],"bw:d5:dayicon":[1132.0,288.0,180.0,180.0,0],"bw:d5:high":[1098.0,454.0,248.0,106.0,0],"bw:d5:nighticon":[1112.0,576.0,104.0,104.0,0],"bw:d5:low":[1208.0,610.0,114.0,62.0,0],"bw:d5:wind":[1120.0,692.0,204.0,40.0,0],"bw:d5:summary":[1114.0,748.0,216.0,96.0,0],"bw:d6:head":[1360.0,192.0,248.0,86.0,0],"bw:d6:day":[1360.0,200.0,248.0,56.0,0],"bw:d6:date":[1360.0,252.0,248.0,22.0,0],"bw:d6:dayicon":[1394.0,288.0,180.0,180.0,0],"bw:d6:high":[1360.0,454.0,248.0,106.0,0],"bw:d6:nighticon":[1374.0,576.0,104.0,104.0,0],"bw:d6:low":[1470.0,610.0,114.0,62.0,0],"bw:d6:wind":[1382.0,692.0,204.0,40.0,0],"bw:d6:summary":[1376.0,748.0,216.0,96.0,0],"bw:d7:head":[1622.0,192.0,248.0,86.0,0],"bw:d7:day":[1622.0,200.0,248.0,56.0,0],"bw:d7:date":[1622.0,252.0,248.0,22.0,0],"bw:d7:dayicon":[1656.0,288.0,180.0,180.0,0],"bw:d7:high":[1622.0,454.0,248.0,106.0,0],"bw:d7:nighticon":[1636.0,576.0,104.0,104.0,0],"bw:d7:low":[1732.0,610.0,114.0,62.0,0],"bw:d7:wind":[1644.0,692.0,204.0,40.0,0],"bw:d7:summary":[1638.0,748.0,216.0,96.0,0],"bw:week":[78.0,912.0,1180.0,84.0,0],"bw:warm:temp":[1350.0,914.0,110.0,72.0,0],"bw:warm:when":[1454.0,914.0,116.0,72.0,0],"bw:cool:temp":[1620.0,914.0,110.0,72.0,0],"bw:cool:when":[1724.0,914.0,116.0,72.0,0],"bw:d1:badge":[16.0,142.0,132.0,132.0,0],"bw:d2:badge":[278.0,142.0,132.0,132.0,0],"bw:d3:badge":[540.0,142.0,132.0,132.0,0],"bw:d4:badge":[802.0,142.0,132.0,132.0,0],"bw:d5:badge":[1064.0,142.0,132.0,132.0,0],"bw:d6:badge":[1326.0,142.0,132.0,132.0,0],"bw:d7:badge":[1588.0,142.0,132.0,132.0,0],"bw:src:Sunny":[60.0,272.0,140.0,140.0,1],"bw:src:Clear":[60.0,520.0,140.0,140.0,1],"bw:src:Mostly_Sunny":[226.0,272.0,140.0,140.0,1],"bw:src:Mostly_Clear":[226.0,520.0,140.0,140.0,1],"bw:src:Partly_Cloudy":[392.0,272.0,140.0,140.0,1],"bw:src:Partly_Cloudy_Night":[392.0,520.0,140.0,140.0,1],"bw:src:Mostly_Cloudy":[558.0,272.0,140.0,140.0,1],"bw:src:Mostly_Cloudy_Night":[558.0,520.0,140.0,140.0,1],"bw:src:Showers_Day":[724.0,272.0,140.0,140.0,1],"bw:src:Showers_Night":[724.0,520.0,140.0,140.0,1],"bw:src:Rain_Day":[890.0,272.0,140.0,140.0,1],"bw:src:Rain_Night":[890.0,520.0,140.0,140.0,1],"bw:src:TStorms_Day":[1056.0,272.0,140.0,140.0,1],"bw:src:TStorms_Night":[1056.0,520.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Day":[1222.0,272.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Night":[1222.0,520.0,140.0,140.0,1],"bw:src:Flurries_Day":[1388.0,272.0,140.0,140.0,1],"bw:src:Flurries_Night":[1388.0,520.0,140.0,140.0,1],"bw:src:Snow_Day":[1554.0,272.0,140.0,140.0,1],"bw:src:Snow_Night":[1554.0,520.0,140.0,140.0,1],"bw:src:Wintry_Mix_Day":[1720.0,272.0,140.0,140.0,1],"bw:src:Wintry_Mix_Night":[1720.0,520.0,140.0,140.0,1],"bw:src:Cloudy":[75.0,176.0,160.0,160.0,2],"bw:src:Showers":[303.0,176.0,160.0,160.0,2],"bw:src:Rain":[531.0,176.0,160.0,160.0,2],"bw:src:Heavy_Rain":[759.0,176.0,160.0,160.0,2],"bw:src:TStorms":[987.0,176.0,160.0,160.0,2],"bw:src:TStorms_and_Rain":[1215.0,176.0,160.0,160.0,2],"bw:src:Flurries":[1443.0,176.0,160.0,160.0,2],"bw:src:Snow":[1671.0,176.0,160.0,160.0,2],"bw:src:Heavy_Snow":[75.0,438.0,160.0,160.0,2],"bw:src:Wintry_Mix":[303.0,438.0,160.0,160.0,2],"bw:src:Freezing_Rain":[531.0,438.0,160.0,160.0,2],"bw:src:Fog":[759.0,438.0,160.0,160.0,2],"bw:src:Smoke":[987.0,438.0,160.0,160.0,2],"bw:src:Windy":[1215.0,438.0,160.0,160.0,2],"bw:src:Tropical_System":[1443.0,438.0,160.0,160.0,2],"bw:hol:mlk":[76.0,192.0,140.0,140.0,3],"bw:hol:lunarnewyear":[279.0,192.0,140.0,140.0,3],"bw:hol:groundhog":[482.0,192.0,140.0,140.0,3],"bw:hol:superbowl":[685.0,192.0,140.0,140.0,3],"bw:hol:valentines":[888.0,192.0,140.0,140.0,3],"bw:hol:presidents":[1091.0,192.0,140.0,140.0,3],"bw:hol:springforward":[1294.0,192.0,140.0,140.0,3],"bw:hol:stpatricks":[1497.0,192.0,140.0,140.0,3],"bw:hol:spring":[1700.0,192.0,140.0,140.0,3],"bw:hol:easter":[76.0,482.0,140.0,140.0,3],"bw:hol:earthday":[279.0,482.0,140.0,140.0,3],"bw:hol:mothers":[482.0,482.0,140.0,140.0,3],"bw:hol:birthday":[685.0,482.0,140.0,140.0,3],"bw:hol:memorial":[888.0,482.0,140.0,140.0,3],"bw:hol:fathers":[1091.0,482.0,140.0,140.0,3],"bw:hol:juneteenth":[1294.0,482.0,140.0,140.0,3],"bw:hol:summer":[1497.0,482.0,140.0,140.0,3],"bw:hol:july4":[1700.0,482.0,140.0,140.0,3],"bw:hol:labor":[76.0,772.0,140.0,140.0,3],"bw:hol:fall":[279.0,772.0,140.0,140.0,3],"bw:hol:indigenous":[482.0,772.0,140.0,140.0,3],"bw:hol:fallback":[685.0,772.0,140.0,140.0,3],"bw:hol:election":[888.0,772.0,140.0,140.0,3],"bw:hol:veterans":[1091.0,772.0,140.0,140.0,3],"bw:hol:thanksgiving":[1294.0,772.0,140.0,140.0,3],"bw:hol:blackfriday":[1497.0,772.0,140.0,140.0,3],"bw:hol:winter":[1700.0,772.0,140.0,140.0,3],"bw:hol:none":[1880.0,1040.0,8.0,8.0,3]},"fall":{"bw:daterange":[28.0,124.0,340.0,32.0,0],"bw:cpc:temp:dot":[950.0,52.0,12.0,12.0,0],"bw:cpc:temp:value":[950.0,70.0,287.0,34.0,0],"bw:cpc:precip:dot":[1283.0,52.0,12.0,12.0,0],"bw:cpc:precip:value":[1283.0,70.0,287.0,34.0,0],"bw:d1:head":[50.0,192.0,248.0,86.0,0],"bw:d1:day":[50.0,200.0,248.0,56.0,0],"bw:d1:date":[50.0,252.0,248.0,22.0,0],"bw:d1:dayicon":[84.0,288.0,180.0,180.0,0],"bw:d1:high":[50.0,454.0,248.0,106.0,0],"bw:d1:nighticon":[64.0,576.0,104.0,104.0,0],"bw:d1:low":[160.0,610.0,114.0,62.0,0],"bw:d1:wind":[72.0,692.0,204.0,40.0,0],"bw:d1:summary":[66.0,748.0,216.0,96.0,0],"bw:d2:head":[312.0,192.0,248.0,86.0,0],"bw:d2:day":[312.0,200.0,248.0,56.0,0],"bw:d2:date":[312.0,252.0,248.0,22.0,0],"bw:d2:dayicon":[346.0,288.0,180.0,180.0,0],"bw:d2:high":[312.0,454.0,248.0,106.0,0],"bw:d2:nighticon":[326.0,576.0,104.0,104.0,0],"bw:d2:low":[422.0,610.0,114.0,62.0,0],"bw:d2:wind":[334.0,692.0,204.0,40.0,0],"bw:d2:summary":[328.0,748.0,216.0,96.0,0],"bw:d3:head":[574.0,192.0,248.0,86.0,0],"bw:d3:day":[574.0,200.0,248.0,56.0,0],"bw:d3:date":[574.0,252.0,248.0,22.0,0],"bw:d3:dayicon":[608.0,288.0,180.0,180.0,0],"bw:d3:high":[574.0,454.0,248.0,106.0,0],"bw:d3:nighticon":[588.0,576.0,104.0,104.0,0],"bw:d3:low":[684.0,610.0,114.0,62.0,0],"bw:d3:wind":[596.0,692.0,204.0,40.0,0],"bw:d3:summary":[590.0,748.0,216.0,96.0,0],"bw:d4:head":[836.0,192.0,248.0,86.0,0],"bw:d4:day":[836.0,200.0,248.0,56.0,0],"bw:d4:date":[836.0,252.0,248.0,22.0,0],"bw:d4:dayicon":[870.0,288.0,180.0,180.0,0],"bw:d4:high":[836.0,454.0,248.0,106.0,0],"bw:d4:nighticon":[850.0,576.0,104.0,104.0,0],"bw:d4:low":[946.0,610.0,114.0,62.0,0],"bw:d4:wind":[858.0,692.0,204.0,40.0,0],"bw:d4:summary":[852.0,748.0,216.0,96.0,0],"bw:d5:head":[1098.0,192.0,248.0,86.0,0],"bw:d5:day":[1098.0,200.0,248.0,56.0,0],"bw:d5:date":[1098.0,252.0,248.0,22.0,0],"bw:d5:dayicon":[1132.0,288.0,180.0,180.0,0],"bw:d5:high":[1098.0,454.0,248.0,106.0,0],"bw:d5:nighticon":[1112.0,576.0,104.0,104.0,0],"bw:d5:low":[1208.0,610.0,114.0,62.0,0],"bw:d5:wind":[1120.0,692.0,204.0,40.0,0],"bw:d5:summary":[1114.0,748.0,216.0,96.0,0],"bw:d6:head":[1360.0,192.0,248.0,86.0,0],"bw:d6:day":[1360.0,200.0,248.0,56.0,0],"bw:d6:date":[1360.0,252.0,248.0,22.0,0],"bw:d6:dayicon":[1394.0,288.0,180.0,180.0,0],"bw:d6:high":[1360.0,454.0,248.0,106.0,0],"bw:d6:nighticon":[1374.0,576.0,104.0,104.0,0],"bw:d6:low":[1470.0,610.0,114.0,62.0,0],"bw:d6:wind":[1382.0,692.0,204.0,40.0,0],"bw:d6:summary":[1376.0,748.0,216.0,96.0,0],"bw:d7:head":[1622.0,192.0,248.0,86.0,0],"bw:d7:day":[1622.0,200.0,248.0,56.0,0],"bw:d7:date":[1622.0,252.0,248.0,22.0,0],"bw:d7:dayicon":[1656.0,288.0,180.0,180.0,0],"bw:d7:high":[1622.0,454.0,248.0,106.0,0],"bw:d7:nighticon":[1636.0,576.0,104.0,104.0,0],"bw:d7:low":[1732.0,610.0,114.0,62.0,0],"bw:d7:wind":[1644.0,692.0,204.0,40.0,0],"bw:d7:summary":[1638.0,748.0,216.0,96.0,0],"bw:week":[78.0,912.0,1180.0,84.0,0],"bw:warm:temp":[1350.0,914.0,110.0,72.0,0],"bw:warm:when":[1454.0,914.0,116.0,72.0,0],"bw:cool:temp":[1620.0,914.0,110.0,72.0,0],"bw:cool:when":[1724.0,914.0,116.0,72.0,0],"bw:d1:badge":[16.0,142.0,132.0,132.0,0],"bw:d2:badge":[278.0,142.0,132.0,132.0,0],"bw:d3:badge":[540.0,142.0,132.0,132.0,0],"bw:d4:badge":[802.0,142.0,132.0,132.0,0],"bw:d5:badge":[1064.0,142.0,132.0,132.0,0],"bw:d6:badge":[1326.0,142.0,132.0,132.0,0],"bw:d7:badge":[1588.0,142.0,132.0,132.0,0],"bw:src:Sunny":[60.0,272.0,140.0,140.0,1],"bw:src:Clear":[60.0,520.0,140.0,140.0,1],"bw:src:Mostly_Sunny":[226.0,272.0,140.0,140.0,1],"bw:src:Mostly_Clear":[226.0,520.0,140.0,140.0,1],"bw:src:Partly_Cloudy":[392.0,272.0,140.0,140.0,1],"bw:src:Partly_Cloudy_Night":[392.0,520.0,140.0,140.0,1],"bw:src:Mostly_Cloudy":[558.0,272.0,140.0,140.0,1],"bw:src:Mostly_Cloudy_Night":[558.0,520.0,140.0,140.0,1],"bw:src:Showers_Day":[724.0,272.0,140.0,140.0,1],"bw:src:Showers_Night":[724.0,520.0,140.0,140.0,1],"bw:src:Rain_Day":[890.0,272.0,140.0,140.0,1],"bw:src:Rain_Night":[890.0,520.0,140.0,140.0,1],"bw:src:TStorms_Day":[1056.0,272.0,140.0,140.0,1],"bw:src:TStorms_Night":[1056.0,520.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Day":[1222.0,272.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Night":[1222.0,520.0,140.0,140.0,1],"bw:src:Flurries_Day":[1388.0,272.0,140.0,140.0,1],"bw:src:Flurries_Night":[1388.0,520.0,140.0,140.0,1],"bw:src:Snow_Day":[1554.0,272.0,140.0,140.0,1],"bw:src:Snow_Night":[1554.0,520.0,140.0,140.0,1],"bw:src:Wintry_Mix_Day":[1720.0,272.0,140.0,140.0,1],"bw:src:Wintry_Mix_Night":[1720.0,520.0,140.0,140.0,1],"bw:src:Cloudy":[75.0,176.0,160.0,160.0,2],"bw:src:Showers":[303.0,176.0,160.0,160.0,2],"bw:src:Rain":[531.0,176.0,160.0,160.0,2],"bw:src:Heavy_Rain":[759.0,176.0,160.0,160.0,2],"bw:src:TStorms":[987.0,176.0,160.0,160.0,2],"bw:src:TStorms_and_Rain":[1215.0,176.0,160.0,160.0,2],"bw:src:Flurries":[1443.0,176.0,160.0,160.0,2],"bw:src:Snow":[1671.0,176.0,160.0,160.0,2],"bw:src:Heavy_Snow":[75.0,438.0,160.0,160.0,2],"bw:src:Wintry_Mix":[303.0,438.0,160.0,160.0,2],"bw:src:Freezing_Rain":[531.0,438.0,160.0,160.0,2],"bw:src:Fog":[759.0,438.0,160.0,160.0,2],"bw:src:Smoke":[987.0,438.0,160.0,160.0,2],"bw:src:Windy":[1215.0,438.0,160.0,160.0,2],"bw:src:Tropical_System":[1443.0,438.0,160.0,160.0,2],"bw:hol:mlk":[76.0,192.0,140.0,140.0,3],"bw:hol:lunarnewyear":[279.0,192.0,140.0,140.0,3],"bw:hol:groundhog":[482.0,192.0,140.0,140.0,3],"bw:hol:superbowl":[685.0,192.0,140.0,140.0,3],"bw:hol:valentines":[888.0,192.0,140.0,140.0,3],"bw:hol:presidents":[1091.0,192.0,140.0,140.0,3],"bw:hol:springforward":[1294.0,192.0,140.0,140.0,3],"bw:hol:stpatricks":[1497.0,192.0,140.0,140.0,3],"bw:hol:spring":[1700.0,192.0,140.0,140.0,3],"bw:hol:easter":[76.0,482.0,140.0,140.0,3],"bw:hol:earthday":[279.0,482.0,140.0,140.0,3],"bw:hol:mothers":[482.0,482.0,140.0,140.0,3],"bw:hol:birthday":[685.0,482.0,140.0,140.0,3],"bw:hol:memorial":[888.0,482.0,140.0,140.0,3],"bw:hol:fathers":[1091.0,482.0,140.0,140.0,3],"bw:hol:juneteenth":[1294.0,482.0,140.0,140.0,3],"bw:hol:summer":[1497.0,482.0,140.0,140.0,3],"bw:hol:july4":[1700.0,482.0,140.0,140.0,3],"bw:hol:labor":[76.0,772.0,140.0,140.0,3],"bw:hol:fall":[279.0,772.0,140.0,140.0,3],"bw:hol:indigenous":[482.0,772.0,140.0,140.0,3],"bw:hol:fallback":[685.0,772.0,140.0,140.0,3],"bw:hol:election":[888.0,772.0,140.0,140.0,3],"bw:hol:veterans":[1091.0,772.0,140.0,140.0,3],"bw:hol:thanksgiving":[1294.0,772.0,140.0,140.0,3],"bw:hol:blackfriday":[1497.0,772.0,140.0,140.0,3],"bw:hol:winter":[1700.0,772.0,140.0,140.0,3],"bw:hol:none":[1880.0,1040.0,8.0,8.0,3]},"xmas":{"bw:daterange":[28.0,124.0,340.0,32.0,0],"bw:cpc:temp:dot":[950.0,52.0,12.0,12.0,0],"bw:cpc:temp:value":[950.0,70.0,287.0,34.0,0],"bw:cpc:precip:dot":[1283.0,52.0,12.0,12.0,0],"bw:cpc:precip:value":[1283.0,70.0,287.0,34.0,0],"bw:d1:head":[50.0,192.0,248.0,86.0,0],"bw:d1:day":[50.0,200.0,248.0,56.0,0],"bw:d1:date":[50.0,252.0,248.0,22.0,0],"bw:d1:dayicon":[84.0,288.0,180.0,180.0,0],"bw:d1:high":[50.0,454.0,248.0,106.0,0],"bw:d1:nighticon":[64.0,576.0,104.0,104.0,0],"bw:d1:low":[160.0,610.0,114.0,62.0,0],"bw:d1:wind":[72.0,692.0,204.0,40.0,0],"bw:d1:summary":[66.0,748.0,216.0,96.0,0],"bw:d2:head":[312.0,192.0,248.0,86.0,0],"bw:d2:day":[312.0,200.0,248.0,56.0,0],"bw:d2:date":[312.0,252.0,248.0,22.0,0],"bw:d2:dayicon":[346.0,288.0,180.0,180.0,0],"bw:d2:high":[312.0,454.0,248.0,106.0,0],"bw:d2:nighticon":[326.0,576.0,104.0,104.0,0],"bw:d2:low":[422.0,610.0,114.0,62.0,0],"bw:d2:wind":[334.0,692.0,204.0,40.0,0],"bw:d2:summary":[328.0,748.0,216.0,96.0,0],"bw:d3:head":[574.0,192.0,248.0,86.0,0],"bw:d3:day":[574.0,200.0,248.0,56.0,0],"bw:d3:date":[574.0,252.0,248.0,22.0,0],"bw:d3:dayicon":[608.0,288.0,180.0,180.0,0],"bw:d3:high":[574.0,454.0,248.0,106.0,0],"bw:d3:nighticon":[588.0,576.0,104.0,104.0,0],"bw:d3:low":[684.0,610.0,114.0,62.0,0],"bw:d3:wind":[596.0,692.0,204.0,40.0,0],"bw:d3:summary":[590.0,748.0,216.0,96.0,0],"bw:d4:head":[836.0,192.0,248.0,86.0,0],"bw:d4:day":[836.0,200.0,248.0,56.0,0],"bw:d4:date":[836.0,252.0,248.0,22.0,0],"bw:d4:dayicon":[870.0,288.0,180.0,180.0,0],"bw:d4:high":[836.0,454.0,248.0,106.0,0],"bw:d4:nighticon":[850.0,576.0,104.0,104.0,0],"bw:d4:low":[946.0,610.0,114.0,62.0,0],"bw:d4:wind":[858.0,692.0,204.0,40.0,0],"bw:d4:summary":[852.0,748.0,216.0,96.0,0],"bw:d5:head":[1098.0,192.0,248.0,86.0,0],"bw:d5:day":[1098.0,200.0,248.0,56.0,0],"bw:d5:date":[1098.0,252.0,248.0,22.0,0],"bw:d5:dayicon":[1132.0,288.0,180.0,180.0,0],"bw:d5:high":[1098.0,454.0,248.0,106.0,0],"bw:d5:nighticon":[1112.0,576.0,104.0,104.0,0],"bw:d5:low":[1208.0,610.0,114.0,62.0,0],"bw:d5:wind":[1120.0,692.0,204.0,40.0,0],"bw:d5:summary":[1114.0,748.0,216.0,96.0,0],"bw:d6:head":[1360.0,192.0,248.0,86.0,0],"bw:d6:day":[1360.0,200.0,248.0,56.0,0],"bw:d6:date":[1360.0,252.0,248.0,22.0,0],"bw:d6:dayicon":[1394.0,288.0,180.0,180.0,0],"bw:d6:high":[1360.0,454.0,248.0,106.0,0],"bw:d6:nighticon":[1374.0,576.0,104.0,104.0,0],"bw:d6:low":[1470.0,610.0,114.0,62.0,0],"bw:d6:wind":[1382.0,692.0,204.0,40.0,0],"bw:d6:summary":[1376.0,748.0,216.0,96.0,0],"bw:d7:head":[1622.0,192.0,248.0,86.0,0],"bw:d7:day":[1622.0,200.0,248.0,56.0,0],"bw:d7:date":[1622.0,252.0,248.0,22.0,0],"bw:d7:dayicon":[1656.0,288.0,180.0,180.0,0],"bw:d7:high":[1622.0,454.0,248.0,106.0,0],"bw:d7:nighticon":[1636.0,576.0,104.0,104.0,0],"bw:d7:low":[1732.0,610.0,114.0,62.0,0],"bw:d7:wind":[1644.0,692.0,204.0,40.0,0],"bw:d7:summary":[1638.0,748.0,216.0,96.0,0],"bw:week":[78.0,912.0,1180.0,84.0,0],"bw:warm:temp":[1350.0,914.0,110.0,72.0,0],"bw:warm:when":[1454.0,914.0,116.0,72.0,0],"bw:cool:temp":[1620.0,914.0,110.0,72.0,0],"bw:cool:when":[1724.0,914.0,116.0,72.0,0],"bw:d1:badge":[16.0,142.0,132.0,132.0,0],"bw:d2:badge":[278.0,142.0,132.0,132.0,0],"bw:d3:badge":[540.0,142.0,132.0,132.0,0],"bw:d4:badge":[802.0,142.0,132.0,132.0,0],"bw:d5:badge":[1064.0,142.0,132.0,132.0,0],"bw:d6:badge":[1326.0,142.0,132.0,132.0,0],"bw:d7:badge":[1588.0,142.0,132.0,132.0,0],"bw:src:Sunny":[60.0,272.0,140.0,140.0,1],"bw:src:Clear":[60.0,520.0,140.0,140.0,1],"bw:src:Mostly_Sunny":[226.0,272.0,140.0,140.0,1],"bw:src:Mostly_Clear":[226.0,520.0,140.0,140.0,1],"bw:src:Partly_Cloudy":[392.0,272.0,140.0,140.0,1],"bw:src:Partly_Cloudy_Night":[392.0,520.0,140.0,140.0,1],"bw:src:Mostly_Cloudy":[558.0,272.0,140.0,140.0,1],"bw:src:Mostly_Cloudy_Night":[558.0,520.0,140.0,140.0,1],"bw:src:Showers_Day":[724.0,272.0,140.0,140.0,1],"bw:src:Showers_Night":[724.0,520.0,140.0,140.0,1],"bw:src:Rain_Day":[890.0,272.0,140.0,140.0,1],"bw:src:Rain_Night":[890.0,520.0,140.0,140.0,1],"bw:src:TStorms_Day":[1056.0,272.0,140.0,140.0,1],"bw:src:TStorms_Night":[1056.0,520.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Day":[1222.0,272.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Night":[1222.0,520.0,140.0,140.0,1],"bw:src:Flurries_Day":[1388.0,272.0,140.0,140.0,1],"bw:src:Flurries_Night":[1388.0,520.0,140.0,140.0,1],"bw:src:Snow_Day":[1554.0,272.0,140.0,140.0,1],"bw:src:Snow_Night":[1554.0,520.0,140.0,140.0,1],"bw:src:Wintry_Mix_Day":[1720.0,272.0,140.0,140.0,1],"bw:src:Wintry_Mix_Night":[1720.0,520.0,140.0,140.0,1],"bw:src:Cloudy":[75.0,176.0,160.0,160.0,2],"bw:src:Showers":[303.0,176.0,160.0,160.0,2],"bw:src:Rain":[531.0,176.0,160.0,160.0,2],"bw:src:Heavy_Rain":[759.0,176.0,160.0,160.0,2],"bw:src:TStorms":[987.0,176.0,160.0,160.0,2],"bw:src:TStorms_and_Rain":[1215.0,176.0,160.0,160.0,2],"bw:src:Flurries":[1443.0,176.0,160.0,160.0,2],"bw:src:Snow":[1671.0,176.0,160.0,160.0,2],"bw:src:Heavy_Snow":[75.0,438.0,160.0,160.0,2],"bw:src:Wintry_Mix":[303.0,438.0,160.0,160.0,2],"bw:src:Freezing_Rain":[531.0,438.0,160.0,160.0,2],"bw:src:Fog":[759.0,438.0,160.0,160.0,2],"bw:src:Smoke":[987.0,438.0,160.0,160.0,2],"bw:src:Windy":[1215.0,438.0,160.0,160.0,2],"bw:src:Tropical_System":[1443.0,438.0,160.0,160.0,2],"bw:hol:mlk":[76.0,192.0,140.0,140.0,3],"bw:hol:lunarnewyear":[279.0,192.0,140.0,140.0,3],"bw:hol:groundhog":[482.0,192.0,140.0,140.0,3],"bw:hol:superbowl":[685.0,192.0,140.0,140.0,3],"bw:hol:valentines":[888.0,192.0,140.0,140.0,3],"bw:hol:presidents":[1091.0,192.0,140.0,140.0,3],"bw:hol:springforward":[1294.0,192.0,140.0,140.0,3],"bw:hol:stpatricks":[1497.0,192.0,140.0,140.0,3],"bw:hol:spring":[1700.0,192.0,140.0,140.0,3],"bw:hol:easter":[76.0,482.0,140.0,140.0,3],"bw:hol:earthday":[279.0,482.0,140.0,140.0,3],"bw:hol:mothers":[482.0,482.0,140.0,140.0,3],"bw:hol:birthday":[685.0,482.0,140.0,140.0,3],"bw:hol:memorial":[888.0,482.0,140.0,140.0,3],"bw:hol:fathers":[1091.0,482.0,140.0,140.0,3],"bw:hol:juneteenth":[1294.0,482.0,140.0,140.0,3],"bw:hol:summer":[1497.0,482.0,140.0,140.0,3],"bw:hol:july4":[1700.0,482.0,140.0,140.0,3],"bw:hol:labor":[76.0,772.0,140.0,140.0,3],"bw:hol:fall":[279.0,772.0,140.0,140.0,3],"bw:hol:indigenous":[482.0,772.0,140.0,140.0,3],"bw:hol:fallback":[685.0,772.0,140.0,140.0,3],"bw:hol:election":[888.0,772.0,140.0,140.0,3],"bw:hol:veterans":[1091.0,772.0,140.0,140.0,3],"bw:hol:thanksgiving":[1294.0,772.0,140.0,140.0,3],"bw:hol:blackfriday":[1497.0,772.0,140.0,140.0,3],"bw:hol:winter":[1700.0,772.0,140.0,140.0,3],"bw:hol:none":[1880.0,1040.0,8.0,8.0,3]},"halloween":{"bw:daterange":[28.0,124.0,340.0,32.0,0],"bw:cpc:temp:dot":[950.0,52.0,12.0,12.0,0],"bw:cpc:temp:value":[950.0,70.0,287.0,34.0,0],"bw:cpc:precip:dot":[1283.0,52.0,12.0,12.0,0],"bw:cpc:precip:value":[1283.0,70.0,287.0,34.0,0],"bw:d1:head":[50.0,192.0,248.0,86.0,0],"bw:d1:day":[50.0,200.0,248.0,56.0,0],"bw:d1:date":[50.0,252.0,248.0,22.0,0],"bw:d1:dayicon":[84.0,288.0,180.0,180.0,0],"bw:d1:high":[50.0,454.0,248.0,106.0,0],"bw:d1:nighticon":[64.0,576.0,104.0,104.0,0],"bw:d1:low":[160.0,610.0,114.0,62.0,0],"bw:d1:wind":[72.0,692.0,204.0,40.0,0],"bw:d1:summary":[66.0,748.0,216.0,96.0,0],"bw:d2:head":[312.0,192.0,248.0,86.0,0],"bw:d2:day":[312.0,200.0,248.0,56.0,0],"bw:d2:date":[312.0,252.0,248.0,22.0,0],"bw:d2:dayicon":[346.0,288.0,180.0,180.0,0],"bw:d2:high":[312.0,454.0,248.0,106.0,0],"bw:d2:nighticon":[326.0,576.0,104.0,104.0,0],"bw:d2:low":[422.0,610.0,114.0,62.0,0],"bw:d2:wind":[334.0,692.0,204.0,40.0,0],"bw:d2:summary":[328.0,748.0,216.0,96.0,0],"bw:d3:head":[574.0,192.0,248.0,86.0,0],"bw:d3:day":[574.0,200.0,248.0,56.0,0],"bw:d3:date":[574.0,252.0,248.0,22.0,0],"bw:d3:dayicon":[608.0,288.0,180.0,180.0,0],"bw:d3:high":[574.0,454.0,248.0,106.0,0],"bw:d3:nighticon":[588.0,576.0,104.0,104.0,0],"bw:d3:low":[684.0,610.0,114.0,62.0,0],"bw:d3:wind":[596.0,692.0,204.0,40.0,0],"bw:d3:summary":[590.0,748.0,216.0,96.0,0],"bw:d4:head":[836.0,192.0,248.0,86.0,0],"bw:d4:day":[836.0,200.0,248.0,56.0,0],"bw:d4:date":[836.0,252.0,248.0,22.0,0],"bw:d4:dayicon":[870.0,288.0,180.0,180.0,0],"bw:d4:high":[836.0,454.0,248.0,106.0,0],"bw:d4:nighticon":[850.0,576.0,104.0,104.0,0],"bw:d4:low":[946.0,610.0,114.0,62.0,0],"bw:d4:wind":[858.0,692.0,204.0,40.0,0],"bw:d4:summary":[852.0,748.0,216.0,96.0,0],"bw:d5:head":[1098.0,192.0,248.0,86.0,0],"bw:d5:day":[1098.0,200.0,248.0,56.0,0],"bw:d5:date":[1098.0,252.0,248.0,22.0,0],"bw:d5:dayicon":[1132.0,288.0,180.0,180.0,0],"bw:d5:high":[1098.0,454.0,248.0,106.0,0],"bw:d5:nighticon":[1112.0,576.0,104.0,104.0,0],"bw:d5:low":[1208.0,610.0,114.0,62.0,0],"bw:d5:wind":[1120.0,692.0,204.0,40.0,0],"bw:d5:summary":[1114.0,748.0,216.0,96.0,0],"bw:d6:head":[1360.0,192.0,248.0,86.0,0],"bw:d6:day":[1360.0,200.0,248.0,56.0,0],"bw:d6:date":[1360.0,252.0,248.0,22.0,0],"bw:d6:dayicon":[1394.0,288.0,180.0,180.0,0],"bw:d6:high":[1360.0,454.0,248.0,106.0,0],"bw:d6:nighticon":[1374.0,576.0,104.0,104.0,0],"bw:d6:low":[1470.0,610.0,114.0,62.0,0],"bw:d6:wind":[1382.0,692.0,204.0,40.0,0],"bw:d6:summary":[1376.0,748.0,216.0,96.0,0],"bw:d7:head":[1622.0,192.0,248.0,86.0,0],"bw:d7:day":[1622.0,200.0,248.0,56.0,0],"bw:d7:date":[1622.0,252.0,248.0,22.0,0],"bw:d7:dayicon":[1656.0,288.0,180.0,180.0,0],"bw:d7:high":[1622.0,454.0,248.0,106.0,0],"bw:d7:nighticon":[1636.0,576.0,104.0,104.0,0],"bw:d7:low":[1732.0,610.0,114.0,62.0,0],"bw:d7:wind":[1644.0,692.0,204.0,40.0,0],"bw:d7:summary":[1638.0,748.0,216.0,96.0,0],"bw:week":[78.0,912.0,960.0,84.0,0],"bw:extra:box":[1060.0,884.0,250.0,112.0,0],"bw:extra:label":[1080.0,894.0,220.0,22.0,0],"bw:extra:temp":[1080.0,914.0,110.0,72.0,0],"bw:extra:when":[1184.0,914.0,120.0,72.0,0],"bw:warm:temp":[1350.0,914.0,110.0,72.0,0],"bw:warm:when":[1454.0,914.0,116.0,72.0,0],"bw:cool:temp":[1620.0,914.0,110.0,72.0,0],"bw:cool:when":[1724.0,914.0,116.0,72.0,0],"bw:d1:badge":[16.0,142.0,132.0,132.0,0],"bw:d2:badge":[278.0,142.0,132.0,132.0,0],"bw:d3:badge":[540.0,142.0,132.0,132.0,0],"bw:d4:badge":[802.0,142.0,132.0,132.0,0],"bw:d5:badge":[1064.0,142.0,132.0,132.0,0],"bw:d6:badge":[1326.0,142.0,132.0,132.0,0],"bw:d7:badge":[1588.0,142.0,132.0,132.0,0],"bw:src:Sunny":[60.0,272.0,140.0,140.0,1],"bw:src:Clear":[60.0,520.0,140.0,140.0,1],"bw:src:Mostly_Sunny":[226.0,272.0,140.0,140.0,1],"bw:src:Mostly_Clear":[226.0,520.0,140.0,140.0,1],"bw:src:Partly_Cloudy":[392.0,272.0,140.0,140.0,1],"bw:src:Partly_Cloudy_Night":[392.0,520.0,140.0,140.0,1],"bw:src:Mostly_Cloudy":[558.0,272.0,140.0,140.0,1],"bw:src:Mostly_Cloudy_Night":[558.0,520.0,140.0,140.0,1],"bw:src:Showers_Day":[724.0,272.0,140.0,140.0,1],"bw:src:Showers_Night":[724.0,520.0,140.0,140.0,1],"bw:src:Rain_Day":[890.0,272.0,140.0,140.0,1],"bw:src:Rain_Night":[890.0,520.0,140.0,140.0,1],"bw:src:TStorms_Day":[1056.0,272.0,140.0,140.0,1],"bw:src:TStorms_Night":[1056.0,520.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Day":[1222.0,272.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Night":[1222.0,520.0,140.0,140.0,1],"bw:src:Flurries_Day":[1388.0,272.0,140.0,140.0,1],"bw:src:Flurries_Night":[1388.0,520.0,140.0,140.0,1],"bw:src:Snow_Day":[1554.0,272.0,140.0,140.0,1],"bw:src:Snow_Night":[1554.0,520.0,140.0,140.0,1],"bw:src:Wintry_Mix_Day":[1720.0,272.0,140.0,140.0,1],"bw:src:Wintry_Mix_Night":[1720.0,520.0,140.0,140.0,1],"bw:src:Cloudy":[75.0,176.0,160.0,160.0,2],"bw:src:Showers":[303.0,176.0,160.0,160.0,2],"bw:src:Rain":[531.0,176.0,160.0,160.0,2],"bw:src:Heavy_Rain":[759.0,176.0,160.0,160.0,2],"bw:src:TStorms":[987.0,176.0,160.0,160.0,2],"bw:src:TStorms_and_Rain":[1215.0,176.0,160.0,160.0,2],"bw:src:Flurries":[1443.0,176.0,160.0,160.0,2],"bw:src:Snow":[1671.0,176.0,160.0,160.0,2],"bw:src:Heavy_Snow":[75.0,438.0,160.0,160.0,2],"bw:src:Wintry_Mix":[303.0,438.0,160.0,160.0,2],"bw:src:Freezing_Rain":[531.0,438.0,160.0,160.0,2],"bw:src:Fog":[759.0,438.0,160.0,160.0,2],"bw:src:Smoke":[987.0,438.0,160.0,160.0,2],"bw:src:Windy":[1215.0,438.0,160.0,160.0,2],"bw:src:Tropical_System":[1443.0,438.0,160.0,160.0,2],"bw:hol:mlk":[76.0,192.0,140.0,140.0,3],"bw:hol:lunarnewyear":[279.0,192.0,140.0,140.0,3],"bw:hol:groundhog":[482.0,192.0,140.0,140.0,3],"bw:hol:superbowl":[685.0,192.0,140.0,140.0,3],"bw:hol:valentines":[888.0,192.0,140.0,140.0,3],"bw:hol:presidents":[1091.0,192.0,140.0,140.0,3],"bw:hol:springforward":[1294.0,192.0,140.0,140.0,3],"bw:hol:stpatricks":[1497.0,192.0,140.0,140.0,3],"bw:hol:spring":[1700.0,192.0,140.0,140.0,3],"bw:hol:easter":[76.0,482.0,140.0,140.0,3],"bw:hol:earthday":[279.0,482.0,140.0,140.0,3],"bw:hol:mothers":[482.0,482.0,140.0,140.0,3],"bw:hol:birthday":[685.0,482.0,140.0,140.0,3],"bw:hol:memorial":[888.0,482.0,140.0,140.0,3],"bw:hol:fathers":[1091.0,482.0,140.0,140.0,3],"bw:hol:juneteenth":[1294.0,482.0,140.0,140.0,3],"bw:hol:summer":[1497.0,482.0,140.0,140.0,3],"bw:hol:july4":[1700.0,482.0,140.0,140.0,3],"bw:hol:labor":[76.0,772.0,140.0,140.0,3],"bw:hol:fall":[279.0,772.0,140.0,140.0,3],"bw:hol:indigenous":[482.0,772.0,140.0,140.0,3],"bw:hol:fallback":[685.0,772.0,140.0,140.0,3],"bw:hol:election":[888.0,772.0,140.0,140.0,3],"bw:hol:veterans":[1091.0,772.0,140.0,140.0,3],"bw:hol:thanksgiving":[1294.0,772.0,140.0,140.0,3],"bw:hol:blackfriday":[1497.0,772.0,140.0,140.0,3],"bw:hol:winter":[1700.0,772.0,140.0,140.0,3],"bw:hol:none":[1880.0,1040.0,8.0,8.0,3]},"newyear":{"bw:daterange":[28.0,124.0,340.0,32.0,0],"bw:cpc:temp:dot":[950.0,52.0,12.0,12.0,0],"bw:cpc:temp:value":[950.0,70.0,287.0,34.0,0],"bw:cpc:precip:dot":[1283.0,52.0,12.0,12.0,0],"bw:cpc:precip:value":[1283.0,70.0,287.0,34.0,0],"bw:d1:head":[50.0,192.0,248.0,86.0,0],"bw:d1:day":[50.0,200.0,248.0,56.0,0],"bw:d1:date":[50.0,252.0,248.0,22.0,0],"bw:d1:dayicon":[84.0,288.0,180.0,180.0,0],"bw:d1:high":[50.0,454.0,248.0,106.0,0],"bw:d1:nighticon":[64.0,576.0,104.0,104.0,0],"bw:d1:low":[160.0,610.0,114.0,62.0,0],"bw:d1:wind":[72.0,692.0,204.0,40.0,0],"bw:d1:summary":[66.0,748.0,216.0,96.0,0],"bw:d2:head":[312.0,192.0,248.0,86.0,0],"bw:d2:day":[312.0,200.0,248.0,56.0,0],"bw:d2:date":[312.0,252.0,248.0,22.0,0],"bw:d2:dayicon":[346.0,288.0,180.0,180.0,0],"bw:d2:high":[312.0,454.0,248.0,106.0,0],"bw:d2:nighticon":[326.0,576.0,104.0,104.0,0],"bw:d2:low":[422.0,610.0,114.0,62.0,0],"bw:d2:wind":[334.0,692.0,204.0,40.0,0],"bw:d2:summary":[328.0,748.0,216.0,96.0,0],"bw:d3:head":[574.0,192.0,248.0,86.0,0],"bw:d3:day":[574.0,200.0,248.0,56.0,0],"bw:d3:date":[574.0,252.0,248.0,22.0,0],"bw:d3:dayicon":[608.0,288.0,180.0,180.0,0],"bw:d3:high":[574.0,454.0,248.0,106.0,0],"bw:d3:nighticon":[588.0,576.0,104.0,104.0,0],"bw:d3:low":[684.0,610.0,114.0,62.0,0],"bw:d3:wind":[596.0,692.0,204.0,40.0,0],"bw:d3:summary":[590.0,748.0,216.0,96.0,0],"bw:d4:head":[836.0,192.0,248.0,86.0,0],"bw:d4:day":[836.0,200.0,248.0,56.0,0],"bw:d4:date":[836.0,252.0,248.0,22.0,0],"bw:d4:dayicon":[870.0,288.0,180.0,180.0,0],"bw:d4:high":[836.0,454.0,248.0,106.0,0],"bw:d4:nighticon":[850.0,576.0,104.0,104.0,0],"bw:d4:low":[946.0,610.0,114.0,62.0,0],"bw:d4:wind":[858.0,692.0,204.0,40.0,0],"bw:d4:summary":[852.0,748.0,216.0,96.0,0],"bw:d5:head":[1098.0,192.0,248.0,86.0,0],"bw:d5:day":[1098.0,200.0,248.0,56.0,0],"bw:d5:date":[1098.0,252.0,248.0,22.0,0],"bw:d5:dayicon":[1132.0,288.0,180.0,180.0,0],"bw:d5:high":[1098.0,454.0,248.0,106.0,0],"bw:d5:nighticon":[1112.0,576.0,104.0,104.0,0],"bw:d5:low":[1208.0,610.0,114.0,62.0,0],"bw:d5:wind":[1120.0,692.0,204.0,40.0,0],"bw:d5:summary":[1114.0,748.0,216.0,96.0,0],"bw:d6:head":[1360.0,192.0,248.0,86.0,0],"bw:d6:day":[1360.0,200.0,248.0,56.0,0],"bw:d6:date":[1360.0,252.0,248.0,22.0,0],"bw:d6:dayicon":[1394.0,288.0,180.0,180.0,0],"bw:d6:high":[1360.0,454.0,248.0,106.0,0],"bw:d6:nighticon":[1374.0,576.0,104.0,104.0,0],"bw:d6:low":[1470.0,610.0,114.0,62.0,0],"bw:d6:wind":[1382.0,692.0,204.0,40.0,0],"bw:d6:summary":[1376.0,748.0,216.0,96.0,0],"bw:d7:head":[1622.0,192.0,248.0,86.0,0],"bw:d7:day":[1622.0,200.0,248.0,56.0,0],"bw:d7:date":[1622.0,252.0,248.0,22.0,0],"bw:d7:dayicon":[1656.0,288.0,180.0,180.0,0],"bw:d7:high":[1622.0,454.0,248.0,106.0,0],"bw:d7:nighticon":[1636.0,576.0,104.0,104.0,0],"bw:d7:low":[1732.0,610.0,114.0,62.0,0],"bw:d7:wind":[1644.0,692.0,204.0,40.0,0],"bw:d7:summary":[1638.0,748.0,216.0,96.0,0],"bw:week":[78.0,912.0,960.0,84.0,0],"bw:extra:box":[1060.0,884.0,250.0,112.0,0],"bw:extra:label":[1080.0,894.0,220.0,22.0,0],"bw:extra:temp":[1080.0,914.0,110.0,72.0,0],"bw:extra:when":[1184.0,914.0,120.0,72.0,0],"bw:warm:temp":[1350.0,914.0,110.0,72.0,0],"bw:warm:when":[1454.0,914.0,116.0,72.0,0],"bw:cool:temp":[1620.0,914.0,110.0,72.0,0],"bw:cool:when":[1724.0,914.0,116.0,72.0,0],"bw:d1:badge":[16.0,142.0,132.0,132.0,0],"bw:d2:badge":[278.0,142.0,132.0,132.0,0],"bw:d3:badge":[540.0,142.0,132.0,132.0,0],"bw:d4:badge":[802.0,142.0,132.0,132.0,0],"bw:d5:badge":[1064.0,142.0,132.0,132.0,0],"bw:d6:badge":[1326.0,142.0,132.0,132.0,0],"bw:d7:badge":[1588.0,142.0,132.0,132.0,0],"bw:src:Sunny":[60.0,272.0,140.0,140.0,1],"bw:src:Clear":[60.0,520.0,140.0,140.0,1],"bw:src:Mostly_Sunny":[226.0,272.0,140.0,140.0,1],"bw:src:Mostly_Clear":[226.0,520.0,140.0,140.0,1],"bw:src:Partly_Cloudy":[392.0,272.0,140.0,140.0,1],"bw:src:Partly_Cloudy_Night":[392.0,520.0,140.0,140.0,1],"bw:src:Mostly_Cloudy":[558.0,272.0,140.0,140.0,1],"bw:src:Mostly_Cloudy_Night":[558.0,520.0,140.0,140.0,1],"bw:src:Showers_Day":[724.0,272.0,140.0,140.0,1],"bw:src:Showers_Night":[724.0,520.0,140.0,140.0,1],"bw:src:Rain_Day":[890.0,272.0,140.0,140.0,1],"bw:src:Rain_Night":[890.0,520.0,140.0,140.0,1],"bw:src:TStorms_Day":[1056.0,272.0,140.0,140.0,1],"bw:src:TStorms_Night":[1056.0,520.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Day":[1222.0,272.0,140.0,140.0,1],"bw:src:TStorms_and_Rain_Night":[1222.0,520.0,140.0,140.0,1],"bw:src:Flurries_Day":[1388.0,272.0,140.0,140.0,1],"bw:src:Flurries_Night":[1388.0,520.0,140.0,140.0,1],"bw:src:Snow_Day":[1554.0,272.0,140.0,140.0,1],"bw:src:Snow_Night":[1554.0,520.0,140.0,140.0,1],"bw:src:Wintry_Mix_Day":[1720.0,272.0,140.0,140.0,1],"bw:src:Wintry_Mix_Night":[1720.0,520.0,140.0,140.0,1],"bw:src:Cloudy":[75.0,176.0,160.0,160.0,2],"bw:src:Showers":[303.0,176.0,160.0,160.0,2],"bw:src:Rain":[531.0,176.0,160.0,160.0,2],"bw:src:Heavy_Rain":[759.0,176.0,160.0,160.0,2],"bw:src:TStorms":[987.0,176.0,160.0,160.0,2],"bw:src:TStorms_and_Rain":[1215.0,176.0,160.0,160.0,2],"bw:src:Flurries":[1443.0,176.0,160.0,160.0,2],"bw:src:Snow":[1671.0,176.0,160.0,160.0,2],"bw:src:Heavy_Snow":[75.0,438.0,160.0,160.0,2],"bw:src:Wintry_Mix":[303.0,438.0,160.0,160.0,2],"bw:src:Freezing_Rain":[531.0,438.0,160.0,160.0,2],"bw:src:Fog":[759.0,438.0,160.0,160.0,2],"bw:src:Smoke":[987.0,438.0,160.0,160.0,2],"bw:src:Windy":[1215.0,438.0,160.0,160.0,2],"bw:src:Tropical_System":[1443.0,438.0,160.0,160.0,2],"bw:hol:mlk":[76.0,192.0,140.0,140.0,3],"bw:hol:lunarnewyear":[279.0,192.0,140.0,140.0,3],"bw:hol:groundhog":[482.0,192.0,140.0,140.0,3],"bw:hol:superbowl":[685.0,192.0,140.0,140.0,3],"bw:hol:valentines":[888.0,192.0,140.0,140.0,3],"bw:hol:presidents":[1091.0,192.0,140.0,140.0,3],"bw:hol:springforward":[1294.0,192.0,140.0,140.0,3],"bw:hol:stpatricks":[1497.0,192.0,140.0,140.0,3],"bw:hol:spring":[1700.0,192.0,140.0,140.0,3],"bw:hol:easter":[76.0,482.0,140.0,140.0,3],"bw:hol:earthday":[279.0,482.0,140.0,140.0,3],"bw:hol:mothers":[482.0,482.0,140.0,140.0,3],"bw:hol:birthday":[685.0,482.0,140.0,140.0,3],"bw:hol:memorial":[888.0,482.0,140.0,140.0,3],"bw:hol:fathers":[1091.0,482.0,140.0,140.0,3],"bw:hol:juneteenth":[1294.0,482.0,140.0,140.0,3],"bw:hol:summer":[1497.0,482.0,140.0,140.0,3],"bw:hol:july4":[1700.0,482.0,140.0,140.0,3],"bw:hol:labor":[76.0,772.0,140.0,140.0,3],"bw:hol:fall":[279.0,772.0,140.0,140.0,3],"bw:hol:indigenous":[482.0,772.0,140.0,140.0,3],"bw:hol:fallback":[685.0,772.0,140.0,140.0,3],"bw:hol:election":[888.0,772.0,140.0,140.0,3],"bw:hol:veterans":[1091.0,772.0,140.0,140.0,3],"bw:hol:thanksgiving":[1294.0,772.0,140.0,140.0,3],"bw:hol:blackfriday":[1497.0,772.0,140.0,140.0,3],"bw:hol:winter":[1700.0,772.0,140.0,140.0,3],"bw:hol:none":[1880.0,1040.0,8.0,8.0,3]}}};
var BW7_TZ = 'America/New_York';
var BW7_WIND = [   // name, lowest gust (mph), pill color
  ['Calm Winds', 0, 'C8D8FF'], ['Small Breeze', 8, 'CFEACF'], ['Moderate Breeze', 17, '98C888'], ['Moderate Winds', 25, 'F2C94C'],
  ['Strong Winds', 36, 'EE9650'], ['Extreme Winds', 59, 'E86A6A'], ['Hurricane Winds', 74, 'A68FE0']];
var BW7_CPCDOT = { above_t: '#F08C46', below_t: '#5B9BF0', near_t: '#C8C8C8', above_p: '#46BE6E', below_p: '#C8A060', near_p: '#C8C8C8' };
var BW7_PRECIP = /Rain|Snow|Showers|Flurries|TStorms|Wintry|Freezing|Sleet|Blizzard|Tropical/;

function bw7Open() {
  SlidesApp.getUi().showModelessDialog(HtmlService.createHtmlOutput(BW7_HTML).setWidth(1240).setHeight(760), 'Branford Weather · 7-Day Forecast');
}

function bw7Layouts_() { return Object.keys(BW7.layouts).map(function (k) { return BW7.layouts[k]; }); }
function bw7Index_(sl, noLib) { return bwcIndex_(sl, bw7Layouts_(), 60, !noLib); }
function bw7Txt_(el) { try { return el.asShape().getText().asString().replace(/\n$/, ''); } catch (e) { return ''; } }
function bw7Title_(el) { try { return el.getTitle() || ''; } catch (e) { return ''; } }

// ================================================================ dates
function bw7Date_(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
function bw7Iso_(d) { return Utilities.formatDate(d, BW7_TZ, 'yyyy-MM-dd'); }
function bw7AddDays_(iso, n) { return bw7Iso_(new Date(bw7Date_(iso).getTime() + n * 86400000)); }
var BW7_MON = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'June', 'July', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
function bw7Pretty_(iso) { var d = bw7Date_(iso); return BW7_MON[d.getMonth()] + ' ' + d.getDate(); }

// ================================================================ state for the panel
function bw7GetState() {
  var tg = bwcTarget_('bw:d1:high', bw7Layouts_(), 'bw7last');
  if (!tg) throw new Error('No 7-day forecast slide found. Select the 7-day slide and open the panel again.');
  var idx = bw7Index_(tg.slide, true), today = bw7Iso_(new Date()), starts = [];
  for (var i = 0; i < 7; i++) { var iso = bw7AddDays_(today, i); starts.push({ iso: iso, label: Utilities.formatDate(bw7Date_(iso), BW7_TZ, 'EEE M/d') + (i === 0 ? ' (today)' : '') }); }
  var slide = [];
  for (var d = 1; d <= 7; d++) {
    var K = 'bw:d' + d + ':';
    slide.push({ date: idx[K + 'date'] ? bw7Txt_(idx[K + 'date']) : '', high: (bw7Txt_(idx[K + 'high'] || null).match(/-?\d+/) || [''])[0], low: (bw7Txt_(idx[K + 'low'] || null).match(/-?\d+/) || [''])[0],
      dayIcon: idx[K + 'dayicon'] ? bw7Title_(idx[K + 'dayicon']) : '', nightIcon: idx[K + 'nighticon'] ? bw7Title_(idx[K + 'nighticon']) : '',
      wind: idx[K + 'wind'] ? bw7Txt_(idx[K + 'wind']) : '', summary: idx[K + 'summary'] ? bw7Txt_(idx[K + 'summary']) : '' });
  }
  var props = PropertiesService.getDocumentProperties();
  return { slideId: tg.id, slideNum: tg.num, selected: tg.selected, starts: starts, slide: slide, week: idx['bw:week'] ? bw7Txt_(idx['bw:week']) : '', icons: BW7.icons, winds: BW7_WIND.map(function (w) { return w[0]; }),
    found: Object.keys(idx).filter(function (k) { return k.indexOf('bw:d') === 0; }).length, log: props.getProperty('bw7log') !== 'off', logUrl: bw7LogUrl_(), blind: bw7Blind_(), final: bw7Final_(),
    extra: idx['bw:extra:label'] ? { label: bw7Txt_(idx['bw:extra:label']), temp: (bw7Txt_(idx['bw:extra:temp'] || null).match(/-?\d+/) || [''])[0], when: bw7Txt_(idx['bw:extra:when'] || null) } : null };
}

// ================================================================ NWS + CPC
function bw7Get_(url) {
  for (var t = 0; t < 3; t++) {
    try {
      var r = UrlFetchApp.fetch(url, { muteHttpExceptions: true, headers: { Accept: 'application/geo+json' } });
      if (r.getResponseCode() === 200) return JSON.parse(r.getContentText());
    } catch (e) { }
    Utilities.sleep(1200);
  }
  return null;
}
// the forecast exactly as forecast.weather.gov shows it (its JSON feed), shaped like NWS API periods
function bw7Web_() {
  var r = UrlFetchApp.fetch('https://forecast.weather.gov/MapClick.php?lat=' + BW7.lat + '&lon=' + BW7.lon + '&FcstType=json', { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return null;
  var j = JSON.parse(r.getContentText()), t = j.time, d = j.data; if (!t || !d || !t.startPeriodName) return null;
  // issue time: "creationDateLocal" ("13 Dec 23:53 pm EST") is the website's own update time
  // (the hour can come as 24-hour "23:53 pm" or 12-hour "11:53 pm": both read right)
  var issued = 0, m = /(\d+) (\w{3}) (\d+):(\d+)\s*(am|pm)?.*?(E[SD]T)/i.exec(j.creationDateLocal || '');
  if (m) {
    var mon = 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m[2]) / 3, now = new Date(), y = now.getUTCFullYear(), hr = +m[3];
    if (/pm/i.test(m[5] || '') && hr < 12) hr += 12; if (/am/i.test(m[5] || '') && hr === 12) hr = 0;
    if (mon > now.getUTCMonth() + 1) y--;
    issued = Date.UTC(y, mon, +m[1], hr + (m[6] === 'EDT' ? 4 : 5), +m[4]);
  }
  if (!issued) issued = new Date(j.creationDate || 0).getTime();
  var periods = t.startPeriodName.map(function (name, i) {
    var txt = d.text[i] || '', w = /wind (?:around |between )?(\d+)(?: (?:to|and) (\d+))? mph/i.exec(txt), pop = d.pop[i] === null || d.pop[i] === '' ? null : +d.pop[i];
    return { name: name, startTime: t.startValidTime[i], isDaytime: /^High/i.test(t.tempLabel[i]), temperature: +d.temperature[i],
      shortForecast: d.weather[i] || '', detailedForecast: txt, probabilityOfPrecipitation: { value: pop },
      windSpeed: w ? w[1] + (w[2] ? ' to ' + w[2] : '') + ' mph' : '' };
  });
  return { issued: issued, periods: periods };
}
// the forecast day a period belongs to: an "Overnight" period that starts after midnight is still the night before
function bw7PerDate_(p) {
  var st = String(p.startTime), d = st.substr(0, 10), h = +st.substr(11, 2);
  return (!p.isDaytime && h < 6) ? bw7AddDays_(d, -1) : d;
}
function bw7When_(ms) { return ms ? Utilities.formatDate(new Date(ms), 'America/New_York', 'EEE h:mm a') : 'unknown time'; }
function bw7Points_() {
  var props = PropertiesService.getScriptProperties(), k = 'pt7b:' + BW7.lat + ',' + BW7.lon, v = props.getProperty(k);
  if (v) return JSON.parse(v);
  var g = bw7Get_('https://api.weather.gov/points/' + BW7.lat + ',' + BW7.lon);
  if (!g || !g.properties) throw new Error('Could not reach the NWS (api.weather.gov). Try again in a minute.');
  var o = { fc: g.properties.forecast, grid: g.properties.forecastGridData, hourly: g.properties.forecastHourly }; props.setProperty(k, JSON.stringify(o)); return o;
}
function bw7Nws(startIso, extraLabel) {
  var pts = bw7Points_(), fc = bw7Get_(pts.fc), grid = bw7Get_(pts.grid), notes = [], web = null;
  try { web = bw7Web_(); } catch (e) { web = null; }
  if (!fc && !web) throw new Error('The NWS forecast did not load. Try again in a minute.');
  if (!grid) notes.push('Hourly gust data did not load; wind levels estimated from the text forecast.');
  // The NWS website and the API are fed separately, and the API can lag an update by an hour or more.
  // Use whichever copy was issued last, so the sidebar always matches forecast.weather.gov.
  var apiT = fc ? new Date(fc.properties.updateTime || fc.properties.updated || 0).getTime() : 0, per, issued;
  if (web && (!fc || web.issued > apiT + 60000)) {
    per = web.periods; issued = web.issued;
    if (fc) notes.push('Using the NWS website forecast issued ' + bw7When_(web.issued) + '. The NWS API was still on the ' + bw7When_(apiT) + ' forecast.');
  } else { per = fc.properties.periods; issued = apiT; }
  notes.unshift('NWS forecast issued ' + bw7When_(issued) + '.');
  var days = [];
  for (var i = 0; i < 7; i++) {
    var iso = bw7AddDays_(startIso, i), D = null, N = null;
    per.forEach(function (p) { if (bw7PerDate_(p) === iso) { if (p.isDaytime) D = D || p; else N = N || p; } });
    var o = { date: iso };
    if (D) { o.high = D.temperature; o.dayIcon = bw7Icon_(D, true); }
    if (N) { o.low = N.temperature; o.nightIcon = bw7Icon_(N, false); }
    if (!D && N) o.dayIcon = '';
    var g = grid ? bw7GustDay_(grid, iso) : null, gtxt = 0;
    [D, N].forEach(function (p) { if (!p) return; var m = /gusts? (?:as high as|up to|around|of) (\d+)/i.exec(p.detailedForecast || ''); if (m) gtxt = Math.max(gtxt, +m[1]); });
    var sus = 0; [D, N].forEach(function (p) { if (!p) return; var w = String(p.windSpeed || '').match(/\d+/g); if (w) sus = Math.max(sus, Math.max.apply(null, w.map(Number))); });
    var gust = g !== null ? Math.max(g, gtxt) : (gtxt || Math.round(sus * 1.35)), est = (g === null && !gtxt);
    if (D || N) { o.gust = gust; o.gustEst = est; o.wind = bw7WindLevel_(gust); }
    o.summary = bw7Summary_(D, N);
    o.src = [D, N].filter(Boolean).map(function (p) { return p.name + ': ' + p.shortForecast + (p.probabilityOfPrecipitation && p.probabilityOfPrecipitation.value ? ' (' + p.probabilityOfPrecipitation.value + '%)' : ''); }).join('  ·  ');
    o.precip = BW7_PRECIP.test((o.dayIcon || '') + ' ' + (o.nightIcon || ''));
    days.push(o);
  }
  var miss = days.filter(function (d) { return d.high === undefined || d.low === undefined; });
  if (miss.length) {
    var nb = null; try { nb = bw7NbmFetch_(miss[0].date, miss[miss.length - 1].date); } catch (e) { nb = null; }
    if (nb) {
      var filled = [];
      miss.forEach(function (o) {
        var D = o.high === undefined ? bw7NbmPeriod_(nb.h, o.date, true) : null, N = o.low === undefined ? bw7NbmPeriod_(nb.h, o.date, false) : null;
        if (D) { o.high = D.temperature; o.dayIcon = bw7Icon_(D, true); }
        if (N) { o.low = N.temperature; o.nightIcon = bw7Icon_(N, false); }
        if (!D && !N) return;
        var gs = [D, N].filter(Boolean).map(function (p) { return p._gust; }), gust = Math.max.apply(null, gs.concat([o.gust || 0]));
        o.gust = gust; o.gustEst = false; o.wind = bw7WindLevel_(gust);
        if (!o.summary || D) o.summary = bw7Summary_(D || null, N || null);
        o.src = (o.src ? o.src + '  ·  ' : '') + nb.label + ': ' + [D, N].filter(Boolean).map(function (p) { return (p.isDaytime ? 'Day' : 'Night') + ' ' + p.shortForecast + (p.probabilityOfPrecipitation.value ? ' (' + p.probabilityOfPrecipitation.value + '%)' : ''); }).join(', ');
        o.precip = BW7_PRECIP.test((o.dayIcon || '') + ' ' + (o.nightIcon || ''));
        o.model = nb.label; filled.push(bw7Pretty_(o.date));
      });
      if (filled.length) notes.push(filled.join(', ') + (filled.length > 1 ? ' aren’t' : ' isn’t') + ' in the NWS forecast yet, so ' + (filled.length > 1 ? 'they were' : 'it was') + ' filled from the ' + nb.label + (nb.label === 'NBM' ? ' (National Blend of Models)' : '') + '. Give ' + (filled.length > 1 ? 'those days' : 'that day') + ' a quick look.');
    } else notes.push('Some days aren’t in the NWS forecast yet, and the NBM fill-in didn’t load. Fill those days in by hand.');
  }
  var cpc = null; try { cpc = bw7Cpc_(); } catch (e) { notes.push('The CPC 6–10 day outlook did not load, so those boxes were left as they were.'); }
  if (cpc && cpc.temp.issued && (Date.now() - cpc.temp.issued) > 2 * 86400000) notes.push('Heads up: the CPC 6–10 day outlook online is from ' + Utilities.formatDate(new Date(cpc.temp.issued), 'UTC', 'MMM d') + ' and hasn’t been updated since.');
  var extra = null; if (extraLabel) { try { extra = bw7Extra_(startIso, extraLabel, pts, grid, notes); } catch (e) { notes.push('Could not fill the ' + extraLabel + ' box.'); } }
  return { days: days, cpc: cpc, extra: extra, notes: notes, updated: issued ? new Date(issued).toISOString() : '' };
}

// ---------------------------------------------------------------- NBM fill-in for days past the NWS forecast
// The NWS 7-day forecast ends about 6-7 days after it was issued, so a forecast that starts tomorrow (or is
// built late in the day) can be missing its last day or two. Those days are filled from the National Blend
// of Models (NBM) through Open-Meteo, shaped like NWS periods so the same icon and wording rules apply.
function bw7NbmFetch_(startIso, endIso) {
  var base = 'https://api.open-meteo.com/v1/forecast?latitude=' + BW7.lat + '&longitude=' + BW7.lon +
    '&hourly=temperature_2m,cloud_cover,precipitation_probability,precipitation,snowfall,wind_gusts_10m,wind_speed_10m' +
    '&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=America%2FNew_York&start_date=' + startIso + '&end_date=' + bw7AddDays_(endIso, 1);
  var tries = [['ncep_nbm_conus', 'NBM'], ['gfs_seamless', 'GFS'], ['', 'model blend']];
  for (var i = 0; i < tries.length; i++) {
    try {
      var r = UrlFetchApp.fetch(base + (tries[i][0] ? '&models=' + tries[i][0] : ''), { muteHttpExceptions: true });
      if (r.getResponseCode() !== 200) continue;
      var j = JSON.parse(r.getContentText()), h = j.hourly;
      if (!h || !h.time || !h.temperature_2m) continue;
      var ok = h.temperature_2m.filter(function (v) { return v !== null; }).length;
      if (ok < 24) continue;   // model doesn't reach these days: try the next one
      return { h: h, label: tries[i][1] };
    } catch (e) { }
  }
  return null;
}
function bw7NbmPeriod_(h, iso, isDay) {   // day = 7 AM-7 PM, night = 7 PM-7 AM next morning
  var t0 = isDay ? iso + 'T07:00' : iso + 'T19:00', t1 = isDay ? iso + 'T19:00' : bw7AddDays_(iso, 1) + 'T07:00', idx = [];
  h.time.forEach(function (t, i) { if (t >= t0 && t < t1 && h.temperature_2m[i] !== null) idx.push(i); });
  if (idx.length < 6) return null;
  var arr = function (k) { return idx.map(function (i) { return (h[k] || [])[i]; }).filter(function (v) { return v !== null && v !== undefined; }); };
  var T = arr('temperature_2m'), cc = arr('cloud_cover'), pop = arr('precipitation_probability'), pr = arr('precipitation'), sn = arr('snowfall'), ws = arr('wind_speed_10m');
  var avg = function (a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }, max = function (a) { return a.length ? Math.max.apply(null, a) : 0; }, sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
  var temp = Math.round(isDay ? max(T) : Math.min.apply(null, T)), cloud = avg(cc), p = Math.round(max(pop) / 10) * 10, qpf = sum(pr), snow = sum(sn), cold = Math.min.apply(null, T);
  var sky = isDay ? (cloud < 20 ? 'Sunny' : cloud < 45 ? 'Mostly Sunny' : cloud < 65 ? 'Partly Sunny' : cloud < 85 ? 'Mostly Cloudy' : 'Cloudy')
    : (cloud < 20 ? 'Clear' : cloud < 45 ? 'Mostly Clear' : cloud < 65 ? 'Partly Cloudy' : cloud < 85 ? 'Mostly Cloudy' : 'Cloudy');
  var short = sky;
  if (p >= 20 || qpf >= 0.04) {
    var kind = snow > 0.2 && avg(T) <= 33 ? 'Snow' : (cold <= 34 && avg(T) <= 37) ? 'Rain And Snow' : (qpf / Math.max(1, idx.length) < 0.02 ? 'Rain Showers' : 'Rain');
    short = p >= 60 ? kind + ' Likely' : p >= 30 ? 'Chance ' + kind : 'Slight Chance ' + kind;
    if (p < 60) short = sky + ' then ' + short;
  }
  return { name: isDay ? 'Day' : 'Night', isDaytime: isDay, temperature: temp, shortForecast: short, detailedForecast: '', probabilityOfPrecipitation: { value: p || null }, windSpeed: Math.round(max(ws)) + ' mph', _gust: Math.round(max(arr('wind_gusts_10m'))) };
}
function bw7WindLevel_(g) { var n = BW7_WIND[0][0]; BW7_WIND.forEach(function (w) { if (g >= w[1]) n = w[0]; }); return n; }
function bw7Dur_(s) {   // ISO 8601 duration -> hours
  var m = /P(?:(\d+)D)?(?:T(?:(\d+)H)?)?/.exec(s || ''); return m ? (+(m[1] || 0)) * 24 + (+(m[2] || 0)) : 1;
}
function bw7GustDay_(grid, iso) {   // highest gust (mph) from 6 AM that day to 6 AM the next morning
  var vals = grid.properties && grid.properties.windGust && grid.properties.windGust.values; if (!vals || !vals.length) return null;
  var uom = String(grid.properties.windGust.uom || ''), k = /km_h/.test(uom) ? 0.621371 : (/m_s/.test(uom) ? 2.23694 : 1);
  var d = bw7Date_(iso), t0 = new Date(Utilities.formatDate(d, BW7_TZ, "yyyy-MM-dd'T'06:00:00XXX")).getTime(), t1 = t0 + 24 * 3600000, best = null;
  vals.forEach(function (v) {
    var parts = String(v.validTime).split('/'), s = new Date(parts[0]).getTime(), e = s + bw7Dur_(parts[1]) * 3600000;
    if (e > t0 && s < t1 && v.value !== null) { var mph = v.value * k; if (best === null || mph > best) best = mph; }
  });
  return best === null ? null : Math.round(best);
}
function bw7Icon_(p, isDay) { return bw7DN_(bw7IconRaw_(p, isDay), isDay); }
function bw7IconRaw_(p, isDay) {
  var s = String(p.shortForecast || '').toLowerCase(), pop = (p.probabilityOfPrecipitation && p.probabilityOfPrecipitation.value) || 0;
  var parts = s.split(' then '), wet = null, broken = false;
  var WET = /rain|shower|drizzle|snow|flurr|sleet|thunder|t-storm|freezing|ice|blizzard|hurricane|tropical/, MAYBE = /chance|slight|isolated|scattered|patchy/;
  parts.forEach(function (x) { if (WET.test(x)) { if (!wet || (MAYBE.test(wet) && !MAYBE.test(x))) wet = x; } else if (/sunny|clear|partly/.test(x)) broken = true; });   // "slight chance rain then rain" goes by "rain"
  var v = isDay ? '_Day' : '_Night';
  if (wet) {
    var light = /chance|slight|isolated|scattered|patchy/.test(wet) || pop < 50 || broken, sfx = light ? v : '';
    if (/hurricane|tropical/.test(wet)) return 'Tropical_System';
    if (/blizzard|blowing snow/.test(wet)) return 'Blizzard';
    if (/heavy snow/.test(wet)) return 'Heavy_Snow';
    if (/freezing/.test(wet) || (/\bice\b/.test(wet) && !/ice pellets/.test(wet))) return 'Freezing_Rain';
    // sleet (ice pellets) on its own gets the Sleet icon; mixed with rain or snow, it's a wintry mix
    if (/sleet|ice pellets/.test(wet) && !/snow|rain|shower/.test(wet)) return 'Sleet' + sfx;
    if ((/snow/.test(wet) && /rain|sleet|ice pellets/.test(wet)) || /sleet|ice pellets/.test(wet)) return 'Wintry_Mix' + sfx;
    if (/flurr/.test(wet)) return 'Flurries' + sfx;
    if (/snow/.test(wet)) return 'Snow' + sfx;
    if (/thunder|t-storm/.test(wet)) return (pop >= 50 && /shower|rain/.test(wet) ? 'TStorms_and_Rain' : 'TStorms') + sfx;
    if (/heavy rain/.test(wet)) return 'Heavy_Rain';
    if (/shower|drizzle/.test(wet)) return 'Showers' + sfx;
    return 'Rain' + sfx;
  }
  if (/fog/.test(s) && !/patchy/.test(s)) return 'Fog';
  if (/smoke|haze/.test(s)) return 'Smoke';
  var last = parts[parts.length - 1];
  if (/mostly sunny|mostly clear/.test(last)) return isDay ? 'Mostly_Sunny' : 'Mostly_Clear';
  if (/partly/.test(last)) return isDay ? 'Partly_Cloudy' : 'Partly_Cloudy_Night';
  if (/mostly cloudy/.test(last)) return isDay ? 'Mostly_Cloudy' : 'Mostly_Cloudy_Night';
  if (/cloudy|overcast/.test(last)) return 'Cloudy';
  if (/sunny/.test(last)) return 'Sunny';
  if (/clear/.test(last)) return isDay ? 'Sunny' : 'Clear';
  if (/fog/.test(s)) return 'Fog';
  return isDay ? 'Partly_Cloudy' : 'Partly_Cloudy_Night';
}
function bw7Phrase_(short) {
  return String(short || '').split(/ then /i).map(function (x) {
    x = x.toLowerCase().replace(/^slight chance (.*)$/, 'slight chance of $1').replace(/^chance (.*)$/, 'chance of $1').replace(/ and /g, ' & ');
    return x;
  }).join(', then ');
}
function bw7Summary_(D, N) {
  var out = '';
  if (D) { out = bw7Phrase_(D.shortForecast); out = out.charAt(0).toUpperCase() + out.slice(1) + '.'; }
  if (N) {
    var ni = bw7Icon_(N, false);
    if (BW7_PRECIP.test(ni)) {
      var noun = /TStorms/.test(ni) ? 'Storms' : /Blizzard/.test(ni) ? 'Blizzard conditions' : /Sleet/.test(ni) ? 'Sleet' : /Wintry/.test(ni) ? 'Wintry mix' : /Freezing/.test(ni) ? 'Freezing rain' : /Flurries/.test(ni) ? 'Flurries' : /Snow/.test(ni) ? 'Snow' : /Showers/.test(ni) ? 'Showers' : 'Rain';
      var chance = /_Night$/.test(ni);
      if (!D || !BW7_PRECIP.test(bw7Icon_(D, true))) out += (out ? ' ' : '') + noun + (chance ? ' possible' : '') + ' at night.';
    } else if (!D) { out = bw7Phrase_(N.shortForecast); out = out.charAt(0).toUpperCase() + out.slice(1) + ' tonight.'; }
  }
  return out;
}
function bw7Cpc_() {   // CPC 6-10 day outlook at Branford: category (above/below/near/EC) and probability for temp and precip
  var base = 'https://mapservices.weather.noaa.gov/vector/rest/services/outlooks/cpc_6_10_day_outlk/MapServer/';
  var q = '/query?geometry=' + BW7.lon + ',' + BW7.lat + '&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=prob,cat,start_date,end_date,fcst_date&returnGeometry=false&f=json';
  var out = {};
  [['temp', 0], ['precip', 1]].forEach(function (L) {
    var j = null;
    for (var t = 0; t < 3 && !j; t++) {
      try { var r = UrlFetchApp.fetch(base + L[1] + q, { muteHttpExceptions: true }); if (r.getResponseCode() === 200) { var x = JSON.parse(r.getContentText()); if (x && !x.error && x.features) j = x; } } catch (e) { }
      if (!j) Utilities.sleep(1000);
    }
    if (!j) throw new Error('CPC ' + L[0] + ' outlook did not load');   // never fall back to a made-up "EC"
    var f = j.features[0], a = f ? f.attributes : { cat: 'EC', prob: 33 };   // no polygon at Branford = equal chances
    var cat = /above/i.test(a.cat) ? 'above' : /below/i.test(a.cat) ? 'below' : /normal|near/i.test(a.cat) ? 'near' : 'ec';
    out[L[0]] = { cat: cat, prob: Math.round(a.prob || 33), start: a.start_date || null, end: a.end_date || null, issued: a.fcst_date || null };
  });
  return out;
}


// ---------------------------------------------------------------- holidays, card header colours, holiday box
// label for the 2nd Monday in October (official CT/federal name: Columbus Day; many towns and schools use Indigenous Peoples' Day)
var BW7_OCT_LABEL = 'HOLIDAY MONDAY';
function bw7Holiday_(iso) {   // holiday label for a date ('' if none). Two on one day are joined, e.g. "VALENTINE’S + SUPER BOWL"
  var d = bw7Date_(iso), m = d.getMonth() + 1, day = d.getDate(), wd = d.getDay(), md = m * 100 + day, L = [];
  var nth = function (n) { return Math.ceil(day / 7) === n; }, last = function () { return day + 7 > new Date(d.getFullYear(), m, 0).getDate(); };
  var add = function (c, name) { if (c) L.push(name); };
  add(md === 101, 'NEW YEAR’S DAY'); add(md === 214, 'VALENTINE’S DAY'); add(md === 317, 'ST. PATRICK’S DAY'); add(md === 704, 'FOURTH OF JULY');
  add(md === 1031, 'HALLOWEEN'); add(md === 1224, 'CHRISTMAS EVE'); add(md === 1225, 'CHRISTMAS'); add(md === 1231, 'NEW YEAR’S EVE');
  var e = bw7Easter_(d.getFullYear()); add(m === e[0] && day === e[1], 'EASTER');
  var lny = BW7_LUNAR[d.getFullYear()]; add(lny && md === lny, 'LUNAR NEW YEAR');
  add(m === 11 && wd === 2 && day >= 2 && day <= 8, 'ELECTION DAY');   // Tuesday after the first Monday in November
  add(m === 5 && wd === 1 && last(), 'MEMORIAL DAY'); add(m === 9 && wd === 1 && nth(1), 'LABOR DAY'); add(m === 11 && wd === 4 && nth(4), 'THANKSGIVING');
  add(m === 1 && wd === 1 && nth(3), 'MLK DAY'); add(m === 2 && wd === 1 && nth(3), 'PRESIDENTS’ DAY'); add(md === 422, 'EARTH DAY');
  add(md === 619, 'JUNETEENTH'); add(m === 10 && wd === 1 && nth(2), BW7_OCT_LABEL);
  add(m === 11 && wd === 5 && Math.ceil((day - 1) / 7) === 4, 'BLACK FRIDAY');   // day after Thanksgiving
  add(md === 202, 'GROUNDHOG DAY'); add(md === 1111, 'VETERANS DAY'); add(md === 522, 'MY BIRTHDAY');
  add(m === 5 && wd === 0 && nth(2), 'MOTHER’S DAY'); add(m === 6 && wd === 0 && nth(3), 'FATHER’S DAY');
  add(m === 2 && wd === 0 && nth(2), 'SUPER BOWL SUNDAY');   // second Sunday in February (since 2022)
  add(m === 3 && wd === 0 && nth(2), 'CLOCKS SPRING AHEAD'); add(m === 11 && wd === 0 && nth(1), 'CLOCKS FALL BACK');
  var sz = bw7Seasons_(d.getFullYear()); if (sz[iso]) L.push(sz[iso]);
  if (L.length < 2) return L[0] || '';
  var SH = { 'VALENTINE’S DAY': 'VALENTINE’S', 'SUPER BOWL SUNDAY': 'SUPER BOWL', 'FIRST DAY OF SPRING': 'SPRING STARTS', 'FIRST DAY OF SUMMER': 'SUMMER STARTS',
    'FIRST DAY OF FALL': 'FALL STARTS', 'FIRST DAY OF WINTER': 'WINTER STARTS', 'ST. PATRICK’S DAY': 'ST. PATRICK’S', 'CLOCKS SPRING AHEAD': 'CLOCKS AHEAD', 'CLOCKS FALL BACK': 'CLOCKS BACK' };
  return (SH[L[0]] || L[0]) + ' + ' + (SH[L[1]] || L[1]);
}
// first day of each season: equinox / solstice date in Eastern time (Meeus, Astronomical Algorithms ch. 27)
var BW7_SEASONS = {};
function bw7Seasons_(y) {
  if (BW7_SEASONS[y]) return BW7_SEASONS[y];
  var T27 = [[485, 324.96, 1934.136], [203, 337.23, 32964.467], [199, 342.08, 20.186], [182, 27.85, 445267.112], [156, 73.14, 45036.886], [136, 171.52, 22518.443],
    [77, 222.54, 65928.934], [74, 296.72, 3034.906], [70, 243.58, 9037.513], [58, 119.81, 33718.147], [52, 297.17, 150.678], [50, 21.02, 2281.226], [45, 247.54, 29929.562],
    [44, 325.15, 31555.956], [29, 60.93, 4443.417], [18, 155.12, 67555.328], [17, 288.79, 4562.452], [16, 198.04, 62894.029], [14, 199.76, 31436.921], [12, 95.39, 14577.848],
    [12, 287.11, 31931.756], [12, 320.81, 34777.259], [9, 227.73, 1222.114], [8, 15.45, 16859.074]];
  var C = [[2451623.80984, 365242.37404, 0.05169, -0.00411, -0.00057], [2451716.56767, 365241.62603, 0.00325, 0.00888, -0.00030],
    [2451810.21715, 365242.01767, -0.11575, 0.00337, 0.00078], [2451900.05952, 365242.74049, -0.06223, -0.00823, 0.00032]];
  var names = ['FIRST DAY OF SPRING', 'FIRST DAY OF SUMMER', 'FIRST DAY OF FALL', 'FIRST DAY OF WINTER'], out = {}, Y = (y - 2000) / 1000, r = Math.PI / 180;
  C.forEach(function (c, q) {
    var J0 = c[0] + c[1] * Y + c[2] * Y * Y + c[3] * Y * Y * Y + c[4] * Y * Y * Y * Y, T = (J0 - 2451545) / 36525, W = (35999.373 * T - 2.47) * r, S = 0;
    T27.forEach(function (t) { S += t[0] * Math.cos((t[1] + t[2] * T) * r); });
    var ms = (J0 + 0.00001 * S / (1 + 0.0334 * Math.cos(W) + 0.0007 * Math.cos(2 * W)) - 2440587.5) * 86400000 - 69000;
    out[Utilities.formatDate(new Date(ms), BW7_TZ, 'yyyy-MM-dd')] = names[q];
  });
  return (BW7_SEASONS[y] = out);
}
var BW7_LUNAR = { 2026: 217, 2027: 206, 2028: 126, 2029: 213, 2030: 203, 2031: 123, 2032: 211, 2033: 131, 2034: 219, 2035: 208, 2036: 128, 2037: 215, 2038: 204, 2039: 124, 2040: 212 };   // Lunar New Year (month*100+day)
function bw7Easter_(y) {   // Gregorian Easter (month, day)
  var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  var h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  return [Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1];
}
var BW7_HOLKEY = { 'MLK DAY': 'mlk', 'PRESIDENTS’ DAY': 'presidents', 'EARTH DAY': 'earthday', 'JUNETEENTH': 'juneteenth', 'BLACK FRIDAY': 'blackfriday', 'PRESIDENTS’': 'presidents', 'LUNAR NEW YEAR': 'lunarnewyear', 'ELECTION DAY': 'election', 'VALENTINE’S DAY': 'valentines', 'ST. PATRICK’S DAY': 'stpatricks', 'EASTER': 'easter', 'MEMORIAL DAY': 'memorial', 'FOURTH OF JULY': 'july4', 'LABOR DAY': 'labor', 'THANKSGIVING': 'thanksgiving',
  'GROUNDHOG DAY': 'groundhog', 'VETERANS DAY': 'veterans', 'MY BIRTHDAY': 'birthday', 'MOTHER’S DAY': 'mothers', 'FATHER’S DAY': 'fathers', 'SUPER BOWL SUNDAY': 'superbowl',
  'CLOCKS SPRING AHEAD': 'springforward', 'CLOCKS FALL BACK': 'fallback', 'FIRST DAY OF SPRING': 'spring', 'FIRST DAY OF SUMMER': 'summer', 'FIRST DAY OF FALL': 'fall', 'FIRST DAY OF WINTER': 'winter',
  'VALENTINE’S': 'valentines', 'SUPER BOWL': 'superbowl', 'ST. PATRICK’S': 'stpatricks', 'SPRING STARTS': 'spring', 'SUMMER STARTS': 'summer', 'FALL STARTS': 'fall', 'WINTER STARTS': 'winter',
  'CLOCKS AHEAD': 'springforward', 'CLOCKS BACK': 'fallback' };
BW7_HOLKEY[BW7_OCT_LABEL] = 'indigenous';   // Halloween, Christmas and New Year's have their own themes, so no badge
function bw7Badge_(idx, key, hol) {   // every theme: tilted holiday badge on the card's top-left corner (blank on other days)
  var el = idx[key]; if (!el) return;
  var parts = String(hol || '').split(' + '), want = hol ? (BW7_HOLKEY[parts[0]] || BW7_HOLKEY[parts[1]] || 'none') : 'none', src = idx['bw:hol:' + want]; if (!src || bw7Title_(el) === want) return;
  var asImg = function (x) { return typeof x.asImage === 'function' ? x.asImage() : x; };
  asImg(el).replace(asImg(src).getBlob());
  try { el.setTitle(want); el.setDescription(key); } catch (e) { }
}
function bw7HeadColor_(el, holiday) {   // header title holds "normal|holiday" colours for this theme
  if (!el) return; var t = bw7Title_(el).split('|'), base = t[0], hi = t[1];
  if (!/^[0-9A-Fa-f]{6}$/.test(base || '')) return;
  try { el.asShape().getFill().setSolidFill('#' + (holiday && /^[0-9A-Fa-f]{6}$/.test(hi || '') ? hi : base)); } catch (e) { }
}
function bw7GridAt_(grid, field, t) {
  var f = grid && grid.properties && grid.properties[field]; if (!f || !f.values) return null;
  for (var i = 0; i < f.values.length; i++) {
    var v = f.values[i], parts = String(v.validTime).split('/'), s = new Date(parts[0]).getTime(), e = s + bw7Dur_(parts[1]) * 3600000;
    if (t >= s && t < e && v.value !== null) return /degC/.test(String(f.uom)) ? v.value * 9 / 5 + 32 : v.value;
  }
  return null;
}
function bw7At_(iso, hh) { var d = bw7Date_(iso); return new Date(Utilities.formatDate(d, BW7_TZ, "yyyy-MM-dd'T'") + ('0' + hh).slice(-2) + ':00:00' + Utilities.formatDate(d, BW7_TZ, 'XXX')).getTime(); }
// Trick-or-Treat (6-8 PM Halloween) or At Midnight (New Year's Eve) box, from the NWS hourly forecast
function bw7Extra_(startIso, label, pts, grid, notes) {
  var y = +startIso.substr(0, 4), end = bw7AddDays_(startIso, 6), trick = /TRICK/i.test(label), iso = trick ? y + '-10-31' : y + '-12-31';
  if (iso < startIso || iso > end) { notes.push((trick ? 'Halloween' : 'New Year’s Eve') + ' is not in this 7-day window.'); return null; }
  var hr = bw7Get_(pts.hourly); if (!hr) { notes.push('Hourly forecast did not load.'); return null; }
  var ps = hr.properties.periods, at = function (t) { for (var i = 0; i < ps.length; i++) { var s = new Date(ps[i].startTime).getTime(), e = new Date(ps[i].endTime).getTime(); if (t >= s && t < e) return ps[i]; } return null; };
  var wd = Utilities.formatDate(bw7Date_(iso), BW7_TZ, 'EEE'), clean = function (x) { return String(x || '').replace(/^Slight Chance |^Chance /, ''); };
  if (trick) {
    var hs = [18, 19, 20].map(function (h) { return at(bw7At_(iso, h)); }).filter(Boolean);
    if (!hs.length) { notes.push('Halloween evening is past the end of the NWS hourly forecast (about 6 days out).'); return null; }
    var pop = Math.max.apply(null, hs.map(function (h) { return (h.probabilityOfPrecipitation && h.probabilityOfPrecipitation.value) || 0; }));
    var wet = hs.some(function (h) { return BW7_PRECIP.test(bw7Icon_(h, false)); }) && pop >= 30;
    return { temp: Math.round(hs[Math.floor(hs.length / 2)].temperature), when: '6–8 PM ' + wd + ' · ' + (wet ? clean(hs[0].shortForecast) : 'Dry') };
  }
  var t = bw7At_(bw7AddDays_(iso, 1), 0), h = at(t);
  if (!h) { notes.push('Midnight on New Year’s Eve is past the end of the NWS hourly forecast (about 6 days out).'); return null; }
  var feels = grid ? bw7GridAt_(grid, 'apparentTemperature', t) : null;
  return { temp: Math.round(h.temperature), when: clean(h.shortForecast) + (feels === null ? '' : ' · Feels like ' + Math.round(feels) + '°') };
}

// ================================================================ write to the slide
function bw7Style_(tr) {
  var len = tr.asString().replace(/\n$/, '').length, st = (len > 0 ? tr.getRange(0, 1) : tr).getTextStyle(), o = {};
  try { o.fam = st.getFontFamily(); o.size = st.getFontSize(); o.bold = st.isBold(); } catch (e) { }
  try { o.hex = st.getForegroundColor().asRgbColor().asHexString(); } catch (e) { }
  try { o.align = tr.getParagraphStyle().getParagraphAlignment(); } catch (e) { }
  return o;
}
function bw7Restyle_(tr, o, color) {
  var ns = tr.getTextStyle();
  if (o.fam) ns.setFontFamily(o.fam); if (o.size) ns.setFontSize(o.size); if (o.bold !== null && o.bold !== undefined) ns.setBold(o.bold);
  if (color || o.hex) ns.setForegroundColor(color || o.hex);
  ns.setBaselineOffset(SlidesApp.TextBaselineOffset.NONE);
  if (o.align) try { tr.getParagraphStyle().setParagraphAlignment(o.align); } catch (e) { }
}
function bw7SetText_(el, t, color) {
  if (!el) return; var tr = el.asShape().getText(), o = bw7Style_(tr);
  tr.setText(t === '' ? ' ' : t); bw7Restyle_(tr, o, color);
}
function bw7SetTemp_(el, v) {
  if (!el) return; var tr = el.asShape().getText(), o = bw7Style_(tr), s = String(v);
  tr.setText(s + '°'); bw7Restyle_(tr, o);
  tr.getRange(s.length, s.length + 1).getTextStyle().setBaselineOffset(SlidesApp.TextBaselineOffset.SUPERSCRIPT);
}
function bw7Tint_(h, a) {
  return '#' + [0, 2, 4].map(function (i) { var v = parseInt(h.substr(i, 2), 16); return ('0' + Math.round(v + (255 - v) * a).toString(16)).slice(-2); }).join('').toUpperCase();
}
function bw7SetWind_(el, name) {
  if (!el) return; var w = BW7_WIND.filter(function (x) { return x[0] === name; })[0]; if (!w) return;
  var sh = el.asShape();
  sh.getFill().setSolidFill('#' + w[2], 0.24);
  try { sh.getBorder().getLineFill().setSolidFill('#' + w[2]); } catch (e) { }
  bw7SetText_(el, name, bw7Tint_(w[2], 0.62));
}
// keep day icons out of night slots and the other way around (swaps to the matching day/night version)
var BW7_DN = { Sunny: 'Clear', Mostly_Sunny: 'Mostly_Clear', Partly_Cloudy: 'Partly_Cloudy_Night', Mostly_Cloudy: 'Mostly_Cloudy_Night' };
function bw7DN_(icon, isDay) {
  if (!icon) return icon;
  if (isDay) { for (var d in BW7_DN) if (BW7_DN[d] === icon) return d; return icon.replace(/_Night$/, '_Day'); }
  return BW7_DN[icon] || icon.replace(/_Day$/, '_Night');
}
// ---------------------------------------------------------------- icon pack in Google Drive (optional)
// Upload the unzipped icon pack folder (the one holding "static-png-512" and "moon-phases") to Google Drive, then
// Branford Weather > Set icon pack folder, and paste the folder's link. With it set, icons come from the pack:
// every night icon shows that night's actual moon phase, and icons not in the slide library yet (Sleet, Blizzard)
// work too. Anything not found in the pack still comes from the Icon Library slides, as before.
var BW_PHASES = ['1-new-moon', '2-waxing-crescent', '3-first-quarter', '4-waxing-gibbous', '5-full-moon', '6-waning-gibbous', '7-last-quarter', '8-waning-crescent'];
function bwIconFolderMenu() {
  var ui = SlidesApp.getUi(), props = PropertiesService.getDocumentProperties(), cur = props.getProperty('bwiconfolder');
  var r = ui.prompt('Icon pack folder', 'Paste the Google Drive link to the icon pack folder (the one with "static-png-512" and "moon-phases" inside).' +
    (cur ? '\n\nCurrently set. Leave blank and press OK to stop using it.' : ''), ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var txt = r.getResponseText().trim();
  if (!txt) { props.deleteProperty('bwiconfolder'); ui.alert('Icon pack turned off: icons will come from the Icon Library slides.'); return; }
  var m = txt.match(/folders\/([\w-]{10,})/) || txt.match(/[?&]id=([\w-]{10,})/) || txt.match(/^([\w-]{20,})$/);
  if (!m) { ui.alert('That doesn\'t look like a Google Drive folder link.'); return; }
  try {
    var f = DriveApp.getFolderById(m[1]), sub = function (n) { var it = f.getFoldersByName(n); return it.hasNext(); };
    if (!sub('static-png-512') || !sub('moon-phases')) { ui.alert('Found the folder "' + f.getName() + '", but it needs the "static-png-512" and "moon-phases" folders from the icon pack inside it.'); return; }
    props.setProperty('bwiconfolder', m[1]);
    ui.alert('Icon pack set: "' + f.getName() + '". Night icons will now show each night\'s moon phase.');
  } catch (e) { ui.alert('Couldn\'t open that folder: ' + e.message); }
}
// the moon's phase (0 new, .5 full) on the night of a date (late evening, Branford), as one of the 8 pack folders
function bwMoonFolder_(iso) {
  var p = iso.split('-'), t = Date.UTC(+p[0], +p[1] - 1, +p[2] + 1, 4);   // ~11 PM Eastern
  var ph = ((t - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1; if (ph < 0) ph += 1;
  return BW_PHASES[Math.round(ph * 8) % 8];
}
// the pack's file name for a script icon name (Rain_Night -> rain-night.png, Sunny -> clear-day.png ...)
var BW_PACKNAME = { Sunny: 'clear-day', Clear: 'clear-night', Mostly_Sunny: 'mostly-sunny', Mostly_Clear: 'mostly-clear-night', Partly_Cloudy: 'partly-cloudy-day',
  Mostly_Cloudy: 'mostly-cloudy-day', TStorms_and_Rain: 'tstorms-rain', TStorms_and_Rain_Day: 'tstorms-rain-day', TStorms_and_Rain_Night: 'tstorms-rain-night' };
function bwPackName_(icon) { return BW_PACKNAME[icon] || icon.toLowerCase().replace(/_/g, '-'); }
var BW_PACK = null;
function bwPackBlob_(icon, iso, night) {
  var id = PropertiesService.getDocumentProperties().getProperty('bwiconfolder'); if (!id) return null;
  try {
    if (!BW_PACK || BW_PACK.id !== id) BW_PACK = { id: id, root: DriveApp.getFolderById(id), dirs: {} };
    var dir = function (path) {
      if (BW_PACK.dirs[path] !== undefined) return BW_PACK.dirs[path];
      var f = BW_PACK.root; path.split('/').forEach(function (n) { if (!f) return; var it = f.getFoldersByName(n); f = it.hasNext() ? it.next() : null; });
      return (BW_PACK.dirs[path] = f);
    };
    var file = function (path, name) { var d = dir(path); if (!d) return null; var it = d.getFilesByName(name + '.png'); return it.hasNext() ? it.next().getBlob() : null; };
    var name = bwPackName_(icon);
    // an any-time icon (rain, snow, cloudy...) in a night spot uses its night-shaded twin ("night-rain") when the pack has it
    if (night && !/-(day|night)$/.test(name)) { var nb = file('static-png-512', 'night-' + name); if (nb) return nb; }
    return (/-night$/.test(name) && iso ? file('moon-phases/' + bwMoonFolder_(iso), name) : null) || file('static-png-512', name);
  } catch (e) { return null; }
}
// the Tonight icons are drawn at least this big (points), so the new icons' detail (moon phase, drops) reads; a
// smaller slot grows around its own center the first time, and after that the slide keeps the new size
var BW_NIGHT_PT = 88;
// the daytime icons get the same treatment, about 10% above the old 135 pt slot, and move up so they sit
// centered between the day's top bar (bottom at 207.75 pt) and the top of the high temp (350.25 pt): center 279 pt
var BW_DAY_PT = 148.5, BW_DAY_DY = -4.5;
function bw7IconBox_(el, key) {
  var L = el.getLeft(), T = el.getTop(), W = el.getWidth(), H = el.getHeight();
  if (/dayicon$/.test(key) && W < BW_DAY_PT - 1) { L -= (BW_DAY_PT - W) / 2; T -= (BW_DAY_PT - H) / 2 - BW_DAY_DY; W = H = BW_DAY_PT; }
  if (/nighticon$/.test(key) && W < BW_NIGHT_PT - 1) { L -= (BW_NIGHT_PT - W) / 2; T -= (BW_NIGHT_PT - H) / 2; W = H = BW_NIGHT_PT; }
  return [L, T, W, H];
}
function bw7SetIcon_(idx, key, icon, iso) {
  var el = idx[key]; if (!el || !icon) return;
  var night = /nighticon$|^bw:ny:/.test(key);
  // (night spots: the night-shaded library icon, "Night_Rain", when the library has it)
  var blob = bwPackBlob_(icon, iso, night), src = (night && idx['bw:src:Night_' + icon]) || idx['bw:src:' + icon]; if (!blob && !src) return;
  var asImg = function (x) { return typeof x.asImage === 'function' ? x.asImage() : x; };   // library icons may come back as Image objects
  // copy the icon onto the slide in the old icon's exact spot, then remove the old one.
  // (Replacing the picture's contents in place can leave a broken-image box in Slides.)
  try {
    var page = el.getParentPage(), sl = typeof page.asSlide === 'function' ? page.asSlide() : page;
    var img = sl.insertImage(blob || asImg(src));
    var b = bw7IconBox_(el, key); img.setLeft(b[0]).setTop(b[1]).setWidth(b[2]).setHeight(b[3]);
    try { img.setTitle(icon); img.setDescription(key); } catch (e) { }
    el.remove(); idx[key] = img;
  } catch (err) {
    var b2 = bw7IconBox_(el, key);
    asImg(el).replace(blob || asImg(src).getBlob());
    try { el.setLeft(b2[0]).setTop(b2[1]).setWidth(b2[2]).setHeight(b2[3]); } catch (e) { }
    try { el.setTitle(icon); el.setDescription(key); } catch (e) { }
  }
}
function bw7CpcText_(c, kind) {
  if (!c) return null;
  if (c.cat === 'ec') return { text: 'EQUAL CHANCES', dot: BW7_CPCDOT['near_' + kind] };
  var bins = [33, 40, 50, 60, 70, 80, 90, 100], lo = 33, hi = 40;
  for (var i = 0; i < bins.length - 1; i++) if (c.prob >= bins[i]) { lo = bins[i]; hi = bins[i + 1]; }
  var lab = c.cat === 'above' ? 'ABOVE AVG' : c.cat === 'below' ? 'BELOW AVG' : 'NEAR AVG';
  return { text: lab + '  ·  ' + lo + '–' + hi + '%', dot: BW7_CPCDOT[c.cat + '_' + kind] };
}
function bw7Apply(data) {
  var pres = SlidesApp.getActivePresentation(), blank = 0;
  var sl = data.slideId ? bwcSlideById_(data.slideId) : null; if (!sl) { var tg = bwcTarget_('bw:d1:high', bw7Layouts_(), 'bw7last'); sl = tg && tg.slide; }
  if (!sl) throw new Error('Could not find the 7-day slide.');
  var idx = bw7Index_(sl);
  var dn = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], full = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  for (var i = 0; i < 7; i++) {
    var K = 'bw:d' + (i + 1) + ':', iso = bw7AddDays_(data.start, i), dt = bw7Date_(iso), f = data.days[i] || {};
    bw7SetText_(idx[K + 'day'], dn[dt.getDay()]);
    var hol = bw7Holiday_(iso);
    bw7SetText_(idx[K + 'date'], (dt.getMonth() + 1) + '/' + dt.getDate() + (hol ? ' · ' + hol : ''));
    bw7HeadColor_(idx[K + 'head'], !!hol);
    bw7Badge_(idx, K + 'badge', hol);
    if (f.high !== '' && f.high !== null && f.high !== undefined) bw7SetTemp_(idx[K + 'high'], Math.round(+f.high)); else blank++;
    if (f.low !== '' && f.low !== null && f.low !== undefined) bw7SetTemp_(idx[K + 'low'], Math.round(+f.low)); else blank++;
    if (f.dayIcon) bw7SetIcon_(idx, K + 'dayicon', bw7DN_(f.dayIcon, true)); else blank++;
    if (f.nightIcon) bw7SetIcon_(idx, K + 'nighticon', bw7DN_(f.nightIcon, false), iso); else blank++;
    if (f.wind) bw7SetWind_(idx[K + 'wind'], f.wind); else blank++;
    if (f.summary) bw7SetText_(idx[K + 'summary'], f.summary); else blank++;
  }
  if (data.extra && idx['bw:extra:temp']) { if (data.extra.temp !== '') bw7SetText_(idx['bw:extra:temp'], Math.round(+data.extra.temp) + '°'); if (data.extra.when) bw7SetText_(idx['bw:extra:when'], data.extra.when); }
  bw7SetText_(idx['bw:daterange'], bw7Pretty_(data.start) + ' – ' + bw7Pretty_(bw7AddDays_(data.start, 6)));
  ['temp', 'precip'].forEach(function (k) {
    var c = data.cpc && data.cpc[k]; if (!c) return;
    var t = bw7CpcText_(c, k === 'temp' ? 't' : 'p');
    bw7SetText_(idx['bw:cpc:' + k + ':value'], t.text);
    if (idx['bw:cpc:' + k + ':dot']) idx['bw:cpc:' + k + ':dot'].asShape().getFill().setSolidFill(t.dot);
  });
  if (typeof data.week === 'string' && data.week.trim()) bw7SetText_(idx['bw:week'], data.week.trim());
  // read back what is on the slide now (used for warmest/coolest and the log)
  var posted = [];
  for (var j = 0; j < 7; j++) {
    var KK = 'bw:d' + (j + 1) + ':';
    posted.push({ date: bw7AddDays_(data.start, j), high: +((bw7Txt_(idx[KK + 'high'] || null).match(/-?\d+/) || [NaN])[0]), low: +((bw7Txt_(idx[KK + 'low'] || null).match(/-?\d+/) || [NaN])[0]),
      dayIcon: bw7Title_(idx[KK + 'dayicon']), nightIcon: bw7Title_(idx[KK + 'nighticon']), wind: bw7Txt_(idx[KK + 'wind'] || null) });
  }
  var hs = posted.filter(function (p) { return !isNaN(p.high); }), ls = posted.filter(function (p) { return !isNaN(p.low); });
  if (hs.length) {
    var mx = Math.max.apply(null, hs.map(function (p) { return p.high; })), who = hs.filter(function (p) { return p.high === mx; });
    bw7SetText_(idx['bw:warm:temp'], mx + '°');
    bw7SetText_(idx['bw:warm:when'], who.length === 1 ? full[bw7Date_(who[0].date).getDay()] : who.length === 2 ? who.map(function (p) { return dn[bw7Date_(p.date).getDay()].charAt(0) + dn[bw7Date_(p.date).getDay()].slice(1).toLowerCase(); }).join(' & ') : 'Several days');
  }
  if (ls.length) {
    var mn = Math.min.apply(null, ls.map(function (p) { return p.low; })), wl = ls.filter(function (p) { return p.low === mn; });
    var nm = function (p) { var x = dn[bw7Date_(p.date).getDay()]; return x.charAt(0) + x.slice(1).toLowerCase(); };
    bw7SetText_(idx['bw:cool:temp'], mn + '°');
    bw7SetText_(idx['bw:cool:when'], wl.length === 1 ? nm(wl[0]) + ' night' : wl.length === 2 ? nm(wl[0]) + ' & ' + nm(wl[1]) + ' nights' : 'Several nights');
  }
  var normMsg = '';
  try { var NN = null; try { NN = bw7Normals_(data.start); } catch (e) { normMsg = 'Normal highs/lows did not load (NOAA), so that box was left as it was. '; }
    normMsg += bw7NormalBox_(sl, idx, NN); } catch (e) { normMsg = 'Normals box: ' + e.message + ' '; }
  bwcSkipLib_(idx.__lib);
  PropertiesService.getDocumentProperties().setProperty('bw7log', data.log ? 'on' : 'off');
  var logMsg = '';
  if (data.log) {
    var saved = false;
    try { bw7LogRows_(data, posted); saved = true; logMsg = 'Saved to the forecast log.'; } catch (e) { logMsg = 'Log not saved: ' + e.message; }
    // scoring past days needs Tweed's observations; if they can't be fetched now, the forecast is still saved
    // and those days get scored the next time (or with Branford Weather > Score past forecasts)
    if (saved) try { var sc = bw7Score_(); if (sc.scored) logMsg += ' Scored ' + sc.scored + ' past day' + (sc.scored === 1 ? '' : 's') + '.'; }
    catch (e) { logMsg += ' Past days weren\u2019t scored this time (Tweed\u2019s observations didn\u2019t load); they\u2019ll be scored next time.'; }
  }
  // remember what was posted for this locked-in forecast, so reopening the panel shows these (never leftovers from an old slide)
  try { if (data.blind) PropertiesService.getDocumentProperties().setProperty('bw7final', JSON.stringify({ issued: bw7Iso_(new Date()), start: data.start, savedAt: data.blind.savedAt, days: data.days, extra: data.extra || null })); } catch (e) { }
  // send the same forecast to the website (data/forecast.json); never blocks the slide update
  var siteMsg = '';
  try { siteMsg = bwSitePublish_(data, idx, posted, NN); } catch (e) { siteMsg = 'Website not updated: ' + e.message; }
  return { blank: blank, log: (normMsg ? normMsg + ' ' : '') + logMsg + (siteMsg ? ' ' + siteMsg : ''), logUrl: data.log ? bw7LogUrl_() : '' };
}

// ================================================================ website
// Every time the 7-day is applied to the slide, the same forecast goes to the website: the script reads the
// finished slide back (so the site shows exactly what was posted) and saves it as data/forecast.json in the
// site's GitHub repository. The "Week Ahead" text is also added to data/discussions.json (the forecast
// discussion archive). GitHub Pages then rebuilds the site, which takes about a minute.
// Set up once with Branford Weather > Set up website publishing (a GitHub token that can only write to the
// site repo). The token is kept in this script's properties, never in the code.
var BW_SITE_REPO = 'CHA4S3E/BranfordWeatherSite', BW_SITE_BRANCH = 'main', BW_SITE_KEEP = 300;   // discussions kept

function bwSiteSetupMenu() {
  var ui = SlidesApp.getUi(), P = PropertiesService.getScriptProperties(), has = !!P.getProperty('bwSiteToken');
  var r = ui.prompt('Website publishing',
    (has ? 'Publishing is set up. Paste a new token to replace it, type OFF to turn publishing off, or Cancel to keep it.\n\n' : '') +
    'Paste a GitHub fine-grained personal access token with access to only the ' + BW_SITE_REPO +
    ' repository and the permission "Contents: Read and write".', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var t = r.getResponseText().trim();
  if (/^off$/i.test(t)) { P.deleteProperty('bwSiteToken'); ui.alert('Website publishing is off.'); return; }
  if (!t) return;
  var res = UrlFetchApp.fetch('https://api.github.com/repos/' + BW_SITE_REPO, { headers: bwSiteHeaders_(t), muteHttpExceptions: true });
  var ok = res.getResponseCode() === 200 && JSON.parse(res.getContentText()).permissions;
  if (!ok) { ui.alert('That token could not open ' + BW_SITE_REPO + ' (GitHub said ' + res.getResponseCode() + '). Nothing was saved.'); return; }
  P.setProperty('bwSiteToken', t);
  ui.alert('Website publishing is on. The next time you apply the 7-day, the website updates too.');
}
function bwSiteHeaders_(t) { return { Authorization: 'Bearer ' + t, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }; }

// build the site's forecast from the finished slide (pure: no API calls, so it can be tested)
function bwSiteForecast_(data, slide, normals, issued) {
  var nws = (data.nws && data.nws.days) || [], days = [];
  for (var i = 0; i < 7; i++) {
    var p = slide[i] || {}, f = data.days[i] || {}, n = nws[i] || {};
    var num = function (v) { return isNaN(v) || v === null || v === '' ? null : Math.round(+v); };
    var icon = function (v, isDay) { v = v || ''; return v ? bwPackName_(bw7DN_(v, isDay)) : null; };
    var wind = String(p.wind || f.wind || '').replace(/\s+/g, ' ').trim(), lvl = null;
    BW7_WIND.forEach(function (w) { if (w[0].toLowerCase() === wind.toLowerCase()) lvl = w[0]; });
    days.push({ date: bw7AddDays_(data.start, i), high: num(p.high), low: num(p.low),
      dayIcon: icon(p.dayIcon || f.dayIcon, true), nightIcon: icon(p.nightIcon || f.nightIcon, false),
      wind: lvl, gust: n.gust === undefined || n.gust === null ? null : Math.round(n.gust),
      summary: String(p.summary || f.summary || '').trim() });
  }
  var cpc = null;
  if (data.cpc) cpc = { temp: data.cpc.temp || null, precip: data.cpc.precip || null };
  return { issued: issued, start: data.start, days: days, week: String(slide.week || data.week || '').trim(),
    normals: normals ? { high: normals.hi, low: normals.lo } : null, cpc: cpc };
}

function bwSitePublish_(data, idx, posted, normals) {
  var token = PropertiesService.getScriptProperties().getProperty('bwSiteToken');
  if (!token) return '';                                  // publishing not set up: say nothing
  var slide = posted.map(function (p, j) { var o = {}; for (var k in p) o[k] = p[k]; o.summary = bw7Txt_(idx['bw:d' + (j + 1) + ':summary'] || null); return o; });
  slide.week = idx['bw:week'] ? bw7Txt_(idx['bw:week']) : '';
  var now = new Date(), issued = bwSiteStamp_(now), release = bwSiteRelease_(data.start, now);
  var fc = bwSiteForecast_(data, slide, normals, issued);
  fc.releaseAt = bwSiteStamp_(release);
  // data/forecast.json keeps the forecast that is live now and the new one, which takes over at its releaseAt
  var cur = bwSiteGet_(token, 'data/forecast.json'), file = null;
  try { file = cur ? JSON.parse(cur.text) : null; } catch (e) { file = null; }
  bwSitePut_(token, 'data/forecast.json', JSON.stringify({ version: 2, forecasts: bwSiteKeep_(file && file.forecasts, fc, now) }, null, 1) + '\n',
    '7-day forecast for ' + bw7Pretty_(data.start), cur ? cur.sha : null);
  if (fc.week) {
    var dc = bwSiteGet_(token, 'data/discussions.json'), list = [];
    try { list = dc ? JSON.parse(dc.text) : []; } catch (e) { list = []; }
    // one discussion per 7-day: applying again for the same start date replaces it
    list = list.filter(function (d) { return !d.sample && d.start !== fc.start; });
    list.unshift({ issued: issued, releaseAt: fc.releaseAt, start: fc.start, text: fc.week });
    list.sort(function (a, b) { return (a.releaseAt || a.issued) < (b.releaseAt || b.issued) ? 1 : -1; });
    bwSitePut_(token, 'data/discussions.json', JSON.stringify(list.slice(0, BW_SITE_KEEP), null, 1) + '\n', 'Forecast discussion for ' + bw7Pretty_(data.start), dc ? dc.sha : null);
  }
  return release > now ? 'Website updated: it switches to this forecast at ' + Utilities.formatDate(release, BW7_TZ, "h:mm a 'on' EEEE") + '.'
    : 'Website updated (live in about a minute).';
}
// A 7-day made before BW_SITE_RELEASE_HOUR on its first day (usually the night before) goes live on the site at
// that hour, when it is posted; one made later goes live right away.
var BW_SITE_RELEASE_HOUR = 8;
function bwSiteRelease_(startIso, now) {
  var at = new Date(Utilities.formatDate(bw7Date_(startIso), BW7_TZ, "yyyy-MM-dd'T'" + ('0' + BW_SITE_RELEASE_HOUR).slice(-2) + ":00:00XXX"));
  return at > now ? at : now;
}
function bwSiteStamp_(d) { return Utilities.formatDate(d, BW7_TZ, "yyyy-MM-dd'T'HH:mm:ssXXX"); }
// which forecasts to keep in the file: the new one, plus the newest one already live (shown until the new one
// goes live). Pending ones it replaces, and older ones, are dropped.
function bwSiteKeep_(old, fc, now) {
  var live = (old || []).filter(function (f) { return f && f.releaseAt && !f.sample && f.start !== fc.start && new Date(f.releaseAt) <= now; })
    .sort(function (a, b) { return a.releaseAt < b.releaseAt ? 1 : -1; });
  return [fc].concat(live.slice(0, 1));
}
function bwSiteGet_(token, path) {
  var r = UrlFetchApp.fetch('https://api.github.com/repos/' + BW_SITE_REPO + '/contents/' + path + '?ref=' + BW_SITE_BRANCH, { headers: bwSiteHeaders_(token), muteHttpExceptions: true });
  if (r.getResponseCode() === 404) return null;
  if (r.getResponseCode() !== 200) throw new Error('GitHub said ' + r.getResponseCode() + ' reading ' + path);
  var j = JSON.parse(r.getContentText());
  return { sha: j.sha, text: Utilities.newBlob(Utilities.base64Decode(String(j.content || '').replace(/\s/g, ''))).getDataAsString('UTF-8') };
}
function bwSitePut_(token, path, text, message, sha) {
  if (sha === undefined) { var cur = bwSiteGet_(token, path); sha = cur && cur.sha; }
  var body = { message: message, branch: BW_SITE_BRANCH, content: Utilities.base64Encode(text, Utilities.Charset.UTF_8) };
  if (sha) body.sha = sha;
  var r = UrlFetchApp.fetch('https://api.github.com/repos/' + BW_SITE_REPO + '/contents/' + path,
    { method: 'put', contentType: 'application/json', headers: bwSiteHeaders_(token), payload: JSON.stringify(body), muteHttpExceptions: true });
  var c = r.getResponseCode();
  if (c === 401 || c === 403) throw new Error('GitHub refused the token (' + c + '). Set it up again from the Branford Weather menu.');
  if (c !== 200 && c !== 201) throw new Error('GitHub said ' + c + ' saving ' + path);
}

// ================================================================ normal highs and lows
// NOAA 1991-2020 daily normals for Tweed-New Haven (the same station as the other graphics), averaged over the
// 7 days on the slide. The first update on a slide builds the NORMAL HIGH / LOW box by copying the Warmest box,
// then lines up all the bottom boxes (holiday box, normal, warmest, coolest) and narrows the week text to fit.
var BW7_NORM_SID = 'KHVN';
function bw7Normals_(startIso) {
  var body = { sid: BW7_NORM_SID, sdate: startIso, edate: bw7AddDays_(startIso, 6), elems: [{ name: 'maxt', normal: '1' }, { name: 'mint', normal: '1' }] }, j = null;
  for (var t = 0; t < 3 && !j; t++) {
    try {
      var r = UrlFetchApp.fetch('https://data.rcc-acis.org/StnData', { method: 'post', contentType: 'application/json', payload: JSON.stringify(body), muteHttpExceptions: true });
      if (r.getResponseCode() === 200) j = JSON.parse(r.getContentText());
    } catch (e) { }
    if (!j) Utilities.sleep(1000);
  }
  if (!j || !j.data) throw new Error('NOAA normals did not load');
  var hi = [], lo = [];
  j.data.forEach(function (row) { var h = parseFloat(row[1]), l = parseFloat(row[2]); if (!isNaN(h)) hi.push(h); if (!isNaN(l)) lo.push(l); });
  if (hi.length < 4 || lo.length < 4) throw new Error('NOAA normals were incomplete');
  var avg = function (a) { return Math.round(a.reduce(function (s, v) { return s + v; }, 0) / a.length); };
  return { hi: avg(hi), lo: avg(lo) };
}
function bw7Hex_(el) { try { return bw7Style_(el.asShape().getText()).hex || null; } catch (e) { return null; } }
function bw7Size_(el) { try { return bw7Style_(el.asShape().getText()).size || null; } catch (e) { return null; } }
function bw7Tag_(el, tag, idx) { if (!el) return null; try { el.setDescription(tag); } catch (e) { } idx[tag] = el; return el; }
// the label shape that reads exactly `word` (e.g. WARMEST), for slides made before the labels were tagged
function bw7LabelOf_(sl, word) {
  var hit = null; bwcGeom_(sl).forEach(function (g) { if (!hit && bw7Txt_(g.el).trim().toUpperCase() === word) hit = g.el; }); return hit;
}
// the card behind a number: the smallest box-sized shape that contains it
function bw7CardOf_(sl, el, sc) {
  if (!el) return null;
  var x = el.getLeft() + 2, y = el.getTop() + 2, id = el.getObjectId(), best = null;
  bwcGeom_(sl).forEach(function (g) {
    if (g.el.getObjectId() === id) return;
    var w = g.w / sc, h = g.h / sc;
    if (w < 150 || w > 330 || h < 80 || h > 170 || x < g.x || y < g.y || x > g.x + g.w || y > g.y + g.h) return;
    if (!best || g.w * g.h < best.w * best.h) best = g;
  });
  return best && best.el;
}
function bw7Put_(el, x, y, w, h, sc) { if (!el) return; el.setLeft(x * sc).setTop(y * sc).setWidth(w * sc); if (h) el.setHeight(h * sc); }
function bw7NormalBox_(sl, idx, N) {
  var sc = SlidesApp.getActivePresentation().getPageWidth() / 1920;
  // find (and tag) the pieces of the existing boxes
  [['warm', 'WARMEST'], ['cool', 'COOLEST']].forEach(function (b) {
    if (!idx['bw:' + b[0] + ':label']) bw7Tag_(bw7LabelOf_(sl, b[1]), 'bw:' + b[0] + ':label', idx);
    if (!idx['bw:' + b[0] + ':box']) bw7Tag_(bw7CardOf_(sl, idx['bw:' + b[0] + ':temp'], sc), 'bw:' + b[0] + ':box', idx);
  });
  if (!idx['bw:warm:box'] || !idx['bw:warm:label'] || !idx['bw:warm:temp'] || !idx['bw:cool:box']) return 'Could not find the Warmest/Coolest boxes, so the normals box was not added.';
  // first time on this slide: copy the Warmest box into a NORMAL HIGH / LOW box
  if (!idx['bw:norm:temp']) {
    bw7Tag_(idx['bw:warm:box'].duplicate(), 'bw:norm:box', idx);
    bw7Tag_(idx['bw:warm:label'].duplicate(), 'bw:norm:label', idx);
    bw7Tag_(idx['bw:warm:temp'].duplicate(), 'bw:norm:temp', idx);
    bw7SetText_(idx['bw:norm:label'], 'NORMAL HIGH / LOW');
    var props = PropertiesService.getDocumentProperties(), k = 'bw7normsize:' + sl.getObjectId();
    props.setProperty(k, String(bw7Size_(idx['bw:warm:temp']) || 40));
  }
  // line up the bottom boxes from the right edge: [holiday box], normal, warmest, coolest
  var keys = (idx['bw:extra:box'] ? ['extra'] : []).concat(['norm', 'warm', 'cool']), n = keys.length;
  var w = n === 4 ? 230 : 250, gap = n === 4 ? 14 : 20, x0 = 1850 - (n * w + (n - 1) * gap);
  keys.forEach(function (k, i) {
    var x = x0 + i * (w + gap), P = 'bw:' + k + ':';
    bw7Put_(idx[P + 'box'], x, 884, w, 112, sc);
    bw7Put_(idx[P + 'label'], x + 20, 894, w - 30, 0, sc);
    if (k === 'norm') bw7Put_(idx[P + 'temp'], x + 12, 914, w - 24, 72, sc);
    else { var wx = n === 4 ? 120 : 124; bw7Put_(idx[P + 'temp'], x + 20, 914, wx - 14, 0, sc); bw7Put_(idx[P + 'when'], x + wx, 914, w - wx - 8, 0, sc); }
  });
  var week = idx['bw:week'];
  if (week) {
    var ww = x0 - 30 - 78; week.setWidth(ww * sc);
    // keep the week text to two lines: shrink it a little only when it is long
    var props2 = PropertiesService.getDocumentProperties(), wk = 'bw7weeksize:' + sl.getObjectId(), base = +props2.getProperty(wk) || bw7Size_(week) || 18;
    props2.setProperty(wk, String(base));
    // two lines at full size if it fits, else up to three lines at a slightly smaller size
    var len = Math.max(bw7Txt_(week).length, 1), per = function (lines) { return (ww * sc * lines) / (len * 0.53 * 1.08); };
    var size = per(2) >= base ? base : Math.max(base * 0.8, Math.min(base * 0.88, per(3)));
    try { week.asShape().getText().getTextStyle().setFontSize(Math.round(size * 2) / 2); } catch (e) { }
  }
  if (N) {
    // one line only: no-break spaces around the slash, and a font size that fits the box (text boxes keep ~7pt padding per side)
    var el = idx['bw:norm:temp'], hi = N.hi + '°', lo = N.lo + '°', s = hi + '\u00A0/\u00A0' + lo;
    var base2 = +PropertiesService.getDocumentProperties().getProperty('bw7normsize:' + sl.getObjectId()) || 40;
    bw7SetText_(el, s, bw7Hex_(idx['bw:warm:temp']));
    var tr = el.asShape().getText(), avail = (w - 24) * sc - 16;
    tr.getTextStyle().setFontSize(Math.max(10, Math.floor(Math.min(base2 * 0.85, avail / (s.length * 0.5)))));
    try { tr.getParagraphStyle().setParagraphAlignment(SlidesApp.ParagraphAlignment.START); el.asShape().setContentAlignment(SlidesApp.ContentAlignment.MIDDLE); } catch (e) { }
    var cool = bw7Hex_(idx['bw:cool:temp']), lab = bw7Hex_(idx['bw:norm:label']);
    if (lab) tr.getRange(hi.length, hi.length + 3).getTextStyle().setForegroundColor(lab);
    if (cool) tr.getRange(hi.length + 3, s.length).getTextStyle().setForegroundColor(cool);
  }
  return '';
}

// ================================================================ blind forecast (Step 1)
function bw7SaveBlind(b) {
  var o = { issued: bw7Iso_(new Date()), start: b.start, savedAt: Utilities.formatDate(new Date(), BW7_TZ, 'h:mm a'), models: b.models || [], days: b.days || [] };
  PropertiesService.getDocumentProperties().setProperty('bw7blind', JSON.stringify(o));
  return o;
}
function bw7ClearBlind() { var p = PropertiesService.getDocumentProperties(); p.deleteProperty('bw7blind'); p.deleteProperty('bw7final'); return true; }
function bw7Final_() {
  try { var o = JSON.parse(PropertiesService.getDocumentProperties().getProperty('bw7final') || 'null'), b = bw7Blind_(); return o && b && o.issued === b.issued && o.start === b.start && o.savedAt === b.savedAt ? o : null; } catch (e) { return null; }
}
function bw7Blind_() {
  try { var o = JSON.parse(PropertiesService.getDocumentProperties().getProperty('bw7blind') || 'null'); return o && o.issued === bw7Iso_(new Date()) ? o : null; } catch (e) { return null; }
}

// ================================================================ verification log (Google Sheet)
// A-W: final (posted) forecast, NWS, observations, errors, key.  X-AD: blind forecast from Step 1.
var BW7_HEAD = ['Issued', 'Target date', 'Lead (day)', 'Final high', 'Final low', 'Final precip', 'Final wind', 'NWS high', 'NWS low', 'NWS precip', 'NWS wind', 'NWS gust',
  'Obs high', 'Obs low', 'Obs precip (in)', 'Obs precip', 'Final high err', 'Final low err', 'NWS high err', 'NWS low err', 'Final precip hit', 'NWS precip hit', 'Key'];
var BW7_HEAD2 = ['Blind high', 'Blind low', 'Blind precip', 'Blind high err', 'Blind low err', 'Blind precip hit', 'Models checked'];
function bw7Sheet_(create) {
  var props = PropertiesService.getDocumentProperties(), id = props.getProperty('bw7sheet'), ss = null;
  if (id) try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; }
  if (!ss && create) {
    ss = SpreadsheetApp.create('Branford Weather - 7-Day Forecast Log');
    var lg = ss.getSheets()[0]; lg.setName('Log');
    lg.getRange(1, 1, 1, BW7_HEAD.length).setValues([BW7_HEAD]);
    lg.setFrozenRows(1); lg.getRange('A:B').setNumberFormat('yyyy-mm-dd');
    ss.insertSheet('Scores');
    props.setProperty('bw7sheet', ss.getId());
  }
  if (ss) bw7Upgrade_(ss);
  return ss;
}
function bw7Upgrade_(ss) {   // adds the blind-forecast columns and the 3-way Scores tab (also upgrades older logs)
  var lg = ss.getSheetByName('Log');
  if (lg && lg.getRange(1, 24).getValue() !== 'Blind high') {
    lg.getRange(1, 24, 1, BW7_HEAD2.length).setValues([BW7_HEAD2]);
    lg.getRange(1, 1, 1, 30).setFontWeight('bold').setBackground('#0E2142').setFontColor('#FFFFFF');
  }
  var sc = ss.getSheetByName('Scores') || ss.insertSheet('Scores');
  if (String(sc.getRange(4, 3).getValue()).indexOf('Blind') !== 0) { sc.clear(); bw7ScoresSheet_(sc); }
}
function bw7ScoresSheet_(sc) {
  sc.getRange('A1').setValue('Branford Weather · Blind vs Final vs NWS · verified at Tweed-New Haven (KHVN)').setFontWeight('bold').setFontSize(13);
  sc.getRange('A2').setValue('Blind = your Step 1 forecast before seeing the NWS. Final = what you posted. Error = forecast minus observed (°F); MAE = average miss size; bias + = too warm. Precip hit = rain/snow icon matched measurable precip (7 AM to 7 AM).');
  var head = ['Lead', 'Days scored', 'Blind high MAE', 'Final high MAE', 'NWS high MAE', 'Blind low MAE', 'Final low MAE', 'NWS low MAE',
    'Blind high bias', 'Final high bias', 'NWS high bias', 'Blind low bias', 'Final low bias', 'NWS low bias', 'Blind precip %', 'Final precip %', 'NWS precip %'];
  sc.getRange(4, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#1F5CC8').setFontColor('#FFFFFF').setWrap(true);
  var rows = [];
  for (var L = 1; L <= 8; L++) {
    var cond = L <= 7 ? 'Log!C:C=' + L + ',' : '', lab = L <= 7 ? 'Day ' + L : 'All';
    var f = function (col) { return 'FILTER(Log!' + col + ':' + col + ',' + cond + 'ISNUMBER(Log!' + col + ':' + col + '))'; };
    var mae = function (col) { return '=IFERROR(ROUND(AVERAGE(ARRAYFORMULA(ABS(' + f(col) + '))),1),"")'; };
    var bias = function (col) { return '=IFERROR(ROUND(AVERAGE(' + f(col) + '),1),"")'; };
    var hit = function (col) { return '=IFERROR(ROUND(100*AVERAGE(' + f(col) + '),0),"")'; };
    rows.push([lab, '=IFERROR(COUNTA(' + f('M') + '),0)', mae('AA'), mae('Q'), mae('S'), mae('AB'), mae('R'), mae('T'),
      bias('AA'), bias('Q'), bias('S'), bias('AB'), bias('R'), bias('T'), hit('AC'), hit('U'), hit('V')]);
  }
  sc.getRange(5, 1, rows.length, rows[0].length).setFormulas(rows);
  sc.getRange(5, 1, rows.length, 1).setFontWeight('bold'); sc.setColumnWidths(1, 17, 92);
  [[3, 5], [6, 8], [9, 11], [12, 14], [15, 17]].forEach(function (g, i) { sc.getRange(5, g[0], 8, g[1] - g[0] + 1).setBackground(i % 2 ? '#F3F6FC' : '#FFFFFF'); });
}
function bw7LogUrl_() { var ss = bw7Sheet_(false); return ss ? ss.getUrl() : ''; }
function bw7LogRows_(data, posted) {
  var ss = bw7Sheet_(true), lg = ss.getSheetByName('Log'), issued = bw7Iso_(new Date());
  var keys = lg.getLastRow() > 1 ? lg.getRange(2, 23, lg.getLastRow() - 1, 1).getValues().map(function (r) { return r[0]; }) : [];
  var blind = data.blind || bw7Blind_(); if (blind && blind.start !== data.start) blind = null;
  posted.forEach(function (p, i) {
    if (isNaN(p.high) && isNaN(p.low)) return;
    var n = (data.nws && data.nws.days && data.nws.days[i]) || {}, lead = Math.round((bw7Date_(p.date) - bw7Date_(issued)) / 86400000) + 1;
    if (lead < 1) return;
    var key = issued + '|' + p.date, bd = blind && blind.days[i];
    var row = [bw7Date_(issued), bw7Date_(p.date), lead, isNaN(p.high) ? '' : p.high, isNaN(p.low) ? '' : p.low, BW7_PRECIP.test(p.dayIcon + ' ' + p.nightIcon) ? 'Y' : 'N', p.wind,
      n.high === undefined ? '' : n.high, n.low === undefined ? '' : n.low, n.date ? (n.precip ? 'Y' : 'N') : '', n.wind || '', n.gust === undefined ? '' : n.gust];
    var b = [bd && bd.high !== '' ? +bd.high : '', bd && bd.low !== '' ? +bd.low : '', bd ? (BW7_PRECIP.test((bd.dayIcon || '') + ' ' + (bd.nightIcon || '')) ? 'Y' : 'N') : ''];
    var at = keys.indexOf(key);
    if (at >= 0) { lg.getRange(at + 2, 1, 1, row.length).setValues([row]); if (bd) lg.getRange(at + 2, 24, 1, 3).setValues([b]); lg.getRange(at + 2, 30).setValue(blind ? (blind.models || []).join(', ') : ''); }
    else { lg.appendRow(row.concat(['', '', '', '', '', '', '', '', '', '', key], b, ['', '', '', blind ? (blind.models || []).join(', ') : ''])); keys.push(key); }
  });
}
// observed high (7 AM-7 PM), low (7 PM-8 AM next morning), precip (7 AM-7 AM) at Tweed from the Iowa Environmental Mesonet,
// tried a few times; if it can't be reached, Tweed's temperatures from the NWS (its hourly rainfall is often missing, so a
// rain total from it could call a wet day dry: rain is left unscored for those days instead)
function bw7Obs_(isoFrom, isoTo) {
  var a = bw7Date_(isoFrom), b = new Date(bw7Date_(isoTo).getTime() + 2 * 86400000);
  var url = 'https://mesonet.agron.iastate.edu/cgi-bin/request/asos.py?station=HVN&data=tmpf&data=p01i' +
    '&year1=' + a.getFullYear() + '&month1=' + (a.getMonth() + 1) + '&day1=' + a.getDate() + '&year2=' + b.getFullYear() + '&month2=' + (b.getMonth() + 1) + '&day2=' + b.getDate() +
    '&tz=America%2FNew_York&format=onlycomma&latlon=no&missing=M&trace=T&direct=no&report_type=3';
  for (var tr = 0; tr < 3; tr++) {
    try {
      var r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
      if (r.getResponseCode() === 200) {
        var rows = [];
        r.getContentText().split('\n').slice(1).forEach(function (l) {
          var t = l.split(','); if (t.length < 4) return;
          rows.push({ d: t[1].substr(0, 10), h: +t[1].substr(11, 2) + (+t[1].substr(14, 2)) / 60, t: t[2] === 'M' ? null : +t[2], p: t[3] === 'M' ? null : (t[3] === 'T' ? 0.0001 : +t[3]) });
        });
        if (rows.length) return rows;
      }
    } catch (e) { }
    Utilities.sleep(2000 * (tr + 1));
  }
  return bw7ObsNws_(a, b);
}
function bw7ObsNws_(a, b) {
  var url = 'https://api.weather.gov/stations/KHVN/observations?start=' + encodeURIComponent(Utilities.formatDate(a, 'UTC', "yyyy-MM-dd'T'00:00:00'Z'")) +
    '&end=' + encodeURIComponent(Utilities.formatDate(new Date(Math.min(b.getTime(), Date.now() - 60000)), 'UTC', "yyyy-MM-dd'T'HH:mm:ss'Z'"));
  var j = bw7Get_(url);
  if (!j || !j.features) throw new Error('Tweed observations did not load (Iowa Mesonet and NWS)');
  return j.features.map(function (f) {
    var p = f.properties || {}, d = new Date(p.timestamp), tc = p.temperature && p.temperature.value;
    return { d: Utilities.formatDate(d, BW7_TZ, 'yyyy-MM-dd'), h: +Utilities.formatDate(d, BW7_TZ, 'H') + (+Utilities.formatDate(d, BW7_TZ, 'm')) / 60,
      t: tc === null || tc === undefined ? null : tc * 9 / 5 + 32, p: null };
  });
}
function bw7Score_() {
  var ss = bw7Sheet_(false); if (!ss) return { scored: 0 };
  var lg = ss.getSheetByName('Log'), n = lg.getLastRow() - 1; if (n < 1) return { scored: 0 };
  var vals = lg.getRange(2, 1, n, 30).getValues(), now = new Date(), need = [];
  vals.forEach(function (r, i) {
    if (r[12] !== '' || !r[1]) return;
    var tgt = bw7Iso_(new Date(r[1])), ready = new Date(Utilities.formatDate(bw7Date_(bw7AddDays_(tgt, 1)), BW7_TZ, "yyyy-MM-dd'T'10:00:00XXX"));
    if (now > ready) need.push([i, tgt]);
  });
  if (!need.length) return { scored: 0 };
  var dates = need.map(function (x) { return x[1]; }).sort(), obs = bw7Obs_(dates[0], dates[dates.length - 1]), cache = {}, scored = 0;
  need.forEach(function (x) {
    var tgt = x[1], nxt = bw7AddDays_(tgt, 1);
    if (!cache[tgt]) {
      var hi = null, lo = null, pr = 0, cnt = 0;
      obs.forEach(function (o) {
        if (o.d === tgt && o.h >= 7 && o.h < 20 && o.t !== null) hi = hi === null ? o.t : Math.max(hi, o.t);
        if (((o.d === tgt && o.h >= 19) || (o.d === nxt && o.h < 9)) && o.t !== null) lo = lo === null ? o.t : Math.min(lo, o.t);
        if (((o.d === tgt && o.h >= 7.5) || (o.d === nxt && o.h < 7.5)) && o.p !== null) { pr += o.p; cnt++; }
      });
      cache[tgt] = { hi: hi, lo: lo, pr: cnt ? Math.round(pr * 100) / 100 : null };
    }
    var c = cache[tgt], r = vals[x[0]]; if (c.hi === null || c.lo === null) return;
    var wet = c.pr !== null && c.pr >= 0.01, num = function (v) { return v === '' || v === null ? null : +v; };
    var e = function (f, o) { f = num(f); return f === null ? '' : f - o; };
    var hit = function (f) { return f === 'Y' || f === 'N' ? ((f === 'Y') === wet ? 1 : 0) : ''; };
    lg.getRange(x[0] + 2, 13, 1, 10).setValues([[Math.round(c.hi), Math.round(c.lo), c.pr === null ? '' : c.pr, c.pr === null ? '' : (wet ? 'Y' : 'N'),
      e(r[3], Math.round(c.hi)), e(r[4], Math.round(c.lo)), e(r[7], Math.round(c.hi)), e(r[8], Math.round(c.lo)), c.pr === null ? '' : hit(r[5]), c.pr === null ? '' : hit(r[9])]]);
    if (r[23] !== '' || r[24] !== '') lg.getRange(x[0] + 2, 27, 1, 3).setValues([[e(r[23], Math.round(c.hi)), e(r[24], Math.round(c.lo)), c.pr === null ? '' : hit(r[25])]]);
    scored++;
  });
  return { scored: scored };
}
function bw7ScoreMenu() {
  var ui = SlidesApp.getUi(), ss = bw7Sheet_(false);
  if (!ss) { ui.alert('No forecast log yet. It is created the first time you apply a forecast with "Save to log" ticked.'); return; }
  var r = bw7Score_(); ui.alert('Scored ' + r.scored + ' past forecast day' + (r.scored === 1 ? '' : 's') + '.\n\nOpen the log from the Branford Weather menu to see the Scores tab.');
}
function bw7OpenLog() {
  var url = bw7LogUrl_(), ui = SlidesApp.getUi();
  if (!url) { ui.alert('No forecast log yet. It is created the first time you apply a forecast with "Save to log" ticked.'); return; }
  ui.showModelessDialog(HtmlService.createHtmlOutput('<p style="font-family:Arial"><a href="' + url + '" target="_blank">Open the 7-Day Forecast Log</a></p>').setWidth(320).setHeight(90), 'Forecast log');
}

// ================================================================ panel
var BW7_HTML = "<!DOCTYPE html>\n<html><head><base target=\"_top\">\n<style>\n body{font-family:'Open Sans',Arial,sans-serif;font-size:12px;margin:0;color:#14213d;background:#f5f7fb}\n .top{display:flex;gap:10px;align-items:center;padding:8px 12px;background:#0E2142;color:#fff;position:sticky;top:0;z-index:2}\n .top select{font-size:12px}\n .btn{border:0;border-radius:4px;padding:7px 12px;font-weight:700;cursor:pointer;font-size:12px}\n .btn:disabled{opacity:.45;cursor:not-allowed}\n .blue{background:#1F5CC8;color:#fff}.ghost{background:#fff;color:#0E2142}.small{padding:2px 6px;font-size:10px;font-weight:600}\n #msg{flex:1;font-size:11px;color:#cfe0ff}\n table{border-collapse:separate;border-spacing:6px 4px;margin:6px 6px 0}\n th{background:#1F5CC8;color:#fff;font-family:Oswald,Arial;font-size:15px;padding:5px 4px;border-radius:4px;width:150px}\n th small{display:block;font-family:'Open Sans',Arial;font-size:11px;font-weight:400;color:#d6e4ff}\n th.nws{background:#5f6f8c}\n td{background:#fff;border:1px solid #dde3ee;border-radius:4px;padding:5px;vertical-align:top}\n td.lab{background:none;border:0;font-weight:700;text-align:right;padding-top:8px;width:70px;color:#0E2142}\n input,select,textarea{width:100%;box-sizing:border-box;font-size:12px;padding:3px 4px;border:1px solid #c8cfdb;border-radius:3px;font-family:inherit}\n input.num{font-family:Oswald,Arial;font-size:18px;font-weight:700;text-align:center}\n input.miss,select.miss{border-color:#d63a3a;background:#fff5f4}\n textarea{resize:vertical;height:52px}\n .hint{font-size:10.5px;color:#6b778c;margin-top:3px;cursor:pointer;line-height:1.3}\n .hint:hover{color:#1F5CC8;text-decoration:underline}\n .blind{font-size:10px;color:#1F5CC8;margin-top:2px}\n .diff{display:inline-block;margin-left:4px;padding:0 4px;border-radius:3px;font-size:10px;font-weight:700;background:#fff1d6;color:#8a5a00}\n .src{font-size:9.5px;color:#8a94a6;line-height:1.25}\n .colbtn{text-align:center;background:none;border:0}\n .bottom{display:flex;gap:12px;padding:8px 12px}\n .box{background:#fff;border:1px solid #dde3ee;border-radius:6px;padding:8px}\n .box h4{margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#0E2142}\n .row2{display:flex;gap:6px;margin-bottom:6px;align-items:center}\n .row2 b{width:95px;font-size:11px}\n .foot{position:sticky;bottom:0;background:#fff;border-top:1px solid #dde3ee;padding:8px 12px;display:flex;gap:10px;align-items:center}\n .foot label{font-size:12px}\n a{color:#1F5CC8;cursor:pointer}\n .warn{color:#ffb4a9!important}\n .banner{margin:8px 12px 0;padding:7px 10px;border-radius:6px;background:#e8f0ff;border:1px solid #c5d6f7;font-size:12px}\n .step{font-family:Oswald,Arial;font-size:22px;color:#0E2142;margin:12px 12px 2px}\n .sub{margin:0 12px 6px;color:#4a5670}\n .chk{margin:8px 12px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}\n .chk label{display:flex;gap:4px;align-items:center;font-size:12px}\n .chk input[type=checkbox]{width:auto}\n .lockbox{margin:8px 12px;padding:10px;border-radius:6px;background:#fff;border:1px dashed #c8cfdb;color:#6b778c;font-size:12px}\n</style></head><body>\n\n<!-- ================= STEP 1 : your forecast first ================= -->\n<div id=\"v1\" style=\"display:none\">\n <div class=\"top\">\n  <b style=\"font-family:Oswald,Arial;font-size:16px\">STEP 1 \u00b7 YOUR FORECAST FIRST</b>\n  Start <select id=\"start1\" onchange=\"buildBlind()\"></select>\n  <span id=\"msg1\" style=\"flex:1;font-size:11px;color:#cfe0ff\"></span>\n  <span class=\"slideinfo\" style=\"font-size:11px;color:#9fb6dd\"></span>\n </div>\n <div class=\"step\">Make your call before you see the NWS</div>\n <div class=\"sub\">Enter highs, lows and conditions for the next 5 days. Days 6\u20137 and the wind come from the NWS in the next step, and you can still change anything there.</div>\n <div class=\"chk\">\n  <label style=\"font-weight:700\"><input type=\"checkbox\" id=\"models\" onchange=\"check()\"> I checked the models</label>\n  <span style=\"color:#6b778c\">Which ones (optional):</span>\n  <label><input type=\"checkbox\" class=\"m\" value=\"GFS\">GFS</label><label><input type=\"checkbox\" class=\"m\" value=\"ECMWF\">Euro</label>\n  <label><input type=\"checkbox\" class=\"m\" value=\"NAM\">NAM</label><label><input type=\"checkbox\" class=\"m\" value=\"HRRR\">HRRR</label>\n  <label><input type=\"checkbox\" class=\"m\" value=\"NBM\">NBM</label><label><input type=\"checkbox\" class=\"m\" value=\"CMC\">Canadian</label>\n  <input id=\"mother\" placeholder=\"Other\" style=\"width:120px\">\n </div>\n <table id=\"bgrid\"></table>\n <div class=\"lockbox\">\ud83d\udd12 NWS numbers are hidden until you lock in your forecast. Your Step 1 numbers are saved and scored separately in the verification log.</div>\n <div class=\"foot\"><span id=\"need\" style=\"font-size:11px;color:#6b778c\"></span><span style=\"flex:1\"></span>\n  <button class=\"btn blue\" id=\"lockbtn\" onclick=\"lockIn()\" disabled>Lock in my forecast \u2192</button></div>\n</div>\n\n<!-- ================= STEP 2 : normal view ================= -->\n<div id=\"v2\" style=\"display:none\">\n<div class=\"top\">\n <b style=\"font-family:Oswald,Arial;font-size:16px\">7-DAY</b>\n <span id=\"startlab\"></span>\n <button class=\"btn ghost\" onclick=\"getNws()\">Refresh NWS</button>\n <button class=\"btn ghost\" onclick=\"useAllEmpty()\" title=\"Copy the NWS value into every field you have left empty\">Fill empty fields with NWS</button>\n <span id=\"msg\">Loading...</span>\n <span class=\"slideinfo\" style=\"font-size:11px;color:#9fb6dd\"></span>\n</div>\n<div class=\"banner\" id=\"banner\"></div>\n<table id=\"grid\"></table>\n<div class=\"bottom\">\n <div class=\"box\" style=\"width:430px\"><h4>6\u201310 Day Outlook \u00b7 CPC <span id=\"cpcdates\" style=\"font-weight:400;text-transform:none;color:#6b778c\"></span></h4>\n  <div class=\"row2\"><b>Temperature</b><select id=\"tcat\"><option value=\"above\">ABOVE AVG</option><option value=\"near\">NEAR AVG</option><option value=\"below\">BELOW AVG</option><option value=\"ec\">EQUAL CHANCES</option></select><select id=\"tprob\"></select></div>\n  <div class=\"row2\"><b>Precipitation</b><select id=\"pcat\"><option value=\"above\">ABOVE AVG</option><option value=\"near\">NEAR AVG</option><option value=\"below\">BELOW AVG</option><option value=\"ec\">EQUAL CHANCES</option></select><select id=\"pprob\"></select></div>\n </div>\n <div class=\"box\" id=\"exbox\" style=\"width:300px;display:none\"><h4 id=\"exlab\"></h4>\n  <div class=\"row2\"><b style=\"width:60px\">Temp</b><input id=\"extemp\" class=\"num\" style=\"width:90px\"></div>\n  <div class=\"row2\"><b style=\"width:60px\">Details</b><input id=\"exwhen\" maxlength=\"30\"></div>\n  <div class=\"hint\" id=\"exhint\" onclick=\"useExtra()\"></div></div>\n <div class=\"box\" style=\"flex:1\"><h4>The Week Ahead \u00b7 your words</h4><textarea id=\"week\" style=\"height:64px\"></textarea></div>\n</div>\n<div class=\"foot\">\n <label><input type=\"checkbox\" id=\"log\" style=\"width:auto\"> Save to verification log</label> <span id=\"logurl\"></span>\n <span style=\"flex:1\"></span>\n <span style=\"font-size:11px;color:#6b778c\">Warmest / Coolest boxes, day names and dates fill in automatically.</span>\n <button class=\"btn blue\" onclick=\"apply()\">Apply to slide</button>\n</div>\n</div>\n\n<script>\nvar S=null,N=null,B=null,F=['high','low','dayIcon','nightIcon','wind','summary'],BF=['high','low','dayIcon','nightIcon'];\nvar LAB={high:'High',low:'Low',dayIcon:'Day',nightIcon:'Night',wind:'Wind',summary:'Summary'};\nvar DN=['SUN','MON','TUE','WED','THU','FRI','SAT'];\nfunction $(i){return document.getElementById(i);}\nfunction esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/\"/g,'&quot;').replace(/</g,'&lt;');}\nfunction msg(t,w){$('msg').textContent=t;$('msg').className=w?'warn':'';}\nfunction msg1(t,w){$('msg1').textContent=t;$('msg1').className=w?'warn':'';}\nfunction nice(n){return n.replace(/_/g,' ');}\n// icon menus: grouped, day menu only day/either icons, night menu only night/either icons\nvar ICON_MENU=[\n ['Sun & clouds',[['Sunny','Clear','Sunny / Clear'],['Mostly_Sunny','Mostly_Clear','Mostly sunny / Mostly clear'],['Partly_Cloudy','Partly_Cloudy_Night','Partly cloudy'],['Mostly_Cloudy','Mostly_Cloudy_Night','Mostly cloudy'],['Cloudy','Cloudy','Cloudy']]],\n ['Rain',[['Showers_Day','Showers_Night','Scattered showers'],['Showers','Showers','Showers'],['Rain_Day','Rain_Night','Chance of rain'],['Rain','Rain','Rain'],['Heavy_Rain','Heavy_Rain','Heavy rain']]],\n ['Thunderstorms',[['TStorms_Day','TStorms_Night','Scattered storms'],['TStorms','TStorms','Thunderstorms'],['TStorms_and_Rain_Day','TStorms_and_Rain_Night','Scattered storms & rain'],['TStorms_and_Rain','TStorms_and_Rain','Storms & rain'],['Tropical_System','Tropical_System','Tropical system']]],\n ['Snow & ice',[['Flurries_Day','Flurries_Night','Scattered flurries'],['Flurries','Flurries','Flurries'],['Snow_Day','Snow_Night','Chance of snow'],['Snow','Snow','Snow'],['Heavy_Snow','Heavy_Snow','Heavy snow'],['Blizzard','Blizzard','Blizzard'],['Wintry_Mix_Day','Wintry_Mix_Night','Chance of wintry mix'],['Wintry_Mix','Wintry_Mix','Wintry mix'],['Sleet_Day','Sleet_Night','Chance of sleet'],['Sleet','Sleet','Sleet'],['Freezing_Rain','Freezing_Rain','Freezing rain']]],\n ['Other',[['Windy','Windy','Windy'],['Fog','Fog','Fog'],['Smoke','Smoke','Smoke']]]];\nfunction iconLabel(n,isDay){var l=n;ICON_MENU.forEach(function(g){g[1].forEach(function(r){if(r[isDay?0:1]===n)l=r[2];});});\n if(l==='Sunny / Clear')l=isDay?'Sunny':'Clear';if(l==='Mostly sunny / Mostly clear')l=isDay?'Mostly sunny':'Mostly clear';return l;}\nfunction iconOpts(isDay){var have={};(S.icons||[]).forEach(function(n){have[n]=1;});\n return '<option value=\"\">\u2014 choose \u2014</option>'+ICON_MENU.map(function(g){var o=g[1].filter(function(r){return have[r[isDay?0:1]];}).map(function(r){var v=r[isDay?0:1];return '<option value=\"'+v+'\">'+iconLabel(v,isDay)+'</option>';}).join('');\n  return o?'<optgroup label=\"'+g[0]+(isDay?' \u00b7 day':' \u00b7 night')+'\">'+o+'</optgroup>':'';}).join('');}\nfunction opts(list,blank){return (blank?'<option value=\"\">\u2014 choose \u2014</option>':'')+list.map(function(n){return '<option value=\"'+n+'\">'+nice(n)+'</option>';}).join('');}\nfunction probOpts(){var b=[33,40,50,60,70,80,90],h='';b.forEach(function(v,i){var hi=i<b.length-1?b[i+1]:100;h+='<option value=\"'+v+'\">'+v+'\u2013'+hi+'%</option>';});return h;}\nfunction fid(f,i){return f+'_'+i;}\nfunction d0of(iso){var st=iso.split('-');return new Date(+st[0],+st[1]-1,+st[2],12);}\nfunction heads(iso,n,nwsFrom){var d0=d0of(iso),h='<tr><td class=\"lab\"></td>';for(var i=0;i<n;i++){var d=new Date(d0.getTime()+i*864e5);h+='<th'+(nwsFrom!==undefined&&i>=nwsFrom?' class=\"nws\"':'')+'>'+DN[d.getDay()]+'<small>'+(d.getMonth()+1)+'/'+d.getDate()+(nwsFrom!==undefined&&i>=nwsFrom?' \u00b7 from NWS':'')+'</small></th>';}return h+'</tr>';}\nfunction slideInfo(){[].forEach.call(document.querySelectorAll('.slideinfo'),function(e){e.textContent='Updating slide '+S.slideNum+(S.selected?'':' \u00b7 to use a different 7-day slide, select it and reopen');});}\n\n// ---------------- Step 1\nfunction buildBlind(){\n var h=heads($('start1').value,5);\n BF.forEach(function(f){\n  h+='<tr><td class=\"lab\">'+LAB[f]+'</td>';\n  for(var i=0;i<5;i++){var id='b_'+fid(f,i),ctl;\n   if(f=='high'||f=='low')ctl='<input class=\"num\" id=\"'+id+'\" inputmode=\"numeric\" oninput=\"check()\">';\n   else ctl='<select id=\"'+id+'\" onchange=\"check()\">'+iconOpts(f=='dayIcon')+'</select>';\n   h+='<td>'+ctl+'</td>';}\n  h+='</tr>';});\n $('bgrid').innerHTML=h;check();\n prefetch();\n}\nfunction check(){\n var miss=0;for(var i=0;i<5;i++)BF.forEach(function(f){var v=$('b_'+fid(f,i)).value.trim();if(!v||((f=='high'||f=='low')&&isNaN(+v)))miss++;});\n var ok=$('models').checked&&miss===0;$('lockbtn').disabled=!ok;\n $('need').textContent=ok?'Ready. Once you lock in, these numbers can\\'t be changed for today\\'s log.':((miss?miss+' field'+(miss==1?'':'s')+' left':'')+(miss&&!$('models').checked?' \u00b7 ':'')+(!$('models').checked?'tick \"I checked the models\"':''));\n}\nfunction lockIn(){\n var days=[];for(var i=0;i<5;i++){var o={};BF.forEach(function(f){o[f]=$('b_'+fid(f,i)).value.trim();});days.push(o);}\n var models=[].map.call(document.querySelectorAll('.m:checked'),function(e){return e.value;});if($('mother').value.trim())models.push($('mother').value.trim());\n $('lockbtn').disabled=true;msg1('Saving your forecast...');\n google.script.run.withFailureHandler(function(e){msg1('Error: '+e.message,true);$('lockbtn').disabled=false;}).withSuccessHandler(function(b){B=b;showMain();}).bw7SaveBlind({start:$('start1').value,days:days,models:models});\n}\n// NWS is fetched quietly during Step 1 so Step 2 opens fast, but nothing is shown until you lock in\nvar PF={};\nfunction prefetch(){var st=$('start1').value;if(PF[st])return;PF[st]='loading';google.script.run.withFailureHandler(function(){PF[st]=null;}).withSuccessHandler(function(r){PF[st]=r;}).bw7Nws(st,S.extra?S.extra.label:'');}\n\n// ---------------- Step 2\nfunction showMain(){\n $('v1').style.display='none';$('v2').style.display='block';\n var st=B.start;$('startlab').innerHTML='Start <b>'+DN[d0of(st).getDay()]+' '+(d0of(st).getMonth()+1)+'/'+d0of(st).getDate()+'</b>';\n $('banner').innerHTML='\ud83d\udd12 Your Step 1 forecast was locked in at <b>'+esc(B.savedAt)+'</b>'+(B.models&&B.models.length?' (models: '+esc(B.models.join(', '))+')':'')+'. Anything you change now counts as your <b>final</b> forecast. <a onclick=\"restart()\">Wrong start day? Redo Step 1</a>';\n build();\n if(PF[st]&&PF[st]!=='loading'){N=PF[st];showNws(true);msg('NWS forecast loaded. Days 6\u20137 and wind were filled from the NWS; click any gray hint to use it.');}\n else getNws(true);\n}\nfunction restart(){if(!confirm('Redo Step 1? Your locked-in forecast for today will be replaced.'))return;google.script.run.withSuccessHandler(function(){location.reload();}).bw7ClearBlind();}\nfunction build(){\n var h=heads(B.start,7,5);\n F.forEach(function(f){\n  h+='<tr><td class=\"lab\">'+LAB[f]+'</td>';\n  for(var i=0;i<7;i++){\n   var id=fid(f,i),ctl;\n   if(f=='high'||f=='low') ctl='<input class=\"num\" id=\"'+id+'\" inputmode=\"numeric\" oninput=\"mark('+i+')\">';\n   else if(f=='summary') ctl='<textarea id=\"'+id+'\" maxlength=\"70\"></textarea>';\n   else if(f=='wind') ctl='<select id=\"'+id+'\">'+opts(S.winds,1)+'</select>';\n   else ctl='<select id=\"'+id+'\" onchange=\"mark('+i+')\">'+iconOpts(f=='dayIcon')+'</select>';\n   h+='<td>'+ctl+'<div class=\"hint\" id=\"h_'+id+'\" onclick=\"useOne(\\''+f+'\\','+i+')\"></div>'+(i<5&&BF.indexOf(f)>=0?'<div class=\"blind\" id=\"bl_'+id+'\"></div>':'')+'</td>';\n  }\n  h+='</tr>';\n });\n h+='<tr><td class=\"lab\">NWS</td>';for(var i=0;i<7;i++)h+='<td class=\"colbtn\"><button class=\"btn ghost small\" onclick=\"useCol('+i+')\">use NWS for this day</button><div class=\"src\" id=\"src_'+i+'\"></div></td>';\n $('grid').innerHTML=h+'</tr>';\n // days 1-5 always start from your locked-in Step 1 forecast. If you already applied a final forecast today\n // (and reopened the panel), that is shown instead. Numbers sitting on the slide from an older week are ignored.\n var fin=S.final&&S.final.start==B.start&&S.final.savedAt==B.savedAt?S.final:null;\n if(fin&&fin.extra&&S.extra){$('extemp').value=fin.extra.temp||'';$('exwhen').value=fin.extra.when||'';}\n for(var i=0;i<7;i++)F.forEach(function(f){var v='';\n  if(fin&&fin.days[i]&&fin.days[i][f])v=fin.days[i][f];\n  else if(i<5&&B.days[i]&&B.days[i][f]!==undefined)v=B.days[i][f];\n  setVal(fid(f,i),f,v);});\n for(var i=0;i<7;i++)mark(i);\n}\n// put a value in a box; icons from the wrong menu (day icon in a night box) are swapped to their match\nvar DNSWAP={Sunny:'Clear',Mostly_Sunny:'Mostly_Clear',Partly_Cloudy:'Partly_Cloudy_Night',Mostly_Cloudy:'Mostly_Cloudy_Night'};\nfunction dnIcon(v,isDay){if(!v)return v;if(isDay){for(var k in DNSWAP)if(DNSWAP[k]===v)return k;return v.replace(/_Night$/,'_Day');}return DNSWAP[v]||v.replace(/_Day$/,'_Night');}\nfunction setVal(id,f,v){var el=$(id);if(!el)return;if(f=='dayIcon'||f=='nightIcon')v=dnIcon(String(v||''),f=='dayIcon');el.value=v==null?'':String(v);if(v&&el.value!==String(v)&&el.tagName=='SELECT')el.value='';}\nfunction nwsText(f,v,x){\n if(v===undefined||v===null||v==='')return '';\n var L=(x&&x.model)||'NWS';\n if(f=='high'||f=='low')return L+' '+v+'\u00b0';\n if(f=='wind')return L+' '+v+' (gust '+(x&&x.gustEst?'~':'')+(x?x.gust:'')+')';\n if(f=='summary')return L+': '+v;\n return L+': '+nice(String(v));\n}\nfunction mark(i){\n ['high','low'].forEach(function(f){\n  var el=$(fid(f,i)),h=$('h_'+fid(f,i)),n=N&&N.days[i]?N.days[i][f]:undefined;if(!h)return;\n  var base=nwsText(f,n,N&&N.days[i]);var v=el.value.trim(),d=(v!==''&&!isNaN(+v)&&n!==undefined)?(+v-n):0;\n  h.innerHTML=base?esc(base)+(Math.abs(d)>=3?'<span class=\"diff\">'+(d>0?'+':'')+d+'\u00b0 vs NWS</span>':''):'';\n });\n if(i<5)BF.forEach(function(f){var b=$('bl_'+fid(f,i));if(!b)return;var bv=B.days[i][f],v=$(fid(f,i)).value.trim();\n  b.textContent=(String(bv)!==v)?('Step 1: '+((f=='high'||f=='low')?bv+'\u00b0':nice(String(bv)))):'';});\n}\nfunction showNws(autofill){\n for(var i=0;i<7;i++){var x=N.days[i]||{};\n  F.forEach(function(f){var h=$('h_'+fid(f,i));h.textContent=nwsText(f,x[f],x);});\n  $('src_'+i).textContent=x.src||'No NWS forecast for this day yet';\n  if(autofill){\n   if(x.wind&&!$(fid('wind',i)).value)$(fid('wind',i)).value=x.wind;                                   // wind always from NWS\n   if(i>=5)['high','low','dayIcon','nightIcon'].forEach(function(f){if(!$(fid(f,i)).value&&x[f]!==undefined&&x[f]!=='')setVal(fid(f,i),f,x[f]);});   // days 6-7 from NWS\n  }\n  mark(i);}\n if(N.extra){$('exhint').textContent='NWS '+N.extra.temp+'\u00b0 \u00b7 '+N.extra.when+' (click to use)';if(autofill&&!$('extemp').value){$('extemp').value=N.extra.temp;$('exwhen').value=N.extra.when;}}\n else if(S.extra)$('exhint').textContent='';\n if(N.cpc){\n  $('tcat').value=N.cpc.temp.cat;$('tprob').value=bin(N.cpc.temp.prob);$('pcat').value=N.cpc.precip.cat;$('pprob').value=bin(N.cpc.precip.prob);\n  if(N.cpc.temp.start){var a=new Date(N.cpc.temp.start),b=new Date(N.cpc.temp.end);$('cpcdates').textContent='(valid '+(a.getUTCMonth()+1)+'/'+a.getUTCDate()+'\u2013'+(b.getUTCMonth()+1)+'/'+b.getUTCDate()+')';}\n }\n}\nfunction useExtra(){if(N&&N.extra){$('extemp').value=N.extra.temp;$('exwhen').value=N.extra.when;}}\nfunction bin(p){var b=[33,40,50,60,70,80,90],r=33;b.forEach(function(v){if(p>=v)r=v;});return r;}\nfunction useOne(f,i){if(!N||!N.days[i])return;var v=N.days[i][f];if(v===undefined||v===null||v==='')return;setVal(fid(f,i),f,v);mark(i);}\nfunction useCol(i){F.forEach(function(f){useOne(f,i);});}\nfunction useAllEmpty(){if(!N)return;for(var i=0;i<7;i++)F.forEach(function(f){if(!$(fid(f,i)).value)useOne(f,i);});}\nfunction getNws(autofill){\n msg('Getting the NWS forecast for Branford and the CPC outlook...');\n google.script.run.withFailureHandler(function(e){msg('Error: '+e.message,true);}).withSuccessHandler(function(r){\n  N=r;showNws(autofill===true);msg('NWS forecast loaded'+(r.updated?' (NWS updated '+new Date(r.updated).toLocaleString([], {weekday:'short',hour:'numeric',minute:'2-digit'})+')':'')+'.'+(autofill===true?' Days 6\u20137 and wind were filled in.':'')+' Click a gray hint to use it.'+(r.notes.length?' '+r.notes.join(' '):''),r.notes.length>0);\n }).bw7Nws(B.start,S.extra?S.extra.label:'');\n}\nfunction apply(){\n var data={slideId:S.slideId,start:B.start,days:[],week:$('week').value,log:$('log').checked,nws:N,blind:B,\n  cpc:{temp:{cat:$('tcat').value,prob:+$('tprob').value},precip:{cat:$('pcat').value,prob:+$('pprob').value}},\n  extra:S.extra?{temp:$('extemp').value.trim(),when:$('exwhen').value.trim()}:null},empty=0;\n for(var i=0;i<7;i++){var o={};F.forEach(function(f){o[f]=$(fid(f,i)).value.trim();if(!o[f])empty++;});data.days.push(o);}\n if(empty&&!confirm(empty+' field'+(empty==1?' is':'s are')+' empty. Those keep whatever is on the slide now.\\n\\nApply anyway?'))return;\n msg('Updating the slide...');\n google.script.run.withFailureHandler(function(e){msg('Error: '+e.message,true);}).withSuccessHandler(function(r){\n  msg('Done! The 7-day is updated. '+(r.log||''));if(r.logUrl)$('logurl').innerHTML='<a href=\"'+r.logUrl+'\" target=\"_blank\">open log</a>';\n }).bw7Apply(data);\n}\n\n// ---------------- start\ngoogle.script.run.withFailureHandler(function(e){$('v1').style.display='block';msg1('Error: '+e.message,true);}).withSuccessHandler(function(s){\n S=s;slideInfo();\n $('tprob').innerHTML=probOpts();$('pprob').innerHTML=probOpts();$('week').value=s.week;$('log').checked=s.log;\n if(s.logUrl)$('logurl').innerHTML='<a href=\"'+s.logUrl+'\" target=\"_blank\">open log</a>';\n if(s.extra){$('exbox').style.display='block';$('exlab').textContent=s.extra.label;}\n if(s.blind){B=s.blind;showMain();return;}                       // already locked in today: go straight to the normal view\n $('start1').innerHTML=s.starts.map(function(d){return '<option value=\"'+d.iso+'\">'+d.label+'</option>';}).join('');\n $('v1').style.display='block';buildBlind();\n if(s.found<40)msg1('Could not find the 7-day cards on this slide. Is this the Branford Weather 7-day slide?',true);\n}).bw7GetState();\ndocument.body.insertAdjacentHTML('afterbegin','<div id=\"boot\" style=\"padding:14px;font-size:13px;color:#0E2142\">Finding the 7-day slide... (the first time in a big presentation can take up to a minute)</div>');\nvar _t=setInterval(function(){if(S){var b=$('boot');if(b)b.remove();clearInterval(_t);}},300);\nsetTimeout(function(){if(!S){var b=$('boot');if(b)b.textContent='Still working... big presentations take longer the first time. If nothing happens in 2 minutes, close this, click the 7-day slide, and open it again.';}},30000);\n</script></body></html>\n";
