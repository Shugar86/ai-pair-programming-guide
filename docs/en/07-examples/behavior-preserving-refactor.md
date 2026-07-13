# Session 3. Behavior-preserving refactor

🌐 **English** · [Русский](../../07-examples/behavior-preserving-refactor.md)

**Format:** teaching reconstruction · **Context:** three similar handlers and an existing test suite

## Context

Three handlers repeat validation. Extracting the common part into `validate_payload` looks attractive. But the payment path is stricter than the other two: similar-looking code hides a different product rule.

The skill in this session is to **record observable behavior before rearranging code and avoid “improving” it by accident**.

## Where we are working

The project root is open. The three handlers, existing tests, and future helper file are available together. Before the first edit, run the relevant tests to establish a green baseline.

If the project uses Git, make sure you understand the current diff. If Git is still unfamiliar, an editor review/checkpoint is enough; the point is not to mix old and new edits.

## 1. Investigate before extraction

```text
Three handlers contain similar input validation. Do not edit yet.
Compare them in a table: accepted values, response/error, logging, and other
side effects. Name the existing tests and coverage gaps.

Then add one minimal characterization test for the real difference.
It must pass before the refactor. Extract only shared mechanics into
validate_payload; leave the payment product rule in the payment handler.
Do not change public behavior. Show the diff and verification commands.
```

A **characterization test** records how code behaves now. It does not declare that behavior ideal; it prevents the behavior from disappearing accidentally inside a separate refactor.

## 2. Annotate the conversation

```text
Agent: The shared validation matches, but payment rejects one additional case.
       I will add a strict parameter to the common helper.

You: Do not add the flag automatically. The common function owns shared mechanics;
     payment policy stays with payment. First show a test that is green on
     the original code and records that difference.

Agent: The test passes before the change. I will extract the common checks,
       then run the focused suite.

You: After that, run the full suite and separately list any changes to errors,
     logging, call order, and other side effects. The expected answer is “none”
     or a specific explanation for every difference.
```

The human does not dictate every code line. They separate shared mechanics from policy and require evidence that behavior stayed put.

## 3. What must remain unchanged

| Observable area | Expected result |
| :-- | :-- |
| Two ordinary paths | The same accepted data, responses, and errors |
| Payment | Its additional rejection remains local to this path |
| Side effects | The same logging, call order, and external actions |
| Shared helper | Contains common checks but knows nothing about payment policy |
| Tests | The characterization test is green before and after extraction |

## 4. Obtain evidence

Run the focused handler tests first, then the project's entire test suite. Read the diff: green tests do not justify an unexpected error rename, new logging, or a call-order change.

If the test was added only after extraction and never ran against the original code, it may encode **new** behavior. It is not yet characterization evidence.

## If the session drifts

- **The helper gains `strict` and several conditional branches.** Ask what is truly shared; return the unique rule to the path that owns it.
- **The agent fixes an old bug at the same time.** Split the tasks: this diff preserves behavior; the fix gets separate criteria and a test.
- **The old suite is green but there is no new test.** The special payment branch may never have been covered; add the focused observation before extraction.
- **The first edits already happened and everything is mixed.** Do not use a destructive reset. Stop editing, save the diff/checkpoint, and restore the original version in a separate copy or Git worktree if you know how to use one.

Next, once branches and pull requests are familiar: [CI as a trust boundary](ci-trust-boundary.md).
