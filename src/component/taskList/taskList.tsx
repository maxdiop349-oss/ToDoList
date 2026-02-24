import { FileText, Hand } from 'lucide-react'
import React from 'react'
import TaskItem from '../taskItem/taskItem'
import type { TaskListProps } from '../../type/type'

export default function TaskList({taskList, editTask,  deleteTask,
  incompletedTasks,}: TaskListProps) {
 const tasksList = taskList.map((task) => (
<TaskItem key={task.id}
task={task}
editTask={editTask}
deleteTask={deleteTask}/>  
)   
);
if ( tasksList && tasksList.length > 0) {

  return (
    <div className=' bg-[#1e1e1e] mt-7 rounded-xl p-6  text-white'>
      <div className='flex items-center gap-2'>
        <FileText className='' />
<h2 className='text-white'>
        Il te reste encore {incompletedTasks}  tâches à accomplir !
      </h2> </div>
      {taskList && taskList.length > 0 && (
<ul className='flex flex-col gap-2'>{tasksList}</ul>
      )}

    </div>
  );
}
return (
  <div className='bg-[#1e1e1e] mt-7 rounded-xl p-6  text-white'>
 <div className='flex items-center gap-2  ' >
 <Hand className='text-yellow-400' />
 <h2 className='text-white'>
  Salut, Tu n'as pas à faire ! Profite de ton temps libre !
 </h2>
  </div>
  </div>
 

);


  


}
