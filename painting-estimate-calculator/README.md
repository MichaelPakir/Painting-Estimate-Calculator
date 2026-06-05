# Painting Estimate Calculator

React + Vite app for estimating the cost of painting interior rooms. It lets you edit room dimensions, toggle wall and ceiling painting, choose a paint quality, and see the estimate update in AUD.

## Setup

```bash
npm install
npm run dev
```

The app runs with Vite and React 19. Open the local URL shown by the dev server.

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- ESLint

## What Works

- Multiple rooms load from `INITIAL_ROOMS`.
- Each room supports editing name, size, ceiling height, coats, paint toggles, and paint quality.
- The app calculates wall area, ceiling area, paintable area, paint litres, paint cost, labour hours, labour cost, and total project estimate.
- The Rooms tab shows per-room cards plus project totals.
- The Summary tab shows aggregate metrics and a per-room breakdown table.
- Calculation assumptions can be shown or hidden from the summary view.

## What Is Unfinished

- `SummaryTab.jsx` is functional, but it still reads like a prototype and could be polished for layout and hierarchy.
- There is no persistence yet, so edits disappear on refresh.
- There is no export to PDF, CSV, or shareable quote format.
- Assumptions are hard-coded in `src/constants/rooms.js` rather than editable in the UI.
- The app has build validation, but no dedicated automated test suite yet.

## What I Would Do Next

1. Add persistence with local storage first, so room edits survive refresh.
2. Turn assumptions into an editable settings panel with live recalculation.
3. Add export options for quote and summary output.
4. Tighten the summary UI and make the totals easier to scan.
5. Add automated tests for calculation helpers and key room-editing flows.

## Formula Overview

For each room, the app computes:

- Wall area: `2 * (length + width) * height` when walls are painted.
- Ceiling area: `length * width` when the ceiling is painted.
- Paint litres: surface area multiplied by coats and waste factor, then divided by coverage.
- Paint cost: litres multiplied by the selected quality price.
- Labour cost: painted area multiplied by coats, then scaled by labour productivity and labour rate.

## Validation

```bash
npm run build
npm run lint
```

See [VALIDATION.md](VALIDATION.md) for manual examples and some checks.
