import React from "react"

const StatMini = ({ label, value, accent }) => {
  return (
    <div>
      <p className="text-xs text-gray-500 mb-0.5">{label}</p>
      <p
        className={`text-lg font-medium ${accent ? "text-blue-700" : "text-gray-900"}`}
      >
        {value}
      </p>
    </div>
  )
}

export default StatMini
