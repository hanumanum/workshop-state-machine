import { TaskEvent } from "./task.definitions";
import { TaskStateMachine } from "./task.state.machine";

export function runScenario2(): void {
  console.log("\n=== Scenario 2: Abstract TaskStateMachine ===\n");

  const task = new TaskStateMachine("T-2", "Introduce abstract machine");
  console.log("Initial:", task.snapshot());

  const step = (label: string, event: TaskEvent): void => {
    console.log(`\n- ${label} (${event})`);
    console.log("can?", task.can(event));
    console.log("result:", task.send(event));
    console.log("snapshot:", task.snapshot());
  };

  // Uses states/events/transitions from scenario1/scrnario.states2.md
  step("Start work", TaskEvent.StartWork);
  step("Submit for testing", TaskEvent.SubmitForTesting);
  step("Tests passed", TaskEvent.TestsPassed);
  step("Review changes requested", TaskEvent.ReviewChangesRequested);
  step("Submit for testing again", TaskEvent.SubmitForTesting);
  step("Tests passed again", TaskEvent.TestsPassed);
  step("Review approved", TaskEvent.ReviewApproved);
  step("QA approved", TaskEvent.QaApproved);
  step("Deploy", TaskEvent.Deploy);

  console.log("\nTerminal?", task.isTerminal());
}

if (require.main === module) {
  runScenario2();
}
