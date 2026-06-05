# Validation

Use this checklist to confirm the estimator is working as expected after changes.

## Automated Checks

Run these commands from the project root:

```bash
npm run build
npm run lint
```

Expected result:

- Build completes successfully.
- Lint completes without new errors.

## Manual Smoke Test

1. Start the app with `npm run dev`.
2. Confirm the Rooms tab loads without console errors.
3. Edit a room name, dimensions, coat count, and quality.
4. Toggle walls and ceiling painting on and off.
5. Confirm the room totals and overall totals update immediately.
6. Add a room and remove a room to verify list updates work.
7. Switch to the summary tab and confirm the aggregate values render.

## Manual Calculation Examples

Use the Add room button to create a room with the values below, then compare the app output against the hand calculation.
These examples were entered in the running UI and verified against the displayed values before being documented here.

### Example 1: Standard quality, walls and ceiling painted

- Length: `4.0 m`
- Width: `3.0 m`
- Height: `2.4 m`
- Paint walls: `on`
- Paint ceiling: `on`
- Coats: `2`
- Quality: `Standard`

Hand calculation:

- Wall area: `2 * (4.0 + 3.0) * 2.4 = 33.6 m²`
- Ceiling area: `4.0 * 3.0 = 12.0 m²`
- Paintable area: `45.6 m²`
- Paint litres: `((33.6 * 2 * 1.1) / 10) + ((12.0 * 2 * 1.1) / 12) = 9.592 L`
- Paint cost: `9.592 * 52 = 498.78 AUD`
- Labour hours: `(45.6 * 2) / 8 = 11.4 h`
- Labour cost: `11.4 * 65 = 741.00 AUD`
- Total: `1,239.78 AUD`

Expected app output:

- Wall area: `33.6 m²`
- Ceiling area: `12.0 m²`
- Paint needed: `9.6 L`
- Room total: `$1,240`

### Example 2: Budget quality, walls only

- Length: `5.0 m`
- Width: `2.5 m`
- Height: `2.4 m`
- Paint walls: `on`
- Paint ceiling: `off`
- Coats: `1`
- Quality: `Budget`

Hand calculation:

- Wall area: `2 * (5.0 + 2.5) * 2.4 = 36.0 m²`
- Ceiling area: `0.0 m²`
- Paintable area: `36.0 m²`
- Paint litres: `(36.0 * 1 * 1.1) / 10 = 3.96 L`
- Paint cost: `3.96 * 28 = 110.88 AUD`
- Labour hours: `(36.0 * 1) / 8 = 4.5 h`
- Labour cost: `4.5 * 65 = 292.50 AUD`
- Total: `403.38 AUD`

Expected app output:

- Wall area: `36.0 m²`
- Ceiling area: `0.0 m²`
- Paint needed: `4.0 L`
- Room total: `$403`

## Common Failure Modes

- `Cannot read properties of undefined (reading 'map')`: room state was not initialized.
- Missing export errors: the app is importing a helper name that does not match `src/utils/calculations.js`.
- Badge lookup issues: the room quality value does not match one of the keys in `QUALITY_BADGE`.
