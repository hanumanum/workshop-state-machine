import {
  completeWork,
  createTask,
  deploy,
  taskSnapshot,
  startWork,
  type Outcome,
} from "./task.status.changes";

/** One task, one straight line: Backlog → Doing → Completed → Shipped. */
export function runScenario1(): void {
  console.log("\n=== Part 1: Naive task — scenario 1 (happy path) ===\n");

  const t = createTask("T-1", "Dark mode toggle");
  console.log("Initial:\n", taskSnapshot(t));

  const step = (label: string, act: () => Outcome): void => {
    console.log(`\n— ${label}`);
    console.log(act());
    console.log(taskSnapshot(t));
  };

  step("Start work", () => startWork(t));
  step("Complete work", () => completeWork(t));
  step("Deploy", () => deploy(t));

  console.log("\nDone. Final status:", t.status);
}

if (require.main === module) {
  runScenario1();
}
