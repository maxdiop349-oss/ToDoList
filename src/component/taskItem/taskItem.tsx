import React from 'react'
import type { TaskItemProps } from '../../type/type'
import { Trash2 } from 'lucide-react';

const TaskItem = ({task, editTask,deleteTask}: TaskItemProps) => {
  return (
    <li  onClick={() => editTask(task.id, !task.completed)}
    className={`flex justify-between  rounded-2xl  border-[#272727] bg-[#171717] p-5 cursor-pointer items-center gap-4 m-2
       ${task.completed 
      ? "bg-green-600 border-green-500 hover:bg-green-700" 
      : "bg-slate-800 border-slate-700 hover:bg-slate-700"}`}
    >
  <div className='flex items-center gap-2'>
    <div className={`rounded-2xl w-4 ${task.completed 
      ? "bg-green-600 border-green-500 hover:bg-green-700" 
      : "bg-slate-500 border-slate-700 hover:bg-slate-700"}`} >{task.id}</div> 
    <div className=''>
        {task.title}</div>
    </div>
    <button className='text-blue-600 bg-blue-800 rounded p-4 cursor-pointer hover:bg-blue-950'onClick={(e) =>{
       e.stopPropagation(); deleteTask(task.id)
    }} > <Trash2 /></button>
    </li>
  
  )
}

export default TaskItem
