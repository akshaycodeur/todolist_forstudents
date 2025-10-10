import { useNavigate } from "react-router-dom";
import Modal from './Modal'
import { useState } from "react";

export default function CardTask({ task, onDelete }) {
    const navigate = useNavigate();
    const [modalType, setModalType] = useState(null);


    // This function is attached to the buttons
    // The intent is to pass the button action type to the modal
    // The data (task) is already available to the component as props (task);
    // The modal is supposed to have conditionals to decide what to show based on the type.
    function handleToggleModal(actionType) {
        setModalType(actionType);
    }

    function handleCloseModal() {
        setModalType(null);
    }

    return (
        <div className="bg-white shadow rounded-lg p-4 border border-gray-200">

            {/* This Modal component takes the current type state (handled by handleToggleModal) and the card props which is task */}
            {JSON.stringify(modalType)}

            {modalType && <Modal type={modalType} data={task} handleCloseModal={handleCloseModal} />}






            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-semibold">{task?.name?.toUpperCase()}</h3>
                    <p className="text-sm text-gray-500">{task.project}</p>
                </div>
                <div className="text-right">
                    <span
                        className={`inline-block px-2 py-1 text-xs font-medium rounded ${task.priority === "High"
                            ? "bg-red-100 text-red-600"
                            : task.priority === "Medium"
                                ? "bg-yellow-100 text-yellow-600"
                                : "bg-green-100 text-green-600"
                            }`}
                    >
                        {task.priority}
                    </span>
                    <p className="text-sm text-gray-400">{task.deadline}</p>
                    <div className="flex gap-4 mt-2">

                        <button
                            className="text-blue-600 underline"
                            onClick={() => handleToggleModal('EDIT')}
                        >
                            Edit
                        </button>
                        <button
                            className="text-red-600 underline"
                            onClick={() => handleToggleModal('DELETE')}
                        >
                            Delete
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}