import React, { useCallback, useState } from "react"
import { INITIAL_ROOMS } from "./constants/rooms"
import { calcRoom, fmt, fmtAUD } from "./utils/calculations"
import RoomCard from "./components/RoomCard"
import SummaryTab from "./components/SummaryTab"
import StatMini from "./components/StatMini"

const App = () => {
  const [rooms, setRooms] = useState(INITIAL_ROOMS)
  const [activeTab, setActiveTab] = useState("rooms")
  const [showAssumptions, setShowAssumptions] = useState(false)

  const nextId = useCallback(
    () => Math.max(...rooms.map((r) => r.id), 0) + 1,
    [rooms],
  )

  const updateRoom = (id, field, value) =>
    setRooms((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)),
    )

  const addRoom = () =>
    setRooms((prev) => [
      ...prev,
      {
        id: nextId(),
        name: "New Room",
        length: 4.0,
        width: 3.5,
        height: 2.4,
        paintWalls: true,
        paintCeiling: true,
        coats: 2,
        quality: "Standard",
      },
    ])

  const removeRoom = (id) => setRooms((prev) => prev.filter((r) => r.id !== id))

  const calcs = rooms.map((r) => ({ ...r, ...calcRoom(r) }))

  const totals = calcs.reduce(
    (acc, c) => ({
      wallArea: acc.wallArea + c.wallArea,
      ceilArea: acc.ceilArea + c.ceilArea,
      paintableArea: acc.paintableArea + c.paintableArea,
      litres: acc.litres + c.litres,
      paintCost: acc.paintCost + c.paintCost,
      labourHours: acc.labourHours + c.labourHours,
      labourCost: acc.labourCost + c.labourCost,
    }),
    {
      wallArea: 0,
      ceilArea: 0,
      paintableArea: 0,
      litres: 0,
      paintCost: 0,
      labourHours: 0,
      labourCost: 0,
    },
  )

  const totalProject = totals.paintCost + totals.labourCost

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 font-sans">
      <h1 className="sr-only">Painting Estimate Calculator</h1>
      <div className="mb-6">
        <div className="flex items-baseline gap-2.5 mb-1">
          <span className="text-2xl font-medium text-gray-900">
            Painting Estimator
          </span>
          <span
            className="text-xs text-gray-500 bg-gray-100 px-3 py-0.5
                           rounded-full border border-gray-200"
          >
            Interior walls & ceilings · AUD
          </span>
        </div>
        <p className="text-sm text-gray-500">
          Add rooms, adjust settings, and get a practical estimate instantly.
        </p>
      </div>

      <div className="flex gap-1.5 mb-5 border-b border-gray-200">
        {["rooms", "summary"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm cursor-pointer bg-transparent
                        border-none -mb-px transition-colors
                        ${
                          activeTab === tab
                            ? "font-medium text-gray-900 border-b-2 border-gray-900"
                            : "font-normal text-gray-500 border-b-2 border-transparent hover:text-gray-700"
                        }`}
          >
            {tab === "rooms" ? "Rooms" : "Estimate summary"}
          </button>
        ))}
      </div>

      {activeTab === "rooms" && (
        <div>
          {calcs.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              calc={room}
              onUpdate={updateRoom}
              onRemove={removeRoom}
            />
          ))}

          <button
            onClick={addRoom}
            className="flex items-center justify-center gap-1.5 w-full py-3 mt-2
                       text-sm text-gray-400 bg-transparent border border-dashed
                       border-gray-300 rounded-xl hover:border-gray-400
                       hover:text-gray-600 transition-colors cursor-pointer"
          >
            <span>+</span> Add room
          </button>

          <div className="grid grid-cols-3 gap-3 mt-6 bg-gray-50 rounded-lg px-4 py-3">
            <StatMini
              label="Total paintable"
              value={`${fmt(totals.paintableArea)} m²`}
            />
            <StatMini label="Est. paint" value={`${fmt(totals.litres)} L`} />
            <StatMini
              label="Total project"
              value={fmtAUD(totalProject)}
              accent
            />
          </div>
        </div>
      )}

      {activeTab === "summary" && (
        <SummaryTab
          calcs={calcs}
          totals={totals}
          totalProject={totalProject}
          showAssumptions={showAssumptions}
          setShowAssumptions={setShowAssumptions}
        />
      )}
    </div>
  )
}

export default App
