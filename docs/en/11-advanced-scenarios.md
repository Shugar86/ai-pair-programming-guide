# 11. Advanced execution patterns

🌐 **English** · [Русский](../11-advanced-scenarios.md)

Modern coding agents can work in the foreground, continue in the background, use tools, and split work among subagents. More concurrency does not automatically produce a better result. It adds coordination, merge, permission, and verification costs.

> **Core rule:** parallelize independent work, isolate writers, and verify the integrated result independently.

This chapter is tool-agnostic. Product capabilities and permission models change; check the current vendor documentation before enabling a mode.

---

## 1. Choose the smallest useful execution topology

| Topology | Good fit | Main risk | Minimum control |
| :-- | :-- | :-- | :-- |
| One foreground agent | A local, reversible change with fast feedback | Unnoticed scope drift | Read the diff and run the relevant checks |
| One background agent | A bounded task that takes time but has clear acceptance criteria | Stale assumptions and excessive permissions | Isolated branch/environment, time limit, handoff evidence |
| Several read-only agents | Research, dependency mapping, option generation, review | Duplicate or contradictory analysis | One question per agent and a named synthesizer |
| Several writing agents | Independent components with disjoint file ownership | Conflicts and inconsistent contracts | One branch or worktree per writer, explicit integration order |
| Cross-repository agents | A versioned contract changes across services | Partial rollout and incompatible versions | Contract owner, compatibility window, linked PRs and rollback |

Stay with one agent when work shares the same files, requires rapid design decisions, or cannot be verified in pieces. The orchestration overhead is real work.

---

## 2. Give every task an executable contract

Before delegating, record:

- the base commit SHA and repository;
- the outcome and acceptance criteria;
- files or components in scope, plus protected paths;
- allowed tools, network access, and side effects;
- exact validation commands and working directories;
- expected output: analysis, patch, commit, or pull request;
- stop conditions and the person who resolves ambiguity.

Use the [handoff record](../../templates/session-template.md) for work that can outlive a session. A chat transcript is not a reliable source of truth.

Example:

```text
Base: 8f35d51 in repo api
Outcome: POST /orders accepts idempotency_key and retries return the original order.
Scope: src/orders/** and tests/orders/** only.
Do not: change the public response schema, add dependencies, access the network.
Verify from repo root:
  uv run pytest tests/orders -q
  uv run ruff check src/orders tests/orders
Deliver: patch, changed-file list, exact commands with exit codes, remaining risks.
Stop if: the database schema must change or current tests fail before editing.
```

The contract defines the task. Repository instructions such as `AGENTS.md` provide standing context, but they do not grant permissions or enforce policy.

---

## 3. Multi-agent work is a dependency graph

Do not create agents merely to imitate job titles. Split the work where outputs can be checked and composed.

```text
contract mapper ──> implementation A ──┐
                                      ├──> integrator ──> independent verifier
test designer ────> implementation B ──┘
security review ───────────────────────┘
```

### Rules that keep the graph controllable

1. **One owner for the final outcome.** The coordinator resolves conflicting findings and accepts the integrated result.
2. **Disjoint write sets.** Two agents should not edit the same files concurrently. If ownership cannot be separated, serialize the edits.
3. **Immutable inputs.** Give parallel agents the same base SHA, contract version, and acceptance criteria.
4. **Structured outputs.** Require findings with file references, assumptions, commands, and unresolved questions—not a free-form transcript.
5. **Explicit integration order.** Merge foundations and contracts before consumers. Rebase or refresh stale branches before verification.
6. **Bounded fan-out.** Add an agent only when its expected information or elapsed-time benefit exceeds coordination cost.

Useful parallel splits include:

- repository map / test inventory / security review, all read-only;
- backend and frontend behind an already versioned contract;
- implementation and independent test-case design;
- platform-specific adapters with a shared conformance suite.

Bad splits include two agents refactoring the same module, multiple agents making competing lockfile changes, or an implementer and “reviewer” sharing the same unchecked assumptions.

---

## 4. Isolate writers with branches and worktrees

A Git worktree lets one repository have several checked-out branches. It reduces accidental file overlap; it is **not** a security sandbox. Worktrees still share repository data and may inherit access to the same host credentials and network.

```bash
# Run from the primary checkout.
git status --short
git worktree add -b agent/orders ../wt-orders HEAD
git worktree add -b agent/web ../wt-web HEAD
git worktree list

# After a branch is integrated and the tree is clean:
git worktree remove ../wt-orders
git branch -d agent/orders
```

Inside each worktree:

