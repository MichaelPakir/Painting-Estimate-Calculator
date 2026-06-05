import { ASSUMPTIONS } from "./../constants/rooms"

const toNumber = (value, fallback = 0) => {
  const numeric = Number(value)
  return Number.isFinite(numeric) ? numeric : fallback
}

export const calcRoom = (r) => {
  const length = toNumber(r.length)
  const width = toNumber(r.width)
  const height = toNumber(r.height)
  const coats = Math.max(1, Math.trunc(toNumber(r.coats, 1)))

  const wallArea = r.paintWalls ? 2 * (length + width) * height : 0

  const ceilArea = r.paintCeiling ? length * width : 0

  const paintableArea = wallArea + ceilArea

  const wallLitres = r.paintWalls
    ? (wallArea * coats * ASSUMPTIONS.wasteFactor) / ASSUMPTIONS.wallCoverage
    : 0

  const ceilLitres = r.paintCeiling
    ? (ceilArea * coats * ASSUMPTIONS.wasteFactor) / ASSUMPTIONS.ceilingCoverage
    : 0

  const litres = wallLitres + ceilLitres

  const paintCost = litres * ASSUMPTIONS.prices[r.quality]

  const labourHours = (paintableArea * coats) / ASSUMPTIONS.labourProductivity

  const labourCost = labourHours * ASSUMPTIONS.labourRate

  return {
    wallArea,
    ceilArea,
    paintableArea,
    litres,
    paintCost,
    labourHours,
    labourCost,
  }
}

export const fmt = (n, dec = 1) => Number(n).toFixed(dec)

export const fmtAUD = (n) =>
  "$" +
  Number(n)
    .toFixed(0)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
