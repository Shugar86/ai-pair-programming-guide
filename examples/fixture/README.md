# Your first reproducible bug fix

🌐 **English** · [Русский](README.ru.md)

This dependency-free fixture lets you see a bug, ask an agent to fix it, and prove the result. It needs a supported Node.js version, but no install or network access.

Open the repository root in the IDE, then open its integrated terminal. The first command moves the terminal from the root into the exact fixture working directory; run every later command on this page there.

## Start from a clean result

```bash
cd examples/fixture
npm test
```

You should see three passing tests.

If the terminal is already in `examples/fixture`, do not repeat `cd`. An error about a missing `package.json` means you are in another directory.

## Bring the bug back on purpose

```bash
npm run workshop:reset
npm test
```

Two red tests are expected. You did not break the repository by accident; the command copied the buggy version into `work/create-order.js` so you can repair it.

Ask your agent:

```text
Explain one failing test in plain language. Then fix only work/create-order.js.
Add no dependencies. Done means all tests pass. Show how work/create-order.js
now differs from before/create-order.js.
```

Run `npm test` again. The missing and blank address cases should return 400, while a valid order still returns 201.

Git may show an empty diff after the fix. That is expected: the finished solution is already checked into the repository. Compare `before/` with `work/` here, and use the test result as evidence.

## If you get stuck

```bash
npm run workshop:solution
npm test
```

This restores the checked-in solution. `npm run reproduce` also compares the original bug and solution directly: `before: 500; after: 400`.

The fixture files have clear jobs:

- `before/` preserves the bug;
- `after/` preserves the reference solution;
- `work/` is your editable copy;
- `test/` describes the result you need;
- `scripts/` resets, restores, and compares the versions.
