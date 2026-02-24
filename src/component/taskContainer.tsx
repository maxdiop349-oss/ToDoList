import React, { useState } from 'react'
import Header from './Header/header';
import TaskInput from './taskInput/taskInput';
import TaskList from './taskList/taskList';
import Footer from './footer/footer';
import type { Task } from '../type/type';

export const TaskContainer = () => {
    const [taskList, setTaskList] = useState<Task[]>([]);
    const addTask = (title: string) => {
        const newTask = {
            id: taskList.length? taskList[taskList.length - 1].id + 1 : 1,
            title: title,
            completed: false,
        };
        setTaskList([...taskList, newTask])
    };
    const editTask = (id: number, completedValue: boolean) => {
        setTaskList(
            taskList.map((task) =>
                task.id === id ? { ...task, completed: completedValue } : task
            )
        );
    };
    const deleteTask = (id: number) => {
        setTaskList(taskList.filter((task) => task.id !== id));
    }
    const getTaskCounts = () =>{
        const completedTasks = taskList.filter((task) => task.completed).length
        const incompletedTasks = taskList.length - completedTasks;
        return{
            completedTasks,
            incompletedTasks
        };
    };
    const { completedTasks, incompletedTasks } = getTaskCounts();
    return (
        <main>
            <div className='bg-black min-h-screen px-4'>
                <Header />
                <TaskInput addTask={addTask} />
                <TaskList taskList={taskList} editTask={editTask} deleteTask={deleteTask} 
                 incompletedTasks={incompletedTasks}
                 />
                <Footer completedTasks={completedTasks} />
            </div>

        </main>
    );
};

