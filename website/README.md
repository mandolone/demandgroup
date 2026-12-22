# Demand Group storefront

The public site has a curated homepage, `/watch-faces/` catalog, and an individual static page for every product. The existing GitHub Pages hosting remains `main:/docs`; matching assets and framework routes are also generated.

## Update a product

- Edit `website/products.json`. Titles, packages and release status must come from the owner or a verified Google Play listing. An unannounced product uses `coming-soon`, with no invented package or purchase link.
- The three previews added on 2 November 2026 are Flat Earth, Long Distance Call and Megastructure. Solar Flare and Grunge Rock were verified against Demand Group’s public Google Play listings.
- `legacy-products/` retains the original product galleries, videos, installation details and footer/support content from the former homepage. The generator moves these intact to their own product pages.
- Store optimized images in both `public/products/` and `docs/products/`. New release images use the existing approved artwork, with proportional resizing/WebP encoding only; source filenames and hashes are in `media-provenance.json`. AI campaign mockups and illustrated personalization examples are labelled separately from original dial captures.
- Run `npm run build:storefront` and `npm test`. Commit generated `docs`, `public` and `app` copies together. Adding another known product is a data/content update, not another homepage section.
- On 4 November 2026, Long Distance Call (`com.watchfacestudio.longdistancecall`) and Megastructure (`com.watchfacestudio.blamelike`) were verified on Google Play and marked available, with their purchase links enabled. Flat Earth remains a studio preview.
- The companion discovery feed remains `/catalog/watchfaces.json`, with its existing schema and sync job. Pre-launch website previews are intentionally excluded from it. Mark a preview available and provide its real package only after release is verified.

## Browsing behavior

The catalog initially shows 12 cards and reveals another 12 on request. Collection, availability, search, order and expanded count are kept in the URL; returning from a detail page restores that selection. Every product link is present in static HTML for accessibility and discovery without JavaScript. No analytics, email capture, new backend, or paid hosting was added.

The homepage hero cycles through the five latest campaign banners and Megastructure. Visitors can select a banner, use Previous/Next, or pause playback. Reduced-motion preferences disable autoplay. Latest releases use the same campaign art, while the rest of the homepage and catalog display transparent dial previews. On phones, the Latest rail can be moved manually. The Exclusive promotion remains private and separate.

## Research checked on 2 November 2026

- AMOLED Watch Faces: search, collection filters, sorting and Load More — https://amoledwatchfaces.com/
- BALLOZI: limited product groups and total result count — https://balloziwatchfaces.com/
- Matteo Dini: search and recent product cards — https://www.matteodinimd.com/
- Baymard’s product-list research supports user-controlled incremental loading — https://baymard.com/blog/product-listing-page-plp-ux
- Nielsen Norman Group discusses visibility and control limitations of automatic carousels — https://www.nngroup.com/articles/designing-effective-carousels/


## 1 December 2026: released catalog and social bio page

The public storefront now contains all 21 products verified in the official Google Play feed. LACUNA and Chinese Zodiac: Imperial have their own product pages; Flat Earth is available and has its verified purchase destination. These statuses supersede the November preview notes above.

`/links/` is the permanent social bio destination. Orange, Solar Flare and Zodiac are featured first, followed by three recent releases. Other faces remain available through native progressive disclosure and a small client-side search. Each face has an original image, concise description and direct Google Play link. No visitor analytics or new cookies were added. Existing site privacy/support pages remain in place.

Twenty products have user-initiated video previews, shared with the product pages. Video sources are attached only after opening a preview; playback starts muted, has native controls, and pauses when closed, hidden or when another preview opens. Native details and direct video links work without JavaScript. Ukiyo Wave has authentic stills because the available promotional clip does not demonstrate its actual motion.

`website/bio-page.mjs`, `bio.css`, `bio.js` and `preview.css` are source files; `build-storefront.mjs` generates matching `docs`, `public` and framework copies. Product video metadata is in `products.json`; source filenames/hashes and media transformations are documented in `web-preview-provenance.json`. Previews are editor recordings or native-artwork compositions, with example data; they are not labelled as hardware recordings. LACUNA uses only the weather segment, excluding the simulated tap sequence.

Use the bio URL for profile links; stories about a particular face should point straight to its Google Play listing or individual product page. Do not treat tagged buttons as collected analytics: no click counter is installed.


## KilnSky and Metal Quad release update

KilnSky (`com.demandgroup.urlo.ceramic`) was already in the live companion feed but missing from the storefront. Metal Quad (`com.demandgroup.metalquadsport`) is now added to both. Both listings were fetched directly from Google Play and validated against Demand Group’s developer ID; titles, short descriptions and icons come from those public listings. The storefront, homepage latest releases, social bio page and sitemap include both released products. The companion schema is unchanged, with all previous entries preserved.

The new static images are byte-identical copies of the official store icons; their source URLs and hashes are in `media-provenance.json`. No older local editor recording was substituted for a current product image.
