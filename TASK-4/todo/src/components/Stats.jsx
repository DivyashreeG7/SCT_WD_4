

import React from 'react'

function Stats({ tasks }) {
   const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  return (
     <div className="mt-4 text-center text-gray-400 text-sm">
      {total > 0 ? (
        <p>
          Completed <span className="text-green-400">{completed}</span> of{" "}
          <span className="text-indigo-400">{total}</span> tasks
        </p>
      ) : (
        <p>No tasks yet. Start adding!</p>
      )}
    </div>
  )
}

export default Stats;
