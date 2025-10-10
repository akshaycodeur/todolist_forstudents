import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function EditTask() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
        const existingTask = storedTasks.find(t => t.id.toString() === id);
        if (existingTask) {
            setTask(existingTask);
        }
    }, [id]);

    const handleChange = (e) => {
        setTask({ ...task, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
        const updatedTasks = storedTasks.map(t =>
            t.id.toString() === id ? { ...t, ...task } : t
        );

        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
        alert('Task Updated!');
        navigate('/tasks');
    };

    if (!task) return <div>Loading...</div>;

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Edit Task</h2>
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow-md max-w-xl space-y-4"
            >
                <div>
                    <label className="block font-medium mb-1">Task Name</label>
                    <input
                        name="name"
                        value={task.name}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1">Project</label>
                    <input
                        name="project"
                        value={task.project}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1">Priority</label>
                    <select
                        name="priority"
                        value={task.priority}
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
                        value={task.deadline}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
                >
                    Update Task
                </button>
            </form>
        </div>
    );
}
