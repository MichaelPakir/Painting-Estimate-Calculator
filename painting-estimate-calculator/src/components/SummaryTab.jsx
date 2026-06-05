import React from "react"
import { useState } from "react"
import { fmt, fmtAUD } from "../utils/calculations"

const SummaryTab = ({
  calcs,
  totals,
  totalProject,
  showAssumptions,
  setShowAssumptions,
}) => {
  const metrics = [
    { label: "Total wall area", value: `${fmt(totals.wallArea)} m²` },
    { label: "Total ceiling area", value: `${fmt(totals.ceilArea)} m²` },
    { label: "Total paintable area", value: `${fmt(totals.paintableArea)} m²` },
    { label: "Paint required", value: `${fmt(totals.litres)} L` },
    { label: "Paint cost", value: fmtAUD(totals.paintCost) },
    { label: "Labour hours", value: `${fmt(totals.labourHours, 1)} hrs` },
    { label: "Labour cost", value: fmtAUD(totals.labourCost) },
  ]

  const tableHeaders = [
    "Room",
    "Walls m²",
    "Ceiling m²",
    "Paintable m²",
    "Litres",
    "Paint cost",
    "Labour hrs",
    "Labour cost",
    "Room total",
  ]

  return (
    <div>
      <div className="grid grid-cols-3 gap-2.5 mb-5">
        {metrics.map((m) => (
          <div key={m.label} className="bg-gray-50 rounded-lg px-3.5 py-3">
            <p className="text-xs text-gray-500 mb-1">{m.label}</p>
            <p className="text-xl font-medium text-gray-900">{m.value}</p>
          </div>
        ))}

        <div className="bg-blue-50 rounded-lg px-3.5 py-3 border-2 border-blue-600">
          <p className="text-xs text-blue-600 mb-1">Total project estimate</p>
          <p className="text-2xl font-medium text-blue-700">
            {fmtAUD(totalProject)}
          </p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {tableHeaders.map((h) => (
                  <th
                    key={h}
                    className="px-3 py-2.5 text-left text-xs font-medium
                                 text-gray-500 whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {calcs.map((c, i) => (
                <tr
                  key={c.id}
                  className={`border-b border-gray-100
                    ${i % 2 !== 0 ? "bg-gray-50" : "bg-white"}`}
                >
                  <td className="px-3 py-2 font-medium text-gray-800">
                    {c.name}
                  </td>
                  <td className="px-3 py-2 text-gray-600">{fmt(c.wallArea)}</td>
                  <td className="px-3 py-2 text-gray-600">{fmt(c.ceilArea)}</td>
                  <td className="px-3 py-2 text-gray-600">
                    {fmt(c.paintableArea)}
                  </td>
                  <td className="px-3 py-2 text-gray-600">{fmt(c.litres)}</td>
                  <td className="px-3 py-2 text-gray-600">
                    {fmtAUD(c.paintCost)}
                  </td>
                  <td className="px-3 py-2 text-gray-600">
                    {fmt(c.labourHours)}
                  </td>
                  <td className="px-3 py-2 text-gray-600">
                    {fmtAUD(c.labourCost)}
                  </td>
                  <td className="px-3 py-2 font-medium text-blue-700">
                    {fmtAUD(c.paintCost + c.labourCost)}
                  </td>
                </tr>
              ))}

              <tr className="border-t-2 border-gray-300 bg-gray-50 font-medium">
                <td className="px-3 py-2.5 text-gray-800">Total</td>
                <td className="px-3 py-2.5 text-gray-800">
                  {fmt(totals.wallArea)}
                </td>
                <td className="px-3 py-2.5 text-gray-800">
                  {fmt(totals.ceilArea)}
                </td>
                <td className="px-3 py-2.5 text-gray-800">
                  {fmt(totals.paintableArea)}
                </td>
                <td className="px-3 py-2.5 text-gray-800">
                  {fmt(totals.litres)}
                </td>
                <td className="px-3 py-2.5 text-gray-800">
                  {fmtAUD(totals.paintCost)}
                </td>
                <td className="px-3 py-2.5 text-gray-800">
                  {fmt(totals.labourHours)}
                </td>
                <td className="px-3 py-2.5 text-gray-800">
                  {fmtAUD(totals.labourCost)}
                </td>
                <td className="px-3 py-2.5 text-blue-700">
                  {fmtAUD(totalProject)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <button
        onClick={() => setShowAssumptions((s) => !s)}
        className="flex items-center gap-1.5 text-sm text-gray-500 border
                   border-gray-200 rounded-lg px-3.5 py-2 cursor-pointer
                   bg-transparent hover:bg-gray-50 transition-colors mb-2.5"
      >
        <span>ℹ</span>
        {showAssumptions ? "Hide" : "Show"} calculation assumptions
        <span className="text-xs">{showAssumptions ? "▲" : "▼"}</span>
      </button>

      {showAssumptions && (
        <div
          className="bg-gray-50 rounded-lg px-4 py-3.5 text-sm
                        text-gray-600 leading-relaxed"
        >
          <p className="font-medium text-gray-800 mb-2">
            Calculation assumptions
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>Ceiling height default:</strong> 2.4 m (AS 1684 Australian
              residential standard). Editable per room.
            </li>
            <li>
              <strong>Wall coverage rate:</strong> 10 m²/L per coat (Dulux
              interior acrylic guidance).
            </li>
            <li>
              <strong>Ceiling coverage rate:</strong> 12 m²/L per coat (flat
              ceilings absorb less paint).
            </li>
            <li>
              <strong>Waste/overage factor:</strong> 10% added for touch-ups and
              tray loss.
            </li>
            <li>
              <strong>Paint price — Budget:</strong> $28/L (e.g. Dulux Wash &
              Wear entry, 4 L can ~$112).
            </li>
            <li>
              <strong>Paint price — Standard:</strong> $52/L (e.g. Dulux Wash &
              Wear 101+, Taubmans Endure).
            </li>
            <li>
              <strong>Paint price — Premium:</strong> $89/L (e.g. Dulux
              Aquanamel, Resene premium interior).
            </li>
            <li>
              <strong>Labour rate:</strong> $65/hr (typical Australian interior
              painter, sole trader, ex GST).
            </li>
            <li>
              <strong>Labour productivity:</strong> 8 m²/hr/coat — includes
              cutting-in time.
            </li>
            <li>
              <strong>Scope:</strong> Interior walls and ceilings only. Doors,
              windows, skirtings, cornices excluded.
            </li>
            <li>
              <strong>Rounding:</strong> Areas to 1 decimal. Litres to 1
              decimal. Costs to nearest dollar.
            </li>
            <li>
              <strong>Wall area:</strong> (2 × (length + width)) × ceiling
              height.
            </li>
            <li>
              <strong>Ceiling area:</strong> length × width.
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default SummaryTab
