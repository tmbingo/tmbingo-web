// Bingo Djed Mraz: blagdanski easter egg na naslovnoj.
// Bingo u kostimu Djeda Mraza stoji dolje lijevo s iskopčanim kabelom lampica. Klik ga ukopča i rubovi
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
.bb-gumb { width: 118px; height: 114px; border: 0; padding: 0; background: none; cursor: pointer; -webkit-tap-highlight-color: transparent; filter: drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 1.5px #fff) drop-shadow(0 6px 10px rgba(0,0,0,.22)); transition: transform .3s cubic-bezier(.3,1.6,.5,1); }
.bb-gumb:hover { transform: translateY(-3px); }
.bb-gumb svg { width: 100%; height: 100%; display: block; overflow: visible; }
@media (max-width: 600px) { .bb-gumb { width: 92px; height: 89px; } .bb-oblak { font-size: 13px; max-width: calc(50vw - 36px); margin-left: 18px; } .bb-oblak::after { left: 20px; } }
.bb-lik .bb-ruka { transform-box: view-box; transform-origin: 1160px 650px; animation: bb-mase 2.6s ease-in-out infinite; }
.bb-lik.upaljeno .bb-ruka { animation: none; }
@keyframes bb-mase { 0%, 40%, 100% { transform: rotate(0deg); } 10%, 30% { transform: rotate(-14deg); } 20% { transform: rotate(8deg); } }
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
@media (prefers-reduced-motion: reduce) {
  .bb-lik .bb-ruka, .bb-lampice.trepere [class*="bb-t"], .bb-lampice .bb-kugla, .bb-lik.upaljeno .bb-iskra { animation: none !important; }
  .bb-lampice .bb-b, .bb-lampice .bb-b .bb-g { transition: none; }
}
`;

  /* ---------- lik: Bingo kao Djed Mraz, utikač i utičnica (bočni pogled) ---------- */
  const RUKA = { x: 786, y: 818 };            // gdje kabel izlazi iz lijeve rukavice
  const UTIKAC_OFF = { x: 640, y: 903, r: 6 }; // leži na podu
  const UTIKAC_ON = { x: 600, y: 716, r: 0 };  // zataknut u utičnicu
  const crvena = '#c8313a', tamnoCrvena = '#97222b', bijela = '#ffffff', teal = '#0e4f47', zelena = '#3faf7f', ink = '#112116';

  const lik = `
<svg viewBox="525 150 800 785" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="bb-sjaj-g"><stop offset="0" stop-color="#ffd76a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>
  </defs>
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

    <!-- noge i čizme -->
    <path d="M868 820 L990 820 L955 918 L905 918 Z" fill="${teal}"/>
    <path d="M1010 820 L1132 820 L1095 918 L1045 918 Z" fill="${teal}"/>
    <path d="M893 880 L968 880 L960 918 L878 918 Q868 896 893 880 Z" fill="${ink}"/>
    <path d="M1032 880 L1108 880 Q1132 896 1122 918 L1040 918 Z" fill="${ink}"/>

    <!-- lijeva ruka (drži kabel) -->
    <path d="M840 612 C790 640 760 700 752 770 C748 800 760 820 785 822 C808 824 818 806 820 785 C826 740 840 705 872 680 Z" fill="${crvena}"/>
    <path d="M756 760 C748 800 760 822 786 822 C808 822 818 806 820 784 Z" fill="${zelena}"/>
    <path d="M751 748 L823 768 L820 792 L753 772 Z" fill="${bijela}" stroke-width="10"/>

    <!-- desna ruka (maše dok je iskopčan) -->
    <g class="bb-ruka">
      <path d="M1150 618 L1170 720 C1215 700 1255 668 1282 620 C1300 588 1305 560 1290 540 C1272 520 1245 528 1236 550 C1222 590 1196 612 1150 618 Z" fill="${crvena}"/>
      <path d="M1236 552 C1245 528 1272 520 1290 540 C1306 560 1300 590 1284 616 Z" fill="${zelena}"/>
      <path d="M1228 566 L1294 598 L1282 622 L1222 590 Z" fill="${bijela}" stroke-width="10"/>
    </g>

    <!-- odijelo -->
    <path d="M825 600 L1175 600 L1140 830 L860 830 Z" fill="${crvena}"/>
    <path d="M1000 690 L1175 600 L1140 830 L1060 830 Z" fill="${tamnoCrvena}" stroke="none"/>
    <path d="M825 600 L1175 600 L1140 830 L860 830 Z" fill="none"/>
    <path d="M846 742 L1154 742 L1149 774 L851 774 Z" fill="${ink}" stroke-width="6"/>
    <path d="M857 796 L1143 796 L1140 830 L860 830 Z" fill="${bijela}" stroke-width="10"/>
    <path d="M944 772 L944 720 L1000 696 L1056 720 L1056 772 Z" fill="#f2c14e"/>
    <path d="M962 762 L962 732 L1000 756 L1038 732 L1038 762" fill="none" stroke-width="11" stroke-linejoin="miter"/>

    <!-- glava -->
    <path d="M885 285 L1115 285 L1185 370 L1205 470 L1170 560 L1110 595 L890 595 L830 560 L795 470 L815 370 Z" fill="${teal}"/>
    <path d="M1115 285 L1185 370 L1205 470 L1170 560 L1110 595 L1060 595 L1150 470 L1130 330 Z" fill="#93beb2" stroke="none"/>
    <path d="M885 285 L1115 285 L1185 370 L1205 470 L1170 560 L1110 595 L890 595 L830 560 L795 470 L815 370 Z" fill="none"/>
    <path d="M800 400 L765 420 L758 480 L795 505 Z" fill="${zelena}"/>
    <path d="M1200 400 L1235 420 L1242 480 L1205 505 Z" fill="${zelena}"/>
    <rect x="848" y="340" width="304" height="232" rx="58" fill="#e8f2f1"/>

    <!-- brada -->
    <path d="M838 500 C826 600 872 688 936 704 Q968 730 1000 712 Q1032 730 1064 704 C1128 688 1174 600 1162 500 C1146 540 1118 556 1090 548 Q1000 578 910 548 C882 556 854 540 838 500 Z" fill="${bijela}"/>

    <!-- kapa -->
    <circle cx="1238" cy="300" r="62" fill="url(#bb-sjaj-g)" stroke="none" class="bb-sjaj"/>
    <path d="M842 288 C858 190 960 150 1060 162 C1150 172 1214 222 1240 290 L1206 300 C1186 262 1158 244 1128 240 C1150 258 1160 274 1162 288 Z" fill="${crvena}"/>
    <path d="M1060 166 C1150 176 1212 224 1238 288 L1206 298 C1188 262 1160 246 1128 240 C1120 210 1096 186 1060 166 Z" fill="${tamnoCrvena}" stroke="none"/>
    <path d="M842 288 C858 190 960 150 1060 162 C1150 172 1214 222 1240 290 L1206 300 C1186 262 1158 244 1128 240 C1150 258 1160 274 1162 288 Z" fill="none"/>
    <rect x="812" y="268" width="376" height="54" rx="27" fill="${bijela}"/>
    <circle cx="1236" cy="300" r="30" fill="${bijela}"/>
  </g>

  <!-- lice: iskopčan (gleda prema utikaču) i ukopčan (sretan) -->
  <g class="bb-off">
    <ellipse cx="914" cy="438" rx="17" ry="26" fill="${ink}"/>
    <ellipse cx="1058" cy="438" rx="17" ry="26" fill="${ink}"/>
    <path d="M974 514 Q1000 502 1026 514" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/>
  </g>
  <g class="bb-on" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round">
    <path d="M906 444 Q928 412 950 444"/>
    <path d="M1050 444 Q1072 412 1094 444"/>
    <path d="M962 498 Q1000 540 1038 498" stroke-width="10"/>
  </g>
  <ellipse cx="903" cy="490" rx="19" ry="10" fill="#d9a2a3"/>
  <ellipse cx="1097" cy="490" rx="19" ry="10" fill="#d9a2a3"/>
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
    if (!lampice) { lampice = box; document.body.append(box); }
  };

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
    pomakni(UTIKAC_ON, UTIKAC_OFF, () => {});
  };
  gumb.addEventListener('click', () => (upaljeno ? ugasi() : upali(false)));

  // kod promjene širine (okretanje mobitela) lampice se iscrtaju ponovo
  let rt = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { if (lampice && sirina !== window.innerWidth) { izgradiLampice(); if (upaljeno) lampice.classList.add('upaljeno', 'trepere'); } }, 150);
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
