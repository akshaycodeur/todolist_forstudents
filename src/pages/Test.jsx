import React from 'react'
import { useState } from 'react'

const ModalBasic = () => {

    const [ModalState, setModalState] = useState('hidden')
    const handleClick = () => {
        if (ModalState == 'hidden') {
            setModalState('visible');
        } else {
            setModalState('hidden');
        }

    }

    return (
        <div>
            <div className={`modal-background bg-slate-600/70 w-full h-screen absolute z-50 flex items-center -mt-6 -ml-6 ${ModalState}`}>
                <div className="modal max-w-md mx-auto bg-white relative p-5 rounded-md my-auto min-h-[10rem] z-90">
                    <h2 className="text-2xl">This is the title</h2>
                    <hr className='my-3' />
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                    <div className="bg-amber-400 px-2 text-center justify-center text-white flex max-w-20 rounded-md border-yellow-500 border-2 my-5" onClick={handleClick}>
                        Submit
                    </div>
                </div>
            </div>

            <div className="bg-amber-400 px-2 text-center justify-center text-white flex max-w-20 rounded-md border-yellow-500 border-2 hover:cursor-pointer" onClick={handleClick}>
                Submit
            </div>
        </div >
    )
}

export default ModalBasic 
