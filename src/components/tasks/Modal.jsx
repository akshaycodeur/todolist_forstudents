import React, { useEffect, useState } from 'react'

export default function Modal({ type, data, handleCloseModal }) {
    // const [modalType, setModalType] = useState(type)

    // useEffect(() => {
    //     setModalType(type);
    // }, [type]);

    // if (!modalType) return;

    // function handleToggleModal() {
    //     setModalType(null);
    //     console.log(modalType);
    // }

    // if there is a type, return the MODAL effect

    const FormEdit = () => {
        return (
            <form>
                <p>This is my form field</p>
                <p>{JSON.stringify(data)}</p>
                <button onClick={(e) => { e.preventDefault(); console.log('test') }} className="p-4 bg-red-500 mb-8">Yaay</button>
            </form>
        )
    }

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-xl">
                <h3 className="text-lg font-bold mb-4">{data?.title || 'Unknown Task'}</h3>
                {type === 'DELETE' && 'THIS IS DELETE'}
                {type === 'EDIT' && <FormEdit />}
                <button onClick={handleCloseModal}>Close</button>
            </div>
        </div>
    )
}
