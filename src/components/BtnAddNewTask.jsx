import React from 'react'
import { useNavigate } from 'react-router-dom'

const BtnAddNewTask = () => {
    const navigate = useNavigate();
    return (
        <div>
            <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                onClick={() => navigate("/add-task")}
            >
                Add New Task
            </button>
        </div>
    )
}

export default BtnAddNewTask
