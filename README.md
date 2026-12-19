# Electric4Load Studio

Electric4Load Studio is a Khmer/English electrical load, cable sizing, and breaker sizing calculator, offered as a 30-day demo on each browser.

## Features

- Lighting design using the lumen method, with editable room illuminance presets, user-added room types saved in browser storage, automatic selected-quantity updates when lamp lumens change, and a live 3D layout preview with interactive zoom, rotation, and Lux/Lumen analysis
- Load and current calculations
- Panelboard demand active/reactive/apparent power (P/Q/S) calculations and dashboard
- Main cable profiles (Cu/Al and PVC/XLPE) and MCB/MCCB family selection, with breaker ratings checked against the existing IEC reference tables; insulation profile is informational and does not change the simplified ampacity values
- Detailed cable-route choices and circuit-grouping factors; route variants reuse simplified conduit, tray/free-air, and direct-buried ampacity estimates, so verify final sizing against the actual installation and applicable cable/standard data
- IEC cable family, insulation, and core-construction reference selection in the load calculator; the profile is saved/exported for reference and intentionally does not alter ampacity sizing
- Voltage-drop checks
- Underground cable ampacity estimates using IEC 60364 Method D2 reference conditions; site-specific correction factors and manufacturer data must be checked
- LV, MV, and HV load-current presets; MV/HV breaker and cable selection is intentionally not performed by the LV tables
- Khmer, bilingual, and English interfaces
- Practice exercises
- About profile with a downloadable professional background PDF
- Cloudflare Web Analytics with a browser-level opt-out
- Public all-time visit counter backed by Cloudflare D1
- No account required

## Demo period

The 30-day period starts the first time the app is opened in a browser and is stored in that browser's local storage. The app displays the remaining days and blocks access after the period expires. Clearing browser data or using another browser/device can reset the timer, so this demo limit is not suitable for enforcing paid access.

The source is MIT-licensed. People who obtain a copy may use and redistribute that copy under the license terms, including after the hosted demo period ends.

## Run locally

Open `index.html` in a browser.

## GitHub Pages

The repository can be published directly with GitHub Pages by selecting `index.html` as the site root.

## Public visit counter setup

The footer counter needs a Cloudflare Worker and D1 database; GitHub Pages cannot store shared counts itself.

1. Create a D1 database named `electroload-public-counter`.
2. Run [`cloudflare/schema.sql`](cloudflare/schema.sql) against that database.
3. Deploy [`cloudflare/worker.js`](cloudflare/worker.js) using [`cloudflare/wrangler.toml`](cloudflare/wrangler.toml), replacing `database_id` with the database ID and binding the database as `DB`.
4. Set `PUBLIC_VISIT_COUNTER_API` in `index.html` to the deployed Worker URL (for example, `https://electroload-public-counter.<account-subdomain>.workers.dev`), then publish the site again.

The public counter records one visit per browser tab session; reloads in that session do not add another. The Worker stores only an aggregate total. Visitors can disable both the counter and Cloudflare Web Analytics using the footer control.

## License

Licensed under the MIT License. See [LICENSE](LICENSE).
