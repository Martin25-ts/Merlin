# MERLIN Dashboard

MERLIN, Merchant Livin Intelligence, is a client-side geospatial dashboard for Bank Mandiri branch teams to analyze Livin Merchant acquisition opportunities across five SASAR areas.

## Features

- Client-side Excel upload, validation, parsing, replacement, and download.
- IndexedDB persistence for parsed data and the exact latest uploaded Excel file.
- Real OpenStreetMap tiles with Leaflet and React Leaflet.
- Branch marker, five SASAR polygons, merchant markers, hover popups, and click detail panels.
- KPI cards, filters, area summary, area analytics, target achievement, and ranking tables.
- Blank template generation when no current Excel exists.
- No backend, no API routes, no database, no authentication, and no Google APIs.

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- ShadCN-style UI primitives with local Tailwind classes
- Zustand
- Leaflet and React Leaflet
- SheetJS / xlsx
- IndexedDB

## Folder Structure

```text
app/                 Next.js app entry, layout, and global styles
components/          Layout, dashboard, map, and upload UI
lib/                 Excel, geo, analytics, storage, formatting helpers
store/               Zustand dashboard store
types/               Shared TypeScript interfaces
public/data/         Official areas.json
public/templates/    merchant_template.xlsx and merchant_sample.xlsx
docs/                Schema, CPA rule, and UI reference
scripts/             Excel template/sample generation script
```

## Excel Template

The workbook uses `CONFIG`, `MERCHANT`, and optional `TARGET` sheets. `CONFIG` stores `branch_code`, `branch_name`, and `update_date`. `MERCHANT` follows `docs/excel-schema.md` exactly. `TARGET` stores area-level targets for LVM, EDC, KUR, and MTR.

## areas.json

`public/data/areas.json` is the official source for branch details, map center, marker, zoom, SASAR names, colors, and polygon coordinates. Coordinates use Leaflet order: `[latitude, longitude]`.

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local URL printed by Next.js.

## Upload Excel

Click `Upload Excel`, choose `merchant.xlsx`, and MERLIN validates the workbook before replacing the current dataset. If validation fails, the existing valid dataset remains untouched.

## Download Current Excel

Click `Download Current Excel`. If data was uploaded, MERLIN downloads the exact stored file as `merchant_current.xlsx`. If no data exists, MERLIN generates `merchant_template.xlsx`.

## Replace Dataset

Upload a new valid workbook. MERLIN deletes the old browser dataset and stores the new parsed data plus the original file in IndexedDB.

## Clear Dataset

Click `Clear Data` and confirm. MERLIN deletes parsed merchants, targets, metadata, and the uploaded Excel from IndexedDB, then returns to the empty state while keeping the real map and SASAR polygons visible.

## Point-In-Polygon

Each merchant latitude/longitude is tested against polygons from `areas.json`. If multiple polygons match, MERLIN assigns the first polygon by ascending area id. If none match, the merchant is assigned `Outside Area`.

## Ranking Formulas

Top Value Merchant (LVM):

```text
Final Score = 80% CPA Score + 20% Rating Score
CPA Score = cpa / max_cpa_among_lvm_merchants * 100
Rating Score = rating / 5 * 100
```

Top Prospect Merchant (Non LVM):

```text
Final Score = 60% Rating Score + 40% Review Count Score
Rating Score = rating / 5 * 100
Review Count Score = review_count / max_review_count_among_non_lvm_merchants * 100
```

CPA is never used for Non LVM prospect ranking.

## Target Achievement

Target achievement is calculated only for named SASAR areas, not `Outside Area`.

```text
Achievement = actual / target * 100
Overall Achievement = average of available achievement percentages
```

If a target is zero or missing, MERLIN displays `-`. Achievement is not capped at 100%.

## Deployment To Vercel

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Use `npm install` and `npm run build`.
4. Deploy as a static-friendly Next.js app. No environment variables are required.

## Deployment To Cloudflare Pages

1. Push the project to a Git repository.
2. Create a Cloudflare Pages project.
3. Set build command to `npm run build`.
4. Set output directory to `out`.
5. Deploy. The app uses browser-only IndexedDB and OpenStreetMap tiles.

## Leaflet / Next.js Troubleshooting

- Keep Leaflet map rendering inside client components.
- Use dynamic import with `ssr: false` for `MapView`.
- Avoid direct `window` or `document` access during server rendering.
- Use div markers to avoid broken default Leaflet marker image paths.
- Import `leaflet/dist/leaflet.css` from global styles.

## Generate Template Files

```bash
npm run generate:templates
```

This regenerates `public/templates/merchant_template.xlsx` and `public/templates/merchant_sample.xlsx`.
