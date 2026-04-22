import { TaskEvent, TaskState } from "../scenario2/task.definitions";
import { TaskStateMachine, type TaskSnapshot } from "./task.state.machine";

type PersistedTask = TaskSnapshot & { updatedAt: string };

const db = new Map<string, PersistedTask>();

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function apiCreateTask(id: string, title: string): Promise<PersistedTask> {
  await delay(20);
  const initial: PersistedTask = {
    id,
    title,
    state: TaskState.Backlog,
    stateHistory: [],
    updatedAt: new Date().toISOString(),
  };
  db.set(id, initial);
  return initial;
}

export async function apiGetTask(id: string): Promise<PersistedTask> {
  await delay(30);
  const task = db.get(id);
  if (!task) {
    throw new Error(`Task ${id} not found`);
  }
  return {
    ...task,
    stateHistory: [...task.stateHistory],
  };
}

export async function apiSaveTask(snapshot: TaskSnapshot): Promise<PersistedTask> {
  await delay(35);
  const persisted: PersistedTask = {
    ...snapshot,
    stateHistory: [...snapshot.stateHistory],
    updatedAt: new Date().toISOString(),
  };
  db.set(snapshot.id, persisted);
  return persisted;
}

/**
 * Mock API/service call:
 * 1) fetch ticket
 * 2) transition to next state with TaskStateMachine
 * 3) persist updated snapshot
 */
export async function apiTransitionTask(taskId: string, event: TaskEvent): Promise<{
  accepted: boolean;
  reason?: string;
  task: PersistedTask;
}> {
  const current = await apiGetTask(taskId);
  const machine = new TaskStateMachine({
    id: current.id,
    title: current.title,
    state: current.state,
    stateHistory: current.stateHistory,
  });

  const result = machine.send(event);
  if (!result.accepted) {
    return { accepted: false, reason: result.reason, task: current };
  }

  const saved = await apiSaveTask(machine.snapshot());
  return { accepted: true, task: saved };
}
