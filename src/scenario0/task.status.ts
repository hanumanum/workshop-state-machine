export enum TaskStatus {
  Backlog = "Backlog",
  Doing = "Doing",
  Completed = "Completed",
  Shipped = "Shipped",
  Cancelled = "Cancelled",
}

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  taskHistory: TaskStatus[];
};

export type Outcome = { accepted: boolean; reason?: string };

export function createTask(id: string, title: string): Task {
  return {
    id,
    title,
    status: TaskStatus.Backlog,
    taskHistory: [],
  };
}
