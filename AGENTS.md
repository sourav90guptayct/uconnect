# SEO metadata

- Mark route-overridable static and prerendered head tags as Helmet-managed (`data-rh="true"`) so hydration replaces fallback metadata rather than creating conflicting duplicates.

- Keep ConnectLH catalogue and dedicated model specifications in shared data consumed by the catalogue, model pages and datasheet generator; generate PDFs only from listed values and preserve official uploaded documents.
- Register dedicated product routes explicitly alongside generic product landing routes, with matching prerender metadata and static sitemap entries for discovery.

- Shopify is the source of purchasable product prices and stock; retain the technical catalogue separately and never invent sellable products or prices.
- Match Teltonika catalogue models to Shopify products by complete normalized model names, never substring, to prevent regional or PoE variants inheriting incorrect prices.
- Use Storefront API 2026-10 cart mutations and persist server-returned carts in Zustand; checkout uses only Shopify-returned URLs with channel=online_store in a new tab.
- Keep empty shop and dynamic purchase pages noindexed until sellable inventory and public content are ready.
- Preserve existing dish antenna page paths and QR destinations when correcting model labels, so printed box codes remain usable.
- Store model-specific installation manuals separately from datasheets in shared antenna data so support pages link to the correct document type.
- Keep dish antenna OEM compatibility and application content in shared data and one reusable section so catalogue and model pages stay consistent.

- The homepage's first paint is a static copy of the header and hero in `index.html` (`<template id="home-shell">`), with the first hero photo at fixed `/hero/*.webp` URLs; update it whenever `Header.tsx` or the top section of `Hero.tsx` changes, so the page doesn't jump when the app loads.
