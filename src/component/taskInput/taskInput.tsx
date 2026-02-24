import { BowArrow } from 'lucide-react'
import React, { useState } from 'react'
import type { TaskInputProps } from '../../type/type';


export default function TaskInput({ addTask }: TaskInputProps) {
    const [taskTitle, setTaskTitle] = useState("");
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTaskTitle(e.target.value);
    };
    const handleAddtask = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (taskTitle.trim()) {
            addTask(taskTitle);
            setTaskTitle("");
        }


    };
    return (
        <div className=' bg-[#1e1e1e] rounded-xl p-6  text-white shadow-[0_0_20px_#3b82f6]'>
            <div className="flex items-center gap-2">
                <BowArrow className='text-orange-500' />
                <h2 className='mb-2'>Ajoute ta prochaine tâche </h2>
            </div>
            <form className='flex justify-between items-center gap-4 m-2' onSubmit={handleAddtask}>
                <input className='bg-[#171717]  border rounded text-gray-500 p-4 w-full '
                    type='text' placeholder='Indiquez un titre de tâche explicite' onChange={handleInputChange} value={taskTitle} />
                <button className='text-blue-600 bg-blue-800 rounded p-4 cursor-pointer hover:bg-blue-950' type='submit'>Ajouter</button>
            </form>

        </div>
    )
}
