# 08. Exercises: complete slices

🌐 **English** · [Русский](../08-exercises.md)

The goal is not a file-count limit but a **minimal complete vertical slice**. A form, schema, migration, and tests may be one logical change even when they span five files.

For every exercise, record:

```text
Given / When / Then:
Out of scope:
Verification commands:
Evidence: diff + exit codes + relevant stdout
```

## 1. First bug fix on the fixture

**Level:** beginner. Starting point: [`examples/fixture`](../../examples/fixture/README.md).

**Task:** copy the fixture to a scratch directory, restore `before` as the active version, then ask an agent to reproduce and fix the bug.

**Acceptance tests:**

- before the fix, the new test fails with the observed 500;
- after the fix, missing/blank addresses return 400 and a valid address returns 201;
- `npm test` passes and the diff has no dependency or formatting churn.

**Retro:** could you distinguish a fix from busy-looking activity using the test alone?

## 2. A complete phone field

**Level:** beginner/practitioner. Starting point: a test application with registration.

**Task:** add an optional phone from UI through database readback. Before coding, the agent names each affected file and its role. The migration must be backward-compatible with existing rows.

**Acceptance tests:**

- registration without phone still succeeds;
- an allowed phone passes UI/API validation, persists, and appears in the profile;
- an invalid phone returns a stable 4xx and is not persisted;
- migration checks, backend tests, and frontend tests pass.

**Out of scope:** SMS verification, a new normalization dependency, form redesign.

## 3. Resilient Copy email

**Level:** practitioner. Brief: [UI example](07-examples/cursor-feature.md).

**Task:** implement accessible success and failure paths.

**Acceptance tests:**

- click calls Clipboard API with the exact email;
- a resolved promise announces success and a fake timer resets it;
- a rejected promise announces failure with no unhandled rejection;
- tests find the button by role/name and the status through its live region.

## 4. Refactor with evidence

**Level:** practitioner/senior. Brief: [refactoring example](07-examples/claude-refactor.md).

**Task:** extract common behavior from several paths without erasing differences.

**Acceptance tests:**

- before the diff, there is a behavior matrix and characterization tests green on old code;
- the same tests are green after the diff;
- errors, logging, and side effects are compared, not just return values;
- the diff contains no new behavior.

## 5. Parallel delegation

**Level:** senior/lead.

**Task:** read-only subagent A creates a dependency/change map; read-only subagent B creates a threat/test plan. The main agent synthesizes one plan before edits. Then one writer implements the slice and a reviewer only audits the diff.

**Acceptance tests:**

- each subagent has one bounded deliverable and no write access during research;
- one writer owns changed files; the reviewer does not "clean up" the diff;
- the handoff separates facts, assumptions, and unresolved risks;
- compare process quality and cost with one foreground session; do not assume multi-agent is better.

## Team workshop

Use one fixture repository and the same starting commit. Spend 45 minutes on a slice, 15 comparing diffs/evidence, and 15 updating team instructions/checklists. Never rank people by speed or prompt count.

Next: [checklists](09-checklists.md).
