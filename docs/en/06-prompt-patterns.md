# 06. Framing tasks: from one phrase to a working brief

🌐 **English** · [Русский](../06-prompt-patterns.md)

A good request is neither an incantation nor a ten-page specification. It is an ordinary working conversation: outcome, available context, boundaries, and verification. Start with one sentence; add structure only as the task grows.

## Phrases you can use immediately

| When you need this | What to write |
| :-- | :-- |
| Nothing makes sense yet | `Explain without changes: what does this file do, and where is it called from?` |
| You do not know where to look | `Find the files related to the task. Do not change anything yet.` |
| The task seems large | `Split it into small verifiable steps. Start with the first one only.` |
| The agent rushes into code | `Stop. Give the cause and a short plan first; then I will choose.` |
| The edit keeps growing | `Keep the minimal diff needed for the current outcome.` |
| You do not understand the edit | `Show before, after, and why each part is needed.` |
| You doubt a fact | `Confirm it from a project file or official documentation. Mark assumptions.` |
| You need verification | `Name the exact command, working directory, and expected result.` |
| The session lost its thread | `Do not edit. Summarize the goal, changes, evidence, and one next step.` |
| You need a review | `Review the diff for bugs, extra scope, and missing tests. Do not fix it.` |

These phrases work across IDEs and languages. Add one to an ordinary question instead of rewriting the whole request.

## A complete task brief

For a multi-file task, use six fields:

1. **Outcome:** what changes for the user or system.
2. **Context:** where the problem appears and which files, error, or example are known.
3. **Boundaries:** what may change and what must remain untouched.
4. **Acceptance criteria:** concrete observable conditions.
5. **Verification:** commands and manual scenarios.
6. **Uncertainty:** what the agent should ask rather than guess.

```text
Outcome: the order form must reject a blank address with “Enter an address.”
Context: it currently sends the request and the server returns 500; start with the form and API handler.
Boundaries: do not change the successful response contract or add dependencies.
Done means: a blank address is not sent, a valid order still works, and a regression test exists.
Verification: run the form and API tests, then name the manual scenario.
If the right validation layer is unclear, show options and ask me before choosing.
```

You can fill unknown fields with the agent. For example: “I know the outcome but not the related files; investigate them without editing first.”

## Pattern 1. Investigate without changes

Use this in an unfamiliar project or before reproducing a bug.

```text
Trace the data path from the “Pay” button to the API request.
Do not change anything. Name the files involved, the validation point,
and one question that must be answered before choosing a safe solution.
```

The result of investigation should be a map, not an accidental edit.

## Pattern 2. Options, then a plan

Use this when several solutions are reasonable or the change is hard to reverse.

```text
Propose two ways to preserve filters between pages.
For each, show complexity, impact on existing code, and verification.
Recommend one, but do not write code. After I choose, make a plan of up to four steps.
```

Do not ask for three options automatically: two are often enough. Real differences matter more than the count.

## Pattern 3. Focused implementation

Use this after the cause and criteria are clear.

```text
Implement the agreed first step. Change only the form component and its test.
Do not rename nearby code or update dependencies.
After editing, show the changed files, diff, and relevant test result.
```

“One file only” should not become dogma: a test or documentation may be a legitimate part of a complete change.

## Pattern 4. Debug with hypotheses

Use this after a reproducible failure, especially when the first attempt did not help.

```text
Stop making new edits. Here is the exact error and reproduction command: ...
Separate facts from assumptions. Name up to three hypotheses by likelihood
and the cheapest check for each. Start with the first check only.
```

This keeps the agent from fixing three imagined causes at once and destroying useful evidence.

## Pattern 5. Review without automatic fixes

Use this before accepting a diff or pull request.

```text
Review the current diff. Do not change anything.
List blockers first, then observations and questions.
Check correctness, edge cases, extra scope, tests, and contract changes.
For each finding, cite a file and line or mark it as an assumption.
```

Choose the findings yourself after the review. “Fix everything” can create another unreviewed diff.

## Pattern 6. Explain at the right level

“Explain in more detail” often produces only a longer answer. Specify the audience and format.

```text
Explain this change to a developer who knows JavaScript but is new to this project.
First: what the user will observe. Then: the data path in five points.
End with one concrete input and result. Make no new edits.
```

For a teammate, ask for contracts and trade-offs; for a user, ask for behavior and limitations.

## Pattern 7. Documentation and handoff

Use this at the end so the next person does not have to reconstruct context from a long chat.

```text
Prepare a concise handoff:
1. outcome and motivation;
2. changed files;
3. chosen decision and rejected alternative;
4. checks run, with exact commands;
5. what remains unverified and the next step.
Do not overstate verification.
```

This format works for a commit message, pull request, or session note.

## Working combinations

### Unfamiliar feature: investigate → choose → implement

```text
First find a similar existing path and the project rules without editing.
Propose a minimal plan and name the files. After I approve it,
implement only the first complete step, run relevant checks, and show the diff.
```

### Bug: reproduce → explain → repair

```text
First reproduce the error with the given command and preserve the exact output.
Explain the most likely cause with a code reference. Then make the minimal fix,
add a regression test, and repeat the same command. Do not fix nearby issues.
```

### Refactor: lock behavior → change → compare

```text
The goal is to simplify the module without changing external behavior.
First list its contracts and existing tests. Propose small stages.
Run checks after each stage; stop and separate any behavior change.
```

## Examples for different stacks

### Browser JavaScript

```text
This page has a task list. Add a “Show incomplete only” filter with no libraries.
Preserve the existing markup and task-creation behavior.
Done means the filter works by mouse and keyboard, and disabling it shows every task.
Name the affected HTML, CSS, and JS files first; then propose the minimal plan.
```

### React + TypeScript

```text
This project uses React and TypeScript; read exact versions from package.json.
Add order-by-date sorting to the existing table.
Use the project's established state pattern and add no package.
Preserve the component's public props and add a test for the order change.
```

### Python backend

```text
This Python project needs an endpoint that exports orders as CSV.
Read README, pyproject.toml, and a similar endpoint first.
Do not change other API contracts or add pandas without proven need.
Propose a streaming approach and tests for empty and large results.
```

### Docker and CI

```text
Add an API health check to local Docker Compose and verify it in CI.
Inspect the Dockerfile, Compose file, and current workflow first. Publish nothing.
Do not touch production configuration or secrets. Show the plan, local check command,
and CI permission change before applying it.
```

The stack supplies context, but the structure stays the same: outcome, boundaries, evidence, and a question instead of a guess.

---

← [05. Working modes](05-environments.md) · [07. Session walkthroughs](07-examples/README.md) →
