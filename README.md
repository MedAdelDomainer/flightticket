# FlightTicket.co.uk

Static flight comparison site (Astro) deployed on GitHub Pages.

- Prices: Travelpayouts Data API, fetched daily by GitHub Actions (`scripts/fetch-data.mjs`, secret `TP_TOKEN`).
- Search: Aviasales White Label on `search.flightticket.co.uk` (set `WL_LIVE: true` in `src/data/site.js` once live).
- Routes, airports and destinations: `src/data/places.js`.
