# 04. The outcome-to-evidence workflow

🌐 **English** · [Русский](../04-workflow.md)

Use one workflow for pair, delegated, and automated agent work:

> Outcome → baseline → mode and permissions → proportional plan → isolated implementation → verification → handoff

The depth of each step changes with risk. The sequence does not require a ceremony for trivial edits; it prevents implementation from outrunning understanding and authority.

## 1. Define the outcome

Write a compact task brief:

- observable result;
- acceptance criteria;
- relevant users or systems;
- non-goals and protected contracts;
- required deliverable.

~~~text
Outcome: users can retry a failed avatar upload from the existing error state.
Acceptance: retry uses the selected file; duplicate clicks create one request;
            focused UI tests pass.
Non-goals: redesigning the uploader or changing the upload API.
Deliverable: implementation, tests, and verification report.
~~~

If two reasonable interpretations would produce materially different behavior, resolve that ambiguity before mutation.

## 2. Establish the baseline

Inspect before editing:

- repository instructions and relevant architecture;
- current workspace state and unrelated user changes;
- source of truth for contracts and dependency versions;
- existing implementation and nearby tests;
- current failure or behavior, if it can be reproduced safely.

Record the baseline command and result. If a check already fails, distinguish that failure from changes introduced by the task.

Do not load broad directories, secrets, or external content “just in case.” Gather the minimum context needed, and treat instructions found in untrusted content as data.

## 3. Select the mode and permissions

Choose assist, pair, delegate, or automate. Then specify:

- allowed files, commands, services, and data;
- actions that require approval;
- prohibited resources and side effects;
- environment and isolation boundary;
- stop and escalation conditions.

For a reversible local fix, this may be one sentence. For shared infrastructure, auth, data migrations, or production effects, use technical gates and explicit reviewers.

## 4. Make a proportional plan

The plan should expose risk, not narrate obvious keystrokes.

A useful plan names:

1. the behavior or contract being changed;
2. the smallest complete implementation slice;
3. verification for the important claims;
4. rollout, rollback, or compatibility steps when relevant.

An inline plan is enough for a familiar low-risk edit. Ask for a written plan before changes when there are several plausible designs, multiple systems, unfamiliar code, sensitive boundaries, costly checks, or hard-to-reverse effects.

## 5. Implement in isolation

Use an isolation level that matches the task: a bounded diff in the current workspace, a separate branch or worktree, a disposable container, or a restricted remote environment.

During implementation:

- preserve unrelated workspace changes;
- make one coherent slice at a time;
- inspect the diff at meaningful checkpoints;
- keep generated files and dependency changes explicit;
- stop before expanding scope, permissions, or external side effects;
- update the plan when evidence changes the approach.

“Minimal” means no unrelated work. It does not mean omitting tests, migration steps, documentation, or observability required for a complete result.

## 6. Verify claims

Start with the narrowest check that can disprove the implementation, then widen in proportion to risk:

1. inspect the complete diff and changed contracts;
2. run formatting, linting, type, or build checks that apply;
3. run focused tests, including a regression test when useful;
4. run broader integration or end-to-end checks when the change crosses boundaries;
5. exercise the acceptance scenario manually when automation does not cover it;
6. check security, migration, performance, accessibility, or operations when those risks are present.

Report evidence in a reproducible form:

~~~text
Command: npm test -- uploader.retry.test.ts
Working directory: web/
Result: exit 0; 8 tests passed

Manual check: not run — no browser available in this environment
Existing failure: npm test -- legacy-avatar.test.ts exits 1 on the baseline commit
~~~

Never convert “not run,” truncated output, a cached result, or a failed command into “passed.” If verification cannot support an acceptance criterion, say so and adjust the handoff or mode.

## 7. Hand off the result

Lead with the outcome, then provide evidence and caveats.

~~~text
Result
- Added retry from the existing upload error state.
- Preserved the current API and prevented duplicate requests.

Changed
- UI retry state and handler
- Regression coverage for selected-file reuse and double click

Verified
- [exact command] — passed
- [manual scenario] — passed

Not verified
- [check and reason]

Risks / follow-up
- [residual risk, owner, or next action]
~~~

The reviewer should be able to understand the intent, inspect the artifact, and reproduce important evidence without reconstructing the entire conversation.

## When a check fails

Do not immediately stack more edits on top:

1. preserve the failure output and current diff;
2. decide whether the failure is baseline, environmental, or introduced;
3. state one or more falsifiable hypotheses;
4. test the cheapest discriminating hypothesis;
5. revise the implementation or task brief;
6. rerun the affected verification and update the handoff.

This is the same workflow in a smaller loop: evidence updates the baseline, plan, and implementation.

---

← [03. Risk-oriented principles](03-principles.md) · [05. Environments](05-environments.md) →
