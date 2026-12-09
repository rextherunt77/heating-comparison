# Heating Comparison

Vertailee lämmitysmuotojen (ilmalämpöpumput, leivinuuni, takka, puubriketti, suora sähkölämmitys) lämmön hintaa (snt/kWh) pörssisähkön hinnan ja ulkolämpötilan mukaan.

- Pörssihinta: spot-hinta.fi (nykyinen tunti, tänään ja huomenna), porssisahko.net (eilinen)
- Lämpötila: Open-Meteo
- Kirjastot (React, Recharts, htm) ovat `vendor/`-kansiossa, joten sivu toimii ilman CDN:ää.

Avaa `index.html` selaimessa tai GitHub Pagesissa.

## Ilmoitukset (1.12.0)

Asetuksista voi kytkeä päälle ilmoitukset, kun halvin lämmitystapa vaihtuu (esim. "Ilmalämpöpumppu halvempi kuin leivinuuni klo 22–07"). Hiljainen aika (oletus 22–07), ennakkoaika ja vähimmäiskesto ovat valittavissa. Sovelluksella ei ole palvelinta: ilmoitukset lasketaan puhelimessa viimeksi haetusta 48 h ennusteesta. Ne näkyvät, kun sovellus on auki tai taustalla; Android-Chromessa asennettu sovellus tarkistaa ne myös suljettuna (Periodic Background Sync). iPhonessa sovellus pitää lisätä Koti-valikkoon (iOS 16.4+).
