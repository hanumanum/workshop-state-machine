# Scenario 1.2 States

## 1) Happy path with loops

```mermaid
stateDiagram-v2
  state "Shipped ✅" as Shipped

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
```

## 2) All transitions to cancelled state

```mermaid
stateDiagram-v2
  direction LR
  state "Cancelled ❌" as Cancelled

  Backlog --> Cancelled : cancel
  Doing --> Cancelled : cancel
  CodeReview --> Cancelled : cancel
  Testing --> Cancelled : cancel
  QA --> Cancelled : cancel
  Completed --> Cancelled : cancel
```