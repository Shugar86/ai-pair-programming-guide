# 15. Advanced scenarios with an agent

🌐 **English** · [Русский](../15-advanced-scenarios.md)

A small task fits into one session: agree on the result, make a small edit, inspect the diff, and run tests. Legacy systems, several modules, and multiple repositories do not. They need more than a “smarter prompt”: they need a way to preserve context between steps.

> **Main idea:** the more complex the task, the smaller each step should be and the more clearly its boundaries should be recorded.

## Before you start

This chapter builds on the [complete workflow](04-workflow.md), [Git and GitHub](11-git-github.md), and [task framing](06-prompt-patterns.md). By the end, you will be able to:

- split legacy refactoring into reversible sessions;
- carry a change across modules or repositories;
- hand work to a person or another agent without retelling the entire chat;
- separate architect, implementer, and reviewer roles;
- capture a non-trivial decision in an ADR.

## 1. Legacy: find seams instead of rewriting

Imagine `legacy_billing.py`: the file is large, tests are sparse, and money flows through it. “Rewrite it in a modern way” produces a large diff that is hard to verify and hard to revert.

A safer approach uses three separate sessions.

### Session 1 — map with no code edits

```text
Read legacy_billing.py and the places that call it.
Do not change code or tests. The map below is the only allowed new file. Describe:
1. inputs, outputs, and side effects;
2. hidden dependencies;
3. functions that can be extracted without changing behavior;
4. existing tests and coverage gaps.
Save a short map to docs/notes/legacy-billing-map.md.
```

The result of this session is not code but a verifiable map. Before using it, read the new file's diff, compare every conclusion with the repository, and correct false claims.

### Session 2 — one seam

```text
Use docs/notes/legacy-billing-map.md.
Extract only tax calculation into a separate pure function.
Do not change behavior or the public interface.
Add characterization tests first, then make the edit.
Show the diff and exact test results.
```

A characterization test records today's behavior even when it looks odd. It protects you from an accidental “improvement” to business logic.

### Session 3 — continue or stop

After tests pass, extract the next seam. If the function depends on global state or an undocumented rule, stop and update the map. Do not make the agent guess.

**Finished artifact:** a module map, tests for existing behavior, one small refactor, and a note describing the next step.

## 2. Cross-module changes: trace the contract first

Suppose `total` in the `/api/v1/orders` response must become `total_cents`. The endpoint itself changes in a minute, but consumers may live in reports, the UI, background jobs, and test fixtures.

Ask for the chain before editing:

```text
We plan to replace total with total_cents in /api/v1/orders.
Do not change anything. Find the data producer and every consumer.
For each one, give the file, expected format, tests, and compatibility risk.
List places you could not verify separately.
```

Then choose a strategy:

1. Add the new field next to the old one.
2. Migrate one consumer and its tests.
3. Migrate the rest in small PRs.
4. Remove the old field only after checking usage.

```text
For this step, change only reports/ and its tests.
Do not touch other consumers.
After the edit, run the reports tests and the orders contract tests.
```

This turns a risky contract jump into a sequence of compatible states.

## 3. Multiple repositories: a source of truth outside chat

Suppose the API, frontend, and worker live in separate repositories. An agent inside one repository cannot be expected to know the conventions of the other two. Create a short `workspace-context.md` next to the projects:

```text
workspace/
  workspace-context.md
  orders-api/
    AGENTS.md
  shop-web/
    AGENTS.md
  invoice-worker/
    AGENTS.md
```

Record in `workspace-context.md`:

- the role of each repository;
- contracts between them and the source of truth for schemas;
- compatible versions and deployment order;
- links to related tasks and PRs;
- responsible people when known.

An example request before a change:

```text
Read workspace-context.md and the current repository's AGENTS.md.
We are changing the OrderPaid event schema in orders-api.
Find affected places in all available repositories.
Do not write code yet. Propose a compatible rollout and rollback order.
Do not claim you checked a repository when you cannot access it.
```

Create a separate diff and run separate verification for each repository. Complex rollout and independent verification patterns are covered in the [Advanced Handbook](../../handbook/en/operations/cross-repo-and-verification.md).

## 4. Handoffs between people and sessions

Chat history is poor documentation: a colleague may not see it, it grows quickly, and decisions mix with drafts. End a significant session with a short card:

```markdown
# OrderPaid migration — 2026-07-13

## Goal
Add currency without stopping the old worker.

## Done
- The API publishes the new optional field.
- Contract tests pass: `npm test -- order-paid`.

## Not done
- The worker does not read currency yet.

## Decisions
- Keep the old event until worker 2.4 is released.

## Next step
Update invoice-worker, then verify staging.
```

A new session starts from files, not from “let's continue, do you remember?”:

```text
Read AGENTS.md, ADR-014, and the latest session note.
First describe the current state and next step in your own words.
Do not change anything until I confirm that you understood the context.
```

## 5. Multiple agents: separate roles, not responsibility

Multiple agents help when their roles are genuinely different:

| Role | What it does | What it does not do |
| :-- | :-- | :-- |
| Architect | Builds the map, options, invariants, and ADR | Does not implement the whole feature “while here” |
| Implementer | Delivers one agreed step | Does not silently change the architecture |
| Reviewer | Finds bugs, unrelated diff, and plan deviations | Does not approve its own work |
| Tester | Finds edge cases and verifies rollback | Does not replace real runs with reasoning |

The same tool can be used in separate sessions. Different inputs and independent verification matter more than model names.

```text
Architect: propose three ways to split billing and describe the trade-offs.

Implementer: implement only the selected step from ADR-014. Do not expand scope.

Reviewer: do not fix code. Compare the diff with the ADR and acceptance criteria.
Find possible regressions and name the checks that must be reproduced.
```

Do not run two implementers over the same files. A separate branch or worktree reduces Git conflicts, but does not isolate processes, network, or secrets. Before using background or connected agents, read the [execution topologies in the Handbook](../../handbook/en/operations/execution-topologies.md).

## 6. ADR: a decision you can return to

You do not need an ADR for every function. It helps when several options are reasonable, other modules will feel the consequences, or rollback is expensive.

A minimal ADR answers five questions:

1. What is the context and problem?
2. Which constraints must not be violated?
3. Which options were considered?
4. What was selected, and why?
5. What are the consequences, migration, and rollback?

```text
Prepare a draft ADR from our discussion.
Do not invent missing facts: mark them as "needs verification".
Include options, reasons for the choice, consequences, and rollback plan.
Do not change code.
```

Use the [ADR template](../../templates/ADR-template.md). A person makes the decision; the agent helps ask the questions and record the result.

## End-to-end example: a new currency field in orders

The task affects an API, web app, and worker. A good sequence looks like this:

1. The architect maps the contract and drafts an ADR.
2. The skeptic looks for incompatibilities, redelivery, and rollback risk.
3. The API starts publishing optional `currency` without breaking old consumers.
4. The worker and web app are updated in separate PRs with their own tests.
5. Each step updates the session note and list of related PRs.
6. The old format is removed after checking, not from memory.

A bad sequence is to open three repositories, ask to “update currency everywhere,” and accept the agent's report without inspecting every diff.

## Check yourself

- Can you name a working, reversible state after every step?
- Are contracts and decisions recorded outside chat history?
- Can the next person tell what is done, what was verified, and where to stop?
- Are implementation and independent review separate?
- Does each agent have only the access it needs?

If the answer to at least two questions is “no,” make the step smaller or restore context first.

---

← [14. Troubleshooting and recovery](14-troubleshooting.md) · [16. Senior playbook](16-senior-playbook.md) →
