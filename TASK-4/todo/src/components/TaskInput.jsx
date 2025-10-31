import { useState } from "react";


import React from 'react'

function TaskInput({ onAdd }) {
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("00:00");

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text, date, time);
    setText("");
    setDate("");
    setTime("00:00");
  };
  return (
   <div className="flex flex-col gap-3 mb-4">
      <input
        type="text"
        placeholder="Enter a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="px-4 py-2 rounded-md border border-gray-600 bg-gray-700 text-white focus:ring-2 focus:ring-indigo-500"
      />
      <div className="flex gap-2">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-1/2 px-3 py-2 rounded-md border border-gray-600 bg-gray-700 text-white"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-1/2 px-3 py-2 rounded-md border border-gray-600 bg-gray-700 text-white"
        />
      </div>
      <button
        onClick={handleAdd}
        className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-lg transition-all"
      >
        Add Task
      </button>
    </div>
  )
}

export default TaskInput;