export type TransitionDefinition<S extends string, E extends string> = {
  from: S;
  event: E;
  to: S;
};

export type TransitionResult<S extends string> =
  | { accepted: true; from: S; to: S }
  | { accepted: false; reason: string };

export class AbstractStateMachine<S extends string, E extends string> {
  private readonly allowedStates: ReadonlySet<S>;
  private readonly table: ReadonlyMap<string, S>;

  constructor(params: {
    states: readonly S[];
    transitions: readonly TransitionDefinition<S, E>[];
  }) {
    this.allowedStates = new Set(params.states);

    const entries: [string, S][] = [];
    for (const t of params.transitions) {
      if (!this.allowedStates.has(t.from)) {
        throw new Error(`Transition has unknown from-state: ${t.from}`);
      }
      if (!this.allowedStates.has(t.to)) {
        throw new Error(`Transition has unknown to-state: ${t.to}`);
      }
      entries.push([this.key(t.from, t.event), t.to]);
    }

    this.table = new Map(entries);
  }

  can(state: S, event: E): boolean {
    return this.table.has(this.key(state, event));
  }

  transition(state: S, event: E): TransitionResult<S> {
    const next = this.table.get(this.key(state, event));
    if (!next) {
      return {
        accepted: false,
        reason: `Invalid transition: ${event} from ${state}`,
      };
    }
    return { accepted: true, from: state, to: next };
  }

  private key(state: S, event: E): string {
    return `${state}::${event}`;
  }
}
