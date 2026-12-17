# Review Extractor page update

Status: [READY FOR UPLOAD]

## Updated
- Reworked `review-extractor/index.html` copy into natural US English.
- Added the requested SEO phrases in relevant page copy and metadata:
  - `review scraper`
  - `amazon review extractor`
  - `amazon review exporter`
  - `amazon review downloader`
  - `export amazon reviews to csv`
- Matched the product hero and content sections to the current ScrapeForge dark evergreen / mint / warm off-white design.
- Added `review-extractor/review-extractor.css` for page-specific styling without changing the shared root stylesheet.
- Added `review-extractor/review-extractor.js` to preserve the in-page YouTube demo behavior.
- Kept the existing product features, Free/Pro limits, pricing, checkout destinations, Chrome Web Store destination, privacy URL, support email, Terms, Refund Policy, and section IDs.
- Set the canonical and Open Graph URL to `https://scrapeforge-tools.store/review-extractor` as requested.

## Validation completed
- HTML parser check passed.
- One H1 found; no duplicate IDs found.
- All five requested SEO phrases found.
- Key checkout, Chrome Web Store, Privacy Policy, YouTube, support email, and canonical URL targets found.
- `review-extractor.js` and the shared root `script.js` passed `node --check`.
- Visual review on the live site is still pending; browser screenshot validation in this environment did not complete.

## Upload
Upload the three files in `review-extractor/` to the server's existing `/review-extractor/` directory. Keep the root `style.css` and root `script.js` from the homepage redesign in place. No changes to the Chrome extension itself are required.
