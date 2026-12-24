// CJENIK S BAZNIM CIJENAMA (Zakon o zaštiti potrošača i pravilnici o baznoj cijeni i objavi cjenika, NN 132/2026, od 17. 11. 2026.)
//
// Ovo je jedini izvor za stranicu /cjenik/, kalkulator i CSV datoteku koju propis traži.
// Kad promijeniš cijenu:
//   1. promijeni "cijena" ovdje ("bazna" i "datum" NE diraj, oni ostaju kao na dan prve ponude),
//   2. promijeni cijenu i u app/paketi.mjs ili app/usluge.mjs i na naslovnoj (vidi README),
//   3. pokreni:  node cjenik/izradi.mjs   (napravi novi CSV i tablicu na /cjenik/),
//   4. commit i objava ISTI DAN do 11 sati. Stari CSV ostaje u mapi cjenik/arhiv/ barem 15 dana.
//
// bazna = cijena na dan 10. 9. 2026. Usluge TMBinga ponuđene su prvi put poslije tog dana,
// pa je bazna cijena ona s dana prve ponude, a taj datum se mora navesti (polje "datum").

export const OBRT = {
  naziv: 'Studio23k, vl. Tonći Morić',
  oib: '13393375189',
  adresa: 'Jakova Gotovca 18, 23000 Zadar',
};

// verzija CSV-a: povećaj za 1 kod svake objave novog cjenika
export const VERZIJA = 8;
// kada cjenik stupa na snagu (ide u ime datoteke, oblik GGGGMMDD_SSMM)
export const VRIJEDI_OD = { datum: '2026-12-24', vrijeme: '18:00' };

export const GRUPE = {
  paketi: 'TMBingo paketi (bez obveze trajanja)',
  jednokratno: 'Premium landing stranica i veliki paketi: branding, web i marketing (jednokratno; veliki paketi mogući na rate)',
  seo: 'SEO optimizacija (mjesečno bez obveze trajanja, promjene se vide nakon otprilike 3 mjeseca)',
  oglasi: 'AI oglašavanje (mjesečno, najmanje 3 mjeseca; budžet za oglase klijent plaća izravno platformama)',
  kampanje: 'AI kampanje za proizvode (kampanjske fotografije i video; dizajnira čovjek, AI je alat)',
};

