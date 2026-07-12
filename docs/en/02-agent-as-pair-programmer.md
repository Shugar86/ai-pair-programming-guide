# 02. Autonomy, roles, and responsibility

🌐 **English** · [Русский](../02-agent-as-pair-programmer.md)

Autonomy is not a personality trait of an agent. It is the amount of initiative, access, time, and authority granted for a particular task.

## Four practical modes

| Mode | What the agent may do | Suitable when | Expected handoff |
| :-- | :-- | :-- | :-- |
| **Assist** | Read, explain, compare options; no mutations | You need understanding or diagnosis | Findings, sources, uncertainties |
| **Pair** | Edit and run bounded local checks while you stay engaged | The change benefits from rapid feedback | Diff, command results, remaining risks |
| **Delegate** | Implement in an isolated branch, worktree, or remote environment | The outcome is clear and later review is acceptable | Reviewable patch or PR with evidence |
| **Automate** | Act on a trigger within a narrowly defined workflow | Repeated work has stable inputs, policy, and gates | Auditable action, logs, and escalation path |

Modes can change during a task. A delegated task should fall back to pair or assist mode when it discovers ambiguous requirements, unexpected sensitive data, an irreversible operation, or authority it was not given.

## Autonomy has several dimensions

Do not reduce autonomy to a single “high/low” setting. Decide each dimension explicitly:

- **initiative:** inspect only, propose, edit, or complete the workflow;
- **environment:** current workspace, isolated worktree, disposable container, or remote runner;
- **resources:** which files, commands, services, network destinations, and data are available;
- **side effects:** local-only, shared branch, external API, deployment, or data mutation;
- **approval points:** which actions may proceed, require confirmation, or are prohibited;
- **time and scope:** when the agent must stop and hand back control.

An instruction file can document these choices, but it is not a security boundary. Enforce important restrictions with sandboxing, credentials, branch protection, environment policy, and approval gates.

## Choose the mode from risk

| Task shape | Prefer |
| :-- | :-- |
| Unclear cause, unfamiliar repository, or exploratory question | Assist first |
| Reversible local change with fast feedback | Pair |
| Clear acceptance criteria and an isolated environment | Delegate |
| Stable, repeated process with tested controls | Automate |
| Production, sensitive data, security boundaries, or irreversible effects | Pair with explicit approvals and independent review; automate only behind strong technical gates |

More ceremony is useful when blast radius, uncertainty, or cost of recovery rises. A tiny documentation fix may need no separate plan. A schema migration may need a written plan, backup and rollback strategy, staged rollout, monitoring, and multiple reviewers.

## Responsibilities

| Actor | Responsible for |
| :-- | :-- |
| **Requester or owning team** | Outcome, acceptance criteria, trade-offs, data classification, and final acceptance |
| **Repository and platform owners** | Technical permissions, protected environments, auditability, and policy |
| **Agent** | Following granted scope, surfacing uncertainty, preserving workspace state, and reporting evidence honestly |
| **Reviewer** | Independently checking behavior, contracts, security, and evidence in proportion to risk |

The agent can perform work, but it cannot accept organizational, legal, or operational accountability. A human click is also not enough by itself: the accountable workflow must make important risks visible and technically constrain high-impact actions.

## Use allow, ask, and deny

Define permissions by consequence, not convenience.

| Policy | Examples |
| :-- | :-- |
| **Allow** | Read project files; run known local tests; edit files inside the agreed scope |
| **Ask** | Add or upgrade dependencies; use the network; change public contracts; write outside the workspace; create a remote branch |
| **Deny** | Read unrelated secrets; bypass protections; mutate production data; deploy with unreviewed credentials |

The exact list depends on the project and task. Default to the least capability that still permits useful work, then grant more deliberately.

## Roles are task responsibilities, not costumes

“Act as a senior engineer” rarely adds useful control. Give the agent a concrete responsibility instead:

- **Explorer:** map relevant code, contracts, and uncertainties; do not edit.
- **Implementer:** make the agreed complete change and run specified checks.
- **Debugger:** reproduce, rank hypotheses, test one cause at a time.
- **Reviewer:** inspect the artifact without modifying it; report findings by severity.
- **Verifier:** reproduce the claimed checks in a clean or independent environment.

One agent can switch roles, but correlated review is not independent assurance. For consequential changes, use a different reviewer, different context, or deterministic checks—not merely a second prompt to the same session.

## A mode agreement

Before non-trivial work, record a short agreement:

~~~text
Mode: pair
Allowed: inspect and edit src/upload/**; run existing unit tests
Ask first: dependency changes, network access, API changes
Denied: production access and unrelated credentials
Stop when: acceptance criteria pass, scope must expand, or evidence is inconclusive
Handoff: diff, exact commands and results, assumptions, residual risks
~~~

This agreement is operational context. Enforce its high-impact parts with the tools and platform, then follow the workflow in Chapter 4.

---

← [01. What a coding agent is](01-what-is-pair-programming.md) · [03. Risk-oriented principles](03-principles.md) →
