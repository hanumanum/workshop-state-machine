import { TaskEvent } from "../scenario2/task.definitions";
import {
  apiCreateTask,
  apiGetTask,
  apiTransitionTask,
} from "./mock.api";

export async function runScenario3(): Promise<void> {
  console.log("\n=== Scenario 3: Same machine + mocked persistence API ===\n");

  const taskId = "T-3";
  await apiCreateTask(taskId, "Persisted task flow");
  console.log("Created:", await apiGetTask(taskId));

  const step = async (label: string, event: TaskEvent): Promise<void> => {
    console.log(`\n- ${label} (${event})`);
    const result = await apiTransitionTask(taskId, event);
    console.log(result);
  };

  // Same events/transitions as scenario2 definitions.
  await step("Start work", TaskEvent.StartWork);
  await step("Submit for testing", TaskEvent.SubmitForTesting);
  await step("Tests passed", TaskEvent.TestsPassed);
  await step("Review approved", TaskEvent.ReviewApproved);
  await step("QA rejected (loop back)", TaskEvent.QaRejected);
  await step("Submit for testing again", TaskEvent.SubmitForTesting);
  await step("Tests passed again", TaskEvent.TestsPassed);
  await step("Review approved again", TaskEvent.ReviewApproved);
  await step("QA approved", TaskEvent.QaApproved);
  await step("Deploy", TaskEvent.Deploy);

  console.log("\nFinal persisted ticket:", await apiGetTask(taskId));
}

if (require.main === module) {
  runScenario3().catch((error) => {
    console.error("Scenario3 failed:", error);
    process.exitCode = 1;
  });
}
