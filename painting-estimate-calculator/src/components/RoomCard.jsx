import { useState } from "react"
import { fmt, fmtAUD } from "../utils/calculations"
import { QUALITY_BADGE } from "../constants/rooms"
import Field from "./Field"
import Toggle from "./Toggle"
import MiniStat from "./MiniStat"

const RoomCard = ({ room, calc, onUpdate, onRemove }) => {
  // expanded is local to each card — clicking the header toggles it
  const [expanded, setExpanded] = useState(false)

  // Look up the badge colour classes for this room's quality setting
  const badge = QUALITY_BADGE[room.quality] ?? QUALITY_BADGE.Standard

  return (
    <div className="bg-white border border-gray-200 rounded-xl mb-2.5 overflow-hidden">
      <div
        className="flex items-center gap-2.5 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded((prev) => !prev)}
      >
        <span className="text-gray-400" aria-hidden="true">
          🖌
        </span>

        <input
          value={room.name}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => onUpdate(room.id, "name", e.target.value)}
          className="flex-1 bg-transparent border-none outline-none
                     text-sm font-medium text-gray-800"
        />

        <span className="text-xs text-gray-400 whitespace-nowrap">
          {room.length}×{room.width}m · {fmt(calc.paintableArea)} m²
        </span>

        <span
          className={`text-[11px] px-2 py-0.5 rounded-full font-medium
                          ${badge.bg} ${badge.text}`}
        >
          {room.quality}
        </span>

        <span className="text-gray-300 text-xs">{expanded ? "▲" : "▼"}</span>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onRemove(room.id)
          }}
          aria-label="Remove room"
          className="text-gray-300 hover:text-red-400 transition-colors
                     cursor-pointer bg-transparent border-none p-1 text-sm"
        >
          ✕
        </button>
      </div>

      {expanded && (
        <div className="border-t border-gray-100 px-4 py-3.5">
          <div className="grid grid-cols-3 gap-2.5 mb-3.5">
            <Field
              label="Length (m)"
              type="number"
              value={room.length}
              onChange={(v) => onUpdate(room.id, "length", v)}
            />
            <Field
              label="Width (m)"
              type="number"
              value={room.width}
              onChange={(v) => onUpdate(room.id, "width", v)}
            />
            <Field
              label="Ceiling height (m)"
              type="number"
              value={room.height}
              onChange={(v) => onUpdate(room.id, "height", v)}
            />
          </div>

          <div className="grid grid-cols-4 gap-2.5 mb-3.5 items-end">
            <Toggle
              label="Paint walls"
              checked={room.paintWalls}
              onChange={(v) => onUpdate(room.id, "paintWalls", v)}
            />
            <Toggle
              label="Paint ceiling"
              checked={room.paintCeiling}
              onChange={(v) => onUpdate(room.id, "paintCeiling", v)}
            />
            <Field
              label="Coats"
              type="number"
              value={room.coats}
              onChange={(v) => onUpdate(room.id, "coats", v)}
            />
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Paint quality
              </label>
              <select
                value={room.quality}
                onChange={(e) => onUpdate(room.id, "quality", e.target.value)}
                className="w-full rounded-md border border-gray-300 px-2 py-1.5
                           text-sm text-gray-800 focus:outline-none
                           focus:ring-2 focus:ring-blue-500"
              >
                <option>Budget</option>
                <option>Standard</option>
                <option>Premium</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 bg-gray-50 rounded-lg p-3">
            <MiniStat label="Wall area" value={`${fmt(calc.wallArea)} m²`} />
            <MiniStat label="Ceiling area" value={`${fmt(calc.ceilArea)} m²`} />
            <MiniStat label="Paint needed" value={`${fmt(calc.litres)} L`} />
            <MiniStat
              label="Room total"
              value={fmtAUD(calc.paintCost + calc.labourCost)}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default RoomCard
