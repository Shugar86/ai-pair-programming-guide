# 08. Practice: seven levels of independence

🌐 **English** · [Русский](../08-exercises.md)

This is not a graded assignment list. Each level adds exactly one difficulty. Move on when you can explain the current result and recover from a mistake.

| Level | Skill | Enough to move on |
| :-- | :-- | :-- |
| 1 | Orientation | Find files and commands without editing |
| 2 | Static page | Verify a related multi-file change |
| 3 | Terminal and bug fix | Complete a red → green loop |
| 4 | Git and review | Read a diff and prepare a clear handoff |
| 5 | Real project | Make a bounded change under project rules |
| 6 | Refactoring | Change structure while preserving behavior |
| 7 | Multiple agents | Design independent work streams and integration |

On your first linear pass, complete levels **1–3**, then continue with chapters 09–10. Return to level 4 after [chapter 11 on Git](11-git-github.md), level 5 after [preparing a real project](12-real-project.md), and levels 6–7 after [advanced scenarios](15-advanced-scenarios.md). This page is a practice ladder for the whole course, not a gate you must finish immediately.

## Level 1. Map the repository

**Prerequisites:** your IDE and agent are set up using [chapter 00](00-first-steps.md); the course root, where `docs` and `examples` are visible together, is open in the IDE.

**Action:** select Ask / Read-only and send:

```text
Do not change anything. Build a concise map of this repository for a newcomer:
where are the learning chapters, executable examples, templates, and advanced handbook?
Find package.json and explain which checks can run from the root.
Cite a concrete path for every claim.
```

Open the paths yourself and verify the answer.

**Expected:** the agent distinguishes `docs/`, `examples/`, `templates/`, and `handbook/`, invents no commands, and changes no files.

**Recovery:** if the agent cannot see paths, confirm that the whole repository folder is open. If it edited, reject the proposed changes or use Undo and repeat “read-only mode.”

## Level 2. A related change on the training page

**Prerequisites:** level 1 is complete; the page in `examples/first-win` opens in a browser without a server.

**Action:** choose one small behavior on the Project note page, such as a remaining-character counter or an explicit message after clearing. First ask the agent to identify the actual HTML, CSS, and JavaScript files, then agree on an observable outcome. Allow only required existing files to change, with no library.

```text
Inspect examples/first-win first and change nothing.
For the chosen behavior, name the expected outcome, required files,
and manual check. After I approve, make the minimal related change.
```

Check the page before and after reload, and read every part of the diff.

**Expected:** the behavior works in the browser, saving a note still works, and every changed line belongs to the chosen outcome.

**Recovery:** for a blank page, open the browser console and give the agent the first error. If scope grows, reject the changes and request one option with no new files. Use Undo or restore specific files only after reviewing the diff.

## Level 3. A reproducible terminal bug fix

**Prerequisites:** Node.js 22+, the repository root is open, and terminal/working-directory concepts from [chapter 04](04-workflow.md) are familiar.

**Action:** open a terminal at the repository root and run:

```bash
cd examples/fixture
npm run workshop:solution
npm test
npm run workshop:reset
npm test
```

Record the green baseline and then the expected red tests. Ask the agent to explain one failure first, fix only `work/create-order.js`, run `npm test` again, and show its comparison with `before/create-order.js`.

**Expected:** 3 tests pass before the bug, 2 fail after reset, and all 3 pass after the fix. You can explain why address validation belongs before `.trim()`.

**Recovery:** `npm run workshop:reset` begins another attempt; `npm run workshop:solution && npm test` restores the finished green state. A `package.json` error means the current directory is wrong.

## Level 4. Git, diff, and review

**Prerequisites:** Git is installed, levels 2–3 are complete, and the worktree has no unfinished changes belonging to someone else. You have read [chapter 11](11-git-github.md).

**Action:** create a learning branch before a new small edit, or move your still-uncommitted level 2 result onto it:

```bash
git switch -c learning/project-note-change
git status
git diff
```

Ask the agent to review the diff without fixing it: correctness, extra scope, and a missing manual check. Apply your chosen fixes, verify again, and prepare a short commit message. Publishing the branch is optional.

**Expected:** the branch contains one understandable task; you can name every changed file, the evidence, and what remains unchecked.

**Recovery:** if the branch name exists, choose another. Always run `git status` and `git diff` before undoing. To intentionally discard one file, use the IDE's **Discard Changes** or `git restore -- path/to/file`; do not perform a destructive whole-worktree reset or erase someone else's changes.

## Level 5. Your first change in a real project

**Prerequisites:** you have permission to work on the project, a dedicated branch or separate copy, a known test command, and have read README plus local instructions (`AGENTS.md`, `CONTRIBUTING.md`, or equivalents). Do not expose secrets or real user data to the agent.

**Action:** choose a small task with an observable outcome: error text, an isolated bug, or a test for existing behavior. Run two phases:

```text
Phase 1, read only: find project rules, a similar implementation, and related tests.
State the outcome, boundaries, risks, and plan. Do not change anything.

Phase 2, after I approve: implement the smallest complete step,
run the agreed checks, and prepare the diff for review.
```

**Expected:** the change follows established project style, adds no unapproved dependency, passes relevant checks, and is ready for human review.

**Recovery:** if there is no baseline or the task touches an unknown contract, stop and ask the owner. If scope grows, preserve the facts, undo only your own understood changes, and split the task.

## Level 6. Refactor without changing behavior

**Prerequisites:** tests for the selected module are green; you know its public contracts; any behavior change is a separate task.

**Action:** choose a small smell: a long function, duplication, or complex conditional. Ask the agent to identify preserved invariants and test gaps first. Then agree on 2–4 stages and execute one at a time.

```text
The goal is simpler structure without behavior changes.
Before code, list public contracts, invariants, and baseline checks.
Propose stages with a separate diff and test after each. Execute the first only.
```

**Expected:** external behavior and tests do not change, every stage has an explainable small diff, and you can name the concrete improvement rather than merely saying “cleaner.”

**Recovery:** if behavior changes, stop at the current stage. Inspect the diff, reject the specific hunk or file, repeat the baseline, and revise the plan. Do not hide a regression by updating the test expectation.

## Level 7. Design a multi-agent task

**Prerequisites:** confident work with Git branches, review, and CI; a task with genuinely independent parts. For the first attempt, run nothing in production and distribute no secrets.

**Action:** choose an imaginary or training feature with three parts — API, UI, and documentation — and ask a coordinator for a delegation plan without code:

```text
Split the feature into independent tasks for three agents.
For each, define outcome, input context, file ownership, acceptance criteria,
branch or worktree, and checks. Do not let two agents edit the same file in parallel.
Separately define integration order, review of shared contracts, and the final test.
Do not start agents or change the repository yet.
```

After reviewing the plan, you may execute it in a training repository: one integrator accepts results one by one and reruns the shared tests.

**Expected:** tasks have no overlapping file ownership; shared APIs are agreed before work; every branch has a verifiable artifact; integration and rollback are separate steps.

**Recovery:** if two tasks depend on each other or edit one file, do not run them in parallel. Combine sequential parts or make the shared contract the first stage. A conflict is a signal to fix the plan, not to let agents overwrite one another.

## How to know when to move on

You are ready for the next level when you can answer without help:

1. what exactly was supposed to happen;
2. what the agent changed and why;
3. which fact proves the outcome;
4. how to return to a safe starting point.

If one answer is missing, repeat the level with a smaller task. That is not going backward; it is building the working skill.

---

← [07. Session walkthroughs](07-examples/README.md) · [09. Checklists](09-checklists.md) →
