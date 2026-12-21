/* BOŽIĆNO IZDANJE USLUGA: blagdanska pozadina sekcije "Usluge i cijene" (#usluge).
   Učitava se samo kad je na <html> klasa "bozic" (15. 12. do 6. 1. ili ?bozic=1, vidi loader u index.html).
   Pozadina (nebo, svjetla, sajam, grančice) se crta jednom na canvas, snijeg pada na drugom canvasu
   i staje kad sekcija nije na ekranu ili uz smanjeno kretanje. */
(function () {
  var sec = document.getElementById('usluge');
  if (!sec || !document.documentElement.classList.contains('bozic')) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var wrap = document.createElement('div');
  wrap.className = 'usl-xmas'; wrap.setAttribute('aria-hidden', 'true');
  var bgc = document.createElement('canvas'), snc = document.createElement('canvas');
  wrap.appendChild(bgc); wrap.appendChild(snc);
  /* ilustrirani vijenci (AI ilustracija, prozirna pozadina) u gornjem desnom i donjem lijevom kutu */
  ['gd', 'dl'].forEach(function (k) {
    var im = new Image(); im.className = 'usl-vij usl-vij-' + k; im.alt = ''; im.decoding = 'async';
    im.src = '/assets/bozic/vijenac.webp?v=1'; im.srcset = '/assets/bozic/vijenac-m.webp?v=1 560w, /assets/bozic/vijenac.webp?v=1 1100w';
    im.sizes = '(max-width: 800px) 70vw, 46vw';
    wrap.appendChild(im);
  });
  sec.insertBefore(wrap, sec.firstChild);
  var bx = bgc.getContext('2d'), sx = snc.getContext('2d');
  if (!bx || !sx) return;

  var W = 0, H = 0, dpr = 1;
  /* stalni "slučajni" brojevi da pozadina izgleda isto pri svakoj promjeni veličine */
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  function glow(c, x, y, r, col, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + col + ',' + a + ')');
    g.addColorStop(.55, 'rgba(' + col + ',' + a * .45 + ')');
    g.addColorStop(1, 'rgba(' + col + ',0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill();
  }

  /* blagdanski sajam u daljini: dva reda kućica s toplim prozorima i lampice između njih */
  function red(c, base, vel, alfa, seed, lampice) {
    var R = rnd(seed), x = -20 - R() * 40, kuce = [];
    while (x < W + 40) {
      var w = vel * (.7 + R() * .6), h = w * (.5 + R() * .3);
      kuce.push({ x: x, w: w, h: h });
      x += w + vel * (.15 + R() * .5);
    }
    kuce.forEach(function (k) {
      var top = base - k.h, krov = k.w * .38;
      c.fillStyle = 'rgba(58,22,72,' + alfa + ')';
      c.fillRect(k.x, top, k.w, H - top);
      c.beginPath(); c.moveTo(k.x - 5, top + 2); c.lineTo(k.x + k.w / 2, top - krov); c.lineTo(k.x + k.w + 5, top + 2); c.closePath();
      c.fillStyle = 'rgba(58,22,72,' + alfa + ')'; c.fill();
      c.strokeStyle = 'rgba(255,255,255,' + alfa * .8 + ')'; c.lineWidth = vel * .06; c.stroke(); /* snijeg na krovu */
      var pw = k.w * .46, ph = k.h * .38, px = k.x + (k.w - pw) / 2, py = top + k.h * .3;
      glow(c, px + pw / 2, py + ph / 2, pw * 1.6, '255,170,80', .5 * alfa);
      c.fillStyle = 'rgba(255,214,140,' + (.55 + alfa * .4) + ')'; c.fillRect(px, py, pw, ph);
    });
    if (!lampice) return;
    for (var i = 0; i < kuce.length - 1; i++) {
      var a = kuce[i], b = kuce[i + 1];
      var x1 = a.x + a.w / 2, y1 = base - a.h - a.w * .38, x2 = b.x + b.w / 2, y2 = base - b.h - b.w * .38;
      for (var t = 0; t <= 1.001; t += .1) {
        var lx = x1 + (x2 - x1) * t, ly = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * vel * .3;
        var col = ['255,214,120', '255,120,150', '140,230,255'][Math.round(t * 10) % 3];
        glow(c, lx, ly, vel * .09, col, .95);
      }
    }
  }
  function sajam(c, mob) {
    var v = mob ? 34 : 56;
    c.save();
    try { c.filter = 'blur(1.5px)'; } catch (e) {}
    red(c, H * (mob ? .86 : .82), v * .7, .35, 9, false);
    try { c.filter = 'blur(.6px)'; } catch (e) {}
    red(c, H * (mob ? .93 : .91), v, .6, 7, true);
    try { c.filter = 'none'; } catch (e) {}
    c.restore();
  }

  function slikaj() {
    var r = sec.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = Math.round(r.width); H = Math.round(r.height);
    [bgc, snc].forEach(function (cv) { cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; });
    bx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var mob = W <= 800, R = rnd(11);

    /* nebo: plavo gore, toplo ružičasto-crveno dolje */
    var g = bx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0b3d75'); g.addColorStop(.38, '#1580b8'); g.addColorStop(.62, '#7a4f9e'); g.addColorStop(.82, '#f0456b'); g.addColorStop(1, '#ff7a59');
    bx.fillStyle = g; bx.fillRect(0, 0, W, H);
    var g2 = bx.createRadialGradient(W * .2, H * .25, 0, W * .2, H * .25, W * .55);
    g2.addColorStop(0, 'rgba(90,220,255,.45)'); g2.addColorStop(1, 'rgba(90,220,255,0)');
    bx.fillStyle = g2; bx.fillRect(0, 0, W, H);

    /* bokeh svjetla */
    var nB = mob ? 45 : 90;
    for (var i = 0; i < nB; i++) {
      var y = H * (.35 + Math.pow(R(), .7) * .65), x = R() * W, rr = (mob ? 10 : 16) + R() * (mob ? 40 : 70);
      var col = y > H * .65 ? (R() < .6 ? '255,170,120' : '255,90,140') : (R() < .5 ? '120,220,255' : '255,200,140');
      glow(bx, x, y, rr, col, .18 + R() * .3);
    }
    sajam(bx, mob);
    for (var k = 0; k < (mob ? 22 : 40); k++) glow(bx, R() * W, H * (.62 + R() * .36), (mob ? 14 : 22) + R() * (mob ? 30 : 50), R() < .5 ? '255,180,110' : '255,90,150', .25 + R() * .3);
    /* mala svjetla u daljini */
    for (var j = 0; j < (mob ? 60 : 140); j++) glow(bx, R() * W, H * (.55 + R() * .3), 2 + R() * 4, '255,230,170', .8);

    /* lagano zatamnjenje iza naslova da se tekst čita */
    if (!mob) {
      var g3 = bx.createRadialGradient(W * .16, H * .45, 0, W * .16, H * .45, W * .3);
      g3.addColorStop(0, 'rgba(6,30,70,.42)'); g3.addColorStop(1, 'rgba(6,30,70,0)');
      bx.fillStyle = g3; bx.fillRect(0, 0, W, H);
    }
    pahulje();
  }

  /* snijeg */
  var P = [];
  function pahulje() {
    var n = W <= 800 ? 50 : 110, R = rnd(3); P = [];
    for (var i = 0; i < n; i++) P.push({ x: R() * W, y: R() * H, r: .8 + R() * 2.6, v: .25 + R() * .7, f: R() * 6.28, z: R() });
    crtajSnijeg(0);
  }
  function crtajSnijeg(dt) {
    sx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sx.clearRect(0, 0, W, H);
    sx.fillStyle = 'rgba(255,255,255,.85)';
    P.forEach(function (p) {
      p.y += p.v * dt * .06 * (.6 + p.z); p.f += dt * .0012;
      if (p.y > H + 6) { p.y = -6; p.x = Math.random() * W; }
      var x = p.x + Math.sin(p.f) * 14 * p.z;
      sx.globalAlpha = .35 + p.z * .6;
      sx.beginPath(); sx.arc(x, p.y, p.r, 0, 6.2832); sx.fill();
    });
    sx.globalAlpha = 1;
  }

  var vis = false, last = 0, raf = 0;
  function tick(t) {
    raf = 0; if (!vis) return;
    var dt = last ? Math.min(t - last, 50) : 16; last = t;
    crtajSnijeg(dt);
    raf = requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window && !reduce) {
    new IntersectionObserver(function (e) {
      vis = e[0].isIntersecting; last = 0;
      if (vis && !raf) raf = requestAnimationFrame(tick);
    }).observe(sec);
  }
  var rt = 0, lw = 0;
  addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (Math.abs(innerWidth - lw) > 2 || Math.abs(sec.offsetHeight - H) > 60) { lw = innerWidth; slikaj(); } }, 200);
  });
  lw = innerWidth; slikaj();
})();

