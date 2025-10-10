// src/App.jsx
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  const [view, setView] = useState("tasks");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [editingTask, setEditingTask] = useState(null);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }]);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
    setEditingTask(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const editTask = (task) => {
    setEditingTask(task);
  };

  // Sync with localStorage
  useState(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="flex">
      <Sidebar onNavigate={setView} />
      <div className="flex-1 bg-gray-100 min-h-screen p-4">
        {view === "dashboard" ? (
          <Dashboard />
        ) : (
          <>
            <h2 className="text-2xl font-semibold mb-4">Your Tasks</h2>
            <TaskForm onSave={editingTask ? updateTask : addTask} editingTask={editingTask} />
            <TaskList
              tasks={tasks}
              onDelete={deleteTask}
              onToggle={toggleComplete}
              onEdit={editTask}
            />
          </>
        )}
      </div>
    </div>
  );
}
