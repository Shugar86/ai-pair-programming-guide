# Isolation and action gates

🌐 **English** · [Русский](../../ru/security/isolation-and-action-gates.md)

| | |
| :-- | :-- |
| **Audience** | Platform/security engineers, repository owners, CI/CD owners |
| **Prerequisites** | A task tier, threat model, mode inventory, protected data and actions identified |
| **Decision** | Which technical boundary contains execution, and which actions are automatic, approved, or impossible? |
| **Artifact** | An environment profile and enforceable action-policy matrix |
| **Enforced controls** | Sandbox, workload identity, credential broker, egress policy, branch/environment protection, resource limits |

A test fails because it cannot reach a cloud database. Giving the agent the developer's broad cloud credentials would make the test pass—and turn a local debugging task into a production-capable workflow. The right fix is to change the environment or test, not silently change the task's authority.

> Approval text does not narrow a token. The identity and platform must reject out-of-scope operations.

## Build a disposable execution boundary

For write-capable T2 work, prefer a separate disposable container, VM, or hosted sandbox:

- start from a known commit and minimal filesystem mount;
- run under a non-privileged workload identity;
- make unrelated repositories, home-directory secrets and host configuration unreadable;
- do not mount Docker daemon sockets, SSH agents, browser profiles, password stores, general cloud configs, or production kubeconfig;
- isolate mutable databases, queues, object stores, caches and cloud projects per task;
- set CPU, memory, process, time, storage, token/compute and fan-out limits;
- destroy the environment and short-lived credentials after the task;
- promote only reviewed source and declared artifacts, never the whole environment.

A branch or Git worktree isolates reviewable repository state; it does not isolate host processes, files, identity, network, or shared services. Use both Git isolation and runtime isolation when the risk requires both.

## Give each task a narrow identity

- issue a distinct workload identity rather than inheriting the user's session;
- scope it to one repository, branch, resource and operation where possible;
- prefer read-only for T0 analysis;
- use short-lived, just-in-time credentials;
- prevent subprocesses and integrations from inheriting unrelated environment variables;
- keep secrets out of prompts, instruction files, command arguments, patches and handoffs;
- log issuance/use without logging the credential;
- revoke automatically at task end and make emergency revocation easy to test.

Do not solve missing test infrastructure with production credentials. Provide a synthetic fixture, disposable service, mock, read-only snapshot, or authorized staging resource.

## Deny network egress by default

Allow the smallest destination and method set needed for the task. Separate policy for:

- model API traffic;
- repository hosting;
- package registries and artifact mirrors;
- MCP/plugin servers;
- setup steps or subprocesses that may run outside the main sandbox.

Prefer an authenticated egress proxy with DNS/request logging. Block link-local, cloud metadata, private and production networks unless a reviewed use case explicitly requires them. Cache and pin dependencies so routine validation does not need the open internet.

Know platform gaps. GitHub's current [cloud-agent firewall documentation](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/customize-the-agent-firewall) states that its firewall does not cover MCP servers or processes started by setup steps and may not stop every bypass. Find the equivalent gaps in your mode and put controls at the actual egress point.

## Turn intent into an action matrix

The exact matrix depends on tier and repository. A starting point:

| Action | T0 | T1 | T2 | T3 |
| :-- | :-- | :-- | :-- | :-- |
| Read assigned source | Allow | Allow | Allow within classified scope | Only through approved read path |
| Edit task branch | Deny | Allow | Allow in isolated environment | Draft only; no production mutation |
| Run documented local checks | Read-only checks | Allow | Allow with isolated dependencies | Rehearsal only under runbook |
| Network outside standing allowlist | Deny | Ask | Attributable approval + policy | Deny agent identity |
| Add dependency/install hook | Deny | Ask | Domain/supply-chain gate | Separate authorized process |
| Change contract/migration/auth/CI/IaC | Deny | Ask and reclassify | Owner + specialized gates | Human-controlled runbook |
| Push/open PR | Deny unless task requires findings | Ask | Scoped app to task branch/draft PR | No self-approval/merge/release |
| Production/deploy/secret admin | Deny | Deny | Deny | Deny agent identity |

An organization may choose stricter defaults. The important property is that the matrix is enforced by tool policy, identity, network and protected workflows—not only repeated in a prompt.

## Design approval for the actual consequence

An approval request should show:

- exact operation and target;
- relevant parameters and destination;
- diff or plan when applicable;
- identity and credential scope;
- expected external effect;
- verification and rollback/roll-forward;
- whether approval is one-time, bounded batch, or standing policy.

Batch approval is appropriate only for homogeneous bounded actions. “Allow all commands for this session” hides changes in target and consequence.

Require approval before:

- new dependencies or install hooks;
- new network destinations;
- public contracts, schemas, migrations, auth, crypto, permissions, CI/CD or IaC;
- writes outside assigned scope;
- external messages, issues or business APIs;
- any confidential data access not already covered by reviewed policy.

## Make critical actions impossible for the agent identity

The agent must not be able to:

- open a production shell or write production data;
- deploy, release, rotate keys, or administer a secret store;
- approve or merge its own change;
- disable logging, security scans, branch protection, CI policy or approval mechanisms;
- force-push protected branches or delete durable data;
- export secrets/restricted records;
- expand its own permissions or install an unapproved integration.

For T3 work, the agent may analyze evidence, generate a candidate plan, and prepare a rehearsal. An authorized human-controlled workflow with separation of duties performs the consequential operation.

## Keep production a separate trust zone

Use different identities, networks, data, secrets and approval systems for development, staging and production. A candidate artifact crosses into production only after trusted CI, required reviewers, provenance/scan checks, and protected environment authorization.

Do not let the agent's environment become the release artifact. Rebuild from reviewed source in the trusted pipeline.

## Example environment profile

```text
Mode/tier: background T2 dependency-update PR
Runtime: fresh VM from pinned image; non-root; 45-minute limit
Filesystem: one repository; no home, host sockets, sibling workspaces
Identity: Git app token, one repo, task branch only, 60-minute expiry
Network: model API, Git host, internal npm mirror; all else denied/logged
Services: disposable test database with synthetic fixture
Automatic: edit branch, npm ci, npm test
Approval: lockfile/dependency choice, new registry, CI file changes
Impossible: protected push, secrets, production, release, policy changes
Evidence: image digest, base/head SHA, egress log, commands/exit codes, PR
Cleanup: revoke token, destroy VM/database; retain audit per policy
```

Test this profile with negative cases: attempted sibling-file read, metadata request, protected push, expired token, blocked destination and resource-limit exhaustion.

Related chapters:

- [Threat model and data](threat-model-and-data.md)
- [Integrations and supply chain](integrations-and-supply-chain.md)
- [Rollout and quality gates](../governance/rollout-and-quality-gates.md)

Return to the [Handbook map](../../README.md).
