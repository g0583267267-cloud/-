import React from 'react';
import { Worker, Task } from '../types';
import WorkerCard from './WorkerCard';
import UserIcon from './icons/UserIcon';

interface WorkerListProps {
  workers: Worker[];
  tasks: Task[];
  onCompleteTask: (taskId: string, workerId: string) => void;
}

const WorkerList: React.FC<WorkerListProps> = ({ workers, tasks, onCompleteTask }) => {
  const tasksById = new Map(tasks.map(task => [task.id, task]));

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 md:p-6 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-4">
            <UserIcon className="w-6 h-6 text-indigo-400" />
            <h2 className="text-xl font-bold text-white">צוות תחזוקה</h2>
        </div>
        <div className="flex-grow overflow-y-auto space-y-4 pl-2 -ml-2">
            {workers.map(worker => (
            <WorkerCard
                key={worker.id}
                worker={worker}
                task={worker.currentTaskId ? tasksById.get(worker.currentTaskId) : undefined}
                onCompleteTask={onCompleteTask}
            />
            ))}
        </div>
    </div>
  );
};

export default WorkerList;