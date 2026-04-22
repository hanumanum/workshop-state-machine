# Scenario 3 States (Persisted Flow)

Scenario 3 uses the **same states, events, and transitions** as `scenario2` (`task.definitions.ts`).

## State Diagram

```mermaid
stateDiagram-v2
  [*] --> Backlog
  Backlog --> Doing : startWork
  Doing --> Testing : submitForTesting
  Testing --> CodeReview : testsPassed
  CodeReview --> QA : reviewApproved
  QA --> Completed : qaApproved
  Completed --> Shipped : deploy

  CodeReview --> Doing : reviewChangesRequested
  Testing --> Doing : testsFailed
  QA --> Doing : qaRejected

  Backlog --> Cancelled : cancel
  Doing --> Cancelled : cancel
  Testing --> Cancelled : cancel
  CodeReview --> Cancelled : cancel
  QA --> Cancelled : cancel
  Completed --> Cancelled : cancel
```

## API Persistence Steps

For each incoming event in `scenario3/mock.api.ts`:

1. `apiGetTask(taskId)` – read current ticket from storage
2. `TaskStateMachine.send(event)` – compute next state (same machine rules as scenario2)
3. `apiSaveTask(snapshot)` – persist updated ticket

