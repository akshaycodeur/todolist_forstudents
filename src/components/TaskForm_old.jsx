// src/components/TaskForm.jsx
import { useState, useEffect } from "react";

export default function TaskForm({ onSave, editingTask }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
        } else {
            setTitle("");
            setDescription("");
        }
    }, [editingTask]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        const newTask = {
            id: editingTask?.id || Date.now(),
            title,
            description,
            completed: editingTask?.completed || false,
        };

        onSave(newTask);
        setTitle("");
        setDescription("");
    };

    return (
        <form onSubmit={handleSubmit} className="mb-4 space-y-2">
            <input
                className="w-full p-2 border border-gray-300 rounded"
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
                className="w-full p-2 border border-gray-300 rounded"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
                {editingTask ? "Update Task" : "Add Task"}
            </button>
        </form>
    );
}
