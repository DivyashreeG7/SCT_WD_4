import TaskItem from "./TaskItem";
import React from 'react'

function TaskList({ tasks, onDelete, onEdit, onToggle }) {
   if (tasks.length === 0)
    return <p className="text-gray-400 text-center">No tasks found.</p>;

  return (
     <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}

export default TaskList;
