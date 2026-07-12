# 18. Team playbook: rollout and governance

🌐 **English** · [Русский](../18-senior-playbook.md)

Adopting coding agents is a change to the engineering system: access, review load, software supply chain, cost, and incident exposure all change. A senior or lead owns that system—not every prompt.

> **Outcome:** teams can use agents where they help, while quality, security, and accountability remain enforceable outside the model.

---

## 1. Establish ownership before rollout

Assign named owners; “the AI working group” is not an escalation path.

| Area | Accountable owner | Responsibilities |
| :-- | :-- | :-- |
| Business outcome | Product/engineering lead | Approved use cases, success criteria, budget, stop decision |
| Engineering quality | Service/repository owner | Acceptance criteria, test strategy, review and release gates |
| Security and privacy | Security/privacy owner | Threat model, data classes, tool approval, incidents |
| Platform | Developer platform owner | Sandboxes, credentials, network policy, audit events, integrations |
| Procurement/legal | Vendor owner | Contract, data processing terms, retention, subprocessors, renewal |
| Measurement | Team lead + analyst/DevEx owner | Baseline, scorecard, privacy-preserving analysis |

Repository ownership does not move to an agent. The human or team named in `CODEOWNERS`, the service catalog, or the on-call rota remains accountable for the change.

Keep three artifacts versioned:

1. an organization policy defining approved data, tools, and actions;
2. a repository instruction file with exact local commands and constraints;
3. an exception register with owner, justification, expiry, and compensating controls.

Instructions help an agent work correctly. CI rules, branch protection, identity controls, sandboxes, and deployment authorization enforce policy.

---

## 2. Classify tasks by consequence, not by file count

Use a small risk rubric consistently:

| Tier | Typical work | Default agent mode | Required gate |
| :-- | :-- | :-- | :-- |
| **R0 — read-only** | Explain code, map dependencies, draft tests or docs | Foreground or background; read-only tools | Validate citations and repository references |
| **R1 — reversible** | Local implementation without auth, data, dependencies, or external effects | Isolated branch; scoped write access | Automated checks + human diff review |
| **R2 — consequential** | Public API, dependency, migration, security-sensitive code, CI/IaC | Isolated environment; restricted network and credentials | Code owner + domain gate + rollout/rollback evidence |
| **R3 — critical** | Production mutation, key rotation, access control policy, regulated data, destructive migration | Agent may analyze or draft only | Authorized human-controlled runbook; separation of duties |

Raise the tier when uncertainty is high, rollback is slow, data is sensitive, or impact crosses a trust boundary. Lowering a tier requires documented evidence—not confidence in the model.

---

## 3. Roll out in stages

### Stage 0 — readiness

- inventory tools, extensions, plugins, MCP servers, and data flows;
- complete the threat model and vendor review from [chapter 19](19-security-and-policy.md);
- make build and test commands reproducible from a clean checkout;
- protect branches and production environments;
- capture a baseline using the method in [chapter 20](20-metrics-and-retro.md);
- define support, incident, and disablement procedures.

Exit criterion: the team can identify what the agent may read, where data goes, what it may do, and who can stop it.

### Stage 1 — bounded pilot

Choose one or two volunteer teams and a narrow set of R0/R1 tasks. Limit duration and spend. Keep a comparison cohort or before-period, and record task type so selection bias is visible.

Exit criterion: quality and security guardrails hold, the team can reproduce agent validation, and at least one target outcome improves without unacceptable review load or cost.

### Stage 2 — controlled expansion

Add repositories and R2 workflows one at a time. Use reusable sandbox profiles, centrally managed tool allowlists, and repository readiness checks. Train reviewers and incident responders, not only agent users.

Exit criterion: ownership, telemetry, exceptions, and quality gates scale without relying on a few enthusiasts.

### Stage 3 — normal operation

Review the scorecard and exceptions on a fixed cadence. Reassess vendors and tool permissions after material product changes. Test the kill switch and credential revocation path. Retire controls that do not reduce a measured risk, and strengthen those that fail exercises or incidents.

---

## 4. Define repository readiness

An agent-ready repository is first of all developer-ready. Before autonomous edits, require:

- a documented bootstrap from a clean checkout;
- exact fast and full verification commands with working directories;
- a lockfile or equivalent reproducible dependency mechanism;
- ownership for critical paths and generated artifacts;
- protected branches and required status checks;
- a current source of truth for APIs, schemas, migrations, and architecture decisions;
- test fixtures that contain no production secrets or personal data;
- a rollback or roll-forward method for deployable changes;
- short repository instructions based on [the template](../../templates/AGENTS.md).

If a repository cannot meet these conditions, use the agent for read-only analysis or invest in the repository first. Autonomy amplifies both good automation and existing ambiguity.

