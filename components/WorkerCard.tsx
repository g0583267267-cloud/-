import React from 'react';
import { Worker, WorkerStatus, Task } from '../types';

interface WorkerCardProps {
  worker: Worker;
  task?: Task;
  onCompleteTask: (taskId: string, workerId: string) => void;
}

const statusStyles: { [key in WorkerStatus]: { bg: string; text: string; dot: string } } = {
  [WorkerStatus.Available]: { bg: 'bg-green-500/10', text: 'text-green-400', dot: 'bg-green-400' },
  [WorkerStatus.OnTask]: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', dot: 'bg-yellow-400' },
  [WorkerStatus.OnBreak]: { bg: 'bg-blue-500/10', text: 'text-blue-400', dot: 'bg-blue-400' },
};

const WorkerCard: React.FC<WorkerCardProps> = ({ worker, task, onCompleteTask }) => {
  const styles = statusStyles[worker.status];

  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 shadow-md transition-all hover:border-indigo-500">
      <div className="flex items-center gap-4">
        <img src={worker.avatarUrl} alt={worker.name} className="w-16 h-16 rounded-full border-2 border-gray-600" />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white">{worker.name}</h3>
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${styles.bg} ${styles.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}></span>
            {worker.status}
          </span>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-700 min-h-[80px]">
        {worker.status === WorkerStatus.OnTask && task ? (
          <div className="space-y-2">
             <div>
                <p className="text-sm text-gray-400">משימה נוכחית:</p>
                <p className="font-semibold text-white">{task.description}</p>
                <p className="text-sm text-gray-500">{task.location}</p>
             </div>
             <button 
                onClick={() => onCompleteTask(task.id, worker.id)}
                className="w-full mt-2 px-3 py-2 bg-green-600 hover:bg-green-700 rounded-md text-sm font-medium text-white"
             >
                סמן כהושלמה
             </button>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500 italic text-sm">
                {worker.status === WorkerStatus.Available ? 'מוכן למשימה חדשה' : 'נמצא כרגע בהפסקה'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkerCard;