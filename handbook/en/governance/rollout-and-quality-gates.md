# Rollout and quality gates

🌐 **English** · [Русский](../../ru/governance/rollout-and-quality-gates.md)

| | |
| :-- | :-- |
| **Audience** | Engineering leaders, repository/service owners, platform and security partners |
| **Prerequisites** | Named use case, T0–T3 model, threat assessment, enforceable environment profile and baseline evidence |
| **Decision** | Who owns adoption, where may it expand, and which gates block unsafe merge/release? |
| **Artifact** | A pilot charter, responsibility map, repository-readiness record, gate matrix and exception register |
| **Enforced controls** | Approved tool/data policy, identity and sandbox profiles, protected CI/branches/environments, code ownership and revocation |

A lead can buy seats in a day. A sustainable rollout takes longer because repository quality, reviewer load, credentials, vendor contracts, incident response and ownership all change. The first pilot should answer a bounded decision—not prove that the purchase was correct.

> Standardize a safe envelope for routine work; spend human attention on exceptions and consequences.

## Assign ownership before access

| Area | Accountable owner | Responsibilities |
| :-- | :-- | :-- |
| Business outcome | Product/engineering lead | Use cases, success/stop criteria, budget, expansion decision |
| Engineering quality | Service/repository owner | Acceptance, tests, review, release and rollback |
| Security/privacy | Security/privacy owner | Threat model, data classes, controls and incidents |
| Platform | Developer-platform owner | Sandbox, identity, network, audit, integration registry, kill switch |
| Vendor/legal | Vendor/procurement owner | Contract, retention/training terms, subprocessors, renewal and exit |
| Measurement | Team lead + DevEx/analyst | Baseline, scorecard, privacy-preserving interpretation |

Repository accountability remains with the human/team in `CODEOWNERS`, service catalog or on-call rota. “The agent made the change” is not an owner.

Keep three durable policy artifacts:

1. organization policy for approved tools/modes, data classes and actions;
2. repository instructions with exact commands, paths, invariants and definition of done;
3. exception register with owner, reason, scope, compensating controls, approver, expiry and review date.

Instructions communicate context. CI rules, branch/environment protection, workload identity, sandbox, network policy and deployment authorization enforce it.

## Verify repository readiness

An agent-ready repository is developer-ready. Before write-capable T2 use, require:

- reproducible bootstrap and exact fast/full checks from a clean checkout;
- a lockfile or equivalent deterministic dependency mechanism;
- owners for critical paths, public contracts and generated artifacts;
- protected branches and required trusted status checks;
- current sources of truth for APIs, schemas, migrations and architecture decisions;
- synthetic fixtures without production secrets or personal data;
- rollback or roll-forward for deployable changes;
- short repository instructions based on the project [template](../../../templates/AGENTS.md);
- a working incident/escalation path and manual development/release fallback.

If readiness is missing, start T0, use T1 on a disposable fixture, or improve the repository/platform first. Autonomy amplifies both good automation and ambiguity.

## Roll out in stages

### Readiness

- inventory model/harness modes, extensions, MCP, plugins and data flows;
- complete threat, vendor and action-policy decisions;
- configure sandbox, identity, egress, audit, branch and production separation;
- capture a delivery/quality/security/experience/cost baseline;
- define support, incident, disablement and fallback procedures.

Exit when the team can say what the mode reads, where data goes, what it can do, which gate stops it, and who owns each decision.

### Bounded pilot

Choose one or two volunteer teams, a small repository set, a fixed duration/budget and T0/T1 plus selected T2 tasks. Keep a comparable before-period, cohort or staged introduction and record why tasks did or did not use the agent.

Exit when at least one target outcome improves while quality, security, experience, review load and cost remain within stated guardrails.

### Controlled expansion

Add repositories, tool capabilities and task tiers one at a time. Reuse centrally reviewed environment/identity profiles. Require repository readiness. Train reviewers and incident responders, not only prompt authors.

Exit when ownership, telemetry, exceptions and quality gates scale without depending on a few enthusiasts.

### Normal operation

Review scorecard, incidents and exceptions on a fixed cadence. Reassess after material vendor/tool changes. Exercise revocation and manual fallback. Retire controls that add cost without reducing measured risk; strengthen controls that fail tests or incidents.

