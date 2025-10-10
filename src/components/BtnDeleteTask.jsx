import React from 'react'

const BtnDeleteTask = ({ isOpen, task, onConfirm, onCancel }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-xl">
                <h3 className="text-lg font-bold mb-4">Confirm Deletion</h3>
                <p className="mb-6">Are you sure you want to delete the task: <span className="font-semibold">"{task?.title || 'Unknown Task'}"</span>?</p>
                <div className="flex justify-end space-x-4">
                    <button
                        className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
                        onClick={() => onConfirm(task.id)}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BtnDeleteTask
