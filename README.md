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
