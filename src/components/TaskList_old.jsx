// src/components/TaskList.jsx
export default function TaskList({ tasks, onDelete, onToggle, onEdit }) {
    if (tasks.length === 0) {
        return <p className="text-center text-gray-500 mt-4">No tasks available.</p>;
    }

    return (
        <div className="space-y-3">
            {tasks.map((task) => (
                <div
                    key={task.id}
                    className={`p-4 rounded border shadow-sm flex justify-between items-start ${task.completed ? "bg-green-100" : "bg-white"
                        }`}
                >
                    <div>
                        <h3 className={`font-semibold ${task.completed ? "line-through text-gray-600" : ""}`}>
                            {task.title}
                        </h3>
                        <p className={`${task.completed ? "line-through text-gray-400" : "text-gray-700"}`}>
                            {task.description}
                        </p>
                    </div>
                    <div className="space-x-2 mt-1 flex-shrink-0">
                        <button
                            onClick={() => onToggle(task.id)}
                            className="bg-yellow-400 text-white text-sm px-2 py-1 rounded hover:bg-yellow-500"
                        >
                            {task.completed ? "Undo" : "Done"}
                        </button>
                        <button
                            onClick={() => onEdit(task)}
                            className="bg-blue-500 text-white text-sm px-2 py-1 rounded hover:bg-blue-600"
                        >
                            Edit
                        </button>
                        <button
                            onClick={() => onDelete(task.id)}
                            className="bg-red-500 text-white text-sm px-2 py-1 rounded hover:bg-red-600"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
