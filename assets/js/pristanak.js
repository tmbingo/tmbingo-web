/* TMBingo: pristanak za Google oglasne kolačiće (Google Ads, Consent Mode v2, osnovni način).
   Google oznaka (gtag.js) učitava se TEK nakon klika „Prihvaćam“. Bez pristanka stranica ne šalje ništa Googleu.
   Odluka se pamti u localStorage pod 'tmb-pristanak' ('da' ili 'ne').
   Dok je GOOGLE_ADS_ID prazan, skripta ne radi ništa (nema obavijesti ni oznake). */
(function () {
  'use strict';
  var GOOGLE_ADS_ID = ''; // npr. 'AW-123456789' iz Google Adsa
  var KLJUC = 'tmb-pristanak';

  function procitaj() { try { return localStorage.getItem(KLJUC); } catch (e) { return null; } }
  function spremi(v) { try { localStorage.setItem(KLJUC, v); } catch (e) {} }

  var ucitano = false;
  function ucitajOznaku() {
    if (ucitano || !GOOGLE_ADS_ID) return;
    ucitano = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('js', new Date());
    gtag('config', GOOGLE_ADS_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GOOGLE_ADS_ID);
    document.head.appendChild(s);
  }

  var css = '' +
    '.tmb-pr{position:fixed;z-index:80;left:16px;bottom:max(16px,env(safe-area-inset-bottom,0px));max-width:min(400px,calc(100vw - 32px));background:#000;color:#fff;padding:16px;display:grid;gap:12px;font:400 14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.25)}' +
    '.tmb-pr p{margin:0}.tmb-pr a{color:inherit}' +
    '.tmb-pr div{display:flex;gap:8px;flex-wrap:wrap}' +
    '.tmb-pr button{flex:1 1 0;min-width:120px;background:#fff;color:#000;border:1px solid #fff;padding:10px 14px;font-family:inherit;font-size:12px;font-weight:500;line-height:1;letter-spacing:.09em;text-transform:uppercase;cursor:pointer}' +
    '.tmb-pr button:hover,.tmb-pr button:focus-visible{background:#3faf7f;border-color:#3faf7f;color:#fff}';

  var el = null;
  function zatvori() { if (el) { el.remove(); el = null; } }
  function otvori() {
    if (!GOOGLE_ADS_ID || el) return;
    if (!document.getElementById('tmb-pr-css')) {
      var st = document.createElement('style'); st.id = 'tmb-pr-css'; st.textContent = css; document.head.appendChild(st);
    }
    el = document.createElement('div');
    el.className = 'tmb-pr';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Pristanak za kolačiće');
    el.innerHTML = '<p>Uz tvoj pristanak koristimo Googleove oglasne kolačiće, samo da znamo koji oglasi donose upite. Bez pristanka stranica radi jednako. <a href="/kolacici.html">Više o kolačićima</a></p>' +
      '<div><button type="button" data-v="da">Prihvaćam</button><button type="button" data-v="ne">Ne, hvala</button></div>';
    el.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      spremi(v);
      zatvori();
      if (v === 'da') ucitajOznaku();
      else if (ucitano) location.reload(); // povlačenje pristanka: nova stranica bez oznake
    });
    document.body.appendChild(el);
  }

  // Za gumb „Postavke kolačića“ na stranici Kolačići
  window.tmbPristanak = { otvori: otvori, stanje: procitaj, aktivno: function () { return !!GOOGLE_ADS_ID; } };

  if (!GOOGLE_ADS_ID) return;
  var odluka = procitaj();
  if (odluka === 'da') ucitajOznaku();
  else if (odluka !== 'ne') {
    if (document.body) otvori(); else document.addEventListener('DOMContentLoaded', otvori);
  }
})();