// cijena i bazna su u eurima; "od: true" znači da je to početna cijena (točan iznos u ponudi)
export const STAVKE = [
  { sifra: 'TMB-START-M', grupa: 'paketi', naziv: 'Start paket', opseg: '8 objava mjesečno i održavanje postojećeg weba', jedinica: 'mjesečno', cijena: 199, bazna: 199, datum: '2026-10-31' },
  { sifra: 'TMB-START-G', grupa: 'paketi', naziv: 'Start paket, godišnje plaćanje', opseg: '12 mjeseci, 2 mjeseca gratis', jedinica: 'godišnje', cijena: 1990, bazna: 1990, datum: '2026-10-31' },
  { sifra: 'TMB-PAKET-M', grupa: 'paketi', naziv: 'TMBingo paket', opseg: 'Web, hosting, održavanje, dizajn i društvene mreže', jedinica: 'mjesečno', cijena: 399, bazna: 399, datum: '2026-10-29' },
  { sifra: 'TMB-PAKET-G', grupa: 'paketi', naziv: 'TMBingo paket, godišnje plaćanje', opseg: '12 mjeseci, 2 mjeseca gratis', jedinica: 'godišnje', cijena: 3990, bazna: 3990, datum: '2026-10-31' },
  { sifra: 'TMB-PRO-M', grupa: 'paketi', naziv: 'Pro paket', opseg: 'Sve iz TMBingo paketa, dva zadatka istovremeno, prednost', jedinica: 'mjesečno', cijena: 749, bazna: 749, datum: '2026-10-31' },
  { sifra: 'TMB-PRO-G', grupa: 'paketi', naziv: 'Pro paket, godišnje plaćanje', opseg: '12 mjeseci, 2 mjeseca gratis', jedinica: 'godišnje', cijena: 7490, bazna: 7490, datum: '2026-10-31' },
  { sifra: 'TMB-LANDING-PREMIUM', grupa: 'jednokratno', naziv: 'Premium landing stranica', opseg: 'Jedna premium stranica do 6 sekcija: slojeviti hero, animacije na skrolanje, posebni kadrovi za mobitel, dizajn prvo u Figmi, obrazac za upit, osnovni SEO (naslov, opis, strukturirani podaci) i brzo učitavanje, rok oko 2 tjedna', jedinica: 'jednokratno', od: true, cijena: 699, bazna: 699, datum: '2026-12-09' },
  { sifra: 'TMB-VIDLJIVOST', grupa: 'jednokratno', naziv: 'Paket Vidljivost', opseg: 'Vizualni identitet, web do 6 podstranica (dizajn prvo u Figmi), SEO temelj i Google Business profil, CSV cjenik, postavljanje oglasa i prvi mjesec vođenja na jednoj platformi, 8 objava, vizitke i letak ili jelovnik, hosting i održavanje prva 3 mjeseca, rok oko 4 tjedna; ili 5 rata po 498 €', jedinica: 'jednokratno', od: true, cijena: 2490, bazna: 2490, datum: '2026-12-06' },
  { sifra: 'TMB-PREMIUM-BREND', grupa: 'jednokratno', naziv: 'Paket Premium brend', opseg: 'Sve iz paketa Vidljivost, s premium scroll stranicom (slojeviti hero, 4 do 6 scena s animacijama, posebni kadrovi za mobitel), SEO auditom i 3 mjeseca objava, rok 5 do 6 tjedana; ili 990 € + 6 rata po 500 €', jedinica: 'jednokratno', od: true, cijena: 3990, bazna: 3990, datum: '2026-12-06' },
  { sifra: 'TMB-WEBSHOP-PRO', grupa: 'jednokratno', naziv: 'Paket Web shop Pro', opseg: 'Vizualni identitet, web trgovina do 100 proizvoda (košarica, kartično plaćanje, dostava), CSV cjenik, postavljanje oglasa i 3 mjeseca AI oglasa na Meti i Googleu, 24 objave, 3 mjeseca vođenja shopa, hosting prva 3 mjeseca, rok 6 do 8 tjedana; ili 1.490 € + 8 rata po 500 €', jedinica: 'jednokratno', od: true, cijena: 5490, bazna: 5490, datum: '2026-12-06' },
  { sifra: 'TMB-SEO-AUDIT', grupa: 'seo', naziv: 'SEO audit', opseg: 'Pregled weba do 50 stranica, tehničke greške, analiza 3 konkurenta, ključne riječi i plan rada u PDF-u, rok 5 radnih dana. Odbija se od prvog mjeseca ako u 30 dana kreneš s mjesečnim SEO paketom', jedinica: 'jednokratno', cijena: 699, bazna: 447, datum: '2026-12-01' },
  { sifra: 'TMB-SEO-LOKALNO', grupa: 'seo', naziv: 'SEO Lokalno', opseg: 'Jedna lokacija: Google Business profil, do 10 ključnih riječi, tehničko održavanje, 1 SEO tekst mjesečno, imenici, AI vidljivost, mjesečni pisani izvještaj', jedinica: 'mjesečno', cijena: 447, bazna: 447, datum: '2026-12-01' },
  { sifra: 'TMB-SEO-LOKALNO-P', grupa: 'seo', naziv: 'SEO Lokalno za klijente paketa', opseg: 'Isto kao SEO Lokalno, za klijente koji imaju TMBingo ili Pro paket', jedinica: 'mjesečno', cijena: 349, bazna: 349, datum: '2026-12-01' },
  { sifra: 'TMB-SEO-RAST', grupa: 'seo', naziv: 'SEO Rast', opseg: 'Sve iz SEO Lokalno, do 25 ključnih riječi, 3 SEO teksta ili nove podstranice mjesečno, interno povezivanje, 2 kvalitetna linka mjesečno, praćenje konkurencije', jedinica: 'mjesečno', cijena: 774, bazna: 774, datum: '2026-12-01' },
  { sifra: 'TMB-SEO-PREMIUM', grupa: 'seo', naziv: 'SEO Premium', opseg: 'Sve iz SEO Rast, do 50 ključnih riječi, 5 tekstova mjesečno, SEO za kategorije i proizvode, više lokacija, linkovi s autoritativnih portala, prednost u redu', jedinica: 'mjesečno', cijena: 1123, bazna: 1123, datum: '2026-12-01' },
  { sifra: 'TMB-OGLASI-SETUP', grupa: 'oglasi', naziv: 'Postavljanje oglašavanja', opseg: 'Oglasni računi, praćenje konverzija (GA4, Meta Pixel i Conversions API, Consent Mode), publike i prve kampanje, rok 7 radnih dana', jedinica: 'jednokratno', cijena: 349, bazna: 349, datum: '2026-12-04' },
  { sifra: 'TMB-OGLASI-SETUP-K', grupa: 'oglasi', naziv: 'Postavljanje oglašavanja za klijente', opseg: 'Isto kao postavljanje, za klijente kojima smo izradili web ili imaju TMBingo ili Pro paket', jedinica: 'jednokratno', cijena: 249, bazna: 249, datum: '2026-12-04' },
  { sifra: 'TMB-OGLASI-START', grupa: 'oglasi', naziv: 'AI oglasi Start', opseg: 'Jedna platforma (Meta ili Google), do 2 kampanje, 6 novih kreativa mjesečno, AI ciljanje i testiranje, mjesečni pisani izvještaj', jedinica: 'mjesečno', cijena: 397, bazna: 397, datum: '2026-12-04' },
  { sifra: 'TMB-OGLASI-RAST', grupa: 'oglasi', naziv: 'AI oglasi Rast', opseg: 'Meta i Google (Advantage+, Performance Max), do 5 kampanja, remarketing, A/B testovi, 12 kreativa mjesečno uključujući kratki video, izvještaj svaka 2 tjedna', jedinica: 'mjesečno', cijena: 697, bazna: 697, datum: '2026-12-04' },
  { sifra: 'TMB-OGLASI-PREMIUM', grupa: 'oglasi', naziv: 'AI oglasi Premium', opseg: 'Meta, Google i TikTok, do 10 kampanja, 20 kreativa mjesečno, testiranje landing stranica, tjedni pisani izvještaj; na dio budžeta za oglase iznad 8.000 € mjesečno dodaje se 10 %', jedinica: 'mjesečno', cijena: 1097, bazna: 1097, datum: '2026-12-04' },
  { sifra: 'TMB-KAMP-START', grupa: 'kampanje', naziv: 'AI kampanja Start', opseg: 'Jedan proizvod, jedan koncept, 12 gotovih kadrova u tri formata (4:5, 9:16, 16:9), 2 kruga izmjena, rok 10 radnih dana', jedinica: 'jednokratno', cijena: 990, bazna: 990, datum: '2026-12-24' },
  { sifra: 'TMB-KAMP-SIGNATURE', grupa: 'kampanje', naziv: 'AI kampanja Signature', opseg: 'Do 3 proizvoda, 2 koncepta, 24 kadra s izmišljenim modelima, video od 15 sekundi, 3 kruga izmjena, rok 15 radnih dana', jedinica: 'jednokratno', cijena: 1890, bazna: 1890, datum: '2026-12-24' },
  { sifra: 'TMB-KAMP-MAISON', grupa: 'kampanje', naziv: 'AI kampanja Maison', opseg: 'Do 6 proizvoda, 3 koncepta, 40 kadrova, 3 videa od 15 do 20 sekundi, kadrovi za web, oglase, katalog i plakat, knjiga kampanje, rok 20 radnih dana', jedinica: 'jednokratno', cijena: 3490, bazna: 3490, datum: '2026-12-24' },
  { sifra: 'TMB-KAMP-MJESECNO', grupa: 'kampanje', naziv: 'AI kampanja mjesečno', opseg: '15 novih kadrova i jedan video mjesečno u odobrenom stilu kampanje, najmanje 3 mjeseca', jedinica: 'mjesečno', cijena: 690, bazna: 690, datum: '2026-12-24' },
];

export const eur = (n) => n.toLocaleString('de-DE') + ' €'; // 1490 → "1.490 €"
export const datumHr = (iso) => { const [g, m, d] = iso.split('-').map(Number); return `${d}. ${m}. ${g}.`; };

// ime datoteke prema pravilniku: OIB, sva prodajna mjesta, usluge, broj pohrane, vrijeme GGGGMMDD_SSMM
export const imeCsv = () => `${OBRT.oib}_ZA_SVA_PRODAJNA_MJESTA_USLUGE_${String(VERZIJA).padStart(3, '0')}_${VRIJEDI_OD.datum.replace(/-/g, '')}_${VRIJEDI_OD.vrijeme.replace(':', '')}.csv`;
