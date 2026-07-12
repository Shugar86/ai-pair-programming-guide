# Bug fix: see the red test first

🌐 **English** · [Русский](../../07-examples/kimi-bugfix.md)

You open a small order API. A normal order is created, but an order without an address becomes an internal error. This story teaches one skill: **observe the bug before editing, then prove the fix with the same test**.

## Play the scene

Start from the known-good version:

```bash
cd examples/fixture
npm test
```

You will see three passing tests. Now bring the bug back on purpose:

```bash
npm run workshop:reset
npm test
```

Two tests should now be red: the missing `address` case and the whitespace-only case. That is expected, not an accidental breakage.

## Short dialogue

```text
You: Explain one failing test in plain language. Then fix only
     work/create-order.js. Add no dependencies. Done means npm test is green.
     Before you finish, show how work/create-order.js differs from before/create-order.js.

Agent: The endpoint passes a missing address to the service, where trim throws.
       I will validate at the boundary and then run npm test.

You: Yes. The public response is status 400 and error "address is required".
```

Approve only the change to `work/create-order.js`, then run again:

```bash
npm test
```

## What you will see

- all three tests are green again;
- missing and blank addresses return 400 with a clear error;
- a valid address still returns 201;
- relative to `before/create-order.js`, `work/create-order.js` adds only the needed check.

Git diff may be empty after the correct fix because the finished solution is already checked in. For this workshop, compare `before/` with `work/` and use the green tests as evidence.

## If you see something else

- **Tests were red before `workshop:reset`.** Restore the clean workshop state with `npm run workshop:solution`, then run `npm test`.
- **The agent changed a test or `after/`.** Stop and return to the “only `work/create-order.js`” boundary: the test defines the outcome and `after/` stores the reference solution.
- **Tests remain red after the fix.** Ask the agent to explain the first failure without editing and show actual versus expected output.
- **You just want to recover.** Run `npm run workshop:solution && npm test`.

## What just happened

The first green run is a **baseline**: evidence that the fixture worked before the exercise. The red run after reset **reproduces the bug**. Returning the same tests to green is a short **red → green** cycle. It is stronger than the agent saying “done” because you can repeat it yourself.

This is a reproducible, dependency-free workshop; the dialogue is a teaching reconstruction, not a session transcript. See [`examples/fixture/README.md`](../../../examples/fixture/README.md) for the file map.

Next story: [trustworthy UI feedback](cursor-feature.md).