## Put quality gates at trust boundaries

Do not define a weaker standard for agent-authored code. Apply the product's definition of done, then add evidence for agent-specific risks.

| Tier | Required evidence and authority |
| :-- | :-- |
| **T0** | Repository citations; no mutation; findings reviewed for factual accuracy |
| **T1** | Acceptance criteria, relevant checks in final state, full human diff review, no unrelated effects |
| **T2** | T1 plus trusted CI, domain/code owner, dependency/contract/migration/security gate as applicable, staged rollout/recovery evidence |
| **T3** | T2 plus separation of duties, authorized operational runbook, rehearsal and protected production environment; agent cannot approve/deploy |

Every code handoff or PR should expose:

- outcome, acceptance criteria, tier, base/head SHA and affected components;
- exact commands/results from trusted checks;
- dependency, generated-code, contract, migration, security and operational effects;
- skipped checks, baseline failures, assumptions and remaining work;
- rollout, stop signals and rollback/roll-forward for consequential changes.

Do not paste private chat transcripts into PRs. Preserve review evidence with sensitive values redacted.

## Keep verification independent

The same agent may draft implementation and tests, but it cannot be the only authority declaring success. Protected CI supplies deterministic evidence; an accountable reviewer accepts the result. For T3, the actor creating the candidate cannot alone approve and deploy it.

Use the [cross-repository and verification chapter](../operations/cross-repo-and-verification.md) when contracts, environments, or owners cross boundaries.

## Govern integrations and instructions as dependencies

Maintain an approved-mode inventory with:

- product/mode/vendor and business owner;
- repositories and data classes;
- tools, MCP, plugins and destinations;
- credential scopes/expiry and runtime placement;
- retention/training setting and contract reference;
- review date, change trigger and disablement procedure.

Treat a new MCP server, editor extension, setup script or agent skill as executable supply-chain code. Review it through [integrations and supply chain](../security/integrations-and-supply-chain.md).

Keep `AGENTS.md` short. Link authoritative ADRs/schemas instead of copying history. Test instruction precedence for each approved tool; do not assume portability. The [ADR template](../../../templates/ADR-template.md) records durable decisions, and the [handoff template](../../../templates/session-template.md) records resumable work.

## Define stop conditions and degraded operation

Pause the affected use case when:

- a secret, personal/restricted data, unexpected destination or unauthorized action appears;
- a mode bypasses required checks or cannot export audit evidence;
- access cannot be revoked promptly;
- quality, review burden, cost, or incidents breach pilot guardrails;
- a vendor/tool change invalidates the approved threat/data model.

The response has a named lead, disablement, revocation, evidence preservation, notification, recovery and blameless follow-up. Maintain a manual path to build, review, release and respond when the agent service is unavailable or forbidden.

## Run lightweight governance

| Cadence | Review |
| :-- | :-- |
| Per change | Evidence, effective permissions, gates and rollout risk |
| Every 2–4 weeks in pilot | Scorecard, team retro, incidents/near misses and friction |
| Quarterly or after material change | Mode inventory, scopes, destinations, retention, subprocessors, exceptions |
| At least annually | Threat model, policy, contract, training, kill-switch/fallback exercise |

Increase cadence for regulated or production-capable modes. Do not turn governance into approval of every prompt.

## Example pilot charter

```text
Decision: expand T1/T2 maintenance use after eight weeks only if guardrails hold
Scope: payments-api; 12 volunteers; approved cloud PR mode
Eligible: T0/T1; T2 dependency updates through specialized gate; no T3
Owners: Payments lead, Platform, Security, Vendor Management, DevEx
Controls: isolated VM profile, scoped Git app, package-mirror egress, protected CI
Quality: service owner review; dependency/contract gates when applicable
Stop: confirmed disclosure/unauthorized effect, unrecoverable audit, cost cap,
      material defect or reviewer-load breach
Evidence: baseline and scorecard; PR/handoff schema; incidents and near misses
Review/expiry: fortnightly retro; pilot access expires automatically in eight weeks
```

Next: design the decision and scorecard in [measurement and retrospectives](measurement-and-retrospectives.md).

Return to the [Handbook map](../../README.md).
