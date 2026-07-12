# 16. Your safe first 20 minutes

🌐 **English** · [Русский](../16-ai-for-beginners.md)

Your first session should produce a clear loop—task → boundaries → diff → verification—not a magic trick. Use the small dependency-free fixture with no network access.

## What an agent can and cannot do

An agent can search files, propose a plan, edit code, and run commands within its permissions. It does not know your goal in advance, can be wrong, and cannot replace tests or review. An instruction file provides context, not a security boundary; isolation, permissions, and backups are technical controls.

## Minutes 0–3: safe workspace

1. Ensure there is no `.env`, credential, customer data, production checkout, or unrelated private material nearby.
2. Copy [`examples/fixture`](../../examples/fixture/README.md) to a temporary directory and open only that directory in the agent.
3. Keep approvals for edits and shell. Do not enable an allow-everything/YOLO mode. The fixture needs no network.

If your tool cannot restrict the workspace and ask before shell execution, make your first task read-only: explain the fixture.

## Minutes 3–6: baseline

Run this yourself:

```bash
cd examples/fixture
npm test
npm run reproduce
```

If it fails, do not paste logs blindly into a hosted chat. First check them for tokens, paths, email addresses, and other sensitive data.

## Minutes 6–8: task

```text
Work only in this fixture directory. No network is needed.
Read README, before/after, and the tests. Do not change anything.
In five bullets explain how the bug is reproduced, where validation belongs,
and which commands prove the fix. Separate facts from assumptions.
```

Compare the response with the files. If the agent invents a command or behavior, ask for the exact file/line or an explicit admission of uncertainty.

## Minutes 8–15: one reversible edit

Copy `before/create-order.js` to a scratch file, then ask:

```text
In the scratch file, fix missing/blank address: return status 400 and "address is required".
Do not change the service or add dependencies. Show the diff before the next step.
```

Read the diff before approval. Reject package files, settings, or unrelated cleanup. If a line is unclear, ask:

```text
Explain this line using two example inputs. Do not change the code.
```

## Minutes 15–18: evidence

Ask for the exact verification command, read and approve it, and inspect its exit code/stdout. Then run the same command yourself. "Done" is not evidence.

## Minutes 18–20: stop

Write three lines:

- what changed;
- which command verified it;
- what you still do not understand.

Do not push, deploy, or jump to unrestricted autonomy. You succeeded if you can explain the diff and repeat the check.

## If something goes wrong

- **Unrelated edits:** reject them and repeat the scope. Avoid destructive Git commands.
- **Confusing response:** request a no-edit explanation with two examples.
- **A command requests network, `sudo`, or a secret:** deny it; this fixture needs none.
- **Changes land elsewhere:** stop and show `git status` or the Changes panel to an experienced person.

Next: [exercises](08-exercises.md) and [security](19-security-and-policy.md).
