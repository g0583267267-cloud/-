import React, { useState } from 'react';
import { Task, TaskPriority, Worker } from '../types';
import { suggestAssignment } from '../services/geminiService';
import SparklesIcon from './icons/SparklesIcon';

interface TaskCardProps {
  task: Task;
  availableWorkers: Worker[];
  onAssignTask: (taskId: string, workerId: string) => void;
}

const priorityStyles: { [key in TaskPriority]: string } = {
  [TaskPriority.High]: 'bg-red-500 border-red-400',
  [TaskPriority.Medium]: 'bg-yellow-500 border-yellow-400',
  [TaskPriority.Low]: 'bg-green-500 border-green-400',
};

const TaskCard: React.FC<TaskCardProps> = ({ task, availableWorkers, onAssignTask }) => {
  const [selectedWorkerId, setSelectedWorkerId] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  const handleAssign = () => {
    if (selectedWorkerId) {
      onAssignTask(task.id, selectedWorkerId);
      setIsAssigning(false);
      setSelectedWorkerId('');
    }
  };

  const handleGetSuggestion = async () => {
    setIsSuggesting(true);
    setSuggestion(null);
    const suggestedWorkerName = await suggestAssignment(task, availableWorkers);
    if (suggestedWorkerName) {
      const suggestedWorker = availableWorkers.find(w => w.name === suggestedWorkerName);
      if(suggestedWorker) {
        setSuggestion(suggestedWorker.id);
        setSelectedWorkerId(suggestedWorker.id);
      }
    }
    setIsSuggesting(false);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 shadow-md space-y-3 transition-all hover:border-indigo-500">
      <div className="flex justify-between items-start">
        <div className="text-right">
            <p className="font-semibold text-white">{task.description}</p>
            <p className="text-sm text-gray-400">{task.location}</p>
        </div>
        <span className={`px-2 py-0.5 text-xs font-bold rounded-full text-white border ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      
      {isAssigning ? (
        <div className="space-y-2">
           <select
            value={selectedWorkerId}
            onChange={(e) => setSelectedWorkerId(e.target.value)}
            className={`w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${suggestion === selectedWorkerId ? 'ring-2 ring-indigo-400' : ''}`}
          >
            <option value="">בחר עובד</option>
            {availableWorkers.map((worker) => (
              <option key={worker.id} value={worker.id}>{worker.name}</option>
            ))}
          </select>
          <div className="flex gap-2">
             <button
                onClick={handleGetSuggestion}
                disabled={isSuggesting}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-sm font-medium text-white transition-colors disabled:opacity-50"
             >
                {isSuggesting ? (
                    <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                ) : (
                    <SparklesIcon className="w-4 h-4 text-indigo-400"/>
                )}
                <span>הצעת AI</span>
             </button>
             <button onClick={handleAssign} disabled={!selectedWorkerId} className="flex-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed">
                אשר שיבוץ
             </button>
          </div>
          <button onClick={() => setIsAssigning(false)} className="w-full text-center text-xs text-gray-400 hover:text-white mt-1">
            ביטול
          </button>
        </div>
      ) : (
        <button onClick={() => setIsAssigning(true)} className="w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-sm font-medium text-white">
          שבץ משימה
        </button>
      )}
    </div>
  );
};

export default TaskCard;