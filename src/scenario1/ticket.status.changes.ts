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

export type Ticket = {
  id: string;
  title: string;
  status: TaskStatus;
  /** Status values **before** each successful change — never includes the current `status`. */
  ticketHistory: TaskStatus[];
};

export type Outcome = { accepted: boolean; reason?: string };

export function createTicket(id: string, title: string): Ticket {
  return {
    id,
    title,
    status: TaskStatus.Backlog,
    ticketHistory: [],
  };
}

function recordPreviousThenSet(ticket: Ticket, newStatus: TaskStatus): void {
  ticket.ticketHistory.push(ticket.status);
  ticket.status = newStatus;
}

export function startWork(ticket: Ticket): Outcome {
  recordPreviousThenSet(ticket, TaskStatus.Doing);
  return { accepted: true };
}

export function completeWork(ticket: Ticket): Outcome {
  if (ticket.status === TaskStatus.Doing) {
    recordPreviousThenSet(ticket, TaskStatus.Completed);
    return { accepted: true };
  }
  return { accepted: false, reason: "complete_work ignored" };
}

export function deploy(ticket: Ticket): Outcome {
  if (ticket.status === TaskStatus.Completed) {
    recordPreviousThenSet(ticket, TaskStatus.Shipped);
    return { accepted: true };
  }
  return { accepted: false, reason: "deploy ignored" };
}

export function cancel(ticket: Ticket): Outcome {
  recordPreviousThenSet(ticket, TaskStatus.Cancelled);
  return { accepted: true };
}

export function ticketSnapshot(ticket: Ticket): string {
  return JSON.stringify(ticket, null, 2);
}
