  import { useState } from "react";
import React from 'react'

function TaskItem({ task, onDelete, onEdit, onToggle }) {
    const [isEditing, setIsEditing] = useState(false);
  const [updatedText, setUpdatedText] = useState(task.text);
  const [updatedDate, setUpdatedDate] = useState(task.date);
  const [updatedTime, setUpdatedTime] = useState(task.time);

  const handleSave = () => {
    onEdit(task.id, updatedText, updatedDate, updatedTime);
    setIsEditing(false);
  };
  return (
    <li className="flex flex-col bg-gray-700 p-3 rounded-lg">
      {isEditing ? (
        <>
          <input
            type="text"
            value={updatedText}
            onChange={(e) => setUpdatedText(e.target.value)}
            className="px-3 py-2 rounded-md bg-gray-600 text-white mb-2"
          />
          <div className="flex gap-2 mb-2">
            <input
              type="date"
              value={updatedDate}
              onChange={(e) => setUpdatedDate(e.target.value)}
              className="w-1/2 px-2 py-1 rounded-md bg-gray-600 text-white"
            />
            <input
              type="time"
              value={updatedTime}
              onChange={(e) => setUpdatedTime(e.target.value)}
              className="w-1/2 px-2 py-1 rounded-md bg-gray-600 text-white"
            />
          </div>
          <button
            onClick={handleSave}
            className="bg-green-600 hover:bg-green-700 text-white text-sm py-1 rounded-md"
          >
            Save
          </button>
        </>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <div>
              <p
                className={`text-lg font-medium ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.text}
              </p>
              {(task.date || task.time) && (
                <p className="text-sm text-gray-400">
                  {task.date} {task.time && `• ${task.time}`}
                </p>
              )}
            </div>
          </div>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => onToggle(task.id)}
              className={`px-3 py-1 rounded-md text-sm ${
                task.completed
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-gray-600 hover:bg-gray-500"
              }`}
            >
              {task.completed ? "Done" : "Complete"}
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-sm rounded-md"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="px-3 py-1 bg-red-500 hover:bg-red-600 text-sm rounded-md"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default TaskItem;