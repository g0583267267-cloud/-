import React, { useState } from 'react';
import { Task, TaskPriority, TaskStatus } from '../types';
import PlusIcon from './icons/PlusIcon';

interface NewTaskFormProps {
  onAddTask: (task: Task) => void;
}

const NewTaskForm: React.FC<NewTaskFormProps> = ({ onAddTask }) => {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.Medium);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !location.trim()) return;

    const newTask: Task = {
      id: `task-${Date.now()}`,
      description,
      location,
      priority,
      status: TaskStatus.Pending,
    };

    onAddTask(newTask);
    setDescription('');
    setLocation('');
    setPriority(TaskPriority.Medium);
    setIsExpanded(false);
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="w-full flex items-center justify-center gap-2 p-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold transition-all duration-200 shadow-lg"
      >
        <PlusIcon className="w-5 h-5" />
        הוסף משימה חדשה
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-800 rounded-lg space-y-4 border border-gray-700">
      <h3 className="text-lg font-semibold text-white">יצירת משימה חדשה</h3>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">תיאור</label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="למשל, תקן נזילה בצינור"
          className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
      </div>
      <div>
        <label htmlFor="location" className="block text-sm font-medium text-gray-300 mb-1">מיקום</label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="למשל, קומה 3, מטבח"
          className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
      </div>
      <div>
        <label htmlFor="priority" className="block text-sm font-medium text-gray-300 mb-1">עדיפות</label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as TaskPriority)}
          className="w-full bg-gray-900 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value={TaskPriority.Low}>נמוכה</option>
          <option value={TaskPriority.Medium}>בינונית</option>
          <option value={TaskPriority.High}>גבוהה</option>
        </select>
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={() => setIsExpanded(false)} className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-md text-sm font-medium">
          ביטול
        </button>
        <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md text-sm font-medium">
          הוסף משימה
        </button>
      </div>
    </form>
  );
};

export default NewTaskForm;