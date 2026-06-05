import React from "react"

const Field = ({ label, type, value, onChange }) => {
  return (
    <div>
      <label>{label}</label>
      <input
        type={type}
        value={value ?? ""}
        step="0.1"
        min="0"
        onChange={(e) => onChange(e.target.value)}
        inputMode={type === "number" ? "decimal" : undefined}
        className="w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm
                 text-gray-800 focus:outline-none focus:ring-2
                 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  )
}

export default Field
