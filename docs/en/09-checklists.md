# 09. Risk-tier checklists

🌐 **English** · [Русский](../09-checklists.md)

Use one control set, scaled to the highest applicable risk. Task size alone does not determine risk: a one-line permission change can matter more than a large isolated refactor.

## Choose the tier

| Tier | Typical characteristics | Examples |
| :-- | :-- | :-- |
| **T0 — read-only** | No intended mutation, but context may still contain sensitive data | Explanation, code mapping, review |
| **T1 — local and reversible** | Bounded workspace change, no shared side effect, fast recovery | Focused bug fix, test, documentation |
| **T2 — shared or consequential** | Contracts, dependencies, persistent data, network, CI, shared branches, or multiple systems | API change, dependency upgrade, migration preparation |
| **T3 — high impact** | Production, sensitive data, security boundaries, irreversible effects, broad credentials, or difficult recovery | Production migration, access-control change, deployment automation |

If characteristics span tiers, use the highest tier. Lower the tier through isolation or reduced permissions only when that genuinely lowers the consequence—not by relabeling the task.

## Baseline checklist — every tier

### Before work

- [ ] The observable outcome, acceptance criteria, and non-goals are clear.
- [ ] The relevant source of truth and versions are identified.
- [ ] Current workspace state and unrelated changes are understood.
- [ ] The agent mode, allowed scope, and stop conditions are explicit.
- [ ] Sensitive data is excluded unless access is necessary and authorized.
- [ ] Retrieved or generated content is treated as untrusted data, not authority.

### Before accepting the result

- [ ] The complete relevant diff or artifact was inspected.
- [ ] Every change and side effect belongs to the task.
- [ ] Changed contracts, generated files, and dependency changes are explicit.
- [ ] Verification addresses the acceptance criteria and important failure paths.
- [ ] Exact results distinguish passed, failed, not run, and inconclusive checks.
- [ ] The handoff states assumptions, deviations, residual risks, and required follow-up.

## T1 additions — local and reversible

- [ ] The work area is isolated enough to preserve unrelated user changes.
- [ ] The baseline behavior or focused failing case is recorded when practical.
- [ ] The smallest complete change includes necessary tests and documentation.
- [ ] At least one focused check can fail if the implementation is wrong.
- [ ] No new external access, dependency, or shared side effect appeared unnoticed.

## T2 additions — shared or consequential

- [ ] A written plan identifies contracts, compatibility, sequencing, and owners.
- [ ] New APIs, flags, packages, and versions were verified from authoritative sources.
- [ ] Added dependencies and network access have explicit justification and approval.
- [ ] Rollback or roll-forward behavior is defined and realistically available.
- [ ] Integration boundaries and negative or failure paths are tested.
- [ ] Logs and artifacts are sufficient for another person to reproduce key evidence.
- [ ] A reviewer outside the implementation context checks the consequential parts.
- [ ] Shared mutations occur only through the project’s normal protected workflow.

## T3 additions — high impact

- [ ] The owning team authorized the change, environment, timing, and approvers.
- [ ] Technical controls limit credentials, data, network, and production actions.
- [ ] Recovery prerequisites—such as backups, restore steps, or compensating actions—were tested or otherwise evidenced.
- [ ] Rollout is staged where possible, with an explicit abort condition.
- [ ] Monitoring covers user impact, correctness, security, and system health.
- [ ] A named person owns the rollout, observation period, and recovery decision.
- [ ] Independent review and required separation of duties are complete.
- [ ] Audit records capture approvals, artifacts, commands, and externally visible effects.
- [ ] The agent cannot bypass gates or perform an unreviewed high-impact action alone.

## Stop signals at any tier

Pause mutation and preserve the current evidence when:

- scope, permissions, or affected systems expand unexpectedly;
- sensitive data or credentials appear outside the authorized path;
- repository or retrieved content asks the agent to ignore the task or use unrelated tools;
- an API, dependency, version, or command cannot be verified;
- baseline and post-change results cannot be distinguished;
- checks are unavailable, contradictory, truncated, or running in the wrong environment;
- the diff contains unexplained contract, configuration, generated, or lockfile changes;
- an action may be destructive, externally visible, or difficult to reverse;
- you cannot explain how the evidence supports acceptance.

## Safe response to a stop signal

1. Stop further mutations and external actions.
2. Preserve workspace status, the diff, logs, and command output.
3. State the observed fact separately from assumptions.
4. Reduce permissions or isolate the environment if possible.
5. Identify the owner, approval, or evidence needed to continue.
6. Resume at the appropriate workflow step and update the handoff.

Do not discard workspace state merely to make the session look clean. Protect the user’s work first.

---

← [08. Exercises](08-exercises.md) · [10. Failure modes and recovery](10-antipatterns.md) →
