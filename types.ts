export enum WorkerStatus {
  Available = "פנוי",
  OnTask = "במשימה",
  OnBreak = "בהפסקה",
}

export enum TaskPriority {
  Low = "נמוכה",
  Medium = "בינונית",
  High = "גבוהה",
}

export enum TaskStatus {
    Pending = "ממתינה",
    InProgress = "בביצוע",
    Completed = "הושלמה",
}

export interface Task {
  id: string;
  description: string;
  location: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignedWorkerId?: string;
}

export interface Worker {
  id: string;
  name: string;
  avatarUrl: string;
  status: WorkerStatus;
  currentTaskId?: string;
}