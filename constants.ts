import { Worker, Task, WorkerStatus, TaskPriority, TaskStatus } from './types';

export const INITIAL_WORKERS: Worker[] = [
  { id: 'worker-1', name: 'דוד כהן', avatarUrl: 'https://picsum.photos/seed/david/100', status: WorkerStatus.Available },
  { id: 'worker-2', name: 'שרה לוי', avatarUrl: 'https://picsum.photos/seed/sarah/100', status: WorkerStatus.Available },
  { id: 'worker-3', name: 'משה כץ', avatarUrl: 'https://picsum.photos/seed/moshe/100', status: WorkerStatus.OnTask, currentTaskId: 'task-1' },
  { id: 'worker-4', name: 'יעל מזרחי', avatarUrl: 'https://picsum.photos/seed/yael/100', status: WorkerStatus.Available },
  { id: 'worker-5', name: 'אבי פרץ', avatarUrl: 'https://picsum.photos/seed/avi/100', status: WorkerStatus.OnBreak },
];

export const INITIAL_TASKS: Task[] = [
  { 
    id: 'task-1', 
    description: 'לתקן ברז דולף בשירותי גברים', 
    location: 'קומה 2, אגף מערבי', 
    priority: TaskPriority.High,
    status: TaskStatus.InProgress,
    assignedWorkerId: 'worker-3'
  },
  { 
    id: 'task-2', 
    description: 'להחליף נורה מהבהבת בלובי הראשי', 
    location: 'לובי', 
    priority: TaskPriority.Medium,
    status: TaskStatus.Pending
  },
  { 
    id: 'task-3', 
    description: 'לצבוע מעל שפשופים במסדרון ג\'', 
    location: 'קומה 1, אגף מזרחי', 
    priority: TaskPriority.Low,
    status: TaskStatus.Pending
  },
  {
    id: 'task-4',
    description: 'לפתוח סתימה בכיור במטבח הקפיטריה',
    location: 'קפיטריה',
    priority: TaskPriority.High,
    status: TaskStatus.Pending
  },
  {
    id: 'task-5',
    description: 'לבדוק יחידת מיזוג אוויר על הגג',
    location: 'גג',
    priority: TaskPriority.Medium,
    status: TaskStatus.Completed
  },
];