- verify `git rev-parse HEAD` against the assigned base;
- install dependencies only through the repository's documented command;
- keep caches outside the tree only when the cache is safe to share;
- never point two worktrees at one mutable development database unless isolation is designed;
- commit or export a patch before cleanup;
- do not use `--force` to remove an unclean worktree just to hide unfinished work.

Git documents worktree behavior and cleanup in the current [`git worktree` manual](https://git-scm.com/docs/git-worktree.html).

---

## 5. Background agents need a narrower envelope

Treat a background agent as an asynchronous contributor working from a snapshot—not as a developer who can silently operate production.

Before starting it:

- choose a short-lived branch and an ephemeral environment;
- remove production credentials and unrelated repository access;
- deny network access by default, then allow only required destinations;
- set a wall-clock or cost limit;
- define whether it may commit or open a draft PR;
- require it to stop on ambiguous migrations, security boundaries, or failing baseline checks.

When it returns:

1. Confirm the actual base and head SHA.
2. Read its summary as an untrusted claim.
3. Inspect the complete diff, dependency and generated-file changes included.
4. Re-run validation in a clean trusted environment.
5. Check that blocked network calls, skipped tests, and assumptions are visible.
6. Have an authorized human or protected workflow perform merge, release, migration, and deployment.

As of 2026, hosted coding-agent products commonly work asynchronously on isolated branches or pull requests, but their exact restrictions differ. For example, GitHub documents an ephemeral environment and PR workflow for its [cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent), as well as separate [risks and mitigations](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/risks-and-mitigations). Verify the documentation for the product and plan you actually use.

---

## 6. Coordinate cross-repository changes through contracts

Never make the agent's memory the only connection between repositories. Name a durable source of truth for every shared contract: OpenAPI, protobuf, AsyncAPI, database event schema, package interface, or protocol test.

### Safe rollout pattern

1. **Map consumers.** Record repository, owner, deployed versions, and the contract revision each consumer understands.
2. **Design compatibility.** Prefer additive changes, tolerant readers, versioned events, or an adapter. Specify the compatibility window.
3. **Publish the contract first.** Generate artifacts reproducibly and run consumer or conformance tests.
4. **Update consumers.** Use one branch/PR per repository and link them in a rollout record.
5. **Deploy in an explicit order.** Include feature flags, telemetry, and a rollback or roll-forward route.
6. **Remove compatibility code last.** Confirm old versions no longer produce or consume the retired shape.

Example coordination record:

```text
Contract: schemas/order-created/v2.proto, owner: Orders
Compatible producer: orders-api PR #412
Consumers: billing-worker #98, analytics #771, web none
Order: contract -> tolerant consumers -> producer flag -> observation -> old field removal
Rollback: disable producer flag; consumers continue to accept v1
Evidence: conformance job URL + staging event IDs with payloads redacted
```

A cross-repository change may be one coordinated release or several PRs. PR count is not the safety property; compatibility and a tested rollout are.

---

## 7. Make verification independent

An agent saying “tests pass” is not evidence. Verification is stronger when it does not reuse the implementer's mutable environment or conclusions.

Use these layers in proportion to risk:

- **Mechanical:** clean checkout, dependency lock respected, exact commands and exit codes captured.
- **Behavioral:** acceptance criteria, negative paths, boundary values, and regression tests.
- **Contract:** producer/consumer or schema compatibility checks.
- **Security:** authorization, secret scanning, dependency review, unsafe input and egress checks.
- **Operational:** migration rehearsal, observability, feature-flag behavior, rollback or roll-forward.
- **Human:** a reviewer checks intent, architecture, user impact, and evidence.

The verifier should receive the task contract, base SHA, and resulting diff. It should not rely only on the implementer's summary. For high-risk work, generate test ideas before implementation or use a separate reviewer who cannot modify the candidate branch.

Record each command, working directory, exit code, and known pre-existing failure in the handoff. “Passed locally” without this context is not reproducible.

---

## 8. Failure patterns

Stop and redesign the workflow when you see:

- several agents repeatedly editing or reverting the same lines;
- a coordinator merging summaries without reading patches;
- an agent testing only the code path it just implemented;
- branches based on different contract revisions;
- a background agent gaining broader credentials “to unblock itself”;
- hidden failures, skipped checks, or an unverifiable “all good” report;
- parallel work whose integration can be tested only after every branch lands.

The remedy is usually less concurrency, a sharper contract, a stable interface, or a dedicated integration step.

---

Previous step: common failure patterns — [10-antipatterns.md](10-antipatterns.md).

Next step: setup and a first safe run — [12-setup.md](12-setup.md).

For governance and rollout, continue with [18-senior-playbook.md](18-senior-playbook.md). For the threat model, see [19-security-and-policy.md](19-security-and-policy.md).
