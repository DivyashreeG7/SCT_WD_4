
import React from 'react'

function FilterButtons({ filter, setFilter }) {
  return (
    <div className="flex justify-center gap-3 mb-4">
      {["all", "completed", "pending"].map((type) => (
        <button
          key={type}
          onClick={() => setFilter(type)}
          className={`px-3 py-1 rounded-md text-sm font-medium transition ${
            filter === type
              ? "bg-indigo-500 text-white"
              : "bg-gray-600 text-gray-300 hover:bg-gray-500"
          }`}
        >
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </button>
      ))}
    </div>
  
  )
}

export default FilterButtons;
