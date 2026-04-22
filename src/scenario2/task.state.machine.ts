import {
  AbstractStateMachine,
  type TransitionResult,
} from "../state-machine/abstract.state.machine";
import {
  TaskEvent,
  TaskState,
  TASK_STATES,
  TASK_TERMINAL_STATES,
  TASK_TRANSITIONS,
} from "./task.definitions";

export type TaskSnapshot = {
  id: string;
  title: string;
  state: TaskState;
  stateHistory: TaskState[];
};

export class TaskStateMachine {
  private readonly machine = new AbstractStateMachine<TaskState, TaskEvent>({
    states: TASK_STATES,
    transitions: TASK_TRANSITIONS,
  });

  private readonly task: TaskSnapshot;

  constructor(id: string, title: string) {
    this.task = {
      id,
      title,
      state: TaskState.Backlog,
      stateHistory: [],
    };
  }

  send(event: TaskEvent): TransitionResult<TaskState> {
    const result = this.machine.transition(this.task.state, event);
    if (result.accepted) {
      this.task.stateHistory.push(this.task.state);
      this.task.state = result.to;
    }
    return result;
  }

  can(event: TaskEvent): boolean {
    return this.machine.can(this.task.state, event);
  }

  isTerminal(): boolean {
    return TASK_TERMINAL_STATES.has(this.task.state);
  }

  snapshot(): TaskSnapshot {
    return {
      ...this.task,
      stateHistory: [...this.task.stateHistory],
    };
  }
}
