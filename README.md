# Villa Gabi · Lucca

[Guest guide](https://albertoguiggiani.github.io/villa-gabi/) · [Printable QR card](https://albertoguiggiani.github.io/villa-gabi/qr-print.html)

The guide is a static site in English, Italian and German. Open `index.html` in a browser to preview it. No build, package installation or server is required. GitHub Pages publishes the root of `main`. Keep `.nojekyll` at the root so Pages serves these files without Jekyll processing.

## Update the guide

Edit `content.js`. It holds the property information, translations and print captions. Look for `pending` to find missing details. Replace it with a quoted value shared by all languages or with a translation such as `t("Monday", "Lunedì", "Montag")`. For a shop or restaurant, update both its name and the Maps search or URL in the same row.

Everything published here, including Git history, is public. Use only the dedicated property contacts. Keep guest records, personal contacts, security instructions and private credentials out of the repository.

Before publishing, open each language on a narrow screen, expand the sections and check the call, WhatsApp and Maps destinations. Try the copy button over HTTPS. If clipboard access is blocked, the guide selects the network name for manual copying.

## Print the card

The public print page contains only the guest guide code. Keep the combined A4 sheet with the Wi-Fi code outside this repository.

Open the print link above and print at 100% on A4 or US Letter with browser headers and footers off. Trim to the 5 × 7 inch frame and test a scan before displaying it. The QR image is local and contains only the guest guide URL. If the site moves, update `property.url` and regenerate `assets/guide-qr.svg` for the same address.

## Assets

The Tuscan landscape is an illustration. DM Sans and EB Garamond are served locally with their SIL Open Font Licenses in `assets/fonts/`.
