// Bingo Djed Mraz: blagdanski easter egg na naslovnoj.
// Bingo (3D render) u kostimu Djeda Mraza stoji dolje lijevo s iskopčanim kabelom lampica. Klik ga ukopča i rubovi
// stranice zasvijetle (lampice + par kuglica). Uključenost se pamti samo za ovaj posjet (sessionStorage).
// Skriptu učitava kratki odsječak u index.html i to samo od 15. 12. do 6. 1. (po zagrebačkom vremenu)
// ili uz ?bozic=1 za pregled. Sve što se crta preko stranice ima pointer-events: none, osim samog Binga.
(() => {
  if (window.__bingoBozic) return;
  window.__bingoBozic = true;

  const KLJUC = 'tmb-lampice';
  const BOJE = ['#ff4b4b', '#ffc83d', '#3faf7f', '#ffffff'];
  const mirno = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sesija = {
    get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch {} },
  };
  const naVi = () => document.documentElement.dataset.oblik === 'vi';
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (ime, atr = {}) => {
    const n = document.createElementNS(NS, ime);
    for (const k in atr) n.setAttribute(k, atr[k]);
    return n;
  };

  const css = `
.bb-lik { position: fixed; z-index: 64; left: var(--gx, 16px); bottom: calc(max(12px, env(safe-area-inset-bottom, 0px)) + var(--bb-dolje, 0px)); display: flex; flex-direction: column; align-items: flex-start; gap: 4px; pointer-events: none; }
.bb-lik > * { pointer-events: auto; }
.bb-oblak { position: relative; display: flex; align-items: center; background: #000; color: #fff; font: 500 14px/1.25 var(--body, system-ui, sans-serif); margin-left: 34px; max-width: 220px; opacity: 0; transform: translateY(8px) scale(.9); transform-origin: 20% 100%; transition: opacity .35s, transform .45s cubic-bezier(.3,1.6,.5,1); }
.bb-oblak.vidljiv { opacity: 1; transform: none; }
.bb-oblak[hidden] { display: none; }
.bb-oblak::after { content: ""; position: absolute; left: 26px; bottom: -8px; border: 8px solid transparent; border-bottom: 0; border-top-color: #000; }
.bb-oblak button { background: none; border: 0; color: inherit; font: inherit; cursor: pointer; text-align: left; }
.bb-oblak .bb-tekst { padding: 9px 4px 9px 12px; }
.bb-oblak .bb-makni { padding: 9px 10px 9px 6px; color: #8a8a8a; font-size: 18px; line-height: 1; }
.bb-oblak .bb-makni:hover { color: #fff; }
.bb-gumb { width: 118px; height: 114px; border: 0; padding: 0; background: none; cursor: pointer; -webkit-tap-highlight-color: transparent; filter: drop-shadow(0 6px 10px rgba(0,0,0,.22)); transition: transform .3s cubic-bezier(.3,1.6,.5,1); }
.bb-gumb:hover { transform: translateY(-3px); }
.bb-gumb svg { width: 100%; height: 100%; display: block; overflow: visible; }
@media (max-width: 600px) { .bb-gumb { width: 92px; height: 89px; } .bb-oblak { font-size: 13px; max-width: calc(50vw - 36px); margin-left: 18px; } .bb-oblak::after { left: 20px; } }
.bb-lik .bb-ruka { transform-box: view-box; transform-origin: 1160px 650px; animation: bb-mase 2.6s ease-in-out infinite; }
.bb-lik.upaljeno .bb-ruka { animation: none; }
@keyframes bb-mase { 0%, 40%, 100% { transform: rotate(0deg); } 10%, 30% { transform: rotate(-14deg); } 20% { transform: rotate(4deg); } }
.bb-lik .bb-on { opacity: 0; }
.bb-lik.upaljeno .bb-on { opacity: 1; }
.bb-lik.upaljeno .bb-off { opacity: 0; }
.bb-lik .bb-zarulja { transition: fill .3s; }
.bb-lik .bb-sjaj { opacity: 0; transition: opacity .3s; }
.bb-lik.upaljeno .bb-sjaj { opacity: 1; }
.bb-lik.upaljeno .bb-iskra { animation: bb-iskra .6s ease-out 1 forwards; }
@keyframes bb-iskra { 0% { opacity: 1; transform: scale(.4); } 100% { opacity: 0; transform: scale(1.3); } }
.bb-iskra { opacity: 0; transform-box: fill-box; transform-origin: center; }

.bb-lampice { position: fixed; inset: 0; z-index: 39; pointer-events: none; overflow: hidden; opacity: 0; transition: opacity .4s; contain: strict; }
.bb-lampice.upaljeno { opacity: 1; }
.bb-lampice * { pointer-events: none; }
.bb-lampice::after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 70px rgba(255, 196, 92, .32), inset 0 0 18px rgba(255, 196, 92, .28); opacity: 0; transition: opacity 1.2s .5s; }
.bb-lampice.upaljeno::after { opacity: 1; }
.bb-lampice svg { position: absolute; overflow: visible; }
.bb-lampice .bb-gore { left: 0; top: env(safe-area-inset-top, 0px); width: 100%; height: 130px; }
.bb-lampice .bb-lijevo { left: 0; top: env(safe-area-inset-top, 0px); width: 30px; }
.bb-lampice .bb-desno { right: 0; top: env(safe-area-inset-top, 0px); width: 30px; }
.bb-lampice .bb-b { opacity: .35; transition: opacity .25s var(--d, 0s); }
.bb-lampice .bb-b .bb-g { opacity: 0; transition: opacity .25s var(--d, 0s); }
.bb-lampice.upaljeno .bb-b { opacity: 1; }
.bb-lampice.upaljeno .bb-b .bb-g { opacity: 1; }
.bb-lampice.trepere .bb-t1 { animation: bb-trep 2.2s ease-in-out infinite; }
.bb-lampice.trepere .bb-t2 { animation: bb-trep 2.2s ease-in-out .55s infinite; }
.bb-lampice.trepere .bb-t3 { animation: bb-trep 2.2s ease-in-out 1.1s infinite; }
.bb-lampice.trepere .bb-t0 { animation: bb-trep 2.2s ease-in-out 1.65s infinite; }
@keyframes bb-trep { 0%, 100% { opacity: 1; } 50% { opacity: .45; } }
.bb-lampice .bb-kugla { transform-box: view-box; animation: bb-njihaj 3.4s ease-in-out infinite; }
@keyframes bb-njihaj { 0%, 100% { transform: rotate(5deg); } 50% { transform: rotate(-5deg); } }
.bb-jelka { position: absolute; bottom: env(safe-area-inset-bottom, 0px); transform-origin: 50% 100%; transform: scale(.6); opacity: 0; transition: transform .6s cubic-bezier(.3,1.6,.5,1) 1.2s, opacity .3s 1.2s; filter: drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 1.5px #fff); }
.bb-lampice.upaljeno .bb-jelka { transform: none; opacity: 1; }
.bb-jelka svg { width: 100%; height: 100%; display: block; overflow: visible; }
.bb-lampice.trepere .bb-jelka .bb-t0, .bb-lampice.trepere .bb-jelka .bb-t2 { animation: bb-trep 1.6s ease-in-out infinite; }
.bb-lampice.trepere .bb-jelka .bb-t1, .bb-lampice.trepere .bb-jelka .bb-t3 { animation: bb-trep 1.6s ease-in-out .8s infinite; }
.bb-scena { position: fixed; inset: 0; z-index: 38; pointer-events: none; overflow: hidden; contain: strict; }
.bb-scena * { pointer-events: none; }
.bb-scena canvas { position: absolute; left: 0; top: 0; }
.bb-viri { position: absolute; width: 130px; height: 162px; transition: transform .8s cubic-bezier(.3,1.35,.5,1); filter: drop-shadow(0 6px 10px rgba(0,0,0,.25)); }
.bb-viri svg { width: 100%; height: 100%; display: block; overflow: visible; }
.bb-viri-l { left: 0; transform-origin: 0 100%; transform: translateX(-115%) rotate(28deg); }
.bb-viri-l.van { transform: translateX(-30%) rotate(24deg); }
.bb-viri-d { right: 0; transform-origin: 100% 100%; transform: translateX(115%) rotate(-28deg); }
.bb-viri-d.van { transform: translateX(30%) rotate(-24deg); }
.bb-viri-d svg { transform: scaleX(-1); }
.bb-viri .bb-ruka { transform-box: view-box; transform-origin: 1160px 650px; animation: bb-mase-brzo 1.1s ease-in-out infinite; }
@keyframes bb-mase-brzo { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-20deg); } 75% { transform: rotate(4deg); } }
.bb-viri .bb-nos-sjaj { animation: bb-trep 1s ease-in-out infinite; }
@media (max-width: 600px) { .bb-viri { width: 100px; height: 125px; } }
@media (prefers-reduced-motion: reduce) {
  .bb-lik .bb-ruka, .bb-lampice.trepere [class*="bb-t"], .bb-lampice .bb-kugla, .bb-lik.upaljeno .bb-iskra { animation: none !important; }
  .bb-jelka { transition: none; }
  .bb-lampice .bb-b, .bb-lampice .bb-b .bb-g { transition: none; }
}
`;

  /* ---------- lik: Bingo kao Djed Mraz (3D render), utikač i utičnica ---------- */
  // Likovi su slike (tijelo + ruka posebno, da ruka maše). Mjere su u pikselima slike (visina 400).
  const SLIKE = '/assets/bingo-ai/bozic/';
  const LIKOVI = {
    mraz: { w: 365, h: 400, os: [273.5, 225.3], saka: [61, 316], antena: [203, 9] },
    rudolf: { w: 293, h: 400, os: [219.5, 233.5], saka: [40, 330], antena: [126, 30] },
  };
  // smješta lik u okvir (u koordinatama viewBoxa), poravnato dolje desno
  const smjesti = (kostim, o) => {
    const L = LIKOVI[kostim], k = Math.min(o.w / L.w, o.h / L.h);
    const x = o.x + o.w - L.w * k, y = o.y + o.h - L.h * k;
    return { L, k, x, y, t: (p) => ({ x: x + p[0] * k, y: y + p[1] * k }) };
  };
  const OKVIR_LIK = { x: 640, y: 150, w: 680, h: 772 };   // glavni lik dolje lijevo
  const OKVIR_VIRI = { x: 712, y: 150, w: 620, h: 785 };  // lik koji proviri sa strane
  const glavni = smjesti('mraz', OKVIR_LIK);
  const RUKA = glavni.t(LIKOVI.mraz.saka);                // gdje kabel izlazi iz lijeve ruke
  const UTIKAC_OFF = { x: 600, y: 905, r: 6 }; // leži na podu
  const UTIKAC_ON = { x: 600, y: 716, r: 0 };  // zataknut u utičnicu
  const crvena = '#c8313a', tamnoCrvena = '#97222b', bijela = '#ffffff', teal = '#0e4f47', zelena = '#3faf7f', ink = '#112116';

  // Bingo u kostimu. kostim: 'mraz' (Djed Mraz) ili 'rudolf' (sob Rudolf); lice: 'oba' (iskopčan, bez boje + upaljen) ili 'sretan'
  const figura = (kostim, lice, okvir = OKVIR_VIRI) => {
    const m = smjesti(kostim, okvir), { L, k } = m;
    const os = m.t(L.os), an = m.t(L.antena);
    const box = `x="${m.x.toFixed(1)}" y="${m.y.toFixed(1)}" width="${(L.w * k).toFixed(1)}" height="${(L.h * k).toFixed(1)}"`;
    const sloj = `<image ${box} href="${SLIKE}${kostim}-tijelo.webp"/>
    <g class="bb-ruka" style="transform-origin: ${os.x.toFixed(1)}px ${os.y.toFixed(1)}px"><image ${box} href="${SLIKE}${kostim}-ruka.webp"/></g>`;
    const sjaj = `<circle cx="${an.x.toFixed(1)}" cy="${an.y.toFixed(1)}" r="${(60 * k / 1.9).toFixed(1)}" fill="url(#bb-sjaj-g)" class="bb-sjaj"/>`;
    if (lice === 'oba') return `${sjaj}<g class="bb-off" filter="url(#bb-siva)">${sloj}</g><g class="bb-on">${sloj}</g>`;
    return `<g>${sloj}</g>`;
  };
  const defsLika = `<defs>
    <radialGradient id="bb-sjaj-g"><stop offset="0" stop-color="#ffd76a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
    <filter id="bb-siva" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".2"/><feComponentTransfer><feFuncR type="linear" slope=".9"/><feFuncG type="linear" slope=".9"/><feFuncB type="linear" slope=".9"/></feComponentTransfer></filter>
    <radialGradient id="bb-nos-g"><stop offset="0" stop-color="#ff3b3b" stop-opacity=".75"/><stop offset="1" stop-color="#ff3b3b" stop-opacity="0"/></radialGradient>
  </defs>`;

  const lik = `
<svg viewBox="525 150 800 785" aria-hidden="true" focusable="false">
  ${defsLika}
  <g stroke="${ink}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round">
    <!-- zid i utičnica -->
    <rect x="532" y="600" width="34" height="325" rx="10" fill="#e8f2f1"/>
    <rect x="562" y="684" width="40" height="64" rx="8" fill="${bijela}"/>
    <line x1="594" y1="704" x2="594" y2="710" stroke-width="8"/>
    <line x1="594" y1="722" x2="594" y2="728" stroke-width="8"/>
    <g class="bb-iskra" stroke="#ffc83d" stroke-width="8"><path d="M560 668 L548 652 M598 664 L604 646 M572 762 L560 778 M612 760 L624 774" fill="none"/></g>
    <!-- kabel s lampicama (put i položaj računa skripta) -->
    <path class="bb-kabel" d="" fill="none" stroke-width="7"/>
    <g class="bb-zarulje"></g>
    <g class="bb-utikac">
      <rect x="-28" y="-12" width="30" height="7" rx="2" fill="#c9ccc8" stroke-width="5"/>
      <rect x="-28" y="5" width="30" height="7" rx="2" fill="#c9ccc8" stroke-width="5"/>
      <path d="M0 -24 L46 -18 Q62 -14 62 0 Q62 14 46 18 L0 24 Z" fill="${teal}"/>
      <path d="M10 -14 L40 -10" stroke="${zelena}" stroke-width="6"/>
    </g>
  </g>
  ${figura('mraz', 'oba', OKVIR_LIK)}
</svg>`;

  /* ---------- kabel: kubna krivulja od rukavice do utikača, s 5 žaruljica ---------- */
  const kabelPut = (u) => {
    const rad = (u.r * Math.PI) / 180;
    const kx = u.x + 62 * Math.cos(rad), ky = u.y + 62 * Math.sin(rad); // stražnji kraj utikača
    // kontrolne točke: kabel visi iz ruke prema dolje pa se penje do utikača
    const t = (ky - 716) / (903 - 716); // 0 = ukopčan, 1 = na podu
    const c1 = { x: RUKA.x + 6, y: RUKA.y + 70 + 30 * t };
    const c2 = { x: kx + 70 + 30 * (1 - t), y: ky + 30 + 40 * (1 - t) };
    return `M${RUKA.x} ${RUKA.y} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${kx} ${ky}`;
  };

  /* ---------- lampice po rubovima stranice ---------- */
  const zarulja = (g, x, y, kut, i, red, mjera = 1) => {
    const boja = BOJE[i % BOJE.length];
    const b = svgEl('g', { class: `bb-b bb-t${i % 4}`, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${kut.toFixed(1)}) scale(${mjera})` });
    b.style.setProperty('--d', mirno ? '0s' : `${(red * 0.018).toFixed(3)}s`);
    b.append(
      svgEl('circle', { class: 'bb-g', cx: 0, cy: 9, r: 13, fill: `url(#bb-sjaj-${i % BOJE.length})` }),
      svgEl('rect', { x: -2.6, y: -1, width: 5.2, height: 5, rx: 1, fill: '#1d2b22' }),
      svgEl('ellipse', { cx: 0, cy: 9.5, rx: 4.4, ry: 6.6, fill: boja, stroke: 'rgba(0,0,0,.25)', 'stroke-width': .8 }),
    );
    g.append(b);
  };
  const sjajDefs = () => {
    const defs = svgEl('defs');
    BOJE.forEach((boja, i) => {
      const rg = svgEl('radialGradient', { id: `bb-sjaj-${i}` });
      rg.append(svgEl('stop', { offset: 0, 'stop-color': boja, 'stop-opacity': i === 3 ? .75 : .6 }), svgEl('stop', { offset: 1, 'stop-color': boja, 'stop-opacity': 0 }));
      defs.append(rg);
    });
    return defs;
  };
  const kvad = (p0, p1, p2, t) => ({
    x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x,
    y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y,
  });
  const kugla = (x, duljina, boja, kasni) => {
    const g = svgEl('g', { class: 'bb-kugla', style: `transform-origin: ${x}px 2px; animation-delay: -${kasni}s` });
    const y = 2 + duljina;
    g.append(
      svgEl('line', { x1: x, y1: 2, x2: x, y2: y, stroke: '#9aa39d', 'stroke-width': 1.2 }),
      svgEl('rect', { x: x - 4, y: y - 1, width: 8, height: 6, rx: 1.5, fill: '#c9a54a' }),
      svgEl('circle', { cx: x, cy: y + 18, r: 14, fill: boja, stroke: 'rgba(0,0,0,.2)', 'stroke-width': 1 }),
      svgEl('path', { d: `M${x - 13} ${y + 16} Q${x} ${y + 22} ${x + 13} ${y + 16}`, fill: 'none', stroke: 'rgba(255,255,255,.55)', 'stroke-width': 2 }),
      svgEl('circle', { cx: x - 5, cy: y + 12, r: 3.5, fill: 'rgba(255,255,255,.7)' }),
    );
    return g;
  };

  let lampice = null, sirina = 0;
  const izgradiLampice = () => {
    const W = window.innerWidth;
    const H = Math.max(window.innerHeight, (screen && screen.height) || 0) + 60;
    sirina = W;
    const box = lampice || document.createElement('div');
    box.className = box.className || 'bb-lampice';
    box.setAttribute('aria-hidden', 'true');
    box.replaceChildren();
    let red = 0, i = 0;

    // lijevo: odozdo prema gore (struja dolazi od Binga dolje lijevo)
    const lijevo = svgEl('svg', { class: 'bb-lijevo', width: 30, height: H, viewBox: `0 0 30 ${H}` });
    const desno = svgEl('svg', { class: 'bb-desno', width: 30, height: H, viewBox: `0 0 30 ${H}` });
    const gore = svgEl('svg', { class: 'bb-gore', width: W, height: 130, viewBox: `0 0 ${W} 130` });
    gore.append(sjajDefs()); lijevo.append(sjajDefs()); desno.append(sjajDefs());

    const korakV = 150, nV = Math.max(2, Math.round((H - 20) / korakV)), hV = (H - 20) / nV;
    const bocno = (svg, strana) => {
      const x0 = strana === 'l' ? 5 : 25, smjer = strana === 'l' ? 1 : -1;
      let d = `M${x0} 4`;
      const tocke = [];
      for (let s = 0; s < nV; s++) {
        const a = { x: x0, y: 4 + s * hV }, c = { x: x0 + smjer * 15, y: 4 + (s + .5) * hV }, b = { x: x0, y: 4 + (s + 1) * hV };
        d += ` Q${c.x} ${c.y} ${b.x} ${b.y}`;
        [.3, .7].forEach((t) => tocke.push(kvad(a, c, b, t)));
      }
      svg.append(svgEl('path', { d, fill: 'none', stroke: '#1d2b22', 'stroke-width': 1.4 }));
      return tocke;
    };
    const tl = bocno(lijevo, 'l').reverse();
    const vidljivo = (p) => p.y < window.innerHeight + 40;
    tl.forEach((p) => zarulja(lijevo, p.x, p.y, -90, i++, vidljivo(p) ? red++ : red));

    // gore: s lijeva na desno, lukovi između kukica
    const nG = Math.max(2, Math.round(W / 170)), sG = W / nG;
    let d = 'M0 2';
    for (let s = 0; s < nG; s++) {
      const a = { x: s * sG, y: 2 }, c = { x: (s + .5) * sG, y: 18 }, b = { x: (s + 1) * sG, y: 2 };
      d += ` Q${c.x} ${c.y} ${b.x} ${b.y}`;
    }
    gore.append(svgEl('path', { d, fill: 'none', stroke: '#1d2b22', 'stroke-width': 1.4 }));
    // dvije kuglice vise s kukica uz kutove, samo na širim ekranima (na mobitelu bi pale preko izbornika)
    if (W >= 900) gore.append(kugla(sG, 34, '#f2c14e', 0), kugla((nG - 1) * sG, 50, '#c8313a', 1.3));
    for (let s = 0; s < nG; s++) {
      const a = { x: s * sG, y: 2 }, c = { x: (s + .5) * sG, y: 18 }, b = { x: (s + 1) * sG, y: 2 };
      [.22, .5, .78].forEach((t) => {
        const p = kvad(a, c, b, t);
        const nagib = Math.atan2(2 * (1 - t) * (c.y - a.y) + 2 * t * (b.y - c.y), 2 * (1 - t) * (c.x - a.x) + 2 * t * (b.x - c.x)) * 180 / Math.PI;
        zarulja(gore, p.x, p.y, nagib, i++, red++, .82);
      });
    }

    // desno: odozgo prema dolje
    bocno(desno, 'd').forEach((p) => zarulja(desno, p.x, p.y, 90, i++, vidljivo(p) ? red++ : red));

    box.append(lijevo, gore, desno);
    try { postaviJelke(box, W); } catch (e) {}
    if (!lampice) { lampice = box; document.body.append(box); }
  };

  /* ---------- jelkice ---------- */
  const zvijezda = (cx, cy, rv) => {
    let d = '';
    for (let k = 0; k < 10; k++) {
      const rr = k % 2 ? rv * .45 : rv, a = -Math.PI / 2 + k * Math.PI / 5;
      d += `${k ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)} `;
    }
    return `<path d="${d}Z" fill="#f2c14e" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
  };
  const kuglice = (tocke) => tocke.map(([x, y], k) => `<circle class="bb-t${k % 4}" cx="${x}" cy="${y}" r="3.6" fill="${BOJE[k % 3]}" stroke="${ink}" stroke-width="1.5"/>`).join('');
  const jelka = () => `<svg viewBox="0 0 100 124" aria-hidden="true">
    <g stroke="${ink}" stroke-width="3" stroke-linejoin="round">
      <rect x="43" y="104" width="14" height="16" fill="#6b4220"/>
      ${[[12, 108, 88, 50], [20, 80, 80, 30], [27, 54, 73, 12]].map(([l, y, d, t]) => `<path d="M50 ${t} L${d} ${y} L${l} ${y} Z" fill="#1f7a5c"/><path d="M50 ${t} L${d} ${y} L50 ${y} Z" fill="${zelena}" stroke="none"/><path d="M50 ${t} L${d} ${y} L${l} ${y} Z" fill="none"/>`).join('')}
    </g>
    ${kuglice([[30, 100], [64, 98], [80, 104], [40, 72], [62, 70], [46, 46], [58, 40]])}
    ${zvijezda(50, 11, 10)}
  </svg>`;
  // Bingo prerušen u jelku: jelka s njegovim ekranom-licem i nožicama
  const bingoJelka = () => `<svg viewBox="0 0 100 132" aria-hidden="true">
    <g stroke="${ink}" stroke-width="3" stroke-linejoin="round">
      <path d="M36 110 L46 110 L44 126 L33 126 Z M54 110 L64 110 L67 126 L56 126 Z" fill="${teal}"/>
      <path d="M50 12 L72 46 L64 46 L84 80 L74 80 L94 112 L6 112 L26 80 L16 80 L36 46 L28 46 Z" fill="#1f7a5c"/>
      <path d="M50 12 L72 46 L64 46 L84 80 L74 80 L94 112 L50 112 Z" fill="${zelena}" stroke="none"/>
      <path d="M50 12 L72 46 L64 46 L84 80 L74 80 L94 112 L6 112 L26 80 L16 80 L36 46 L28 46 Z" fill="none"/>
      <rect x="30" y="60" width="40" height="31" rx="9" fill="#e8f2f1"/>
    </g>
    <ellipse cx="42" cy="72" rx="2.6" ry="3.9" fill="${ink}"/><ellipse cx="58" cy="72" rx="2.6" ry="3.9" fill="${ink}"/>
    <ellipse cx="37" cy="81" rx="3" ry="1.7" fill="#d9a2a3"/><ellipse cx="63" cy="81" rx="3" ry="1.7" fill="#d9a2a3"/>
    <path d="M45 80 Q50 85 55 80" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>
    ${kuglice([[18, 106], [36, 102], [66, 103], [84, 107], [30, 76], [72, 74], [44, 44], [58, 38]])}
    <circle cx="50" cy="9" r="11" fill="url(#bb-sjaj-3)" class="bb-g"/>
    ${zvijezda(50, 10, 10)}
  </svg>`;
  const postaviJelke = (box, W) => {
    const mob = W < 700;
    const jelke = mob
      ? [{ x: 116, h: 56, b: 1 }]
      : [{ x: 150, h: 92, b: 1 }, { x: W - 250, h: 58, b: 0 }, { x: W - 196, h: 82, b: 0 }];
    jelke.forEach((j) => {
      const el = document.createElement('div');
      el.className = 'bb-jelka';
      el.style.cssText = `left:${j.x}px;height:${j.h}px;width:${Math.round(j.h * .78)}px`;
      el.innerHTML = j.b ? bingoJelka() : jelka();
      box.append(el);
    });
  };

  /* ---------- pahulje (canvas, samo dok su lampice upaljene) ---------- */
  let scena = null, platno = null, ctx = null, pahulje = [], snijegRaf = 0, zadnje = 0;
  const pripremiScenu = () => {
    if (scena) return;
    scena = document.createElement('div');
    scena.className = 'bb-scena';
    scena.setAttribute('aria-hidden', 'true');
    platno = document.createElement('canvas');
    scena.append(platno);
    document.body.append(scena);
    ctx = platno.getContext('2d');
    velicinaPlatna();
  };
  const velicinaPlatna = () => {
    if (!platno) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = innerWidth, H = innerHeight;
    platno.width = W * dpr; platno.height = H * dpr;
    platno.style.width = W + 'px'; platno.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(18, Math.min(70, Math.round((W * H) / 22000)));
    while (pahulje.length < n) pahulje.push(novaPahulja(true));
    pahulje.length = n;
  };
  const novaPahulja = (bilogdje) => {
    const zvj = Math.random() < .22;
    return {
      x: Math.random() * innerWidth, y: bilogdje ? Math.random() * innerHeight : -12,
      r: zvj ? 4.5 + Math.random() * 2.5 : 1.4 + Math.random() * 2.2,
      v: .35 + Math.random() * .55, f: Math.random() * 6.28, a: .4 + Math.random() * .8, zvj,
      rot: Math.random() * 6.28,
    };
  };
  const crtajSnijeg = (sad) => {
    const dt = Math.min(3, zadnje ? (sad - zadnje) / 16.7 : 1);
    zadnje = sad;
    const W = innerWidth, H = innerHeight;
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    for (const p of pahulje) {
      p.y += p.v * dt * (p.zvj ? .8 : 1);
      p.f += .012 * dt;
      p.x += Math.sin(p.f) * p.a * .5 * dt;
      p.rot += .006 * dt;
      if (p.y > H + 12) Object.assign(p, novaPahulja(false));
      if (p.zvj) {
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.strokeStyle = 'rgba(120,150,160,.55)'; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; ctx.moveTo(-p.r * Math.cos(a), -p.r * Math.sin(a)); ctx.lineTo(p.r * Math.cos(a), p.r * Math.sin(a)); }
        ctx.stroke();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = '#fff'; ctx.fill();
        ctx.strokeStyle = 'rgba(120,150,160,.45)'; ctx.lineWidth = 1; ctx.stroke();
      }
    }
    snijegRaf = requestAnimationFrame(crtajSnijeg);
  };
  const pokreniSnijeg = () => {
    if (mirno || snijegRaf || document.hidden) return;
    pripremiScenu();
    zadnje = 0;
    snijegRaf = requestAnimationFrame(crtajSnijeg);
  };
  const zaustaviSnijeg = () => {
    cancelAnimationFrame(snijegRaf); snijegRaf = 0;
    if (ctx) ctx.clearRect(0, 0, innerWidth, innerHeight);
  };

  /* ---------- Bingo Djed Mraz i Bingo Rudolf povremeno provire sa strane i mahnu ---------- */
  let viriT = 0, viriBroj = 0;
  const provir = () => { try { provirSad(); } catch (e) {} };
  const provirSad = () => {
    if (!upaljeno || document.hidden) return zakaziProvir();
    pripremiScenu();
    const kostim = viriBroj % 2 ? 'rudolf' : 'mraz';
    const strana = viriBroj % 4 < 2 ? (viriBroj % 2 ? 'd' : 'l') : (viriBroj % 2 ? 'l' : 'd');
    viriBroj++;
    const el = document.createElement('div');
    el.className = `bb-viri bb-viri-${strana}`;
    el.style.top = Math.round(innerHeight * (.18 + Math.random() * .34)) + 'px';
    el.innerHTML = `<svg viewBox="700 140 640 800" aria-hidden="true">${defsLika}${figura(kostim, 'sretan')}</svg>`;
    scena.append(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('van')));
    setTimeout(() => el.classList.remove('van'), 3600);
    setTimeout(() => el.remove(), 4600);
    zakaziProvir();
  };
  const zakaziProvir = (prvi) => {
    clearTimeout(viriT);
    if (mirno) return;
    viriT = setTimeout(provir, prvi ? 3500 : 16000 + Math.random() * 14000);
  };
  const zaustaviProvir = () => {
    clearTimeout(viriT);
    if (scena) scena.querySelectorAll('.bb-viri').forEach((e) => e.remove());
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) zaustaviSnijeg(); else if (upaljeno) pokreniSnijeg();
  });

  /* ---------- sastavljanje ---------- */
  const st = document.createElement('style');
  st.textContent = css;
  document.head.append(st);

  const omot = document.createElement('div');
  omot.className = 'bb-lik';
  omot.innerHTML = `<div class="bb-oblak" hidden><button type="button" class="bb-tekst"></button><button type="button" class="bb-makni" aria-label="Zatvori oblačić">×</button></div><button type="button" class="bb-gumb" aria-pressed="false">${lik}</button>`;
  document.body.append(omot);

  const gumb = omot.querySelector('.bb-gumb');
  const oblak = omot.querySelector('.bb-oblak');
  const oblakTekst = omot.querySelector('.bb-tekst');
  const kabel = omot.querySelector('.bb-kabel');
  const utikac = omot.querySelector('.bb-utikac');
  const zaruljeG = omot.querySelector('.bb-zarulje');

  // 5 žaruljica na kabelu
  const male = BOJE.concat(BOJE[0]).slice(0, 5).map((boja) => {
    const g = svgEl('g');
    const sjaj = svgEl('circle', { class: 'bb-sjaj', r: 30, cx: 0, cy: 16, fill: 'url(#bb-sjaj-g)', stroke: 'none' });
    const z = svgEl('ellipse', { class: 'bb-zarulja', cx: 0, cy: 18, rx: 10, ry: 14, fill: '#8e9a94', stroke: '#112116', 'stroke-width': 6, 'data-boja': boja });
    g.append(sjaj, svgEl('rect', { x: -6, y: -2, width: 12, height: 9, rx: 2, fill: '#112116' }), z);
    zaruljeG.append(g);
    return g;
  });

  const postavi = (u) => {
    utikac.setAttribute('transform', `translate(${u.x.toFixed(1)} ${u.y.toFixed(1)}) rotate(${u.r.toFixed(1)})`);
    kabel.setAttribute('d', kabelPut(u));
    const L = kabel.getTotalLength();
    male.forEach((g, k) => {
      const t = (k + 1) / 6;
      const p = kabel.getPointAtLength(L * t), q = kabel.getPointAtLength(Math.min(L, L * t + 2));
      const kut = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI + 90;
      g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${kut.toFixed(1)})`);
    });
  };
  const bojaj = (upaljeno) => male.forEach((g) => {
    const z = g.querySelector('.bb-zarulja');
    z.setAttribute('fill', upaljeno ? z.getAttribute('data-boja') : '#8e9a94');
  });

  let animacija = 0;
  const pomakni = (od, do_, gotovo) => {
    cancelAnimationFrame(animacija);
    if (mirno) { postavi(do_); gotovo(); return; }
    const t0 = performance.now(), traje = 520;
    const korak = (sad) => {
      let t = Math.min(1, (sad - t0) / traje);
      const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const luk = Math.sin(Math.PI * e) * 70; // utikač malo poskoči u luku
      postavi({ x: od.x + (do_.x - od.x) * e, y: od.y + (do_.y - od.y) * e - luk, r: od.r + (do_.r - od.r) * e });
      if (t < 1) animacija = requestAnimationFrame(korak); else gotovo();
    };
    animacija = requestAnimationFrame(korak);
  };

  /* ---------- oblačić ---------- */
  let skrij = 0;
  const kazi = (tekst, trajanje) => {
    if (sesija.get('tmb-lampice-oblak') === 'ne') return;
    clearTimeout(skrij);
    oblakTekst.textContent = tekst;
    oblak.hidden = false;
    requestAnimationFrame(() => oblak.classList.add('vidljiv'));
    if (trajanje) skrij = setTimeout(sakrij, trajanje);
  };
  const sakrij = () => {
    oblak.classList.remove('vidljiv');
    clearTimeout(skrij);
    skrij = setTimeout(() => { oblak.hidden = true; }, 350);
  };
  oblakTekst.addEventListener('click', () => gumb.click());
  omot.querySelector('.bb-makni').addEventListener('click', () => { sakrij(); sesija.set('tmb-lampice-oblak', 'ne'); });

  /* ---------- uključi / isključi ---------- */
  let upaljeno = false;
  const oznaci = () => {
    gumb.setAttribute('aria-pressed', String(upaljeno));
    gumb.setAttribute('aria-label', upaljeno ? 'Bingo Djed Mraz: ugasi blagdanske lampice' : 'Bingo Djed Mraz: upali blagdanske lampice');
    gumb.title = upaljeno ? 'Ugasi lampice' : 'Upali lampice';
  };
  const upali = (odmah) => {
    upaljeno = true;
    sesija.set(KLJUC, '1');
    oznaci();
    const kraj = () => {
      postavi(UTIKAC_ON);
      omot.classList.add('upaljeno');
      bojaj(true);
      if (!lampice || sirina !== window.innerWidth) izgradiLampice();
      lampice.classList.remove('upaljeno', 'trepere');
      if (odmah) lampice.querySelectorAll('.bb-b').forEach((b) => b.style.setProperty('--d', '0s'));
      void lampice.offsetWidth;
      lampice.classList.add('upaljeno');
      if (!mirno) setTimeout(() => lampice && upaljeno && lampice.classList.add('trepere'), odmah ? 300 : 2200);
      // dodaci (pahulje, provirivanje) nikad ne smiju srušiti glavnog Binga
      setTimeout(() => { try { if (upaljeno) pokreniSnijeg(); } catch (e) {} }, odmah ? 0 : 1400);
      try { zakaziProvir(true); } catch (e) {}
    };
    if (odmah) kraj(); else { sakrij(); pomakni(UTIKAC_OFF, UTIKAC_ON, () => { kraj(); kazi('Eto, sad svijetli! Sretni blagdani od TMBinga.', 4500); }); }
  };
  const ugasi = () => {
    upaljeno = false;
    sesija.set(KLJUC, null);
    oznaci();
    omot.classList.remove('upaljeno');
    bojaj(false);
    if (lampice) lampice.classList.remove('upaljeno', 'trepere');
    zaustaviSnijeg();
    zaustaviProvir();
    pomakni(UTIKAC_ON, UTIKAC_OFF, () => {});
  };
  gumb.addEventListener('click', () => (upaljeno ? ugasi() : upali(false)));

  // kod promjene širine (okretanje mobitela) lampice se iscrtaju ponovo
  let rt = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { if (scena) velicinaPlatna(); if (lampice && sirina !== window.innerWidth) { izgradiLampice(); if (upaljeno) lampice.classList.add('upaljeno', 'trepere'); } }, 150);
  });

  // obavijest o kolačićima je isto dolje lijevo: Bingo stoji iznad nje dok je vidljiva
  const kolacic = document.getElementById('cookie');
  const iznadKolacica = () => {
    const dolje = kolacic && !kolacic.hidden ? kolacic.getBoundingClientRect().height + 8 : 0;
    omot.style.setProperty('--bb-dolje', dolje + 'px');
  };
  if (kolacic) {
    new MutationObserver(iznadKolacica).observe(kolacic, { attributes: true, attributeFilter: ['hidden'] });
    if (window.ResizeObserver) new ResizeObserver(iznadKolacica).observe(kolacic);
  }
  iznadKolacica();

  // početno stanje
  if (sesija.get(KLJUC) === '1') upali(true);
  else {
    postavi(UTIKAC_OFF);
    oznaci();
    setTimeout(() => { if (!upaljeno) kazi(naVi() ? 'Lampice ne rade… Kliknite me da ih ukopčam!' : 'Lampice ne rade… Klikni me da ih ukopčam!', 9000); }, 2500);
  }
})();
