# Villa Gabi · Lucca · Tuscany

[Guest guide](https://guide.villagabi.it/) · [Recycling guide](https://guide.villagabi.it/recycling.html) · [Printable QR card](https://guide.villagabi.it/qr-print.html)

This repository serves `guide.villagabi.it`. The [Villa Gabi homepage](https://villagabi.it/) lives in [villa-gabi-home](https://github.com/albertoguiggiani/villa-gabi-home). Keep the guide QR codes pointing directly to the guide so the homepage can change independently.

The guide is a static site in English, Italian, German, French and Spanish. Open `index.html` in a browser to preview it. No build, package installation or server is required. GitHub Pages publishes the root of `main`. Keep `.nojekyll` at the root so Pages serves these files without Jekyll processing.

## Update the guide

Edit `content.js`. It holds the property information, translations and print captions. Look for `pending` to find missing details. Replace it with a quoted value shared by all languages or with a translation in the order EN, IT, DE, FR, ES, such as `t("Monday", "Lunedì", "Montag", "Lundi", "Lunes")`. For a shop or restaurant, update both its name and the Maps search or URL in the same row.

Guests can choose a language at the top of either page. The guide remembers the selection in the browser. On a first visit it checks the browser’s preferred languages and falls back to English. To share a particular language, append `?lang=en`, `?lang=it`, `?lang=de`, `?lang=fr` or `?lang=es` to the guide or recycling URL.

Everything published here, including Git history, is public. Use only the dedicated property contacts. Keep guest records, personal contacts, security instructions and private credentials out of the repository.

Use Lucca and the localized name for Tuscany on the guide, and “Lucca · Tuscany” on the multilingual print cards. Keep Capannori in the emergency address, map destinations and Junker instructions so guests get the right local information.

### Recycling

Edit `recyclingContent` in `content.js`. The two pages share the same schedule and check-out instructions.

- Keep `schedule` in weekday order, with just the pickups guests put out. Each row gives the weekday number (Monday is 1), its translated name and the matching key from `bins`. Glass and residual waste are collected by the hosts.
- `evening` and `deadline` set the hours in local Italian time. The next pickup advances at the deadline in Europe/Rome. The guide repeats the regular week and has no holiday exceptions.
- Edit the examples in each bin's `yes`, `no` and optional `note` fields to update both the instructions and the item search. The Italian bin labels are searchable in all five languages.

Before publishing, open each language on a narrow screen, compare the next collection on both pages, and try searching for “pizza”, “Tetra Pak” and “Pyrex”. Expand the house sections and check the call, WhatsApp and Maps destinations. Try the copy button over HTTPS. If clipboard access is blocked, the guide selects the network name for manual copying.

## Print the card

The public print page contains only the guest guide code. Keep the combined A4 sheet with the Wi-Fi code outside this repository.

Open the print link above and print at 100% on A4 or US Letter with browser headers and footers off. Trim to the 5 × 7 inch frame and test a scan before displaying it. The QR image is local and contains only the guest guide URL. If the site moves, update `property.url` and regenerate `assets/guide-qr.svg` for the same address.

## Assets

The website uses transparent WebP copies of the family artwork in `assets/villa-wordmark.webp` and `assets/villa-illustration.webp`. Preserve the transparency so the page background shows through on iPhone. The print card uses the full logo in `assets/villa-gabi.webp`.

The collection-point image is an AI-edited version of the supplied reference. When replacing `assets/collection-point.webp`, check the description in `content.js`, the image dimensions in `recycling.js` and the marker position in `.photo .pin` in `recycling.css`.

DM Sans and EB Garamond are served locally with their SIL Open Font Licenses in `assets/fonts/`.
