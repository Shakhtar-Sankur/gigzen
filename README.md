# Gigzen — website

Gigzen works in three divisions: **Gigzen Mobility** (Waggle), **Gigzen Labs** (Populace) and **Gigzen Civic** (technology for cities and states). Logo files are in [`brand/`](brand/).

Static site. No build step, no dependencies.

Design: the home and Civic pages share `gz.css` (midnight navy, the logo's indigo as the accent, cyan for figures on dark ground; Sora and Inter; square corners and a strict grid). The hero picture is the slot for a background video.

Motion: `fx.css` + `fx.js` add the scroll progress bar, word-by-word headlines, the delivery route over the hero photo, phone screens that step through real app screenshots, tilting cards, the self-drawing history line and slow photo drift (home, Civic and Waggle pages). It is decoration only: without it the pages keep their layout and text, and visitors with reduced motion or data saver on get the still page.

**Live:** https://shakhtar-sankur.github.io/gigzen/

| File | Page |
|---|---|
| `index.html` | Group site: divisions, approach, leadership, contact |
| `test-report.html` | Full engineering test report, including what was *not* tested |
| `product-sheet.html` | One-page product sheet |
| `civic.html` | Redirect to the Gigzen Civic site |
| `waggle.html` | Redirect to the Gigzen Mobility site (the APK files stay here; the Mobility site links to them) |
| `populace.html` | Populace product page |
| `privacy.html` | Waggle privacy policy (used by Google Play) |
| `terms.html` | Waggle terms of service, including the content policy Play requires |
| `delete-account.html` | Account and data deletion instructions (used by Google Play) |

Hosted with GitHub Pages from the `main` branch, root folder.

## The Gigzen sites

Each division has its own site and its own design; all four share the Gigzen logo and the group bar at the top.

| Site | Address | Repository | Design |
|---|---|---|---|
| Gigzen Group | https://shakhtar-sankur.github.io/gigzen/ | gigzen | Navy, indigo and cyan · Sora |
| Gigzen Mobility · Waggle | https://shakhtar-sankur.github.io/gigzen-mobility/ | [gigzen-mobility](https://github.com/Shakhtar-Sankur/gigzen-mobility) | Black and lime · Plus Jakarta Sans |
| Gigzen Labs · Populace | https://shakhtar-sankur.github.io/populace/ | [populace](https://github.com/Shakhtar-Sankur/populace) (`docs/`) | Graphite and emerald · IBM Plex Sans |
| Gigzen Civic | https://shakhtar-sankur.github.io/gigzen-civic/ | [gigzen-civic](https://github.com/Shakhtar-Sankur/gigzen-civic) | Teal and saffron · Fraunces |

The original open-source Waggle rider app lives in [waggle](https://github.com/Shakhtar-Sankur/waggle).
