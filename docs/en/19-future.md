# 19. Where AI pair programming is going

🌐 **English** · [Русский](../19-future.md)

> **Last verified: 2026-07-13.** This chapter describes directions already in use and open questions, not promises about specific products.

You started with one message in chat, then learned to frame a task, inspect a diff, run tests, and stop when uncertain. Now we can zoom out: an agent is gradually becoming one development tool among many rather than a separate chat window.

## What you will learn

- understand the difference between a model, an IDE/client, and an execution environment;
- see which advanced capabilities are already used in practice;
- avoid confusing autonomy with reliability;
- formulate the questions to ask before a team rollout.

## First, separate four things

People often call all four “AI,” although each controls something different.

| Part | Plain-language explanation | Why it matters |
| :-- | :-- | :-- |
| Model | Generates and analyzes text or code | By itself, it cannot see files or run commands |
| Client or agent harness | The IDE, CLI, or app that gives the model tools | Determines what the agent can read, edit, and run |
| Instructions and skills | Project rules and repeatable workflows | Improve behavior but are not a security boundary |
| Execution environment | A computer, container, or remote VM with files, network, and permissions | This is where an action gains real consequences |

The same model in a file-free chat and in an IDE with shell, network, and tokens represents two different working situations and two different levels of risk.

## What is already normal practice

### The agent sees a repository, not just a snippet

It can search definitions, map calls, edit several files, and run checks. This speeds up learning a codebase but does not guarantee complete understanding: a business rule may live in documentation, configuration, or a colleague's head.

A useful request remains verifiable:

```text
Find where Order is created and modified.
For every conclusion, give a file path and symbol.
List connections you are unsure about separately.
Do not change code.
```

### Foreground and background work

In a foreground session, you see the steps and respond frequently. A background agent takes a task and later returns a diff or PR. The second mode is convenient for well-specified tasks, but needs clearer completion criteria, an isolated environment, and narrower permissions.

### Durable context

Project instructions, ADRs, task cards, and session notes let work continue in a new session or tool. They are more dependable than “chat memory” because files can be versioned, reviewed, and corrected.

### Specialized roles and multiple agents

One agent researches the code, another implements an agreed step, and a third reviews the diff. The benefit comes from separated context and independent checking, not from the number of agents. If all of them edit the same files, speed turns into conflicts and repeated review.

### Integrations and external tools

An agent can read documentation, issues, design files, or data through tools and MCP, and may be able to perform external actions. This makes it more useful and expands the set of systems you must trust. Connecting a tool is an engineering decision like adding an executable dependency.

### Deeper reasoning

Modern models are better at splitting tasks and comparing options. A persuasive explanation is still not proof. Verification needs observable artifacts: code references, a diff, commands, exit codes, and actual test output.

## What remains unresolved

### Where does autonomy pay off?

Renaming, a migration with a known pattern, and test preparation can be bounded well. An unclear product task, an unfamiliar domain, or an irreversible production action needs much more human involvement. There is no universal autonomy level for every task.

### How do we preserve developer learning?

If a beginner only accepts finished edits, they ship faster but learn less debugging and design. A good process asks the person to state an expectation first, explain the diff afterward, and reproduce the check themselves.

### How do we measure value?

Token, suggestion, and generated-line counts say little about outcomes. Time for comparable tasks, review load, rework, defects, team experience, and total cost matter more. The practical approach is in [18. Metrics and retrospectives](18-metrics-and-retro.md).

### Who owns the result?

A PR, decision, or deployment must still have a named human owner. “AI did it” does not explain who verified the change and accepted the risk.

### How do we avoid tool lock-in?

Build commands, tests, architecture decisions, and project rules should live in the repository. Then changing a model or IDE does not remove the team's ability to continue development.

## Scenario: two ways to add a background agent

A team wants an agent to handle small fixes overnight.

**Bad version:** give it access to the entire repository, cloud keys, and network, then accept PRs in the morning based on the agent's green checkmark.

**Workable version:** select one low-risk task class, use a separate environment without production secrets, record completion criteria, run independent CI, and name a person who reads the diff. After several weeks, compare the result with the normal process and decide whether to expand the experiment.

The technology is the same. The difference is boundaries, evidence, and ownership.

## What will not change

An agent can suggest a goal but does not know whether it matters to people. It can write code but does not bear the consequences. It can be confidently wrong. A person therefore still:

- chooses the problem and acceptable risk;
- sets constraints and completion criteria;
- verifies important claims and results;
- makes architecture and product decisions;
- stops the work when context is insufficient.

## Check yourself

- Can you explain which permissions your IDE or CLI gives the agent?
- Do you know where commands run and which files are sent there?
- Can you distinguish an agent's test report from your own reproducible run?
- Can the project build without the current chat history?
- Are there tasks you consciously refuse to delegate?

## Completing the course

You have moved from installing an IDE and opening a first local page through Git, a real project, legacy systems, multi-agent work, data and access choices, and a team retrospective. You can now choose a small real task and run the whole loop yourself: understand the baseline, agree on boundaries, make one complete step, inspect the diff and behavior, and preserve the result.

If you own systems or an organizational rollout, use the [Advanced Security & Governance Handbook](../../handbook/README.md) as a reference for specific decisions, not as another mandatory textbook.

However models change, the foundation remains the same: a small understandable step, an observable result, and human responsibility.
