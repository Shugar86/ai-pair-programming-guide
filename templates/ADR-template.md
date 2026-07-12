# ADR-000: Decision title

🌐 **English** · [Русский](ADR-template.ru.md)

- **Status:** Proposed | Accepted | Superseded | Deprecated | Rejected
- **Date:** YYYY-MM-DD
- **Owners:** Team / people accountable for the decision
- **Decision deadline:** YYYY-MM-DD or N/A
- **Supersedes / superseded by:** ADR link or N/A
- **Related:** Issue, incident, contract, design, or PR links

## Decision drivers

- Outcome to achieve:
- Constraints and invariants:
- Quality attributes and priority order:
- Regulatory, privacy, security, cost, and operational constraints:

## Context and evidence

Describe the current state and why a decision is needed now. Link to measurements, diagrams, incidents, experiments, contract definitions, and repository locations. Separate facts from assumptions and unknowns.

## Options considered

### Option A — name

- Summary:
- Benefits:
- Costs and drawbacks:
- Failure modes:
- Evidence / confidence:

### Option B — name

- Summary:
- Benefits:
- Costs and drawbacks:
- Failure modes:
- Evidence / confidence:

## Decision

State the selected option and the decisive reasons. Include boundaries: what this ADR does and does not decide.

## Consequences

- Positive:
- Negative / debt accepted:
- New invariants and ownership:
- Compatibility and migration impact:
- Cost and operational impact:

## Security and privacy

- Assets, data classes, actors, and trust boundaries affected:
- New reads, writes, credentials, tools, network flows, or vendors:
- Threats and enforced controls:
- Logging, retention, deletion, and incident implications:
- Security/privacy review owner and evidence, or why not applicable:

## Rollout

1. Phase, owner, entry/exit criteria:
2. Compatibility window / feature flag:
3. Monitoring and stop conditions:

## Rollback or roll-forward

- Trigger:
- Procedure and owner:
- Data/schema compatibility limits:
- Maximum recovery time / point of no return:

## Validation

- Acceptance evidence and exact commands:
- Contract, migration, load, security, and failure testing as applicable:
- Production signals and observation period:

## Agent instructions impact

- [ ] Update repository instructions with a stable command/invariant/path.
- [ ] No instruction update; link to this ADR from the existing source of truth.
- Required update and owner:

Repository instructions communicate this decision; they do not enforce it. Name the CI, policy, or platform control where enforcement is required.

## Revisit

- **Review date or trigger:**
- **Owner:**
- **Evidence needed to keep, change, or retire the decision:**