/* SOBOVI I BOŽIĆNI DAR: za blagdane se 4 paketa zovu po sobovima Djeda Mraza (pravi naziv ostaje ispod),
   a na kartice ide traka s božićnim darom. Sve se vraća samo od sebe kad završi sezona. */
(function () {
  if (!document.documentElement.classList.contains('bozic')) return;
  var DAR = 'Dar: 2 mjeseca Start paketa gratis';
  var SOBOVI = { '/premium-web-stranice/#landing': 'Komet', '/paketi-za-firme/#vidljivost': 'Munja', '/paketi-za-firme/#premium-brend': 'Grom', '/paketi-za-firme/#web-shop-pro': 'Rudolf' };
  Object.keys(SOBOVI).forEach(function (href) {
    var k = document.querySelector('#uslTrack .uk[data-href="' + href + '"]'); if (!k) return;
    var a = k.querySelector('h3 a'); if (!a) return;
    var pravo = a.textContent;
    a.textContent = SOBOVI[href];
    var s = document.createElement('small'); s.className = 'uk-pravo lbl'; s.textContent = pravo;
    a.parentNode.insertAdjacentElement('afterend', s);
    var d = document.createElement('p'); d.className = 'uk-dar lbl'; d.textContent = DAR;
    k.querySelector('.uk-c').insertAdjacentElement('afterend', d);
    k.setAttribute('aria-label', k.getAttribute('aria-label').replace(pravo, SOBOVI[href] + ' (' + pravo + ')'));
  });
})();
