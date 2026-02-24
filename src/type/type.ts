 export type TaskInputProps = {
  addTask: (title: string) => void;
};
 export type Task = {
  id: number;
  title: string;
  completed: boolean;
};

 export type TaskListProps = {
    
    taskList: Task[];
  editTask: (id: number, completedValue: boolean) => void;
  deleteTask: (id: number) => void;
  incompletedTasks: number;

};
 export type TaskItemProps = {
  task: Task;
  editTask: (id: number, completedValue: boolean) => void;
  deleteTask: (id: number) => void;
};
 export type FooterProps = {
  completedTasks: number;
};
