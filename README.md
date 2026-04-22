# State Machine Workshop

Hands-on workshop that demonstrates how backend workflow logic evolves from ad-hoc conditionals to explicit state machines, and then to the same machine with a persistence/API layer.

## What You Learn

- Why naive `if/else` workflow code becomes hard to maintain
- How to model domain flow with explicit states, events, and transitions
- How to extract a reusable abstract state machine mechanism
- How to keep business transitions unchanged while adding persistence/API calls

## Workshop Structure

### Scenario 0 — No State Management

Path: `src/scenario0/`

- One function with `if/else` branches handles transitions directly
- Good baseline to discuss hidden complexity and fragile branching

Run:

```bash
npm run scenario0
```

### Scenario 1 — Structured but Still Manual

Path: `src/scenario1/`

- Transition functions are split by action (clearer than one large function)
- Still not a generic machine; logic is manual per transition
- Includes Mermaid diagrams for visual flow explanation

Run:

```bash
npm run scenario1
```

### Scenario 2 — Abstract State Machine

Paths:
- `src/state-machine/abstract.state.machine.ts`
- `src/scenario2/`

- Defines states/events/transitions declaratively
- Uses `TaskStateMachine` built on top of reusable abstract mechanism
- Demonstrates valid transitions, loop-backs, and terminal states

Run:

```bash
npm run scenario2
```

### Scenario 3 — Same Machine + Persistence Layer

Path: `src/scenario3/`

- Reuses scenario2 states/events/transitions
- Adds mocked API flow: get ticket -> transition -> save
- Shows how to keep state logic stable while adding infrastructure concerns

Run:

```bash
npm run scenario3
```

## Suggested Session Plan

1. Start with scenario0 and discuss pain points
2. Move to scenario1 and show readability improvements
3. Expand scenario1 by introducing new states and transitions, and discuss how manual transition code becomes hard to manage
4. Use that discussion to establish the mental model for why explicit state machines are needed
5. Introduce scenario2 for declarative state/event/transition modeling
6. Finish with scenario3 to demonstrate the same machine integrated with backend-style persistence/API calls
7. Compare trade-offs and answer design questions

## Build

```bash
npm run build
```
