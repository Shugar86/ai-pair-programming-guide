# Advanced execution has moved

🌐 **English** · [Русский](../11-advanced-scenarios.md)

This page is a compatibility link, **not the next required lesson**.

If you are learning the core workflow, continue with [12. Safe project setup](12-setup.md). One foreground agent, an isolated local branch, a complete diff, and real test results are enough for ordinary T0/T1 practice.

Use the separate **Advanced Security & Governance Handbook** when you plan to:

- run a background/cloud agent on a non-public repository;
- split implementation among several agents;
- coordinate contracts or rollout across repositories;
- give unattended shell, network, Git, or external-tool authority;
- require independent verification of a consequential change.

## Choose the advanced route

- [Handbook start: readiness and task tiers](../../handbook/en/start-here.md)
- [Foreground, background and multi-agent execution topologies](../../handbook/en/operations/execution-topologies.md)
- [Cross-repository rollout and independent verification](../../handbook/en/operations/cross-repo-and-verification.md)
- [Isolation, credentials, network and action gates](../../handbook/en/security/isolation-and-action-gates.md)

## What everyone should still know

- More agents add coordination and correlated-error risk; parallelize only independent work.
- Give every delegated task a base SHA, acceptance criteria, scope, exact checks and stop conditions.
- Separate writing agents by branch/environment and disjoint file ownership.
- A Git worktree isolates repository state; it is not a security sandbox.
- Treat an agent's report as a claim and reproduce important evidence independently.

Return to the [guide map](../../README.md) or open the [Handbook map](../../handbook/README.md).
