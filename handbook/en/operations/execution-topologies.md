# Execution topologies

🌐 **English** · [Русский](../../ru/operations/execution-topologies.md)

| | |
| :-- | :-- |
| **Audience** | Repository owners, tech leads, agent-workflow designers |
| **Prerequisites** | A classified task, known base SHA, acceptance criteria, and action boundary |
| **Decision** | Should work run foreground, background, or in parallel, and how will writers be isolated? |
| **Artifact** | An execution graph with task contracts, ownership, integration order, and limits |
| **Enforced controls** | Separate branches/environments, scoped tools and identity, resource limits, protected integration |

Three agents can produce three patches before one developer produces one. They can also produce three incompatible interpretations, a conflicted lockfile, and no trustworthy test result. The topology is useful only when it follows the dependency structure of the work.

> Parallelize independent evidence or implementation. Serialize shared decisions and shared files.

## Choose the smallest useful topology

| Topology | Good fit | Main risk | Minimum control |
| :-- | :-- | :-- | :-- |
| One foreground agent | T0/T1 work with fast feedback | Quiet scope drift | Live steering, diff and relevant checks |
| One background agent | Bounded task with stable acceptance criteria | Stale assumptions and excessive unattended authority | Ephemeral environment, time/cost cap, evidence-rich handoff |
| Several read-only agents | Repository mapping, alternatives, test design, review | Duplicated or contradictory findings | One question per agent and a named synthesizer |
| Several writing agents | Independent components behind a stable interface | File conflicts and inconsistent contracts | Disjoint write sets and one branch/environment per writer |
| Cross-repository execution | Versioned contract changes across services | Partial rollout and incompatible deployed versions | Contract owner, compatibility window and linked rollout record |

Stay with one agent when work shares files, depends on frequent design decisions, or cannot be verified in pieces. Coordination time, merge risk, review load, and correlated mistakes are part of the cost calculation.

## Make the task contract executable

Every delegated node needs the same minimum fields:

- repository and base commit SHA;
- outcome and observable acceptance criteria;
- files/components in scope and protected paths;
- allowed, approval-required, and denied tools or effects;
- exact validation commands and working directories;
- expected output: findings, patch, commit, or draft PR;
- time/cost/fan-out limits;
- stop conditions and the person who resolves ambiguity.

Example:

```text
Base: 8f35d51 in repo api
Tier: T1
Outcome: POST /orders accepts idempotency_key;
         a retry returns the original order.
Scope: src/orders/** and tests/orders/** only.
Allowed: edit scope; run the two commands below.
Ask: public response or database-schema change.
Denied: network, dependencies, unrelated credentials.
Verify from repo root:
  uv run pytest tests/orders -q
  uv run ruff check src/orders tests/orders
Deliver: patch, changed-file list, commands with exit codes, remaining risks.
Stop: baseline failure, schema requirement, or scope expansion.
```

The contract is operational context. It does not grant or restrict authority by itself; configure the same boundary in the execution environment.

## Model multi-agent work as a graph

Split on stable outputs, not job-title theater:

```text
contract mapper ──> implementation A ──┐
                                      ├──> integrator ──> independent verifier
test designer ────> implementation B ──┘
security review ───────────────────────┘
```

Six rules keep the graph controllable:

1. **One outcome owner.** A named coordinator resolves conflicting findings and accepts the integrated result.
2. **Disjoint write sets.** If two writers need the same files, serialize them or create a stable boundary first.
3. **Immutable inputs.** Parallel nodes receive the same base SHA, contract version, task tier, and acceptance criteria.
4. **Structured outputs.** Require file references, assumptions, commands, results, and unresolved questions—not chat summaries.
5. **Explicit integration order.** Merge contracts and foundations before consumers; refresh stale branches before validation.
6. **Bounded fan-out.** Subagents cannot recursively expand work without a configured cap and clear benefit.

Good parallel splits include repository map/test inventory/security analysis, backend and frontend behind a published schema, independent test design and implementation, or platform adapters behind one conformance suite.

Bad splits include two agents refactoring the same module, competing lockfile changes, or an implementer and “reviewer” that share the same mutable environment and assumptions.

## Use branches and worktrees to isolate Git state

A linked worktree is a convenient checkout for another branch:

```bash
# Run in the primary checkout after reviewing status.
git status --short
git worktree add -b agent/orders ../wt-orders HEAD
git worktree add -b agent/web ../wt-web HEAD
git worktree list

# After integration, when the linked tree is clean:
git worktree remove ../wt-orders
git branch -d agent/orders
```

Inside each tree, confirm `git rev-parse HEAD`, keep databases and other mutable services isolated, preserve a patch or commit before cleanup, and never use forced removal to conceal unfinished work.

A worktree is **not a sandbox**. It shares repository data and normally runs under the same host identity, home directory, process namespace, and network. Put a write-capable T2 agent inside an actual disposable environment as well. Git documents current behavior in the [`git worktree` manual](https://git-scm.com/docs/git-worktree.html).

## Narrow the background envelope

A background agent acts asynchronously from a snapshot. Give it less ambient authority than an attended session:

- an ephemeral environment and short-lived task branch;
- only the assigned repository and synthetic/test services;
- no production credentials or unrelated workspace access;
- deny-by-default network with required destinations allowlisted;
- wall-clock, token/compute, storage, and fan-out limits;
- an explicit rule for commits and draft PRs;
- automatic stop on baseline failure, security boundary, ambiguous migration, or expanding scope.

When it returns, treat the report as a claim. Confirm base/head SHA, inspect the complete diff including generated and dependency files, re-run checks in a clean trusted environment, and expose blocked calls, skipped checks, and assumptions.

Hosted products differ. GitHub, for example, currently documents an ephemeral environment and branch/PR workflow for its [cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent) and publishes separate [risks and mitigations](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/risks-and-mitigations). Re-check the product, plan, settings, and tool boundary you actually approve.

## Stop when topology stops helping

Collapse or redesign the graph when:

- agents repeatedly edit or revert the same lines;
- branches depend on different contract revisions;
- integration cannot be tested until every branch lands;
- the coordinator merges summaries without inspecting artifacts;
- a background worker requests broader credentials “to unblock itself”;
- review cost or failures grow faster than elapsed-time savings.

The remedy is usually less concurrency, a stable interface, a sharper task contract, or a dedicated integration phase.

Next decisions:

- [Cross-repository rollout and independent verification](cross-repo-and-verification.md)
- [Isolation, credentials, network, and action gates](../security/isolation-and-action-gates.md)
- [Rollout and quality gates](../governance/rollout-and-quality-gates.md)

Return to the [Handbook map](../../README.md).
