# 09. Checklists: pocket and complete working versions

🌐 **English** · [Русский](../09-checklists.md)

A checklist is not a reporting ritual. It helps when your attention is already occupied by code. Use only the pocket version for a training edit; add complete sections as the task grows.

## Pocket checklist for one session

### Before the edit

- [ ] I can state in one sentence what should change.
- [ ] The agent knows the relevant folder or files and what must remain untouched.
- [ ] For an unknown cause, I chose Ask / Read-only before an automatic edit.

### After the edit

- [ ] I read the diff and can explain every related part.
- [ ] Verification actually ran; I know the command, directory, and result.
- [ ] I checked the user journey when an automated test did not cover it.

### Before finishing

- [ ] The result matches the original task, not a new goal invented during the conversation.
- [ ] I recorded what remains unchecked and what happens next.

If any item feels wrong, do not force the task over the line: stop changes, gather facts, and reduce the next step.

## Complete checklist: level 1 — training and personal work

### 1. Open the right place

- [ ] The project folder, not a random individual file, is open in the IDE.
- [ ] The terminal is in the expected working directory.
- [ ] I know how to restore the training example or undo my latest own edit.

### 2. State the outcome

- [ ] The user-, test-, or system-visible change is clear.
- [ ] There are 1–3 acceptance criteria.
- [ ] A large task is split; this session handles one complete step.

### 3. Investigate the unknown first

- [ ] The agent read README and related files before editing.
- [ ] The bug cause is reproduced or explicitly marked as a hypothesis.
- [ ] An unfamiliar API is checked against the project version and official documentation.

### 4. Authorize a bounded edit

- [ ] Planning is proportional: a one-line edit does not require an architecture document.
- [ ] Allowed files or a clear file-selection rule are stated.
- [ ] New dependencies, contract changes, and unrelated refactoring require agreement.

### 5. Verify the result

- [ ] A baseline existed first when the project already had tests.
- [ ] Relevant tests, build, linter, or a clear manual scenario ran.
- [ ] The agent did not report a proposed command as executed.
- [ ] A negative or edge case relevant to the task was checked.

## Complete checklist: level 2 — Git and team work

### 6. Read the diff as a reviewer

- [ ] Every changed file supports the outcome.
- [ ] Public APIs, data, and behavior did not change silently.
- [ ] The diff contains no accidental formatting, generated files, secrets, or debug output.
- [ ] The test proves behavior rather than merely repeating implementation.

### 7. Prepare the handoff

- [ ] The branch or commit represents one understandable task.
- [ ] The description states the outcome, motivation, and important decision.
- [ ] Exact automated and manual checks are listed.
- [ ] Limitations, risks, and remaining work are explicit.

### 8. Follow project rules

- [ ] `AGENTS.md`, `CONTRIBUTING.md`, README, and local instructions were read when present.
- [ ] Established versions, architecture, and project commands were used.
- [ ] The contract owner is involved when a decision exceeds the current task's authority.

## Complete checklist: level 3 — shared environments and autonomous agents

This section is not needed for the first local exercise.

### 9. Before an action with external effects

- [ ] The effect on a shared branch, data, service, or publication is understood.
- [ ] The agent has only necessary access and context; secrets are not pasted into chat or code.
- [ ] Appropriate human approval and a rollback plan exist.
- [ ] A background task can return a reviewable diff, branch, or pull request.

### 10. With multiple agents

- [ ] Every task has file ownership, acceptance criteria, and a separate branch or worktree.
- [ ] Two agents do not edit one file in parallel.
- [ ] Shared contracts are agreed before implementation.
- [ ] An integrator accepts results one by one and repeats shared checks.

Detailed controls for teams and production live in the [Advanced Security & Governance Handbook](../../handbook/README.md); they are not prerequisite reading for a training page.

## Stop-signal checklist

Stop new changes when:

- [ ] you cannot reproduce the error or explain the desired outcome;
- [ ] the diff grows unexpectedly or touches someone else's work;
- [ ] the agent requests a secret, publication, or irreversible action without a clear reason;
- [ ] tests are green only according to the agent's prose;
- [ ] you no longer understand which of several fixes affected what.

Recovery always begins the same way: **stop editing → inspect status and diff → preserve useful output → undo only your own understood change → reduce the task**.

---

← [08. Practice](08-exercises.md) · [10. Anti-patterns](10-antipatterns.md) →
