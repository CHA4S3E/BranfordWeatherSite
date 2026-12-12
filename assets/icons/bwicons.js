/* Branford Weather icons: the library layout (sun or moon behind a cloud, precipitation below), drawn on a canvas in
 * the soft, semi-realistic style: Nittany-Forecast-style clouds (soft vector puffs, lit on top, shaded below, blurred
 * edges), a glowing sun, a moon at its phase, falling rain streaks, glowing snow crystals and branching lightning.
 * BWIcons.draw(ctx, size, name, t, opt) draws one frame on a transparent canvas; BWIcons.mount(canvas, name) animates.
 * The design grid is 256 x 256 (scaled to any size). */
(function () {
  'use strict';
  const TAU = Math.PI * 2;
  const wrap = (x, s) => ((x % s) + s) % s;
  // every motion in the set repeats exactly every LOOP seconds, so any recording of an icon loops seamlessly
  const LOOP = 8.4, W = TAU / LOOP;
  function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let x = s; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }

  // ------------------------------------------------------------------ clouds: a simple lobed shape, lit from above, then blurred
  // heavily so the edges melt away (the soft, fuzzy look); design units, about 175 wide at scale 1
  const TONE = {
    day: ['#FFFFFF', '#FFFFFF', '#C6D0E0'], back: ['#F1F4F8', '#EEF2F7', '#AEB9CB'], grey: ['#F0F3F7', '#E2E7EE', '#8F9AAD'],
    storm: ['#B3BBC8', '#99A2B2', '#464D5C'], night: ['#A3AED2', '#97A3C9', '#47527A'], nightGrey: ['#8E97AD', '#7F889F', '#3A4154'],
    nightStorm: ['#6C7385', '#5F6677', '#272C38'], smoke: ['#EAD7BC', '#DDC5A3', '#93785A'],
  };
  const LOBES = [[0, 20, 86, 19], [-46, 6, 33, 25], [-4, -12, 46, 41], [38, 0, 36, 31], [66, 13, 22, 16]];
  // Texture, the way PolarWx's drawn cloud works: the cloud is first drawn as a brightness map (each puff its own
  // rounded form, lit from the upper left and darker at its rim, the lower puffs overlapping the ones above so a soft
  // crease shows where they meet, small cauliflower puffs on the dome, the underside in shadow), then every pixel's
  // brightness is mapped onto the tone (its shade, middle and highlight). Only the outline is blurred heavily (the
  // fuzzy edge); the inside is softened just a little so the puffs still read.
  const PUFFS = [   // [x, y, rx, ry], drawn top first, so each lower puff sits in front of the one above it
    [-4, -12, 46, 41], [-10, -28, 28, 26], [18, -26, 19, 17], [38, 0, 36, 31],   // (one rounded crown, a smaller shoulder puff)
    [46, -16, 17, 15], [-46, 6, 33, 25],
    [-55, -6, 16, 14], [66, 13, 22, 16], [-24, 18, 34, 20], [26, 20, 36, 19], [0, 20, 86, 19]];
  const cache = new Map();
  function cloudSprite(tone, s, blur) {
    const key = tone + '|' + s.toFixed(2) + '|' + blur;
    if (cache.has(key)) return cache.get(key);
    const T = TONE[tone].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
    const b = blur * 175 * s, W = Math.ceil(190 * s + b * 6), H = Math.ceil(124 * s + b * 6), ox = W / 2, oy = H / 2 + 8 * s;
    const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.translate(ox, oy); g.scale(s, s); return [c, g]; };
    // the outline (heavily blurred: the fuzzy edge)
    const [sc, sg] = mk(); sg.fillStyle = '#fff'; sg.beginPath();
    for (const [x, y, rx, ry] of PUFFS) { sg.moveTo(x + rx, y); sg.ellipse(x, y, rx, ry, 0, 0, TAU); } sg.fill();
    const [ac, ag] = mk(); ag.setTransform(1, 0, 0, 1, 0, 0); ag.filter = `blur(${b.toFixed(1)}px)`; ag.drawImage(sc, 0, 0);
    // the brightness map (lightly blurred)
    const [bc, bg] = mk();
    // the overall light: bright on top, in shadow underneath (the smooth look)
    const vg = bg.createLinearGradient(0, -56, 0, 40); vg.addColorStop(0, 'rgb(255,255,255)'); vg.addColorStop(.42, 'rgb(228,228,228)'); vg.addColorStop(1, 'rgb(105,105,105)');
    bg.fillStyle = vg; bg.fillRect(-200, -200, 400, 400);
    // then, gently, each puff: a soft shadow just under its lower edge (the crease where it meets the puff in front)
    // and a soft highlight on its upper left (so it reads as its own rounded form)
    for (const [x, y, rx, ry] of PUFFS.slice(1, -1)) {
      bg.save(); bg.translate(x, y); bg.scale(1, ry / rx); const r = rx;
      let g = bg.createRadialGradient(0, r * .55, r * .2, 0, r * .55, r * .95);
      g.addColorStop(0, 'rgba(60,60,60,0)'); g.addColorStop(.6, 'rgba(60,60,60,.14)'); g.addColorStop(1, 'rgba(60,60,60,0)');
      bg.fillStyle = g; bg.beginPath(); bg.arc(0, r * .55, r * .95, 0, TAU); bg.fill();
      g = bg.createRadialGradient(-r * .3, -r * .38, 0, -r * .3, -r * .38, r * .8);
      g.addColorStop(0, `rgba(255,255,255,${y > 10 ? .12 : .42})`); g.addColorStop(1, 'rgba(255,255,255,0)');   // (the low puffs, in the cloud's shadow, barely)
      bg.fillStyle = g; bg.beginPath(); bg.arc(-r * .3, -r * .38, r * .8, 0, TAU); bg.fill();
      bg.restore();
    }
    const [lc, lg] = mk(); lg.setTransform(1, 0, 0, 1, 0, 0); lg.filter = `blur(${(b * .5).toFixed(1)}px)`; lg.drawImage(bc, 0, 0);
    // recolor: brightness 0.4 -> shade, 0.75 -> middle, 1 -> highlight; alpha from the outline
    const A = ag.getImageData(0, 0, W, H), L = lg.getImageData(0, 0, W, H).data, d = A.data;
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue;
      const v = Math.max(0, Math.min(1, (L[i] / 255 - .4) / .6));
      const [p, q, u] = v < .58 ? [T[2], T[1], v / .58] : [T[1], T[0], (v - .58) / .42];
      d[i] = p[0] + (q[0] - p[0]) * u; d[i + 1] = p[1] + (q[1] - p[1]) * u; d[i + 2] = p[2] + (q[2] - p[2]) * u;
    }
    ag.putImageData(A, 0, 0);
    const out = { c: ac, ox, oy }; cache.set(key, out); return out;
  }
  // a cloud centered at (cx, cy) on the design grid, s: scale; drifts and bobs a little when animated
  function cloud(ctx, cx, cy, s, tone, t, drift = 1, flip = false) {
    const k = ctx.__k, sp = cloudSprite(tone, s * k, .03);
    const dx = Math.sin(t * W + cx) * 2.5 * drift, dy = Math.sin(t * W * 2 + cy) * 1.1 * drift;
    ctx.save(); ctx.translate(cx + dx, cy + dy); if (flip) ctx.scale(-1, 1);
    ctx.drawImage(sp.c, -sp.ox / k, -sp.oy / k, sp.c.width / k, sp.c.height / k);
    ctx.restore();
  }
  const cloudBottom = (c) => c.cy + 36 * c.s;

  // ------------------------------------------------------------------ sun, moon, stars
  function sun(ctx, x, y, R, t, color) {
    const warm = color === 'smoke';
    ctx.save(); ctx.translate(x, y);
    // the wide glow
    let g = ctx.createRadialGradient(0, 0, R * .4, 0, 0, R * 2.25);
    g.addColorStop(0, warm ? 'rgba(255,140,70,.55)' : 'rgba(255,233,168,.75)'); g.addColorStop(.4, warm ? 'rgba(255,120,60,.18)' : 'rgba(255,214,120,.25)'); g.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R * 2.25, 0, TAU); ctx.fill();
    if (!warm) {   // soft rays, alternating long and short, turning slowly
      // (turns by one long-and-short pair of rays per loop, so it repeats exactly)
      ctx.save(); ctx.rotate(t * TAU / 6 / LOOP); ctx.filter = `blur(${(R * .03 * ctx.__k).toFixed(2)}px)`;
      for (let i = 0; i < 12; i++) {
        const L = R * (i % 2 ? 1.7 : 2.25) * (1 + .05 * Math.sin(t * W * 2 + (i % 2) * 1.6)), w = R * .085;
        const rg = ctx.createLinearGradient(0, 0, 0, -L); rg.addColorStop(0, 'rgba(255,246,216,.95)'); rg.addColorStop(1, 'rgba(255,230,160,0)');
        ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(-w, 0); ctx.lineTo(0, -L); ctx.lineTo(w, 0); ctx.closePath(); ctx.fill(); ctx.rotate(TAU / 12);
      }
      ctx.restore();
    }
    // the bloom close around the disc, shimmering a little
    const br = R * (1.55 + .05 * Math.sin(t * W * 3));
    g = ctx.createRadialGradient(0, 0, R * .7, 0, 0, br); g.addColorStop(0, warm ? 'rgba(255,160,90,.8)' : 'rgba(255,247,214,.9)'); g.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, br, 0, TAU); ctx.fill();
    // the disc: white-hot center, gold toward the rim
    g = ctx.createRadialGradient(-R * .15, -R * .18, 0, 0, 0, R);
    if (warm) { g.addColorStop(0, '#FFD2A8'); g.addColorStop(.6, '#F7864A'); g.addColorStop(1, '#D9542E'); }
    else { g.addColorStop(0, '#FFFFFF'); g.addColorStop(.35, '#FFF6CC'); g.addColorStop(.78, '#FFD75A'); g.addColorStop(1, '#FFB42A'); }
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function moon(ctx, x, y, R, phase) {
    ctx.save(); ctx.translate(x, y);
    let g = ctx.createRadialGradient(0, 0, R * .6, 0, 0, R * 2.2); g.addColorStop(0, 'rgba(226,236,255,.42)'); g.addColorStop(.45, 'rgba(190,210,255,.12)'); g.addColorStop(1, 'rgba(190,210,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R * 2.2, 0, TAU); ctx.fill();
    // the moon at its phase: the dark part faint, the lit part bright, with a few soft maria
    const k = Math.cos(phase * TAU), waxing = phase < .5;
    const o = document.createElement('canvas'), S = Math.ceil(R * 2 * ctx.__k) + 4; o.width = o.height = S;
    const q = o.getContext('2d'); q.translate(S / 2, S / 2); q.scale(ctx.__k, ctx.__k);
    q.fillStyle = 'rgba(70,84,120,.55)'; q.beginPath(); q.arc(0, 0, R, 0, TAU); q.fill();
    const lit = q.createRadialGradient(-R * .3, -R * .3, 0, 0, 0, R); lit.addColorStop(0, '#FFFFFF'); lit.addColorStop(.6, '#F6F3E2'); lit.addColorStop(1, '#D9DCE8');
    q.save(); q.beginPath(); q.arc(0, 0, R, 0, TAU); q.clip();
    q.fillStyle = lit; q.beginPath(); q.arc(0, 0, R, -Math.PI / 2, Math.PI / 2, !waxing); q.fill();
    if (k > 0) { q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.ellipse(0, 0, R * k, R, 0, 0, TAU); q.fill(); q.globalCompositeOperation = 'destination-over'; q.fillStyle = 'rgba(70,84,120,.55)'; q.beginPath(); q.arc(0, 0, R, 0, TAU); q.fill(); }
    else { q.fillStyle = lit; q.beginPath(); q.ellipse(0, 0, R * -k, R, 0, 0, TAU); q.fill(); }
    q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(150,150,140,.22)';
    for (const [dx, dy, s] of [[-.3, -.25, .26], [.22, .16, .2], [-.1, .38, .15], [.34, -.3, .12]]) { q.beginPath(); q.arc(dx * R, dy * R, s * R, 0, TAU); q.fill(); }
    q.restore();
    ctx.drawImage(o, -S / 2 / ctx.__k, -S / 2 / ctx.__k, S / ctx.__k, S / ctx.__k);
    ctx.restore();
  }
  let NOSTARS = false;   // (stars are decoration: they don't count when an icon is centered)
  function star(ctx, x, y, s, t, ph) {
    if (NOSTARS) return;
    const a = .45 + .55 * Math.sin(t * W * 1.5 + ph) ** 2;
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 6 * s); g.addColorStop(0, 'rgba(255,255,245,1)'); g.addColorStop(.25, 'rgba(230,238,255,.5)'); g.addColorStop(1, 'rgba(230,238,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 6 * s, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,250,.8)'; ctx.lineWidth = .7 * s; ctx.beginPath(); ctx.moveTo(-5 * s, 0); ctx.lineTo(5 * s, 0); ctx.moveTo(0, -5 * s); ctx.lineTo(0, 5 * s); ctx.stroke();
    ctx.restore();
  }

  // ------------------------------------------------------------------ precipitation: designed elements in lanes
  // Each element has a resting place a little below the cloud (what the still icon shows). Animated, it comes out from
  // behind the cloud (everything falling is drawn before the cloud, so it's never seen in front of it), falls through its
  // resting place and fades out lower down; the lanes are staggered so the fall looks continuous.
  const DOWN = 30;
  // offset from the resting place, and opacity: starting `up` above it (inside the cloud, hidden behind it), falling at
  // `speed` design px per second through the resting place and fading out DOWN below it
  function fall(t, speed, up, i, n, still) {
    if (still) return [0, 1];
    const span = up + DOWN, p = wrap(t * speed / span + i / n + (i % 2) * .17, 1);
    return [-up + p * span, p < .8 ? 1 : (1 - p) / .2];
  }
  // a raindrop: a slim streak that brightens to a round, glassy head, with a soft blue glow (PolarWx-like); `stretch`
  // lengthens the tail a little while it is moving, so the fall reads as motion
  function drop(ctx, x, y, a, L = 34, w = 8.5, stretch = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(.2); ctx.globalAlpha = a;
    const T = L * stretch, r = w * .5;
    // the glow
    ctx.filter = `blur(${(3 * ctx.__k).toFixed(1)}px)`; ctx.fillStyle = 'rgba(90,180,255,.55)';
    ctx.beginPath(); ctx.moveTo(0, -T * .8); ctx.lineTo(r * 1.4, 0); ctx.arc(0, 0, r * 1.4, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.filter = 'none';
    // the body: clear at the tail, saturated sky blue at the head
    const g = ctx.createLinearGradient(0, -T, 0, r); g.addColorStop(0, 'rgba(120,200,255,0)'); g.addColorStop(.45, 'rgba(96,186,255,.55)'); g.addColorStop(.8, '#5EBBFF'); g.addColorStop(1, '#3E9BF0');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -T); ctx.quadraticCurveTo(r * .9, -r * 1.6, r, 0); ctx.arc(0, 0, r, 0, Math.PI); ctx.quadraticCurveTo(-r * .9, -r * 1.6, 0, -T); ctx.fill();
    // the glassy highlight: a bright sliver down the left side of the head
    const h = ctx.createLinearGradient(0, -r * 3, 0, r); h.addColorStop(0, 'rgba(255,255,255,0)'); h.addColorStop(1, 'rgba(255,255,255,.95)');
    ctx.strokeStyle = h; ctx.lineWidth = r * .42; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-r * .3, -r * 2.6); ctx.quadraticCurveTo(-r * .55, -r * .4, -r * .2, r * .35); ctx.stroke();
    ctx.restore();
  }
  // snow crystals: bold six-armed stars (they still read at 60 px), a soft glow behind them and a bright little hub;
  // three designs so neighbors differ
  let crystals = null;
  function makeCrystals() {
    const S = 128, out = [];
    for (let v = 0; v < 3; v++) {
      const c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
      g.translate(S / 2, S / 2);
      const halo = g.createRadialGradient(0, 0, 0, 0, 0, S * .48); halo.addColorStop(0, 'rgba(215,235,255,.55)'); halo.addColorStop(.45, 'rgba(190,220,255,.18)'); halo.addColorStop(1, 'rgba(190,220,255,0)');
      g.fillStyle = halo; g.beginPath(); g.arc(0, 0, S * .48, 0, TAU); g.fill();
      g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowColor = 'rgba(160,205,255,1)'; g.shadowBlur = 5;
      const R = S * .37, br = [[[.5, .36]], [[.42, .3], [.7, .24]], [[.62, .42]]][v];
      for (let a = 0; a < 6; a++) {
        g.save(); g.rotate(a * TAU / 6); g.lineWidth = S * .062; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -R); g.stroke();
        g.lineWidth = S * .048;
        for (const [u, l] of br) { const y = -R * u, L = R * l; g.beginPath(); g.moveTo(-L * .62, y - L * .62); g.lineTo(0, y); g.lineTo(L * .62, y - L * .62); g.stroke(); }
        if (v === 2) { g.beginPath(); g.arc(0, -R, S * .035, 0, TAU); g.fillStyle = '#fff'; g.fill(); }
        g.restore();
      }
      g.shadowBlur = 0; g.fillStyle = '#fff'; g.beginPath();
      for (let a = 0; a < 6; a++) { const an = a * TAU / 6, rr = S * .085; a ? g.lineTo(Math.sin(an) * rr, -Math.cos(an) * rr) : g.moveTo(0, -rr); }
      g.closePath(); g.fill();
      out.push(c);
    }
    return out;
  }
  function flake(ctx, x, y, a, d, rot, k) {
    crystals = crystals || makeCrystals();
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(crystals[k % 3], -d / 2, -d / 2, d, d); ctx.restore();
  }
  function ice(ctx, x, y, a, s = 7.5) {   // a glassy ice drop
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a;
    const g = ctx.createLinearGradient(-s, -s, s, s); g.addColorStop(0, '#F6FDFF'); g.addColorStop(.5, '#BDE9FF'); g.addColorStop(1, '#72C3EE');
    ctx.fillStyle = g; ctx.shadowColor = 'rgba(160,220,255,.9)'; ctx.shadowBlur = 7 * ctx.__k;
    ctx.beginPath(); ctx.moveTo(0, -s * 1.8); ctx.bezierCurveTo(s * .7, -s * .4, s, 0, s, s * .4); ctx.arc(0, s * .4, s, 0, Math.PI); ctx.bezierCurveTo(-s, 0, -s * .7, -s * .4, 0, -s * 1.8); ctx.fill();
    ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(-s * .2, s * .35, s * .55, Math.PI * .95, Math.PI * 1.4); ctx.stroke();
    ctx.restore();
  }
  // a sleet pellet: drawn in the same language as a raindrop (same lean, same tapered tail, same soft glow), but its
  // head is a round, icy-white bead with a bright glint, and its tail is a pale ice-blue streak: falling ice
  function pellet(ctx, x, y, a, r = 7.5, stretch = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(.2); ctx.globalAlpha = a;
    const T = r * 3.6 * stretch;
    // the glow (as soft as a raindrop's)
    ctx.filter = `blur(${(3 * ctx.__k).toFixed(1)}px)`; ctx.fillStyle = 'rgba(150,205,255,.45)';
    ctx.beginPath(); ctx.moveTo(0, -T * .7); ctx.lineTo(r * 1.2, 0); ctx.arc(0, 0, r * 1.2, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.filter = 'none';
    // the tail
    const g = ctx.createLinearGradient(0, -T, 0, 0); g.addColorStop(0, 'rgba(200,232,255,0)'); g.addColorStop(1, 'rgba(200,232,255,.7)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -T); ctx.quadraticCurveTo(r * .75, -r * 1.4, r * .8, 0); ctx.lineTo(-r * .8, 0); ctx.quadraticCurveTo(-r * .75, -r * 1.4, 0, -T); ctx.fill();
    // the bead
    const b = ctx.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r); b.addColorStop(0, '#FFFFFF'); b.addColorStop(.5, '#E2F4FF'); b.addColorStop(1, '#8FCBF2');
    ctx.fillStyle = b; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-r * .34, -r * .36, r * .26, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // blizzard gusts: two bright wind streaks racing right to left under the cloud, a bright head and a fading tail
  function gusts(ctx, cx, y0, t, still) {
    [[y0 + 48, 120, 0, 16], [y0 + 94, 110, .5, -22]].forEach(([y, L, ph, sx]) => {
      ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 6.5; ctx.shadowColor = 'rgba(180,210,255,.7)'; ctx.shadowBlur = 6 * ctx.__k;
      let x0 = cx - L / 2 + sx, len = L, a = .95;
      if (!still) {   // a dash half the streak's length, sliding left across it, fading in and out
        const p = wrap(t / (LOOP / 4) + ph, 1); len = L * .5; x0 = cx + L / 2 + 8 - len - p * (L + 16 - len) + sx; a = Math.sin(p * Math.PI) ** .7;   // (stays within the streak's own span)
      }
      const g = ctx.createLinearGradient(x0, 0, x0 + len, 0); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.35, `rgba(236,244,255,${.8 * a})`); g.addColorStop(1, 'rgba(236,244,255,0)');
      ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + len, y); ctx.stroke(); ctx.restore();
    });
  }
  // one set of falling elements: [dx, dy, type ('r' rain, 's' snow, 'p' sleet, 'i' ice), size]
  // The fall is a fixed, looping pattern: every lane runs the same track, from inside the cloud (hidden behind it) to a
  // little below the lowest resting place, carrying two elements spaced half a track apart; the lanes are staggered by
  // an even pattern (halves, quarters, eighths) so they never bunch up or fall in step. Everything repeats exactly every
  // cycle (rain about 1 s, snow about 5 s), and a snowflake's sway and turn follow its place on the track, so the loop
  // is seamless. Still icons show one element per lane at its resting place.
  // Lanes are offset along the track by the golden ratio, in left-to-right order: neighbors are always far apart in
  // their fall, the spacing is even across the whole icon (nothing bunches), and the pattern stays regular.
  const PHI = .6180339887;
  function falling(ctx, cx, y0, pts, t, still, o = {}) {
    const top = y0 - (o.inside || 30), bot = y0 + Math.max(...pts.map(p => p[1])) + DOWN, span = bot - top;
    const one = (ty, x, y, a, sz, p, i, f) => {
      if (ty === 'r') drop(ctx, x - f * .2, y, a, (o.L || 34) * sz, (o.w || 8.5) * sz, still ? 1 : 1.18);
      else if (ty === 's') {
        // a snowflake drifts side to side twice per trip and turns a third of a turn (it looks the same after that)
        const dir = i % 2 ? 1 : -1, sway = still ? 0 : Math.sin(p * TAU * 2 + i * 1.7) * (o.sway ?? 5);
        flake(ctx, x + sway - (still ? 0 : Math.max(0, f + 40) * (o.slant || 0)), y, a, (o.snow || 36) * sz, still ? i * 1.4 : i + dir * p * TAU / 3, i);
      } else if (ty === 'p') pellet(ctx, x - f * .2, y, a, 7.5 * sz, still ? 1 : 1.18);
      else ice(ctx, x - f * .1, y, a, 7.5 * sz);
    };
    if (still) { pts.forEach(([dx, dy, ty, sz = 1], i) => one(ty, cx + dx, y0 + dy, 1, sz, 0, i, 0)); return; }
    const lanes = (o.lanes || pts.map(([dx, , ty, sz]) => [dx, ty, sz])).slice().sort((u, v) => u[0] - v[0]);
    const n = o.n || 2;
    lanes.forEach(([dx, ty, sz = 1], r) => {
      // periods divide LOOP (8.4 s) exactly: rain 1.05 s, heavy rain .84 s, snow 4.2 s, ice 1.4 s
      const T = ty === 's' ? (o.snowT || LOOP / 2) : ty === 'i' ? LOOP / 6 : (o.rainT || LOOP / 8);
      for (let j = 0; j < n; j++) {
        const p = wrap(t / T + (r * PHI % 1) / n + j / n, 1);
        // fade out over the last stretch of the track, with an eased (not linear) tail so nothing pops
        const y = top + p * span, a = p > .8 ? Math.cos((p - .8) / .2 * Math.PI / 2) ** 2 : 1;
        one(ty, cx + dx, y, a, sz, p, r, y - (y0 + 40));
      }
    });
  }
  // freezing rain lands on a glazed ledge: glossy clear ice with icicles of different lengths; a soft shine slides
  // through the ice itself (masked to it)
  function glaze(ctx, cx, y, w, t, still) {
    const k = ctx.__k, W = Math.ceil((w + 30) * k), H = Math.ceil(50 * k), o = document.createElement('canvas'); o.width = W; o.height = H;
    const q = o.getContext('2d'); q.scale(k, k); q.translate(15 - (cx - w / 2), 8 - y);
    let g = q.createLinearGradient(0, y - 5, 0, y + 6); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.4, '#D9F2FF'); g.addColorStop(1, '#8FD0F2');
    q.fillStyle = g; q.beginPath(); q.roundRect(cx - w / 2, y - 5, w, 10, 5); q.fill();
    [[-50, 14], [-30, 24], [-10, 12], [10, 28], [32, 16], [50, 10]].forEach(([dx, L]) => {
      const x = cx + dx, ig = q.createLinearGradient(0, y, 0, y + L); ig.addColorStop(0, '#E8F8FF'); ig.addColorStop(1, 'rgba(140,205,245,.6)');
      q.fillStyle = ig; q.beginPath(); q.moveTo(x - 4.5, y + 3); q.quadraticCurveTo(x - 1.5, y + L * .6, x, y + 3 + L); q.quadraticCurveTo(x + 1.5, y + L * .6, x + 4.5, y + 3); q.fill();
    });
    q.strokeStyle = 'rgba(255,255,255,.95)'; q.lineWidth = 2; q.lineCap = 'round'; q.beginPath(); q.moveTo(cx - w / 2 + 8, y - 2.5); q.lineTo(cx + w / 2 - 20, y - 2.5); q.stroke();
    // the shine: a soft slanted band of light, only where there is ice
    const gx = still ? cx + 20 : cx - w / 2 - 30 + wrap(t * (w + 120) / (LOOP / 2), w + 120);
    q.globalCompositeOperation = 'source-atop';
    g = q.createLinearGradient(gx - 16, 0, gx + 16, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.95)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    q.save(); q.translate(gx, y); q.transform(1, 0, -.5, 1, 0, 0); q.translate(-gx, -y); q.fillStyle = g; q.fillRect(gx - 16, y - 10, 32, 50); q.restore();
    ctx.save(); ctx.shadowColor = 'rgba(150,215,255,.8)'; ctx.shadowBlur = 10 * k;
    ctx.drawImage(o, cx - w / 2 - 15, y - 8, W / k, H / k); ctx.restore();
  }
  // lightning: a bold zigzag bolt, gold with a white-hot core and a glow; animated, it flickers bright on irregular strikes
  // the bolt: a bold stylized zigzag, gold with a white-hot core along its spine; `glow` (0 to 1) is how hard it is
  // striking right now: the halo widens, the core goes white and the bolt grows a touch
  function bolt(ctx, x, y, s, glow) {
    // (the two notches stick out equally, so the bolt's outline and its weight share one middle)
    const P = [[-2, 0], [19, 0], [9, 27], [20, 27], [-11, 76], [-2, 38], [-15, 38]];
    const sc = s * (1 + .04 * glow);
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    const path = () => { ctx.beginPath(); P.forEach(([u, v], k) => (k ? ctx.lineTo(u, v) : ctx.moveTo(u, v))); ctx.closePath(); };
    // the halo: always a little, much wider on a strike
    ctx.filter = `blur(${((5 + 7 * glow) * sc * ctx.__k).toFixed(1)}px)`; path(); ctx.fillStyle = `rgba(255,214,90,${.4 + .5 * glow})`; ctx.fill();
    ctx.filter = 'none';
    const g = ctx.createLinearGradient(0, 0, 0, 76); g.addColorStop(0, '#FFF6C8'); g.addColorStop(.4, '#FFD84A'); g.addColorStop(1, '#FFA51A');
    path(); ctx.fillStyle = g; ctx.fill(); ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(255,248,210,.9)'; ctx.lineWidth = 1.2; ctx.stroke();
    // the white-hot spine
    ctx.save(); path(); ctx.clip();
    ctx.strokeStyle = `rgba(255,255,255,${.55 + .45 * glow})`; ctx.lineWidth = 3 + 3 * glow; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.filter = `blur(${(1.2 * sc * ctx.__k).toFixed(1)}px)`;
    ctx.beginPath(); ctx.moveTo(11, 2); ctx.lineTo(4, 31); ctx.lineTo(12, 31); ctx.lineTo(-6, 66); ctx.stroke();
    ctx.restore(); ctx.restore();
  }
  // how hard the storm is striking at time t (0 to 1). A set rhythm that repeats every 4.2 s: a main strike that
  // flickers (bright, a dip, bright again) and a weaker one later, each decaying smoothly like an afterglow rather than
  // blinking off. Each icon is offset by its seed so storms on one page don't strike in unison.
  const FLASHES = [[0, 1], [.12, .5], [.22, .85], [2.6, .6], [2.73, .3]];
  function strike(t, seed, still) {
    if (still) return 0;
    const u = wrap(t + seed * 1.37, LOOP / 2);
    let a = 0;
    for (const [t0, amp] of FLASHES) { const d = u - t0; if (d >= 0) a = Math.max(a, amp * Math.exp(-d / .1)); }
    return a;
  }
  // an offscreen layer the size of the target canvas, with the same transform (to light one thing in isolation)
  const layers = new Map();
  function layer(ctx, slot = 0) {
    const W = ctx.canvas.width, H = ctx.canvas.height, key = W + 'x' + H + '#' + slot;
    let L = layers.get(key);
    if (!L) { const c = document.createElement('canvas'); c.width = W; c.height = H; L = c.getContext('2d'); layers.set(key, L); }
    L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, W, H); L.setTransform(ctx.getTransform()); L.__k = ctx.__k;
    return L;
  }
  function fogBands(ctx, t, rows, col) {
    rows.forEach(([x, y, w], i) => {
      const off = Math.sin(t * W + i * 2.1) * 10;
      ctx.save(); ctx.filter = `blur(${(2.2 * ctx.__k).toFixed(1)}px)`;
      const g = ctx.createLinearGradient(x + off, 0, x + off + w, 0); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.15, `rgba(${col},.95)`); g.addColorStop(.85, `rgba(${col},.95)`); g.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x + off, y - 6, w, 12, 6) : ctx.rect(x + off, y - 6, w, 12); ctx.fill(); ctx.restore();
    });
  }
  // wind: three streaks that curl at the end; animated, each one draws itself on and blows away, staggered
  function windStreaks(ctx, t, still) {
    const lines = [[34, 90, 150, 1], [22, 128, 186, 0], [46, 166, 124, -1]];
    lines.forEach(([x, y, L, curl], i) => {
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const path = new Path2D(); path.moveTo(x, y); path.lineTo(x + L, y);
      if (curl) { const r = 17; path.arc(x + L, y - curl * r, r, curl > 0 ? Math.PI / 2 : -Math.PI / 2, curl > 0 ? -Math.PI * .75 : Math.PI * .75, curl > 0); }
      const total = L + (curl ? 75 : 0);
      const g = ctx.createLinearGradient(x, 0, x + L + 20, 0);
      g.addColorStop(0, 'rgba(234,242,255,.15)'); g.addColorStop(.35, 'rgba(234,242,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,1)');
      ctx.strokeStyle = g; ctx.lineWidth = 10; ctx.shadowColor = 'rgba(170,200,255,.6)'; ctx.shadowBlur = 8 * ctx.__k;
      if (!still) {   // a dash that grows from the left, runs to the curl, then trails off
        const p = wrap(t / 2.1 + i * .27, 1), len = total * Math.min(1, p * 2.2), off = Math.max(0, (p - .55) / .45) * total;
        ctx.setLineDash([len, total * 3]); ctx.lineDashOffset = -off;
        ctx.globalAlpha = p > .85 ? (1 - p) / .15 : 1;
      }
      ctx.stroke(path); ctx.restore();
    });
  }
  function cyclone(ctx, t) {
    ctx.save(); ctx.translate(128, 128);
    let g = ctx.createRadialGradient(0, 0, 20, 0, 0, 110); g.addColorStop(0, 'rgba(255,90,80,.35)'); g.addColorStop(1, 'rgba(255,90,80,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.fill();
    ctx.rotate(-t * Math.PI / (LOOP / 2));
    g = ctx.createLinearGradient(-80, -80, 80, 80); g.addColorStop(0, '#FF8070'); g.addColorStop(1, '#D6233D');
    ctx.fillStyle = g; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 10 * ctx.__k; ctx.shadowOffsetY = 4 * ctx.__k;
    for (const s of [1, -1]) { ctx.beginPath(); ctx.moveTo(-40 * s, 6 * s); ctx.bezierCurveTo(-48 * s, -50 * s, 6 * s, -82 * s, 70 * s, -84 * s); ctx.bezierCurveTo(36 * s, -70 * s, 20 * s, -54 * s, 16 * s, -36 * s); ctx.closePath(); ctx.fill(); }
    ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    g = ctx.createRadialGradient(-12, -14, 0, 0, 0, 40); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFF4F2'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // ------------------------------------------------------------------ the set
  // layouts (design grid): the cloud with the sun or moon peeking behind it (CL) or alone (CA)
  const CL = { cx: 110, cy: 108, s: .98 }, CA = { cx: 128, cy: 92, s: 1.08 };
  const PEEK = (ctx, t, night) => night ? (moon(ctx, 182, 64, 31, PHASE), star(ctx, 230, 116, .8, t, 1)) : sun(ctx, 182, 64, 32, t);
  const LAYOUT = {   // resting places under the cloud's base: [dx, dy, type, size]
    showers: [[-30, 42, 'r'], [0, 56, 'r'], [30, 42, 'r']],
    rain: [[-45, 40, 'r'], [-15, 54, 'r'], [15, 40, 'r'], [45, 54, 'r']],
    heavy: [[-54, 38, 'r'], [-27, 50, 'r'], [0, 38, 'r'], [27, 50, 'r'], [54, 38, 'r'], [-40, 74, 'r'], [-13, 86, 'r'], [14, 74, 'r'], [41, 86, 'r']],
    tsrain: [[-52, 40, 'r'], [-32, 56, 'r'], [36, 56, 'r'], [56, 40, 'r']],
    flurries: [[-25, 36, 's', .94], [25, 50, 's', .94]],
    snow: [[-42, 34, 's'], [0, 52, 's', 1.1], [42, 34, 's']],
    hsnow: [[-54, 30, 's', .85], [-18, 40, 's', .95], [18, 30, 's', .85], [54, 40, 's', .95], [-36, 68, 's', .9], [0, 78, 's'], [36, 68, 's', .85]],
    mix: [[-40, 40, 'r'], [0, 52, 's', 1.1], [40, 40, 'r']],   // symmetric: a snowflake between two drops
    frz: [[-45, 40, 'r'], [-15, 54, 'r'], [15, 40, 'r'], [45, 54, 'r']],
    sleet: [[-45, 40, 'p'], [-15, 54, 'p'], [15, 40, 'p'], [45, 54, 'p']],   // (the same zigzag as rain)
    // blizzard: flakes driven sideways by the wind (still, they lean: the lower ones further left), with gust streaks
    bliz: [[-38, 26, 's', .8], [2, 30, 's', .88], [42, 26, 's', .8], [-56, 70, 's', .8], [-16, 74, 's', .88], [24, 70, 's', .8]],
  };
  // sleet: falls like rain, in rain's four lanes; blizzard: flakes blown hard to the left, faster than snow, six lanes
  const SLEET = {};
  // (the wind only takes them once they leave the cloud's base, so they still come out of the bottom of the cloud)
  const BLIZ = { snow: 33, slant: .55, snowT: LOOP / 4, sway: 1.5, n: 3, lanes: [[-35, 's', .85], [-17, 's', .9], [1, 's', .8], [19, 's', .9], [37, 's', .85], [55, 's', .8]] };   // (balanced over the loop)
  // heavy snow falls in five evenly spaced lanes, three flakes to a lane (its still icon keeps the two-row cluster)
  // wintry mix: wet snow falls faster and the rain a little slower, so the two move together (2.1 s and 1.4 s)
  // animated, it alternates across five mirrored lanes (drop, flake, drop, flake, drop), so it stays full and evenly rain-and-snow
  const MIX = { rainT: LOOP / 6, snowT: LOOP / 4, lanes: [[-56, 'r'], [-28, 's', .92], [0, 'r'], [28, 's', .92], [56, 'r']] };
  const HSNOW = { snow: 33, n: 3, sway: 3.5, lanes: [[-58, 's', .88], [-29, 's', .95], [0, 's', 1], [29, 's', .9], [58, 's', .95]] };
  // the horizontal middles of the cloud shape and of the bolt, relative to where each is placed (measured, design units)
  const CLOUD_MID = 0, BOLT_MID = 2.4;
  // per-pattern nudges (design units) so that what you SEE falling (half by its outer edges, half by its weight, counting
  // only what the cloud doesn't hide) is centered on the middle of the cloud's outline; measured with calib3.py,
  // within about half a pixel at 256 px (a pixel for the bolt, whose visible lower half leans left by design)
  const KSHIFT = { 'showers+sky': 0.56, 'rain+sky': 0.66, 'tsrain+sky': -1.31, 'flurries+sky': 0.73, 'snow+sky': 0.72, 'mix+sky': 0.93, 'sleet+sky': 1.42, showers: 1.13, rain: 1.14, heavy: 1.02, tsrain: -0.85, flurries: 1.29, snow: 1.17, hsnow: 1.83, mix: 1.5, frz: 3.81, sleet: 1.99, bliz: 16.09 };
  // per-pattern vertical nudges (design units) so every icon has the same gap (15 px at 256) between the cloud's lower
  // edge and the top of what's falling (measured with gap.py)
  const VSHIFT = { 'showers+sky': -2.0, 'rain+sky': 0.0, 'tsrain+sky': 0.0, 'flurries+sky': -5.02, 'snow+sky': -2.0, 'mix+sky': 0.0, 'sleet+sky': -7.53, showers: -1.94, rain: 0.0, heavy: 0.97, tsrain: 0.01, flurries: -5.34, snow: -2.43, hsnow: -1.46, mix: 0.01, frz: 0.0, sleet: -7.77, bliz: 1.46 };
  // the bolt, centered by its visible outline (what the eye reads), the same in T-Storms and T-Storms & Rain
  const BSHIFT = { 'bolt+sky': 1.51, bolt: 1.95 };
  let DEBUG = null;   // 'cloud' or 'fall': draw only that part (used to check the centering)
  function precipIcon(kind, tone, withSky, thunder) {
    const key = (kind || 'bolt') + (withSky ? '+sky' : ''), bkey = 'bolt' + (withSky ? '+sky' : '');
    return (ctx, t, night, seed, still) => {
      // cx: the cloud's middle. What falls is centered under it (KSHIFT, per pattern); the bolt is centered by its own
      // outline (BSHIFT), so in T-Storms & Rain it sits right in the middle of the drops
      const c = withSky ? CL : CA;
      // everything under the cloud rides along with its gentle drift (the same sway the cloud itself makes)
      const bdx = Math.sin(t * W + c.cx) * 2.5, bdy = Math.sin(t * W * 2 + c.cy) * 1.1;
      const cx = c.cx + CLOUD_MID * c.s + bdx, y0 = cloudBottom(c) + bdy, px = cx + (KSHIFT[key] || 0), bx = cx + (BSHIFT[bkey] || 0);
      if (withSky && (!DEBUG || DEBUG === 'nofall')) PEEK(ctx, t, night);
      const a = thunder ? strike(t, seed, still) : 0;
      // Everything falling, and the bolt, is drawn on its own layer, then cut to where it may be seen: only below the
      // cloud's base, fading in over its soft lower edge. Nothing is ever drawn inside the cloud (where its thin, fuzzy
      // parts would let it show through) or in the haze beside it; it only ever appears out of the bottom of the cloud.
      const showDrops = kind && !['cloud', 'bolt', 'nofall'].includes(DEBUG), showBolt = thunder && !['cloud', 'drops', 'nofall'].includes(DEBUG);
      if (showDrops || showBolt) {
        const P = layer(ctx, 1);
        if (showDrops && kind === 'bliz') gusts(P, px, y0, t, still);   // (behind the flakes)
        if (showDrops) falling(P, px, y0 + (VSHIFT[key] || 0), LAYOUT[kind], t, still, kind === 'heavy' ? { rainT: LOOP / 10, L: 32, w: 7.5 } : kind === 'hsnow' ? HSNOW : kind === 'mix' ? MIX : kind === 'sleet' ? SLEET : kind === 'bliz' ? BLIZ : {});
        if (showBolt) bolt(P, bx - BOLT_MID * 1.18, y0 - 26, 1.18, still ? .35 : a);
        const M = layer(ctx, 2);
        const g = M.createLinearGradient(0, y0 - 14, 0, y0 + 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
        M.fillStyle = g; M.fillRect(-40, y0 - 14, 336, 300);
        P.save(); P.setTransform(1, 0, 0, 1, 0, 0); P.globalCompositeOperation = 'destination-in'; P.drawImage(M.canvas, 0, 0); P.restore();
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(P.canvas, 0, 0); ctx.restore();
      }
      if (thunder && a > .02 && (!DEBUG || DEBUG === 'nofall')) {   // the flash lights the air around the cloud a little (soft, never a full-frame blink)
        const g = ctx.createRadialGradient(cx, c.cy + 10, 20, cx, c.cy + 10, 96); g.addColorStop(0, `rgba(225,232,255,${.28 * a})`); g.addColorStop(1, 'rgba(225,232,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, c.cy + 10, 96, 0, TAU); ctx.fill();
      }
      const T = night ? ({ day: 'night', grey: 'nightGrey', storm: 'nightStorm' })[tone] : tone;
      const la = still ? .14 : a;
      if (thunder && la > .02 && DEBUG !== 'fall' && DEBUG !== 'drops' && DEBUG !== 'bolt') {
        // the cloud lit from inside by the strike, drawn on its own layer so the light stays on the cloud
        const L = layer(ctx); cloud(L, c.cx, c.cy, c.s, T, t);
        L.globalCompositeOperation = 'source-atop';
        let g = L.createRadialGradient(cx, y0 - 12, 0, cx, y0 - 12, 96); g.addColorStop(0, `rgba(255,252,240,${.85 * la})`); g.addColorStop(.5, `rgba(232,236,255,${.35 * la})`); g.addColorStop(1, 'rgba(232,236,255,0)');
        L.fillStyle = g; L.fillRect(cx - 110, c.cy - 90, 220, 180);
        L.fillStyle = `rgba(240,244,255,${.06 * la})`; L.fillRect(cx - 110, c.cy - 90, 220, 180);
        L.globalCompositeOperation = 'source-over';
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(L.canvas, 0, 0); ctx.restore();
      } else if (!['fall', 'drops', 'bolt'].includes(DEBUG)) cloud(ctx, c.cx, c.cy, c.s, T, t);
      if (kind === 'frz' && DEBUG !== 'cloud' && DEBUG !== 'bolt') glaze(ctx, px - bdx, y0 - bdy + 86, 150, t, still);   // (the iced ledge is the ground: it stays put)
    };
  }
  // a car, front on: metallic body lit from above, dark glass with a sheen, glowing headlights, a wet-road reflection
  function car(ctx) {
    ctx.save();
    ctx.filter = `blur(${(6 * ctx.__k).toFixed(1)}px)`; ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(128, 200, 86, 10, 0, 0, TAU); ctx.fill(); ctx.filter = 'none';
    // the road's shine under the car
    ctx.filter = `blur(${(4 * ctx.__k).toFixed(1)}px)`;   // soft glints of the headlights on the wet road
    for (const x of [78, 178]) { const g = ctx.createRadialGradient(x, 208, 0, x, 208, 26); g.addColorStop(0, 'rgba(255,236,170,.45)'); g.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, 208, 26, 7, 0, 0, TAU); ctx.fill(); }
    ctx.filter = 'none';
    const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
    ctx.fillStyle = '#1B2233'; rr(62, 168, 30, 32, 8); ctx.fill(); rr(164, 168, 30, 32, 8); ctx.fill();   // wheels
    // the cabin and glass
    let g = ctx.createLinearGradient(0, 78, 0, 130); g.addColorStop(0, '#F4F7FC'); g.addColorStop(1, '#B9C4D6');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(76, 132); ctx.lineTo(96, 84); ctx.quadraticCurveTo(100, 76, 110, 76); ctx.lineTo(146, 76); ctx.quadraticCurveTo(156, 76, 160, 84); ctx.lineTo(180, 132); ctx.closePath(); ctx.fill();
    g = ctx.createLinearGradient(0, 86, 0, 126); g.addColorStop(0, '#3A5E96'); g.addColorStop(1, '#14284C');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(90, 126); ctx.lineTo(105, 90); ctx.quadraticCurveTo(107, 86, 112, 86); ctx.lineTo(144, 86); ctx.quadraticCurveTo(149, 86, 151, 90); ctx.lineTo(166, 126); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.moveTo(112, 86); ctx.lineTo(128, 86); ctx.lineTo(108, 126); ctx.lineTo(92, 126); ctx.fill(); ctx.restore();
    // the body
    g = ctx.createLinearGradient(0, 126, 0, 190); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.45, '#D9E1EE'); g.addColorStop(1, '#8E9BB2');
    ctx.fillStyle = g; rr(50, 124, 156, 60, 20); ctx.fill();
    ctx.fillStyle = 'rgba(30,40,60,.55)'; rr(58, 172, 140, 12, 6); ctx.fill();   // bumper shadow line
    ctx.fillStyle = '#26324A'; rr(106, 150, 44, 14, 6); ctx.fill();               // grille
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(66, 132); ctx.lineTo(190, 132); ctx.stroke();   // highlight
    // headlights
    for (const x of [78, 178]) {
      const hg = ctx.createRadialGradient(x, 150, 0, x, 150, 34); hg.addColorStop(0, 'rgba(255,244,200,.9)'); hg.addColorStop(.35, 'rgba(255,226,140,.35)'); hg.addColorStop(1, 'rgba(255,226,140,0)');
      ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(x, 150, 34, 0, TAU); ctx.fill();
      ctx.fillStyle = '#FFFBEA'; ctx.beginPath(); ctx.ellipse(x, 150, 13, 9, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  // water: three glossy swells, deep blue at the back to bright in front, each with a white foam crest; the edges fade
  function waves(ctx, t, still) {
    const L = layer(ctx, 3); const W0 = 24, W1 = 232;
    [[112, '#2D6FC4', '#123B7A', 0], [146, '#3F8EE6', '#17508F', 1.3], [180, '#62B4FF', '#2470C2', 2.6]].forEach(([y, c0, c1, ph]) => {
      const off = still ? 0 : t * TAU / LOOP * 2, wave = (x) => y + Math.sin(x / 30 + ph + off) * 9;
      const g = L.createLinearGradient(0, y - 12, 0, 214); g.addColorStop(0, c0); g.addColorStop(1, c1);
      L.fillStyle = g; L.beginPath(); L.moveTo(W0, 214); for (let x = W0; x <= W1; x += 4) L.lineTo(x, wave(x)); L.lineTo(W1, 214); L.closePath(); L.fill();
      L.save(); L.shadowColor = 'rgba(255,255,255,.8)'; L.shadowBlur = 5 * L.__k; L.strokeStyle = 'rgba(240,250,255,.95)'; L.lineWidth = 4.5; L.lineCap = 'round';
      L.beginPath(); for (let x = W0; x <= W1; x += 4) x === W0 ? L.moveTo(x, wave(x)) : L.lineTo(x, wave(x)); L.stroke(); L.restore();
    });
    // round off the bottom and fade both ends
    L.globalCompositeOperation = 'destination-in';
    const m = L.createLinearGradient(W0, 0, W1, 0); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(.18, '#000'); m.addColorStop(.82, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)');
    L.fillStyle = m; L.fillRect(0, 0, 256, 256);
    const v = L.createLinearGradient(0, 150, 0, 216); v.addColorStop(0, '#000'); v.addColorStop(1, 'rgba(0,0,0,0)');
    L.fillStyle = v; L.fillRect(0, 0, 256, 256); L.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(L.canvas, 0, 0); ctx.restore();
  }
  // heavy, wet snow: a chunky, half-melted crystal (thick arms, a wet blue-grey cast toward the bottom), dripping
  function wetSnow(ctx) {
    const L = layer(ctx, 3);
    L.filter = `blur(${(3 * L.__k).toFixed(1)}px)`; flake(L, 128, 118, 1, 176, .1, 0); L.filter = 'none';   // the swollen, soft body
    flake(L, 128, 118, 1, 166, .1, 0);
    L.globalCompositeOperation = 'source-atop';
    const g = L.createLinearGradient(0, 40, 0, 200); g.addColorStop(0, 'rgba(160,190,230,0)'); g.addColorStop(1, 'rgba(120,160,215,.55)');
    L.fillStyle = g; L.fillRect(0, 0, 256, 256); L.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(L.canvas, 0, 0); ctx.restore();
    drop(ctx, 100, 202, 1, 24, 8); drop(ctx, 158, 210, 1, 28, 9);
  }
  // the Snow Type scenes: one branch, three kinds of snow on it. Heavy & wet: the branch sags under thick, glossy,
  // blue-grey clumps that drip, and wet clumps drop off. Standard: an even white layer, crystals falling. Light &
  // fluffy: tall, airy powder, lacy flakes drifting down, a few sparkles.
  function snowBranch(ctx, kind) {
    const sag = kind === 'heavy' ? 26 : kind === 'standard' ? 8 : 2;
    const at = (u) => [24 + u * 208, 104 + u * -12 + Math.sin(u * Math.PI) * sag];   // the branch's center line
    const thick = (u) => 13 - u * 8;
    // twigs (behind), then the branch: bark lit from above
    const bark = (g, y0, y1) => { const b = g.createLinearGradient(0, y0, 0, y1); b.addColorStop(0, '#9A6E4A'); b.addColorStop(.5, '#6B4A30'); b.addColorStop(1, '#3E2A1B'); return b; };
    ctx.save(); ctx.lineCap = 'round';
    for (const [u, dx, dy, w] of [[.42, 18, 40, 5], [.7, -6, 34, 4], [.25, 26, -18, 4]]) {
      const [x, y] = at(u); ctx.strokeStyle = bark(ctx, y - 10, y + 40); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + dx * .4, y + dy * .6, x + dx, y + dy); ctx.stroke();
    }
    ctx.fillStyle = bark(ctx, 80, 150); ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40, [x, y] = at(u); i ? ctx.lineTo(x, y - thick(u) / 2) : ctx.moveTo(x, y - thick(u) / 2); }
    for (let i = 40; i >= 0; i--) { const u = i / 40, [x, y] = at(u); ctx.lineTo(x, y + thick(u) / 2); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,220,180,.25)'; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const u = i / 40, [x, y] = at(u); i ? ctx.lineTo(x, y - thick(u) / 2 + 2) : ctx.moveTo(x, y - thick(u) / 2 + 2); } ctx.stroke();
    ctx.restore();
    // the snow on top: one continuous drift along the branch (its own lumpy profile per kind), lit from above
    const L = layer(ctx, 3), N = 60;
    const P = kind === 'heavy' ? { H: 20, amp: 9, n: 5, over: 7, blur: 1.2 } : kind === 'standard' ? { H: 11, amp: 2.5, n: 7, over: 3, blur: 1 } : { H: 25, amp: 11, n: 3, over: 3, blur: 2.2 };
    const ends = (u) => Math.min(1, u / .2, (1 - u) / .14) ** .8;
    const hgt = (u) => (P.H + P.amp * Math.abs(Math.sin(u * Math.PI * P.n + .6))) * ends(u);
    const top = (u) => { const [x, y] = at(u); return [x, y - thick(u) / 2]; };
    const yMin = Math.min(...Array.from({ length: N + 1 }, (_, i) => top(i / N)[1] - hgt(i / N)));
    const g = L.createLinearGradient(0, yMin, 0, yMin + P.H * 2 + 20);
    const tint = kind === 'heavy' ? ['#F6F9FD', '#CDD9EA', '#93A7C4'] : kind === 'standard' ? ['#FFFFFF', '#E8EFF8', '#B4C4DA'] : ['#FFFFFF', '#F4F8FD', '#D0DCEC'];
    g.addColorStop(0, tint[0]); g.addColorStop(.6, tint[1]); g.addColorStop(1, tint[2]);
    L.filter = `blur(${(P.blur * L.__k).toFixed(1)}px)`; L.fillStyle = g; L.beginPath();
    for (let i = 0; i <= N; i++) { const u = i / N, [x, y] = top(u); i ? L.lineTo(x, y - hgt(u)) : L.moveTo(x, y - hgt(u)); }
    for (let i = N; i >= 0; i--) { const u = i / N, [x, y] = top(u); L.lineTo(x, y + P.over * ends(u)); }
    L.closePath(); L.fill();
    if (kind === 'heavy') { L.fillStyle = tint[1]; for (const u of [.3, .64]) { const [x, y] = at(u); L.beginPath(); L.ellipse(x, y + thick(u) / 2 + 2, 13, 10, 0, 0, TAU); L.fill(); } }   // wet clumps sagging under the branch
    L.filter = 'none';
    // a highlight along the drift's top: glossy on wet snow, soft on the rest
    L.globalCompositeOperation = 'source-atop'; L.strokeStyle = kind === 'heavy' ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.55)'; L.lineWidth = kind === 'heavy' ? 3 : 4;
    L.beginPath(); for (let i = 3; i <= N - 3; i++) { const u = i / N, [x, y] = top(u); i > 3 ? L.lineTo(x, y - hgt(u) + 4) : L.moveTo(x, y - hgt(u) + 4); } L.stroke();
    L.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(L.canvas, 0, 0); ctx.restore();
    // what falls
    if (kind === 'heavy') {
      for (const [u, len] of [[.24, 22], [.5, 26], [.76, 20]]) { const [x, y] = at(u); drop(ctx, x + 4, y + thick(u) / 2 + 22, 1, len, 7.5); }
      for (const [x, y, r] of [[70, 196, 11], [132, 214, 13], [186, 190, 9]]) {
        const g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(.6, '#D6E1EF'); g.addColorStop(1, '#93A8C6');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      }
    } else if (kind === 'standard') {
      for (const [x, y, d, r, v] of [[64, 176, 30, .3, 0], [134, 206, 34, 1.1, 2], [198, 168, 26, .7, 0], [104, 232, 22, .2, 2]]) flake(ctx, x, y, 1, d, r, v);
    } else {
      for (const [x, y, d, r] of [[60, 178, 40, .2], [140, 204, 46, .9], [204, 170, 34, .5]]) flake(ctx, x, y, .92, d, r, 1);
      for (const [x, y, s] of [[34, 60, .8], [226, 54, .7], [222, 226, .7], [96, 232, .6]]) star(ctx, x, y, s, 0, 0);
    }
  }
  // one big snow crystal with a soft glow (standard), or a lacier, airier one with sparkles (light & fluffy)
  function bigCrystal(ctx, v, a, sparkle) {
    ctx.save();
    const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 110); g.addColorStop(0, `rgba(200,225,255,${sparkle ? .32 : .22})`); g.addColorStop(1, 'rgba(200,225,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(128, 128, 110, 0, TAU); ctx.fill();
    flake(ctx, 128, 128, a, sparkle ? 196 : 168, sparkle ? .26 : 0, v);
    if (sparkle) for (const [x, y, s] of [[58, 70, .9], [204, 84, .7], [196, 196, .8], [64, 186, .6]]) star(ctx, x, y, s, 0, 0);
    ctx.restore();
  }
  const ICONS = {
    'clear-day': (ctx, t) => sun(ctx, 128, 128, 46, t),
    'clear-night': (ctx, t) => { moon(ctx, 122, 130, 54, PHASE); star(ctx, 204, 64, 1.2, t, 0); star(ctx, 212, 176, .9, t, 2); star(ctx, 54, 52, .8, t, 4); star(ctx, 60, 196, .6, t, 5); },
    'mostly-sunny': (ctx, t) => { sun(ctx, 148, 102, 44, t); cloud(ctx, 86, 176, 0.78, 'day', t); },
    'mostly-clear-night': (ctx, t) => { moon(ctx, 148, 100, 46, PHASE); star(ctx, 52, 62, 1, t, 0); star(ctx, 222, 56, .8, t, 2); cloud(ctx, 86, 176, 0.78, 'night', t); },
    'partly-cloudy-day': (ctx, t) => { sun(ctx, 168, 84, 40, t); cloud(ctx, 108, 152, 1.06, 'day', t); },
    'partly-cloudy-night': (ctx, t) => { moon(ctx, 166, 86, 36, PHASE); star(ctx, 62, 52, .9, t, 1); star(ctx, 226, 150, .7, t, 3); cloud(ctx, 108, 152, 1.06, 'night', t); },
    'mostly-cloudy-day': (ctx, t) => { sun(ctx, 150, 82, 34, t); cloud(ctx, 166, 112, .86, 'back', t, .7, true); cloud(ctx, 100, 152, 1.04, 'day', t); },
    'mostly-cloudy-night': (ctx, t) => { moon(ctx, 150, 80, 32, PHASE); star(ctx, 56, 60, .8, t, 2); star(ctx, 222, 64, .7, t, 4); cloud(ctx, 166, 112, .86, 'night', t, .7, true); cloud(ctx, 100, 152, 1.04, 'night', t); },
    'cloudy': (ctx, t) => { cloud(ctx, 164, 92, 0.80, 'back', t, .7, true); cloud(ctx, 106, 152, 1.10, 'day', t); },
    'fog': (ctx, t) => { cloud(ctx, 128, 88, 1.06, 'back', t); fogBands(ctx, t, [[34, 162, 188], [18, 190, 172], [58, 218, 176]], '232,238,246'); },
    'smoke': (ctx, t) => { sun(ctx, 172, 76, 30, t, 'smoke'); ctx.save(); ctx.filter = `blur(${(1.2 * ctx.__k).toFixed(1)}px)`; cloud(ctx, 114, 112, 1.07, 'smoke', t); ctx.restore(); fogBands(ctx, t, [[34, 176, 184], [18, 202, 168], [58, 228, 168]], '212,186,150'); },
    'windy': (ctx, t, n, seed, still) => windStreaks(ctx, t, still),
    'tropical-system': (ctx, t) => cyclone(ctx, t),
    // ---- hazard & snow-type art (for the Impact and Snow Type graphics; same light, glow and finish as the icons)
    'hazard-travel': (ctx) => car(ctx),
    'hazard-flood': (ctx, t, n, seed, still) => waves(ctx, t, still),
    'snow-type-heavy': (ctx) => snowBranch(ctx, 'heavy'),
    'snow-type-standard': (ctx) => snowBranch(ctx, 'standard'),
    'snow-type-fluffy': (ctx) => snowBranch(ctx, 'fluffy'),
  };
  for (const [k, kind, tone, th] of [['showers', 'showers', 'day'], ['rain', 'rain', 'grey'], ['tstorms', null, 'storm', 1], ['tstorms-rain', 'tsrain', 'storm', 1],
    ['flurries', 'flurries', 'day'], ['snow', 'snow', 'day'], ['wintry-mix', 'mix', 'grey'], ['sleet', 'sleet', 'grey']]) {
    ICONS[k + '-day'] = precipIcon(kind, tone, true, th);
    ICONS[k + '-night'] = precipIcon(kind, tone, true, th);
  }
  for (const [k, kind, tone, th] of [['showers', 'showers', 'grey'], ['rain', 'rain', 'grey'], ['heavy-rain', 'heavy', 'grey'], ['tstorms', null, 'storm', 1], ['tstorms-rain', 'tsrain', 'storm', 1],
    ['flurries', 'flurries', 'grey'], ['snow', 'snow', 'grey'], ['heavy-snow', 'hsnow', 'grey'], ['wintry-mix', 'mix', 'grey'], ['freezing-rain', 'frz', 'grey'], ['sleet', 'sleet', 'grey'], ['blizzard', 'bliz', 'grey']])
    ICONS[k] = precipIcon(kind, tone, false, th), ICONS['night-' + k] = precipIcon(kind, tone, false, th);   // (night-: the same icon, under night-shaded cloud)
  // any-time icons at night: the same art with the night cloud shading (no moon, no stars), so a rainy night still reads as night
  ICONS['night-cloudy'] = (ctx, t) => { cloud(ctx, 164, 92, 0.80, 'nightGrey', t, .7, true); cloud(ctx, 106, 152, 1.10, 'night', t); };
  ICONS['night-fog'] = (ctx, t) => { cloud(ctx, 128, 88, 1.06, 'night', t); fogBands(ctx, t, [[34, 162, 188], [18, 190, 172], [58, 218, 176]], '196,206,228'); };

  // the moon's phase (0 new, .25 first quarter, .5 full, .75 last quarter) on a date
  const moonPhase = (d) => { const p = ((+d - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1; return p < 0 ? p + 1 : p; };
  let PHASE = .2;
  // ---------------------------------------------------------------- fitting each icon to its square
  // Every icon is measured once (its still frame, plus frames across the loop for anything that moves) and then
  // scaled and centered so its solid shape fills about 84% of the square, while its faintest glow, in every frame,
  // still fades out a few pixels inside the edge. Icons in one family (the cloud-and-sky precipitation set, and the
  // cloud-only precipitation set) share one scale, so their clouds are the same size side by side.
  const FAMILY = (n) => ICONS[n] && /^(showers|rain|tstorms|tstorms-rain|flurries|snow|wintry-mix|sleet)-(day|night)$/.test(n) ? 'sky'
    : /^(night-)?(showers|rain|heavy-rain|tstorms|tstorms-rain|flurries|snow|heavy-snow|wintry-mix|freezing-rain|sleet|blizzard)$/.test(n) ? 'any' : /^night-(cloudy|fog)$/.test(n) ? n.slice(6) : n;
  const TARGET = .84, TALL = .95, MARGIN = 3, MAXS = 1.15, fits = new Map(), boxes = new Map();
  function measure(name) {
    if (boxes.has(name)) return boxes.get(name);
    const P = 128, S = 256 + P * 2, c = document.createElement('canvas'); c.width = c.height = S;
    const g = c.getContext('2d', { willReadFrequently: true }), saved = PHASE; PHASE = .5;
    const box = (thr, d, b) => { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (d[(y * S + x) * 4 + 3] > thr) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); } };
    const solid = [1e9, 1e9, -1e9, -1e9], glow = [1e9, 1e9, -1e9, -1e9];
    // the still frame, frames across the loop, and the peak of a lightning strike (for seed 3)
    const times = [0, ...Array.from({ length: 16 }, (_, i) => i * LOOP / 16 + .03), wrap(-3 * 1.37, LOOP / 2) + .005];
    for (let f = 0; f < times.length; f++) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, S, S); g.translate(P, P); g.__k = 1;
      NOSTARS = !f; ICONS[name](g, times[f], /night/.test(name), 3, !f); NOSTARS = false;
      const d = g.getImageData(0, 0, S, S).data;
      if (!f) box(128, d, solid);   // (what reads as solid: at least half opaque)
      box(3, d, glow);
    }
    PHASE = saved;
    const out = { solid: solid.map(v => v - P), glow: glow.map(v => v - P) }; boxes.set(name, out); return out;
  }
  function fit(name) {
    if (fits.has(name)) return fits.get(name);
    const fam = FAMILY(name), members = Object.keys(ICONS).filter(n => FAMILY(n) === fam);
    const room = 256 - 2 * MARGIN;
    let s = MAXS;
    for (const n of members) {
      const { solid: b, glow: q } = measure(n), mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2, half = 128 - MARGIN;
      // the solid shape about 84% of the square across (up to 95% tall, for the icons with a lot falling below), and
      // small enough that, centered exactly, its glow still fades out inside every edge
      s = Math.min(s, TARGET * 256 / (b[2] - b[0]), TALL * 256 / (b[3] - b[1]),
        half / (mx - q[0]), half / (q[2] - mx), half / (my - q[1]), half / (q[3] - my));
    }
    // center the solid shape exactly (never slid sideways to make room for a glow)
    for (const n of members) {
      const { solid: b } = measure(n);
      fits.set(n, [128 - (b[0] + b[2]) / 2 * s, 128 - (b[1] + b[3]) / 2 * s, s]);
    }
    return fits.get(name);
  }
  function draw(ctx, size, name, t, opt = {}) {
    PHASE = opt.phase ?? moonPhase(opt.date ? new Date(opt.date) : new Date());
    const f = ICONS[name]; if (!f) return;
    const k = size / 256 * (opt.dpr || 1), [tx, ty, s] = opt.fit === false ? [0, 0, 1] : fit(name);
    ctx.save(); ctx.scale(k, k); ctx.translate(tx, ty); ctx.scale(s, s); ctx.__k = k * s;
    f(ctx, t, /night/.test(name), opt.seed ?? 3, !!opt.still);
    ctx.restore();
  }
  function mount(canvas, name, opt = {}) {
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const frame = (now) => {
      const dpr = Math.min(2, window.devicePixelRatio || 1), W = canvas.clientWidth;
      if (canvas.width !== Math.round(W * dpr)) canvas.width = canvas.height = Math.round(W * dpr);
      const ctx = canvas.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      draw(ctx, W, name, reduce ? 6 : now / 1000, { dpr, still: reduce, seed: opt.seed, phase: opt.phase, date: opt.date });
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return { stop: () => cancelAnimationFrame(raf) };
  }
  window.BWIcons = { _puffs: (p) => { PUFFS.splice(0, PUFFS.length, ...p); cache.clear(); }, _nostars: (v) => { NOSTARS = v; }, _layout: () => LAYOUT, _debug: (v) => { DEBUG = v; }, _vshift: (o) => { Object.assign(VSHIFT, o); fits.clear(); boxes.clear(); }, _shift: (o, b = {}) => { Object.assign(KSHIFT, o); Object.assign(BSHIFT, b); fits.clear(); boxes.clear(); }, draw, mount, moonPhase, fit, measure, LOOP, names: Object.keys(ICONS) };
})();
