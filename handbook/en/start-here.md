# Start here: readiness and system boundaries

🌐 **English** · [Русский](../ru/start-here.md)

| | |
| :-- | :-- |
| **Audience** | Repository/service owners, engineering leads, security and platform partners |
| **Prerequisites** | The core workflow; a named use case and owner; a reproducible repository baseline |
| **Decision** | Is this agent mode ready to use for this task, and at which tier? |
| **Artifact** | A one-page mode inventory and operating agreement |
| **Enforced controls** | Identity, filesystem, network, branch/environment protection, audit and kill switch |

A team wants a background agent to “clear the backlog.” The tempting first step is to write a better prompt. The useful first step is different: choose one task, identify what the agent can read and do, and decide which controls would still hold if it misunderstood the prompt completely.

> A model interprets intent. The surrounding system grants authority. Design both.

## Know what system you are operating

Do not use “the agent” as if it were one component. Record:

- the model provider and inference location;
- the client or agent harness that assembles context and invokes the model;
- files, prompts, issues, web pages, logs, indexes, and tool results it can read;
- shell, Git, network, MCP, plugins, databases, cloud APIs, and CI/CD it can invoke;
- user or workload identity and credentials inherited by every subprocess;
- where prompts, code, outputs, traces, and backups are retained;
- the writes and external effects it can cause;
- who approves, reviews, disables, and investigates the mode.

Two planes make the inventory easier:

- the **data plane** carries source, prompts, retrieved content, outputs, logs, and caches;
- the **action plane** carries file writes, commands, network requests, Git operations, API calls, and deployments.

A local client may call a hosted model. A locally hosted model may still use a networked plugin or destructive shell. A Git worktree isolates repository state, not host files, credentials, processes, or network. Map the complete path rather than trusting the product label.

## Check the entry prerequisites

Before T2/T3 use, the team should be able to answer yes:

1. Can a clean checkout bootstrap and run the relevant checks with exact commands?
2. Is there a named repository/service owner and an owner for the agent mode?
3. Are data classes, protected paths, public contracts, and production boundaries known?
4. Can technical controls restrict filesystem, credentials, network, shared services, and Git targets?
5. Are protected CI and human review independent of the candidate agent session?
6. Can access be revoked and the mode disabled without the agent's cooperation?
7. Are audit evidence, incident contacts, rollback or roll-forward, and a manual fallback available?

If not, lower the task to T0/T1, invest in repository/platform readiness, or involve the missing owner. An `AGENTS.md` entry cannot compensate for an unavailable enforcement mechanism.

## Classify the task once

Use one tier across task briefs, policies, reviews, and metrics:

| Tier | Consequence | Default mode | Minimum gate |
| :-- | :-- | :-- | :-- |
| **T0 — read-only** | No mutation; approved bounded external reads may be allowed | Read-only foreground or background analysis | Validate sources, data scope, repository references and claims |
| **T1 — local reversible** | Bounded workspace change; no shared effect | Isolated local branch/worktree | Relevant checks and human diff review |
| **T2 — shared or consequential** | External/shared mutation, new or unbounded network authority, dependency, contract, migration, CI/IaC, persistent/shared system | Isolated environment with scoped identity | Domain owner, protected CI, rollout/rollback evidence |
| **T3 — critical** | Production, sensitive data, security boundary, broad credential, irreversible/difficult recovery | Agent analyzes or drafts; protected human-controlled operation | Separation of duties and an authorized runbook |

File count is not the tier. A one-line permission change can be T3; a large generated change can be T1 when it is local, reproducible, and disposable.

Raise the tier when uncertainty, blast radius, sensitivity, or recovery time rises. A bounded read from an approved external system can remain T0; sensitive data or unapproved egress cannot. Lower the tier only by changing the system: synthetic instead of customer data, read-only instead of write, a disposable project instead of production, an adapter instead of a breaking cutover.

## Record a mode inventory

Keep one entry per materially different mode—not merely per vendor:

```text
Mode: Acme cloud background agent for repo payments-api
Owner: Developer Platform; service owner: Payments
Approved tasks: T0/T1, selected T2 pull requests
Data: internal source; no restricted customer payloads or secrets
Reads: assigned repository and issue; no sibling repositories
Actions: task branch, documented tests, approved package mirror
Identity: short-lived app token scoped to one repository
Network: model service, Git host, internal package mirror
Retention/configuration: contract and admin-setting reference
Human gates: CODEOWNERS, protected CI, release environment approval
Stop: unexpected egress, credential request, baseline failure, scope expansion
Disable/revoke: platform runbook and on-call contact
Last reviewed / next review: dates
```

The record should point to configuration evidence, not repeat marketing claims.

## Write the operating agreement

For each use case, state:

- outcome and eligible task tiers;
- allowed repositories, data classes, tools, and destinations;
- action matrix: automatic, approval-required, denied;
- quality evidence and reviewers;
- cost/time limits and stop conditions;
- incident, rollback, and manual-fallback owner;
- expiry or review date.

This agreement is a source of intent. Implement its high-impact rules in platform policy, workload identity, sandbox configuration, branch protection, CI/CD environments, and audit alerts.

## Choose the next chapter

- Need foreground/background/multi-agent design? Continue to [execution topologies](operations/execution-topologies.md).
- Changing several services or verifying a consequential change? Use [cross-repository work and verification](operations/cross-repo-and-verification.md).
- Mapping data and attacks? Start with [threat model and data](security/threat-model-and-data.md).
- Configuring sandbox, credentials, network, or approvals? Use [isolation and action gates](security/isolation-and-action-gates.md).
- Enabling MCP/plugins or package installation? Read [integrations and supply chain](security/integrations-and-supply-chain.md).
- Preparing a team pilot? Use [rollout and quality gates](governance/rollout-and-quality-gates.md).

NIST's [Generative AI Profile, NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1) is a broader reference for governing, mapping, measuring, and managing generative-AI risks. This handbook applies those kinds of questions specifically to coding-agent workflows.

Return to the [Handbook map](../README.md).
