import { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import Stats from "./components/Stats";
import FilterButtons from "./components/FilterButtons";
import "./App.css";
import React from 'react'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text, date, time) => {
    const newTask = {
      id: Date.now(),
      text,
      date,
      time,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const editTask = (id, updatedText, updatedDate, updatedTime) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, text: updatedText, date: updatedDate, time: updatedTime }
          : t
      )
    );
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTasks =
    filter === "completed"
      ? tasks.filter((t) => t.completed)
      : filter === "pending"
      ? tasks.filter((t) => !t.completed)
      : tasks;
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-10 px-4">
      <Header />
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-full max-w-md">
        <TaskInput onAdd={addTask} />
        <FilterButtons filter={filter} setFilter={setFilter} />
        <TaskList
          tasks={filteredTasks}
          onDelete={deleteTask}
          onEdit={editTask}
          onToggle={toggleComplete}
        />
        <Stats tasks={tasks} />
      </div>
    </div>
  )
}

export default App;
