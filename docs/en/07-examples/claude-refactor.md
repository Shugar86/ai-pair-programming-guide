# Refactor: stop after the first edits

🌐 **English** · [Русский](../../07-examples/claude-refactor.md)

We enter **after-first-edits**: the agent has already extracted similar validation from three handlers into `validate_payload`. The code is shorter, but a payment test is red because only that path had an additional `strict` rule.

This story teaches one skill: **capture old behavior before continuing the refactor**.

## Short dialogue

```text
Agent: I will add strict to the shared helper to make the test green again.

You: Stop. Make no more edits yet. Show the current diff and the three handlers'
     differences in responses, errors, and side effects.

Agent: Payment rejects one additional case; the other two paths accept it.

You: First add a characterization test for that difference and run it against
     the pre-refactor version. Then extract only the behavior that is truly shared.
```

If the first edits are already in the working tree, do not destroy them with `reset --hard`. Save the diff and inspect original behavior in a clean worktree or at the starting commit. Then redo the extraction so that `strict` remains with the payment handler.

## What you will see

- the new test is green against both the original code and the final refactor;
- the two ordinary paths preserve their responses;
- payment preserves its additional rejection;
- error text/types, logging, call order, and other side effects do not change;
- the helper contains shared mechanics but no payment policy.

## If you see something else

- **The test is green only after the refactor.** It may encode new rather than old behavior; run it against the starting version first.
- **The helper gained a `strict` flag.** The difference may have been extracted with the shared code. Return policy to the path that owns it.
- **The agent also fixed behavior.** Split the work: a refactor preserves behavior; a feature/fix gets separate criteria and a separate diff.
- **The old suite is green but there are no new tests.** That is insufficient; the special branch may never have been covered.

## What “characterization test” means here

It is a test that **records observable behavior before structural change**, even when the design is imperfect. It need not live forever and it does not excuse bugs; in this story it prevents a real difference between paths from disappearing by accident.

This is an after-first-edits teaching reconstruction, not a transcript or runnable fixture.

Next, an advanced story: [the CI trust boundary](infra-ci.md).