---

## 5. Put quality gates at trust boundaries

Do not create a separate, weaker definition of done for agent-authored code. Apply the same product standard, then add controls for agent-specific risks.

### Baseline gates for every code change

- acceptance criteria are linked to the diff;
- formatting, lint, type checks, and relevant tests run in trusted CI;
- generated and dependency changes are explicit;
- a human reviews the complete diff;
- the PR reports known failures, skipped checks, and remaining risk.

### Additional gates for R2

- code-owner or domain-owner approval;
- contract, migration, security, and/or infrastructure checks as applicable;
- dependency provenance and vulnerability policy;
- staged rollout, telemetry, and tested rollback/roll-forward;
- independent verification from a clean environment;
- approval for any network, credential, or external side effect not covered by standing policy.

### Separation of duties

The same agent may draft code and tests, but it must not be the only authority claiming the change is correct. Protected CI supplies deterministic evidence; an authorized reviewer owns acceptance. For critical releases, the actor that creates the change must not approve and deploy it alone.

---

## 6. Govern tools and context as dependencies

Maintain an inventory containing:

- vendor, product, model/harness mode, and business owner;
- approved repositories and data classes;
- enabled tools, MCP servers, plugins, and network destinations;
- credential scopes and expiry model;
- retention/training settings and contract version;
- last security review, next review date, and disablement procedure.

Pin and review repository-managed integrations. Treat a new MCP server, editor extension, setup script, or agent skill as executable supply-chain code, not as a prompt convenience.

Keep standing instructions small and testable. An owner should review them when commands, paths, or policy change. Avoid copying architecture history into `AGENTS.md`; link to the authoritative ADR or schema. Nested instruction precedence differs among tools, so test the behavior of each approved harness rather than assuming portability.

---

## 7. Make agent contributions reviewable

The PR or handoff should state:

- the task and acceptance criteria;
- base/head SHA and affected components;
- meaningful use of an agent when organizational policy requires disclosure;
- exact validation commands and results;
- dependency, generated-code, migration, security, and operational impact;
- skipped checks, pre-existing failures, assumptions, and remaining work;
- rollout and rollback/roll-forward plan for consequential changes.

Do not paste private chat transcripts into the PR. They may contain secrets, personal data, unreviewed claims, or vendor-specific metadata. Preserve the evidence needed to review the change, with sensitive values redacted.

Use the [ADR template](../../templates/ADR-template.md) for durable decisions and the [handoff template](../../templates/session-template.md) for resumable work.

---

## 8. Prepare for incidents and degraded operation

Define stop conditions before the pilot:

- suspected secret or personal-data disclosure;
- unexpected network destination or tool invocation;
- unauthorized write, push, release, deployment, or data mutation;
- repeated bypass of required checks;
- material quality regression or review overload;
- inability to export audit evidence or revoke access;
- vendor change that invalidates the approved data or threat model.

The response path must include a named incident lead, tool disablement, token revocation, evidence preservation, notification, scope assessment, recovery, and a blameless follow-up. Chapter 19 contains the detailed runbook.

Design a manual fallback for critical workflows. A team should still be able to build, review, release, and respond when the agent service is unavailable or temporarily forbidden.

---

## 9. Run a lightweight governance cadence

| Cadence | Review |
| :-- | :-- |
| Per change | Evidence, permissions used, quality gates, rollout risk |
| Every 2–4 weeks during rollout | Team retro, scorecard, friction, incidents and near misses |
| Quarterly or after material vendor changes | Tool inventory, access scopes, retention, subprocessors, exceptions |
| At least annually | Threat model, policy, training, contracts, kill-switch exercise |

Cadence follows risk: regulated or production-capable use may require more frequent review. Do not turn governance into prompt approval. Standardize safe envelopes so routine R0/R1 work flows quickly, and spend human attention on exceptions and consequences.

---

## 10. A one-page team operating agreement

Every team should be able to answer:

```text
Outcomes:       What are we improving, and how will we know?
Approved use:   Which task tiers, repositories, data classes, and tools?
Never:          Which data and actions are prohibited?
Ownership:      Who owns the service, vendor, security, platform, and budget?
Quality:        Which checks and approvals block merge or release?
Evidence:       What must appear in the PR or handoff?
Incidents:      How do we disable access, revoke tokens, and escalate?
Review date:    When do policy, exceptions, and metrics get revisited?
```

If an answer exists only in somebody's memory, the operating model is not ready.

---

Previous related chapter: advanced execution patterns — [11-advanced-scenarios.md](11-advanced-scenarios.md).

Next: security threat model and policy — [19-security-and-policy.md](19-security-and-policy.md).
