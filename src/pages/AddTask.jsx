
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddTask() {
    const navigate = useNavigate();
    const [task, setTask] = useState({
        id: '',
        name: '',
        project: '',
        priority: '',
        deadline: '',
    });


    const handleChange = (e) => {
        setTask({ ...task, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];

        const newTask = {
            ...task,
            id: task.id || Date.now(),
        };

        storedTasks.push(newTask);
        localStorage.setItem('tasks', JSON.stringify(storedTasks));

        alert('Task Created!');
        navigate('/tasks');
    };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Create New Task</h2>
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow-md max-w-xl space-y-4"
            >
                <div>
                    <label className="block font-medium mb-1">Task Name</label>
                    <input
                        name="name"
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1">Project</label>
                    <input
                        name="project"
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1">Priority</label>
                    <select
                        name="priority"
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    >
                        <option value="">Select priority</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
                <div>
                    <label className="block font-medium mb-1">Deadline</label>
                    <input
                        type="date"
                        name="deadline"
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                    Create Task
                </button>
            </form>
        </div>
    );
}
