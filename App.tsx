
import React, { useState } from 'react';
import { Worker, Task, WorkerStatus, TaskStatus } from './types';
import { INITIAL_WORKERS, INITIAL_TASKS } from './constants';
import Header from './components/Header';
import WorkerList from './components/WorkerList';
import TaskList from './components/TaskList';

const App: React.FC = () => {
  const [workers, setWorkers] = useState<Worker[]>(INITIAL_WORKERS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const handleAddTask = (task: Task) => {
    setTasks(prevTasks => [...prevTasks, task]);
  };

  const handleAssignTask = (taskId: string, workerId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, status: TaskStatus.InProgress, assignedWorkerId: workerId }
          : task
      )
    );

    setWorkers(prevWorkers =>
      prevWorkers.map(worker =>
        worker.id === workerId
          ? { ...worker, status: WorkerStatus.OnTask, currentTaskId: taskId }
          : worker
      )
    );
  };
  
  const handleCompleteTask = (taskId: string, workerId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? { ...task, status: TaskStatus.Completed, assignedWorkerId: undefined }
          : task
      )
    );

    setWorkers(prevWorkers =>
      prevWorkers.map(worker =>
        worker.id === workerId
          ? { ...worker, status: WorkerStatus.Available, currentTaskId: undefined }
          : worker
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8" style={{ height: 'calc(100vh - 100px)'}}>
          <WorkerList workers={workers} tasks={tasks} onCompleteTask={handleCompleteTask} />
          <TaskList workers={workers} tasks={tasks} onAddTask={handleAddTask} onAssignTask={handleAssignTask} />
        </div>
      </main>
    </div>
  );
};

export default App;
