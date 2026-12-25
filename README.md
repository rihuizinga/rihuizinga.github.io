# Portfolio Rachelle Huizinga

Een nagebouwde versie van de Framer-site. Hij is gemaakt met [Astro](https://astro.build) en wordt gehost op Netlify.

## Een nieuw project toevoegen

1. Zet je afbeeldingen in `public/images/projects/`.
2. Kopieer `src/content/projects/_voorbeeld.md` en geef de kopie een nieuwe naam, bijvoorbeeld `mijn-project.md`. Die naam wordt het webadres: `/projects/mijn-project`.
3. Vul de gegevens bovenin in (titel, cover, rol, tags, enzovoort) en schrijf je verhaal eronder.
4. Klaar. Het project verschijnt vanzelf:
   - op de homepage als gestapelde kaart met de schuine linten (alleen met `featured: true`),
   - op de projectenpagina,
   - onder "Recent Case Studies" op de andere projectpagina's.

Met `order` bepaal je de volgorde op de homepage. Lager staat hoger.

## Een project met wachtwoord aanpassen

De nog niet uitgebrachte FHC-feature is alleen te lezen met een wachtwoord. De tekst en afbeeldingen staan versleuteld in `public/locked/`. De leesbare versie staat in `private/`; die map komt nooit in de repo, want die is openbaar.

1. Heb je de map `private/` niet? Zet het wachtwoord in `private/password.txt` en draai `npm run unlock -- new-fhc-feature`.
2. Pas `private/new-fhc-feature.md` aan. Afbeeldingen staan in `private/images/`.
3. Draai `npm run lock -- new-fhc-feature` en push. Een ander wachtwoord? Wijzig eerst `private/password.txt`.

De titel en korte omschrijving in `src/content/projects/new-fhc-feature.md` zijn wel openbaar.

## Teksten en links aanpassen

| Wat | Waar |
| --- | --- |
| Homepage | `src/pages/index.astro` |
| About-pagina (werkervaring, opleiding, skills, hobby's) | `src/pages/about.astro` |
| Cv-link, social media, woonplaats | `src/data/site.ts` |
| Kleuren en lettertypes | bovenaan `src/styles/global.css` |
| Animaties | `src/scripts/animations.js` |

## Lokaal bekijken

Je hebt [Node.js](https://nodejs.org) nodig (versie 20 of nieuwer).

```bash
npm install
npm run dev
```

Open daarna http://localhost:4321.

## Online zetten (GitHub Pages)

De site staat op https://rihuizinga.github.io en wordt gehost met GitHub Pages.

Zodra je een wijziging naar GitHub pusht (bijvoorbeeld met GitHub Desktop), bouwt GitHub de site automatisch opnieuw en zet hem online. Dat gebeurt met `.github/workflows/deploy.yml`; na een paar minuten zie je het resultaat. Hoe het gaat zie je onder het tabblad **Actions** van de repository.

De oude Framer-adressen (`/projects/munchrun---food-delivery-app-redesign` en `/projects/flowpay-fintech`) sturen door naar de nieuwe pagina's. Dat staat in `astro.config.mjs`.

## Statistieken

Op https://rihuizinga.github.io/analytics zie je hoeveel bezoeken je krijgt, hoe lang mensen kijken, welke pagina's ze openen en of ze je cv bekijken. Alleen jij kunt inloggen. De pagina staat niet in het menu en niet in Google.

De bezoeken worden bewaard in een gratis [Firebase](https://console.firebase.google.com)-project. Eenmalig instellen:

1. **Project:** maak een nieuw project. Google Analytics heb je niet nodig. Blijf op het gratis Spark-abonnement.
2. **Database:** ga naar *Firestore Database* en klik op *Create database*. Laat de naam op `(default)` staan, kies een Europese locatie en start in *production mode*.
3. **Regels:** open het tabblad *Rules*, vervang alles door de inhoud van `firestore.rules`, vul bij `JOUW_EMAIL` je Google-adres in en klik op *Publish*. Zet je adres niet in de repo, die is openbaar.
4. **Inloggen:** ga naar *Authentication*, zet bij *Sign-in method* Google aan en voeg bij *Settings > Authorized domains* `rihuizinga.github.io` toe.
5. **Koppelen:** voeg bij *Project settings > General > Your apps* een web-app toe en zet `apiKey`, `authDomain` en `projectId` in `src/data/analytics.ts`. Deze waarden mogen openbaar zijn.
6. Push naar `main`, open `/analytics` en log in. Je eigen bezoeken in die browser tellen vanaf dan niet meer mee. Log ook één keer in op je telefoon.

Tip: stuur je een sollicitatie? Zet `?ref=bedrijfsnaam` achter de link, dan zie je of er via die link gekeken is.

Er worden geen namen, IP-adressen of cookies opgeslagen. Bezoekers die "Do Not Track" of Global Privacy Control aan hebben staan, worden niet gemeten.
