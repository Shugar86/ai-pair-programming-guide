# Order validation fixture

This dependency-free fixture backs the bug-fix example in
[`docs/07-examples/kimi-bugfix.md`](../../docs/07-examples/kimi-bugfix.md).

Requirements: a supported Node.js release with the built-in `node:test` runner.

```bash
npm test
npm run reproduce
```

- `before/create-order.js` preserves the bug: an omitted address becomes a 500.
- `after/create-order.js` validates input at the endpoint boundary.
- `test/create-order.test.js` records the accepted contract.
- `scripts/reproduce.js` proves that the same input produces 500 before and 400 after.

No install step or network access is required.
