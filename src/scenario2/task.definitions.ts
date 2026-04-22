import type { TransitionDefinition } from "../state-machine/abstract.state.machine";

export enum TaskState {
  Backlog = "Backlog",
  Doing = "Doing",
  Testing = "Testing",
  CodeReview = "CodeReview",
  QA = "QA",
  Completed = "Completed",
  Shipped = "Shipped",
  Cancelled = "Cancelled",
}

export enum TaskEvent {
  StartWork = "startWork",
  SubmitForTesting = "submitForTesting",
  TestsPassed = "testsPassed",
  ReviewApproved = "reviewApproved",
  QaApproved = "qaApproved",
  Deploy = "deploy",
  ReviewChangesRequested = "reviewChangesRequested",
  TestsFailed = "testsFailed",
  QaRejected = "qaRejected",
  Cancel = "cancel",
}

export const TASK_STATES: readonly TaskState[] = [
  TaskState.Backlog,
  TaskState.Doing,
  TaskState.Testing,
  TaskState.CodeReview,
  TaskState.QA,
  TaskState.Completed,
  TaskState.Shipped,
  TaskState.Cancelled,
] as const;

export const TASK_TERMINAL_STATES: ReadonlySet<TaskState> = new Set([
  TaskState.Shipped,
  TaskState.Cancelled,
]);

export const TASK_TRANSITIONS: readonly TransitionDefinition<TaskState, TaskEvent>[] = [
  // Happy path
  { from: TaskState.Backlog, event: TaskEvent.StartWork, to: TaskState.Doing },
  { from: TaskState.Doing, event: TaskEvent.SubmitForTesting, to: TaskState.Testing },
  { from: TaskState.Testing, event: TaskEvent.TestsPassed, to: TaskState.CodeReview },
  { from: TaskState.CodeReview, event: TaskEvent.ReviewApproved, to: TaskState.QA },
  { from: TaskState.QA, event: TaskEvent.QaApproved, to: TaskState.Completed },
  { from: TaskState.Completed, event: TaskEvent.Deploy, to: TaskState.Shipped },

  // Loop-backs
  { from: TaskState.CodeReview, event: TaskEvent.ReviewChangesRequested, to: TaskState.Doing },
  { from: TaskState.Testing, event: TaskEvent.TestsFailed, to: TaskState.Doing },
  { from: TaskState.QA, event: TaskEvent.QaRejected, to: TaskState.Doing },

  // Cancel transitions (as in scenario1/scrnario.states2.md)
  { from: TaskState.Backlog, event: TaskEvent.Cancel, to: TaskState.Cancelled },
  { from: TaskState.Doing, event: TaskEvent.Cancel, to: TaskState.Cancelled },
  { from: TaskState.CodeReview, event: TaskEvent.Cancel, to: TaskState.Cancelled },
  { from: TaskState.Testing, event: TaskEvent.Cancel, to: TaskState.Cancelled },
  { from: TaskState.QA, event: TaskEvent.Cancel, to: TaskState.Cancelled },
  { from: TaskState.Completed, event: TaskEvent.Cancel, to: TaskState.Cancelled },
] as const;
