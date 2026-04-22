import {
  completeWork,
  createTicket,
  deploy,
  ticketSnapshot,
  startWork,
  type Outcome,
} from "./ticket.status.changes";

/** One ticket, one straight line: Backlog → Doing → Completed → Shipped. */
export function runScenario1(): void {
  console.log("\n=== Part 1: Naive ticket — scenario 1 (happy path) ===\n");

  const t = createTicket("T-1", "Dark mode toggle");
  console.log("Initial:\n", ticketSnapshot(t));

  const step = (label: string, act: () => Outcome): void => {
    console.log(`\n— ${label}`);
    console.log(act());
    console.log(ticketSnapshot(t));
  };

  step("Start work", () => startWork(t));
  step("Complete work", () => completeWork(t));
  step("Deploy", () => deploy(t));

  console.log("\nDone. Final status:", t.status);
}

if (require.main === module) {
  runScenario1();
}
