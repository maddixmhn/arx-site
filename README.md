# ARX site

The English and Persian site follows the desktop, assistants and apps. See [the family map and migration plan](docs/FAMILY.md).

Run `node build.mjs && node --check public/arx.js && node --test test.mjs`. The build replaces dist/ and needs no packages. With Playwright and Chromium already available, run `node browser.cjs` after building. Set CHROME to an existing executable if needed. The browser check intercepts requests, uses a demo release and saves screenshots in dist/. Rebuild before distribution.

Edit products.mjs for product copy and build.mjs for the path. Public product pages and /updates request the latest stable GitHub release. Only uploaded nonempty packages get download links. Private products have no public lookup.

To reuse the identity, copy public/identity and public/fonts. Load identity/arx.css. Keep the mark at least 24 px high with clear space. Use the light mark on ink and the dark mark on paper. Use .go for primary actions and .quiet for secondary ones. The spacing unit is 8 px at the default font size. The about and update HTML fragments use the site's language selector and route links. Replace {{releases}} as in build.mjs and load public/releases.mjs for live files. The source artwork is from arx-plan/brand. Fonts are OFL. Site code is MIT.
