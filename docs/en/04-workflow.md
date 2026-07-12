# 04. Your first complete bug fix: from red to green

🌐 **English** · [Русский](../04-workflow.md)

You will now run the complete working loop: see a known bug, ask the agent to explain it, limit the fix to one file, and verify the result with tests. The example is real and executable but isolated from your own projects.

## What you need

- The whole repository is open in your IDE, not just an individual file.
- Node.js 22 or newer is installed using [“Before chapter 04: install Node.js”](00-first-steps.md#before-chapter-04-install-nodejs).
- `node --version` prints `v22...`, `v24...`, or a newer supported version in the terminal.

You do not need Python or any npm package installation for this exercise.

## Terminal and working directory

A **terminal** is a window where you give programs text commands. In your IDE, open **Terminal → New Terminal**. You normally type after a prompt and press Enter.

Every command runs in a **current working directory**. For this exercise, that directory must be `examples/fixture` inside the downloaded course. If a command says it cannot find `package.json`, you are almost certainly in the wrong directory.

## 1. Enter the exact directory

If the terminal opened at the course root—the folder where both `docs` and `examples` are visible—run:

```bash
cd examples/fixture
node --version
```

If it opened elsewhere, first use `cd` with the path to your extracted or cloned repository, then repeat the commands above. In VS Code, Cursor, and similar IDEs, you can also right-click `examples/fixture` and choose **Open in Integrated Terminal**.

## 2. Establish a green baseline

Restore the finished state and run the tests first:

```bash
npm run workshop:solution
npm test
```

The end of the output should report **3 passing tests and 0 failing tests** (`pass 3`, `fail 0`; formatting depends on your Node.js version). This is a **baseline**: a known working point against which you can compare your result.

If the command does not run, do not ask the agent to rewrite the project. Check your Node.js version, the current directory, and the recovery section below.

## 3. Deliberately restore the bug and see red

```bash
npm run workshop:reset
npm test
```

Two tests should now fail, and the command should exit with an error. This is an expected **red test**, not accidental damage: the first command copied the training bug into `work/create-order.js`. The test shows that a missing or blank order address currently produces 500 instead of the expected 400.

## 4. Ask for a diagnosis before code

Send this to the agent:

```text
We are working in examples/fixture. Two tests are currently red.
Do not change files yet. Read test/create-order.test.js and work/create-order.js.
Explain one failure in plain language: the input, the actual result, and the expected result.
Then propose a minimal repair plan.
```

A good answer connects the failure to checking `payload.address` before calling `.trim()`. If the agent proposes a new library or several files, ask why: one file is sufficient in this example.

## 5. Agree on boundaries and fix it

After the diagnosis, authorize the edit:

```text
Fix only examples/fixture/work/create-order.js.
Do not add a dependency or refactor unrelated code.
Done means: a missing and blank address return 400,
a valid order still returns 201, and all three tests pass.
After the edit, run npm test from examples/fixture and report the exact result.
```

If the agent cannot execute commands, it should say so. Run the check yourself:

```bash
npm test
```

The expected outcome is again 3 passing tests and 0 failing tests.

## What pairing looks like

```text
You: Why is the first test red? Do not change anything yet.
Agent: payload has no address, but the code immediately calls address.trim(). It throws and returns 500.
You: Where should the minimal check go, and why?
Agent: In createOrder before saveOrder; then an invalid request returns 400 before saving begins.
You: Fix only work/create-order.js and run all three tests.
Agent: One file changed. npm test: 3 passed, 0 failed.
You: Show the diff and separately confirm whether the 201 scenario still passes.
```

The person owns the goal, boundaries, and acceptance. The agent explores the code, proposes a cause, applies the agreed change, and helps gather evidence.

## 6. Read the diff, including the fixture caveat

Git is not required for this exercise. To compare the bug with your working version, find `before/create-order.js` and `work/create-order.js` in Explorer: right-click the first file and choose **Select for Compare**, then right-click the second and choose **Compare with Selected**. The labels may differ slightly, but the IDE should open both files side by side and highlight changed lines.

If Git is already installed, the same comparison is available with:

```bash
git diff --no-index before/create-order.js work/create-order.js
```

For this command, exit code 1 means “the files differ,” not that comparison failed. If you cloned the course with Git, ordinary `git diff` may be empty after the correct fix because the finished solution is already the repository baseline. In a real project, ordinary `git diff` shows your uncommitted changes.

Check three things:

1. only the intended file changed;
2. address validation happens before the unsafe `.trim()`;
3. the valid-order test with status 201 remains green.

## 7. Restore the training directory

At the end, regardless of the outcome, run:

```bash
npm run workshop:solution
npm test
```

The next run will now begin at a green point. To repeat the exercise, use `npm run workshop:reset` again.

## If something went wrong

- **`npm: command not found`:** Node.js is missing, or the IDE was already open during installation. Restart the IDE and return to [chapter 00](00-first-steps.md).
- **`Could not read package.json`:** the terminal is not in `examples/fixture`; return to the repository root and run `cd examples/fixture`.
- **Tests are green immediately after reset:** confirm that reset printed `Bug restored in work/create-order.js` and that tests run from the fixture directory.
- **A test is still red after the fix:** ask the agent to interpret that exact failure without rewriting other files.
- **The changes became confusing:** `npm run workshop:reset` restores the bug for another attempt; `npm run workshop:solution` restores the finished version.

## Optional Git handoff

Do not commit this fixture: the correct version is already in the repository. In a real task, the same loop ends by showing a teammate `git diff`, the test result, and a focused commit. After [the Git chapter](11-git-github.md), your handoff can look like this:

```text
Result: an invalid address returns 400.
Changed files: src/... and its related test.
Verification: npm test — 3 passed, 0 failed.
Not checked manually: the complete browser journey.
```

You have just completed the core agent-development loop: **baseline → reproduction → diagnosis → bounded edit → test → diff → handoff**.

---

← [03. Principles](03-principles.md) · [05. Where and in which mode to work](05-environments.md) →
