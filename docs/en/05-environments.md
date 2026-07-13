# 05. Where an agent runs and which mode to choose

🌐 **English** · [Русский](../05-environments.md)

After your first bug fix, it helps to separate the concepts behind the interface. Button names vary by product, but the choice is almost always the same: should the agent only answer, propose a bounded edit, or use tools on its own?

If your IDE, Node.js, or agent is not installed yet, return to [chapter 00](00-first-steps.md). Git is not required here; its installation begins in [chapter 11](11-git-github.md). This chapter chooses a working mode rather than repeating installation.

## Model, chat, and agent are not the same

- A **model** generates responses from the context it receives.
- A **chat** is an interface for talking to a model. It may know only pasted text or files you explicitly expose.
- An **agent** has tools: it can search a project, read and edit files, run commands, and sometimes use the network. It repeats a “inspect → act → verify” loop.
- An **IDE** is the application containing the project, editor, terminal, diff, and chat. VS Code, Cursor, and JetBrains products are different IDEs or IDE families.

The model does not “see your entire computer.” Access depends on the open folder, supplied context, enabled tools, and permissions.

## A working ladder: from less access to more

### 1. Inline — a small local edit

An inline suggestion appears next to selected code. It is useful when you already know the location: rename a variable, complete a condition, or explain an expression.

Do not begin with an inline edit when the cause is unknown: the selected fragment may only be a symptom.

### 2. Ask / Chat — investigate without changes

Choose a mode named **Ask**, **Chat**, **Explain**, **Read-only**, or similar when you need to understand a project, locate a fault, or discuss a plan. Check your IDE's description: what matters is the ability to read without writing automatically.

```text
Find where the payment error message is produced.
Do not change anything. Describe the data path from the button to the API
and name two likely failure points.
```

This is the best starting point in an unfamiliar project.

### 3. Local Agent / Edit — bounded implementation

A local agent works beside your open files and may edit several files or run tests. Use it when the result and boundaries are already understood.

```text
Fix only address validation and its related test.
Do not add dependencies. Ask before a command with side effects.
At the end, show the diff and verification results.
```

For your first tasks, keep confirmation for edits and commands enabled. More autonomy becomes useful after you can comfortably read a diff and recognize the project's commands.

### 4. CLI agent — after the terminal feels familiar

A **CLI** (*command-line interface*) agent runs in a terminal. It is useful on a remote server, with large logs, repeatable commands, and automation. It offers fewer visual cues than an IDE, so first learn working directories, tests, and Git.

A CLI agent is not automatically “more powerful” than an IDE agent. It is often a different interface to a similar loop and tool set.

### 5. Background / Cloud — an independent task in the background

A background or cloud agent receives a task and later returns a branch, pull request, or change set. It works well for clearly specified tasks with automated tests. It is a poor first mode for work you cannot yet verify.

Before background execution, you need Git, clear acceptance criteria, and no unavailable secrets. The full team workflow belongs in the [advanced handbook](../../handbook/README.md).

## Quick choice

| Task | Starting mode | Why |
| :-- | :-- | :-- |
| Understand unfamiliar code | Ask / Read-only | Build a map before changing it |
| Change one known line | Inline or Edit | Context and scope are already known |
| Fix a reproducible bug | Local Agent | You need search, editing, and a test |
| Discuss architecture | Ask / Plan | Comparing options is cheaper before code |
| Process a large server log | CLI | Terminal and files are already the work environment |
| Delegate an independent task with CI | Background / Cloud | A branch and review can carry the result back |

When unsure, begin in Ask, define acceptance criteria, and only then switch to a local Agent.

## What to check before Run or Allow

You do not need a separate security handbook before every `npm test`. You do need to understand the specific action:

1. which command or edit the agent proposes;
2. which files and data it will touch;
3. whether it needs the network;
4. whether the result is reversible;
5. how you will verify it.

If an action deletes data, publishes a result, changes a shared environment, or requests a secret, stop and ask the project owner.

## Current names and official pages

Verified **2026-07-13**. Products frequently change mode names, shortcuts, subscriptions, and available models. This guide therefore relies on what a mode does, and sends installation and interface details to primary sources:

- [VS Code: Chat and agent surfaces](https://code.visualstudio.com/docs/chat/chat-overview)
- [Cursor: Agent modes](https://docs.cursor.com/en/agent/modes)
- [JetBrains AI Assistant: Agents](https://www.jetbrains.com/help/ai-assistant/agents.html)
- [GitHub Copilot: official overview](https://docs.github.com/en/copilot/get-started/what-is-github-copilot)
- [Claude Code: official setup](https://docs.anthropic.com/en/docs/claude-code/getting-started)

If a screenshot and your IDE disagree, search its official documentation for **chat**, **ask**, **agent**, **permissions**, and **review changes**. The selection logic remains the same.

---

← [04. Your first complete bug fix](04-workflow.md) · [06. How to frame tasks](06-prompt-patterns.md) →
