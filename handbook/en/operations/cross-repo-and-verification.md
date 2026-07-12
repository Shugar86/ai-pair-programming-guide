# Cross-repository work and independent verification

🌐 **English** · [Русский](../../ru/operations/cross-repo-and-verification.md)

| | |
| :-- | :-- |
| **Audience** | Service owners, API/platform leads, integrators, reviewers |
| **Prerequisites** | A named contract owner, known consumers, versioned source of truth, classified task |
| **Decision** | How will compatible changes cross repositories, and what evidence will independently prove the integrated result? |
| **Artifact** | A linked rollout record plus a reproducible verification handoff |
| **Enforced controls** | Protected repositories/CI, contract and environment isolation, independent approval and release gates |

An orders API needs a new event field. The API patch is easy; the real change spans a worker, analytics pipeline, deployment order, and a period when old and new versions coexist. The unit of safety is the rollout—not one repository's diff.

## Put the contract outside agent memory

Name a durable source of truth for every shared interface: OpenAPI, protobuf, AsyncAPI, event schema, package API, database contract, or conformance suite. Record its owner and versioning rules.

Before editing, map each consumer:

| Consumer | Owner | Deployed versions | Contract revision | Compatibility risk |
| :-- | :-- | :-- | :-- | :-- |
| `orders-api` | Orders | 4.8, 4.9 | producer v1 | May emit both shapes |
| `billing-worker` | Billing | 2.3 | consumer v1 | Must tolerate additive field |
| `analytics` | Data | mixed jobs | consumer v1 | Strict schema rejects unknown fields |

Do not infer this map solely from code search. Confirm deployments, generated artifacts, configuration, and owners.

## Design coexistence before cutover

Prefer a compatibility mechanism with a bounded lifetime:

- additive schema changes and tolerant readers;
- versioned event or endpoint;
- adapter between old and new interfaces;
- expand/migrate/contract database change;
- producer feature flag;
- dual read/write only when reconciliation and removal are designed.

State the compatibility window, telemetry, removal owner, and point of no return. “All PRs merge together” is not a compatibility strategy.

## Use an explicit rollout sequence

1. **Publish the contract.** Reproducibly generate artifacts and run schema/conformance checks.
2. **Prepare tolerant consumers.** Deploy readers that accept old and new forms.
3. **Enable the producer gradually.** Use a flag, canary, or bounded population with telemetry.
4. **Observe real compatibility.** Validate contract and operational signals, not only unit tests.
5. **Migrate remaining consumers.** Track versions and owners in the rollout record.
6. **Retire compatibility last.** Confirm no old producer/consumer remains before removing fields, adapters, or flags.

Example record:

```text
Contract: schemas/order-created/v2.proto
Owner: Orders
Tier: T2
Producer: orders-api PR #412, feature flag order_event_v2
Consumers: billing-worker #98, analytics #771
Order: contract -> tolerant consumers -> 5% producer -> observe -> 100% -> retire v1
Evidence: conformance job, staging event IDs with payloads redacted, dashboards
Stop: schema rejection, duplicate billing, lag/SLO breach
Rollback: disable producer flag; consumers continue to accept v1
Removal owner/date: Orders, after 30 days without v1 traffic
```

Linked PRs may be the delivery mechanism, but PR count is not the control. Compatibility, ownership, observation, and recovery are.

## Make verification independent

An agent saying “tests pass” is not evidence. Verification is more independent when it does not reuse the implementer's mutable environment, summary, or ability to modify the candidate.

Give the verifier:

- the original outcome and acceptance criteria;
- task tier, protected invariants, and source-of-truth contracts;
- base SHA and complete candidate diff;
- claimed commands/results and known baseline failures;
- rollout/rollback assumptions.

Do not give only the implementer's narrative. It may omit a file, a skipped check, or the assumption that caused the defect.

### Layer evidence by consequence

| Layer | Evidence |
| :-- | :-- |
| Mechanical | Clean checkout, lockfile respected, exact commands and exit codes |
| Behavioral | Acceptance criteria, negative paths, boundary values, regressions |
| Contract | Producer/consumer, schema compatibility, generated artifact reproducibility |
| Security | Authorization, secret/dependency scanning, unsafe input and egress checks |
| Operational | Migration rehearsal, flags, observability, load/failure behavior, recovery |
| Human | Intent, architecture, user impact, policy and residual risk review |

T0 may need repository citations only. T1 needs relevant checks and human diff review. T2 adds independent CI/domain evidence and rollout. T3 requires separation of duties and an authorized operational runbook; the agent is not the release authority.

Generate independent test ideas before implementation when possible. For high-risk candidates, use a reviewer or test environment that cannot silently rewrite the candidate branch.

## Preserve a reproducible handoff

Use the project's [work handoff record](../../../templates/session-template.md) when work crosses agents, sessions, owners, or repositories. At minimum preserve:

- repository, branch/worktree, base and head SHA;
- acceptance criteria and scope;
- changed components and durable decisions;
- exact command, working directory, exit code, and relevant artifact for every check;
- known baseline, introduced, unresolved, and skipped failures;
- permissions, destinations, tools/integrations, and external effects used;
- remaining work, owner, stop conditions, rollout and recovery state.

Redact secrets, personal/customer payloads, internal incident detail, and private prompt transcripts. Link to an access-controlled evidence store when reviewers need sensitive material.

## Review integration failure modes

Stop a rollout when:

- repositories use different contract revisions;
- a supposedly additive change breaks a strict consumer;
- generated outputs cannot be reproduced;
- old and new versions cannot coexist for the claimed window;
- rollback would restore code but corrupt or strand data;
- verification ran against an earlier branch state;
- no owner can say which deployed versions remain.

Recovery can be rollback or roll-forward. Choose it before deployment based on data compatibility, duration, and point of no return.

Related controls:

- [Execution topologies](execution-topologies.md)
- [Threat model and data](../security/threat-model-and-data.md)
- [Rollout and quality gates](../governance/rollout-and-quality-gates.md)

Return to the [Handbook map](../../README.md).
