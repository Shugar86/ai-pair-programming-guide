# Advanced Security & Governance Handbook

🌐 **English** · [Русский](README.ru.md)

This is the deep reference layer for teams that have moved beyond a local, reversible coding-agent session. It covers connected tools, background and multi-agent execution, confidential data, shared systems, production boundaries, organizational rollout, and measurement. Read it by decision; it is not intended as a linear beginner textbook.

It is **not the next beginner lesson**. Start with the [course contents](../docs/README.md). The course introduces local pairing first and sends you here only when a task gains connected tools, sensitive data, shared side effects, or production consequences.

Use this handbook before enabling cloud/background agents on non-public repositories, MCP or plugins, broad shell/network access, shared mutations, CI/IaC changes, migrations, sensitive data, or production-facing workflows. If those terms are unfamiliar, continue through the course; chapters 15–19 introduce them in context.

## Choose a route

| Your role or decision | Route |
| :-- | :-- |
| Repository or service owner | [Start here](en/start-here.md) → [execution topologies](en/operations/execution-topologies.md) → [cross-repository work and verification](en/operations/cross-repo-and-verification.md) |
| Security or platform engineer | [Start here](en/start-here.md) → [threat model and data](en/security/threat-model-and-data.md) → [isolation and action gates](en/security/isolation-and-action-gates.md) → [integrations and supply chain](en/security/integrations-and-supply-chain.md) → [audit and incidents](en/security/audit-vendors-and-incidents.md) |
| Engineering lead introducing agents | [Start here](en/start-here.md) → [rollout and quality gates](en/governance/rollout-and-quality-gates.md) → [measurement and retrospectives](en/governance/measurement-and-retrospectives.md) |
| Privacy, procurement, or vendor owner | [Threat model and data](en/security/threat-model-and-data.md) → [audit, vendors, and incidents](en/security/audit-vendors-and-incidents.md) |
| Reviewer of a consequential change | [Risk tiers](en/start-here.md#classify-the-task-once) → [independent verification](en/operations/cross-repo-and-verification.md#make-verification-independent) → [quality gates](en/governance/rollout-and-quality-gates.md#put-quality-gates-at-trust-boundaries) |

## Canonical task tiers

This handbook uses one scale everywhere:

| Tier | Meaning | Examples |
| :-- | :-- | :-- |
| **T0 — read-only** | No mutation; approved bounded reads may include an external system | Explain code, map consumers, look up an issue through an approved read-only integration |
| **T1 — local reversible** | Bounded local change, no shared side effects, quick recovery | Focused fix on a dedicated branch with local tests |
| **T2 — shared or consequential** | External/shared mutation, new or unbounded network authority, dependencies, contracts, persistent data, CI/IaC, or several systems | Dependency upgrade, API change, migration preparation, cloud agent PR |
| **T3 — critical** | Production, sensitive data, security boundaries, broad credentials, irreversible or difficult recovery | Production migration, access-control change, deployment automation |

When characteristics span tiers, use the highest tier. Read-only does not automatically mean low impact: sensitive data raises the tier even without a write. Reduce the tier only by genuinely reducing authority or consequences—for example, replacing production access with synthetic data and a disposable environment.

## Handbook map

### Entry and operating model

- [Start here: readiness, system boundaries, and task tiers](en/start-here.md)

### Operations

- [Execution topologies](en/operations/execution-topologies.md): foreground, background, multi-agent, worktrees, task contracts.
- [Cross-repository work and verification](en/operations/cross-repo-and-verification.md): compatibility, rollout order, independent evidence, handoff.

### Security

- [Threat model and data](en/security/threat-model-and-data.md): data/action planes, prompt injection, classification, trust boundaries.
- [Isolation and action gates](en/security/isolation-and-action-gates.md): sandbox, credentials, network, production separation, allow/ask/deny enforcement.
- [Integrations and supply chain](en/security/integrations-and-supply-chain.md): MCP, plugins, extensions, skills, dependencies, provenance.
- [Audit, vendors, and incidents](en/security/audit-vendors-and-incidents.md): due diligence, safe telemetry, kill switch, response and recovery.

### Governance

- [Rollout and quality gates](en/governance/rollout-and-quality-gates.md): ownership, repository readiness, pilot, approvals, exceptions.
- [Measurement and retrospectives](en/governance/measurement-and-retrospectives.md): baseline, segmentation, DORA, SPACE, cost, security, experiments.

## How to use a chapter

Each chapter opens with five fields:

- **Audience:** who should make or review the decision.
- **Prerequisites:** facts and capabilities that must exist first.
- **Decision:** the concrete question the chapter helps answer.
- **Artifact:** the durable output to record.
- **Enforced controls:** boundaries that must be implemented outside the model.

The artifact is more important than the chat. Prompts and repository instructions communicate intent; identity, sandboxing, network policy, protected workflows, and audit mechanisms enforce authority.

Product behavior changes faster than the control model. Time-sensitive claims in the handbook link to primary documentation; verify the product, mode, plan, and configuration you actually use.

## Related project templates

- [Repository instructions](../templates/AGENTS.md)
- [Architecture decision record](../templates/ADR-template.md)
- [Work handoff record](../templates/session-template.md)

These templates capture context and evidence. They do not create a security boundary.
