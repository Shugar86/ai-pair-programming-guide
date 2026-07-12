# Session 1. Bug fix with tests: see the red result

🌐 **English** · [Русский](../../07-examples/bugfix-with-tests.md)

**Format:** runnable workshop · **Time:** 15–25 minutes · **Requires:** Node.js 22 or newer

## Context

In a small API, an order is created normally as long as the request contains an address. Without one, the code crashes and returns an internal 500 error. We want a public 400 response with `address is required`, without changing the successful path.

The skill in this session is to **observe the bug first, then prove the fix with the same test suite**.

## Where we are working

Open the course root in your IDE—the folder where `docs` and `examples` are visible together—not a single file. Open its integrated terminal and enter the workshop:

```bash
cd examples/fixture
```

The IDE explorer will show `before/`, `work/`, `after/`, and `test/`. The agent may change only `work/create-order.js`.

## 1. Establish the starting point

```bash
npm run workshop:solution
npm test
```

The important part of the expected result is:

```text
# tests 3
# pass 3
# fail 0
```

This is the **baseline**: the fixture worked before the exercise. Now intentionally restore the bug and run the same tests again:

```bash
npm run workshop:reset
npm test
```

Two tests should fail: the missing-address case and the whitespace-only case. This red result is intentional.

## 2. Give the agent a small brief

```text
Explain the first failing test in plain language. Then change only
work/create-order.js. Do not change the tests or the before/ and after/
folders, and add no dependencies. Missing or blank addresses must return
status 400 and error "address is required"; a valid order must still return 201.
Done means npm test passes. Show the diff and verification output.
```

This contains everything essential: an observable bug, a file boundary, the successful path, and a verification command.

## 3. Annotate the conversation

```text
Agent: createOrder passes a missing address to saveOrder, where trim is called.
       The exception is converted into status 500.

You: Correct. Validate at the createOrder boundary before calling saveOrder.
     Do not change the service or hide the problem behind a broader catch.

Agent: I added a type and blank-string check. I will run npm test.

You: Before finishing, compare work/create-order.js with before/create-order.js
     and list every changed file.
```

Why the human intervened: the agent found the cause, but “at the boundary” keeps validation from spreading through the application. The final message catches an accidental edit to a test or the reference solution.

## 4. Obtain evidence

Run this yourself:

```bash
npm test
```

Accept the result only when all four statements are true:

- all three tests pass;
- missing and blank addresses return 400 with the exact error text;
- a valid address still returns 201;
- only `work/create-order.js` changed.

Git diff may be empty after the correct solution because the repository already stores the finished version. In this workshop, compare `before/` with `work/`; the primary evidence is the repeatable test.

## If the session drifts

- **The agent changed a test or `after/`.** Ask it to undo only those edits and repeat the file boundary.
- **Tests were red before reset.** Run `npm run workshop:solution && npm test` to restore a known starting point.
- **A test stays red after the fix.** Say: “Make no more edits. Explain the first failure: expected value, actual value, and involved file.”
- **You want to start over.** Run `npm run workshop:reset`; restore the reference solution with `npm run workshop:solution`.

Fixture map: [`examples/fixture/README.md`](../../../examples/fixture/README.md).

Next: [a UI feature with success, failure, and empty states](ui-feature-with-errors.md).
