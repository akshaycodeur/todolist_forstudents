// src/pages/MyTask.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CardTask from "../components/tasks/CardTask";
import BtnAddNewTask from "../components/BtnAddNewTask";
import BtnDeleteTask from "../components/BtnDeleteTask";

// convert card to single component - CardTask -> /components/tasks/CardTask.jsx
// conver add button to single component - BtnAddNewTask
// create modal for edit - ModalEditTask
// create modal for delete - ModalDeleteTask

export default function MyTask() {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState(null);

    function handleFetchInitialData() {
        const retrievedTasks = localStorage.getItem("tasks");
        const taskObj = JSON.parse(retrievedTasks);

        return taskObj;
    }

    useEffect(() => {
        const fetchedDataFromAPI = handleFetchInitialData();
        setTasks(fetchedDataFromAPI)
    }, []);

    const openDeleteModal = (task) => {
        setTaskToDelete(task);
        setIsDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setIsDeleteModalOpen(false);
        setTaskToDelete(null);
    };

    const handleDelete = (id) => {
        // const confirmDelete = window.confirm(
        //     "Are you sure you want to delete this task?"
        // );
        // if (!confirmDelete) return;

        // const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
        // const updatedTasks = storedTasks.filter(
        //     (task) => task.id.toString() !== id.toString()
        // );

        // localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        // setTasks(updatedTasks);
        const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
        const updatedTasks = storedTasks.filter(
            (task) =>
                task.id.toString() !== id.toString()

        )
        localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        setTasks(updatedTasks);
        setIsDeleteModalOpen(false);
        setTaskToDelete(null)

    };


    // check if you have data, if data, return data, else, return error

    // console.log(tasks);

    // if (!Array.isArray(tasks)) { return "No data"; }

    return (

        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">My Taskxs</h2>
                <BtnAddNewTask />
            </div>


            <div className="grid gap-4">
                {Array.isArray(tasks) && tasks.map((task) => (
                    <CardTask key={task.id}
                        task={task}
                        onDelete={() => openDeleteModal(task)} />
                ))}
            </div>
            <BtnDeleteTask
                isOpen={isDeleteModalOpen}
                task={taskToDelete}
                onConfirm={handleDelete}
                onCancel={closeDeleteModal}
            />

        </div>
    );
}
