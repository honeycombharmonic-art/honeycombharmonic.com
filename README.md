# Honeycomb Harmonic website

The production source for https://honeycombharmonic.com.

- GitHub: `honeycombharmonic-art/honeycombharmonic.com`
- Production branch: `main`
- Netlify project: `honeycombharmonic-com`
- Netlify site ID: `3c40de16-84f6-42af-b16b-cd716dac7ae4`
- Build: none. Publish directory: repository root.

Static HTML, CSS, and progressive enhancement scripts. Navigation, reading, product information, the launch form, and email links work without JavaScript. Scripts add the mobile menu, copy-email feedback, catalog filters, and a browser-local launch list.

## Content and assets

- Book excerpts reproduce the canonical original/approved passages. The book remains a manuscript in development.
- Harmonic Touch uses the November 27 reconciled ingredient direction: four core drafts and a separate Grip additive, all unreleased with percentages unassigned. The prelaunch store presents ten concepts with proposed USD prices, development ingredients, comparison, and launch-interest registration. No final retail prices, release date, assay, finished formula, clinical claims, or tested holder compatibility are asserted.
- Balm, refill, and Reserve price proposals derive from September 29 planning bands. Pumpable prices include a provisional packaging allowance; book, holder, and Grip prices are new estimates. These are not validated margins or manufacturer quotes.
- The book, balm, and holder use photorealistic studio visualizations. Current assets use `book-adam-*`, `campaign-adam-*`, `balm-studio-v5-*`, `balm-open-*`, `pump-study-*`, `refill-study-*`, and `holder-studio-v2-*`. Developmental status and cover-concept labels remain visible. The source logos, cap master, and holder CAD are authoritative; artistic pictures do not replace them.
- The tongue depressor is permanently excluded. The current editable holder scene also excludes the stick and balm dab. Never restore retired stick imagery.
- The original photography and emblem remain in `assets/`. Smaller WebP derivatives serve the redesigned pages.
- The interface uses a native sans-serif stack, with locally available DM Sans as fallback. Book passages use a readable serif face. Existing font assets retain their OFL licenses.
- Actual session photographs retain their original color and people. Only responsive resizing and compression are applied. Superseded synthetic pictures are retired from the public asset directory.
- Existing Fascial Reconstruction article bodies are preserved; their shared navigation and footer use the new design. The redesign does not constitute scientific verification of their claims.

## Routing and contact

`_redirects` owns route mapping and real 404 responses. `netlify.toml` sets the publish directory. `_headers` owns security and cache headers. Avoid a homepage catch-all: it hides missing content.

Contact uses explicit mailto links and a copy-address fallback. Netlify Forms is enabled for the `launch-interest` form. Verify form registration and a persisted test submission after deployment. No payments or orders are taken. See `/privacy` for the local launch list and submitted information.

## Deployment

Commit changes to GitHub and let Netlify build from `main`. Confirm the production deploy's `commit_ref` and verify the custom domain afterward. Do not substitute a manual upload for the Git-backed production flow.

The October 20, 2026 redesign was checked at 320, 390, 768, and 1440 CSS pixels, with keyboard navigation, no JavaScript, reduced motion, real 404 behavior, internal routes, and an automated accessibility audit.

The subsequent Apple-referenced dark visual system and production imagery direction are documented in DESIGN.md.

## November 27 ingredient reconciliation

The formula direction is drawn from the reconciled Harmonic Touch Current Ingredient Lists, November 27, 2026. Hemisqualane and refined avocado are included in all five drafts. Bamboo is listed simply as bamboo silica near the end of the current ingredient lists. Free oleic acid belongs to the CBD jar only; castor and rosin belong to Grip. Silk and optional oil comparisons remain unelected. The jar’s 10–12 minute working window is an unverified target. Product use sections describe intended routines, not validated development-sample protocols. The three current packaging ingredient views now mirror the current ingredient selections. Prices, checkout state, artwork, manuscript passages, and launch form behavior are unchanged.

## November 27 wooden-lid and educational copy update

The seven current jar-top image families use `*-walnut-perspective-v3-*` at 1536 and 800 pixels. The correction preserves the curved six-scallop design and aligns the lid’s orientation and foreshortening with the jar and camera. It replaces the earlier interpretation that changed the outer walls. The black underside QR and centered reverse text remain. The expanded material guide and product application sequences explain the current ingredients and distinguish intended roles from measured results. Creature Comfort and lip-format development are included without new catalog SKUs, pricing, potency, edition numbers or release claims.

Latest correction: jar underside and both pump reverses now carry the current ingredient lists and retain their product QR destinations. Active views and download links use the three `*-current-v4-*` families. No sunflower ingredient or carrier is included.

## Google advertising tag

Google Ads supplied container `GTM-NX7QDBSD` on December 1, 2026. Its installation snippet appears once immediately after `<head>` on every HTML page. `_headers` permits the specific Google Ads endpoints and the SHA-256 hash of the initializer; it does not enable arbitrary inline scripts or eval. If the initializer changes, recompute its CSP hash. Keep the same installation on new pages. The privacy page describes this measurement. Conversion actions and advertising campaigns are managed separately in Google Ads; this code does not create either.

## December 1 four-section site structure

The global navigation is Philosophy, Bodywork, Product Line, and Contact. Philosophy introduces Anson and links to the manuscript and journal; Bodywork distinguishes current practice from the developing professional inquiry. Product detail, the saved launch list and existing launch-interest form retain their original behavior.

Contact contains the static Netlify form honeycomb-community. Required fields are email and explicit email consent; name is optional and interest defaults to the whole project. Links may preselect writing, bodywork or products through the interest query parameter. The success route is /join-thanks. It is an interest signup, not an account, reservation or paid membership. No automated welcome email or publication cadence is promised. Verify form registration and a persisted submission after any form change.

The reference brief is retained in the campaign workspace under outputs/website-funnel-2026-12-01. The structural references are Acquisition.com (offer clarity), SARGA (practice, products and education), OSEA (product explanation), and On Being (a thoughtful introduction to the philosophy). Their claims and results are not adopted as evidence for our products or practice.
