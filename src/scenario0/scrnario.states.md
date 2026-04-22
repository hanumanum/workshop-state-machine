# Scenario 1.1 States

```mermaid
stateDiagram-v2
  state "Shipped ✅" as Shipped
  state "Cancelled ❌" as Cancelled

  [*] --> Backlog

  Backlog --> Doing : startWork
  Doing --> Completed : completeWork
  Completed --> Shipped : deploy

  Backlog --> Cancelled : cancel
  Doing --> Cancelled : cancel
  Completed --> Cancelled : cancel

```

