export enum TaskStatus {
  Backlog = "Backlog",
  Doing = "Doing",
  Completed = "Completed",
  Shipped = "Shipped",
  Cancelled = "Cancelled",
}

export const TERMINAL_STATUSES: ReadonlySet<TaskStatus> = new Set([
  TaskStatus.Shipped,
  TaskStatus.Cancelled,
]);

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  /** Status values **before** each successful change — never includes the current `status`. */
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

function recordPreviousThenSet(task: Task, newStatus: TaskStatus): void {
  task.taskHistory.push(task.status);
  task.status = newStatus;
}

export function startWork(task: Task): Outcome {
  recordPreviousThenSet(task, TaskStatus.Doing);
  return { accepted: true };
}

export function completeWork(task: Task): Outcome {
  if (task.status === TaskStatus.Doing) {
    recordPreviousThenSet(task, TaskStatus.Completed);
    return { accepted: true };
  }
  return { accepted: false, reason: "complete_work ignored" };
}

export function deploy(task: Task): Outcome {
  if (task.status === TaskStatus.Completed) {
    recordPreviousThenSet(task, TaskStatus.Shipped);
    return { accepted: true };
  }
  return { accepted: false, reason: "deploy ignored" };
}

export function cancel(task: Task): Outcome {
  recordPreviousThenSet(task, TaskStatus.Cancelled);
  return { accepted: true };
}

export function taskSnapshot(task: Task): string {
  return JSON.stringify(task, null, 2);
}
