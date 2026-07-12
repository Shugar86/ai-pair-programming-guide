# 13. An ordinary workday with an agent: IDE and terminal

🌐 **English** · [Русский](../13-ide-cli-workflow.md)

Last verified: **2026-07-13**.

You do not have to choose between “working in an IDE” and “working in a terminal” forever. For a first real task, keep four things close: files, agent chat, the change list, and a terminal. An IDE puts them in one window; the terminal makes it clear where and how the project runs.

> **Outcome:** take one normal session from opening the folder to a verified commit while knowing exactly where each action happens.

## Before you start

You need a project that opens and passes the baseline check from the [setup chapter](12-real-project.md). The commit section requires Git from [chapter 11](11-git-github.md).

Run all commands below in the **IDE's integrated terminal at the project root**. Send all prompts through the **IDE agent chat attached to that folder**.

## A map of the workspace

Names vary a little across Cursor, VS Code, and JetBrains IDEs, but the roles stay the same:

| Area | What you do there |
| :-- | :-- |
| **Explorer / Project** | open real files and see project structure |
| **Agent / Chat** | discuss the task, request investigation, and make edits |
| **Changes / Source Control** | inspect every changed file and the diff |
| **Terminal** | check location, run the project, tests, and Git |

Keep these areas visible while learning. If the agent says “done,” you should be able to move from chat to the file, diff, and command result.

## 1. Start the day in the right folder

1. Choose **File → Open Folder**.
2. Open the project root—the folder containing `README.md` and a manifest such as `package.json` or `pyproject.toml`.
3. Create a new terminal through **Terminal → New Terminal**.
4. Check your location:

```powershell
# Windows PowerShell
Get-Location
git status --short
```

```bash
# macOS, Linux, or WSL
pwd
git status --short
```

**Expected:** the path matches the open folder, and Git shows an understood state. Empty `git status --short` output means there are no uncommitted changes.

**If the folder is wrong:** do not repair it with a long series of `cd` commands. Reopen the correct folder through the IDE so the agent and terminal share one root.

### Checkpoint

Chat, Explorer, and the terminal all point at the same project. You know the active branch and any pre-existing changes.

## 2. Describe one change

Before messaging the agent, write down:

- what happens now;
- what should happen;
- how you will see that it is done;
- what should not change.

Example:

```text
Task: the button should remain disabled when the form is empty.
Current behavior: it can be clicked without a name, then an error appears.
Done when: with an empty field, the button is disabled; existing tests pass.
Do not change the form's appearance or dependencies.

First find the files and tests relevant to this task.
Do not edit anything. Propose a plan of at most three steps
and name the check you would run.
```

**Expected:** the agent names existing paths, a small plan, and a concrete check.

**If the plan is too broad:** answer, “Keep only the minimum edit required for the described behavior. Put adjacent refactoring in a separate suggestion.”

## 3. Compare the plan with the project

Click every named file in Explorer. Find the current logic and a similar test. You do not need to understand every line; answer three questions:

1. Is this actually the relevant screen or function?
2. Did the agent find an existing way to check it?
3. Does the plan unexpectedly touch configuration, dependencies, or many neighboring files?

If something is unclear:

```text
Show one example: input → current behavior → desired behavior.
Explain each file's role in one sentence. Do not edit anything.
```

After checking, explicitly approve the next step: “Implement that plan. After editing, stop and show me the changed files.”

## 4. Watch changes outside the chat

While the agent works:

- watch which files appear under **Changes**;
- open the diff when an unexpected path changes;
- read command and permission requests before approving them;
- stop if the agent reaches into `.env`, deployment, dependencies, or unrelated files.

After the edit, ask:

```text
Stop making changes.
Briefly list:
1. what changed;
2. in which files;
3. how it was checked;
4. what remains unchecked.
```

Then open Changes yourself and compare the answer with the actual list.

## 5. Run the check in the terminal

Use the command from the README or your working baseline, for example:

```bash
npm test
python -m pytest
go test ./...
```

For UI work, also open the application and reproduce the scenario yourself. A test command and visible behavior answer different questions.

**Expected:** the command exits with code 0 or an explicit success message, and the required behavior is visible in the application.

**If the check fails:** do not ask to “fix everything.” Save the command and first meaningful error lines, then use the [troubleshooting tree](14-troubleshooting.md).

### Checkpoint

- [ ] The desired behavior was reproduced.
- [ ] The project check ran after the last edit.
- [ ] Unexpected warnings and skipped checks were recorded, not hidden.

## 6. Accept the change through Git

At the project root:

```bash
git status --short
git diff
git diff --check
```

Match every changed path to the task. In the commands below, replace `path/to/file` and `path/to/test` with exact paths from your `git status`, such as `src/form.js tests/form.test.js`. Then stage only the intended files:

```bash
git add path/to/file path/to/test
git diff --staged
git commit -m "fix: disable empty form submission"
```

**Expected:** the staged diff contains exactly the accepted edit, a commit is created, and subsequent `git status` is clean or contains only previously known unrelated changes.

If you cannot read the diff yet, do not commit because the agent asks you to. Ask it to explain each block and show it to a person.

## 7. End with an understandable result

For a small task, an issue, pull request, or note only needs:

```text
Done: the button is unavailable with an empty name.
Changed: src/Form..., tests/Form...
Checked: npm test — passed; browser scenario — passed.
Not checked: Safari.
Commit: <id>
```

Agent chat is not the only place where results should live. Files, the commit, and verification commands must make sense without rereading the conversation.

## When to use the IDE and when to use the CLI

| Situation | Start here | Why |
| :-- | :-- | :-- |
| First task, visual edit, or learning | IDE | files, chat, diff, and terminal are visible together |
| Quick status or test check | integrated terminal | a command gives an exact repeatable result |
| Find and fix one area | IDE + foreground agent | easy to observe and steer as it works |
| SSH work, automation, or a familiar large project | CLI agent | less interface and convenient command control |
| Long independent task | background/cloud agent | it can work separately with isolation and a clear handoff |

The CLI is not a “more real” way to develop. An IDE is not a safety boundary by itself. Choose the place where you can best see context, actions, and results.

## Advanced: foreground, background, and cloud

Do your first ten tasks in the **foreground**: the agent works while you watch, and its questions and commands appear immediately.

For a background or cloud task, specify:

```text
Outcome:
Acceptance criteria:
Base branch/commit:
Relevant files:
Allowed commands and network access:
Forbidden areas and external actions:
Required checks:
Expected handoff: branch/PR plus command results.
Stop and ask if:
```

That task should run in a separate branch or environment without production keys. Review the diff and CI even when the agent sends a confident summary.

When handing work between an IDE, CLI, person, or cloud agent, preserve the durable state rather than the entire chat:

- goal and done criteria;
- branch and base commit;
- changed files;
- commands run and actual results;
- uncertainty and the next safe step.

## Ordinary workday checklist

- [ ] The project root is open and terminal cwd matches it.
- [ ] The branch and pre-existing changes were known before work.
- [ ] The task uses “current → desired → check.”
- [ ] The agent investigated first and proposed a short plan.
- [ ] The actual Changes list matches the agreed scope.
- [ ] Verification ran after the final edit.
- [ ] The diff was read before commit.
- [ ] The outcome makes sense without chat history.

---

← [12. From a practice folder to a real project](12-real-project.md) · [14. Troubleshooting and recovery](14-troubleshooting.md) →
