# Gigzen — website

Gigzen works in three wings: **Gigzen Mobility** (Waggle), **Gigzen Labs** (Populace) and **Gigzen Civic** (technology for cities and states). Logo files are in [`brand/`](brand/).

Static site. No build step, no dependencies.

Design: the home and Civic pages share `gz.css` (midnight navy, the logo's indigo as the accent, cyan for figures on dark ground; Sora and Inter; square corners and a strict grid). The hero picture is the slot for a background video.

Motion: `fx.css` + `fx.js` add the scroll progress bar, word-by-word headlines, the delivery route over the hero photo, phone screens that step through real app screenshots, tilting cards, the self-drawing history line and slow photo drift (home, Civic and Waggle pages). It is decoration only: without it the pages keep their layout and text, and visitors with reduced motion or data saver on get the still page.

**Live:** https://shakhtar-sankur.github.io/gigzen/

| File | Page |
|---|---|
| `index.html` | Company site — products, directors, contact |
| `test-report.html` | Full engineering test report, including what was *not* tested |
| `product-sheet.html` | One-page product sheet |
| `civic.html` | Gigzen Civic: technology for cities and states |
| `populace.html` | Populace product page |
| `privacy.html` | Waggle privacy policy (used by Google Play) |
| `terms.html` | Waggle terms of service, including the content policy Play requires |
| `delete-account.html` | Account and data deletion instructions (used by Google Play) |

Hosted with GitHub Pages from the `main` branch, root folder.

## The other two properties

| Product | Site | Repository |
|---|---|---|
| Waggle | https://shakhtar-sankur.github.io/gigzen/waggle.html | [waggle](https://github.com/Shakhtar-Sankur/waggle) |
| Populace | https://shakhtar-sankur.github.io/populace/ | [populace](https://github.com/Shakhtar-Sankur/populace) |
