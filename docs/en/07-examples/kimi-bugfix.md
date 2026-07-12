# Bug fix: an order without an address

🌐 **English** · [Русский](../../07-examples/kimi-bugfix.md)

**Status:** reproducible, dependency-free fixture. This is a teaching scenario, not somebody else's session transcript.

## Contract

**Problem:** creating an order without `address` reaches the service and becomes a 500.

**Acceptance criteria:**

- missing or blank `address` returns `{ status: 400, error: "address is required" }`;
- a valid order still returns 201;
- a regression test protects the change.

## Run it

```bash
cd examples/fixture
npm test
npm run reproduce
```

`npm test` verifies the final contract. `npm run reproduce` compares `before` and `after`, failing if it cannot reproduce the bug or verify the fix.

## Session

```text
You: First run npm run reproduce and explain the failure path.
     Then add a regression test for the exact JSON contract.
     Do not change the service or add dependencies.

Agent: Plan: (1) reproduce, (2) add a failing test,
       (3) validate at the boundary, (4) run the suite and show the diff.

You: Proceed. Run commands only in examples/fixture; no network access is needed.
```

The scope is not "exactly two files." It is a complete slice: contract, validation boundary, and test.

## Review

- Does the test actually fail against `before`?
- Are both `undefined` and whitespace-only addresses covered?
- Is the exact JSON a public API contract? If not, assert only the guarantees.
- Is the diff free of unrelated cleanup?

Next: [validation refactor](claude-refactor.md).
