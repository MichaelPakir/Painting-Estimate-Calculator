# Assumptions

These are the fixed calculation inputs used by the estimator in `src/constants/rooms.js`.

## Default Values

- Default ceiling height: `2.4 m`
- Wall paint coverage: `10 m2 per litre`
- Ceiling paint coverage: `12 m2 per litre`
- Waste factor: `1.1`
- Labour rate: `65 AUD per hour`
- Labour productivity: `8 m2 per hour`

## Paint Prices

- Budget: `28 AUD` per litre
- Standard: `52 AUD` per litre
- Premium: `89 AUD` per litre

## Room Defaults

The app loads the following rooms on startup:

- Living
- Kitchen
- Bedroom 1
- Hall
- Bedroom 2
- Bath
- Laundry

Each room starts with:

- Walls painted: `true`
- Ceiling painted: `true`
- Coats: `2`
- Quality: `Standard`

## Calculation Rules

- If walls are disabled, wall area and wall paint litres are treated as zero.
- If ceilings are disabled, ceiling area and ceiling paint litres are treated as zero.
- Total litres include the waste factor.
- Labour is calculated from painted area and coat count, not from litres.
- Total project cost is paint cost plus labour cost.

## Quality Mapping

- `Budget`, `Standard`, and `Premium` must match the keys in the pricing table.
- Room quality values should stay aligned with `QUALITY_BADGE` and `ASSUMPTIONS.prices`.
