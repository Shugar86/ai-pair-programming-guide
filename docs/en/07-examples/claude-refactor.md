# Refactor: shared validation

🌐 **English** · [Русский](../../07-examples/claude-refactor.md)

**Status:** teaching reconstruction; not a transcript or runnable fixture.

## Risk

Three handlers have similar validation, but one path has a `strict` rule. A green old suite does not prove that special branches are protected.

## Sequence

1. Map all three paths: input, status/error, and side effects.
2. Add characterization tests for shared and divergent behavior. Run them **before** refactoring.
3. Extract only equivalent behavior; keep `strict` policy at its boundary.
4. Run focused and full tests again; compare public output and side effects.

## Request

```text
This is a behavior-preserving refactor. Do not start with edits.
Show differences among the three handlers and gaps in their tests.
First add characterization tests, run them against the old code, and show output.
Then extract the shared part into validate_payload without unifying the strict path.
```

## Acceptance gates

- New tests are green before and after extraction.
- Error type/message, logging, ordering, and side effects do not change.
- The helper does not know handler-specific policy.
- The diff does not mix refactoring with a feature or fix.

Re-running the same old tests is insufficient; the new characterization tests provide the evidence.

Next: [Docker](infra-docker.md).
