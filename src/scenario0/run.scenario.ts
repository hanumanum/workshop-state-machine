import { createTask, type Outcome, TaskStatus, type Task } from "./task.status";

/**
 * One handler function with plain if/else rules.
 */
function applyAction(task: Task, action: string): Outcome {
  if (action === "startWork") {
    task.taskHistory.push(task.status);
    task.status = TaskStatus.Doing;
    return { accepted: true };
  } else if (action === "completeWork") {
    if (task.status === TaskStatus.Doing) {
      task.taskHistory.push(task.status);
      task.status = TaskStatus.Completed;
      return { accepted: true };
    }
    return { accepted: false, reason: "complete_work ignored" };
  } else if (action === "deploy") {
    if (task.status === TaskStatus.Completed) {
      task.taskHistory.push(task.status);
      task.status = TaskStatus.Shipped;
      return { accepted: true };
    }
    return { accepted: false, reason: "deploy ignored" };
  } else if (action === "cancel") {
    task.taskHistory.push(task.status);
    task.status = TaskStatus.Cancelled;
    return { accepted: true };
  }

  return { accepted: false, reason: `unknown action: ${action}` };
}

export function runScenario0(): void {
  console.log("\n=== Scenario 0: one function + if/else ===\n");

  const t = createTask("T-0", "No state management baseline");
  console.log("Initial:", t);

  const step = (label: string, action: string): void => {
    console.log(`\n- ${label} (${action})`);
    console.log("result:", applyAction(t, action));
    console.log("task:", t);
  };

  step("Start work", "startWork");
  step("Complete work", "completeWork");
  step("Deploy", "deploy");

  console.log("\nDone. Final status:", t.status);
}

if (require.main === module) {
  runScenario0();
}
