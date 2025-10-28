import React, { useState } from 'react';
import { Task, Worker, TaskStatus, WorkerStatus } from '../types';
import TaskCard from './TaskCard';
import NewTaskForm from './NewTaskForm';

interface TaskListProps {
  tasks: Task[];
  workers: Worker[];
  onAddTask: (task: Task) => void;
  onAssignTask: (taskId: string, workerId:string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, workers, onAddTask, onAssignTask }) => {
    const [activeTab, setActiveTab] = useState<'pending' | 'completed'>('pending');
  
    const pendingTasks = tasks.filter(t => t.status === TaskStatus.Pending);
    const completedTasks = tasks.filter(t => t.status === TaskStatus.Completed);
    const availableWorkers = workers.filter(w => w.status === WorkerStatus.Available);

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 md:p-6 flex flex-col h-full">
      <div className="space-y-4 flex-grow flex flex-col">
        <NewTaskForm onAddTask={onAddTask} />
        <div className="border-b border-gray-700">
            <nav className="-mb-px flex space-x-4" aria-label="Tabs">
                <button
                    onClick={() => setActiveTab('pending')}
                    className={`${
                    activeTab === 'pending' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                    } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
                >
                    משימות ממתינות
                    <span className="mr-2 bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">{pendingTasks.length}</span>
                </button>
                <button
                    onClick={() => setActiveTab('completed')}
                    className={`${
                    activeTab === 'completed' ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
                    } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
                >
                    משימות שהושלמו
                     <span className="mr-2 bg-gray-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">{completedTasks.length}</span>
                </button>
            </nav>
        </div>
        <div className="flex-grow overflow-y-auto pl-2 -ml-2 space-y-4">
            {activeTab === 'pending' && (
                pendingTasks.length > 0 ? (
                    pendingTasks.map(task => (
                        <TaskCard key={task.id} task={task} availableWorkers={availableWorkers} onAssignTask={onAssignTask} />
                    ))
                ) : (
                    <div className="text-center py-10 text-gray-500">
                        <p>אין משימות ממתינות. כל הכבוד!</p>
                    </div>
                )
            )}
            {activeTab === 'completed' && (
                completedTasks.length > 0 ? (
                    completedTasks.map(task => (
                       <div key={task.id} className="bg-gray-800 p-3 rounded-lg border border-gray-700 opacity-60">
                            <p className="font-medium text-gray-400 line-through">{task.description}</p>
                            <p className="text-sm text-gray-500">{task.location}</p>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10 text-gray-500">
                        <p>טרם הושלמו משימות.</p>
                    </div>
                )
            )}
        </div>
      </div>
    </div>
  );
};

export default TaskList;