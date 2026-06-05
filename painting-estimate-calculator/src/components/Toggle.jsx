import React from "react"

const Toggle = ({ label, checked, onChange }) => {
  return (
    <div>
      <label className="block text-xs text-gray-500 mb-1">{label}</label>
      <button
        onClick={() => onChange(!checked)}
        className={`flex items-center gap-1.5 w-full px-3 py-1.5 rounded-md
                  text-sm border transition-colors cursor-pointer
                  ${
                    checked
                      ? "bg-blue-50 border-blue-300 text-blue-700"
                      : "bg-gray-50 border-gray-300 text-gray-500"
                  }`}
      >
        <span>{checked ? "✓" : "✕"}</span>
        {checked ? "Yes" : "No"}
      </button>
    </div>
  )
}

export default Toggle
