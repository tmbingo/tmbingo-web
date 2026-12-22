// Netlify događaj deploy-succeeded: nakon svake produkcijske objave javlja nove i promijenjene
// stranice pretraživačima koji podržavaju IndexNow (Bing, a preko njega ChatGPT i Copilot; Yandex, Seznam...).
// Šalje adrese iz sitemap.xml čiji je lastmod u zadnja 3 dana. Ključ je u /9a3875ea13ce358dea4d7f01fb18b34a.txt.
const HOST = 'tmbingo.com';
const KEY = '9a3875ea13ce358dea4d7f01fb18b34a';
const DANA = 3;

export const handler = async (event) => {
  let payload = {};
  try { payload = JSON.parse(event.body || '{}').payload || {}; } catch {}
  if (payload.context && payload.context !== 'production') return { statusCode: 200, body: 'preskočeno: nije produkcija' };

  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  const granica = Date.now() - DANA * 864e5;
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)]
    .filter(([, , lm]) => lm && Date.parse(lm) >= granica)
    .map(([, loc]) => loc);
  if (!urlList.length) return { statusCode: 200, body: 'nema novih adresa' };

  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  console.log('IndexNow', r.status, urlList.length, 'adresa');
  return { statusCode: 200, body: `IndexNow ${r.status}: ${urlList.length}` };
};
