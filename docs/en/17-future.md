# 17. Current landscape and open questions

🌐 **English** · [Русский](../17-future.md)

> **Last verified: 2026-07-12.** This is a map of current capabilities, not a two-year prediction.

> **Advanced outlook.** This page makes more sense after the beginner path. It names capabilities you do not need for a first local task.

A coding agent is no longer just chat plus Accept. Current harnesses can read and edit repositories, run shell/tests, delegate to subagents, connect tools through MCP, use skills/hooks, work in worktrees or remote VMs, and create PRs. The question is no longer whether agents will arrive, but where their autonomy is worth its risk.

## System layers

| Layer | What it controls | Do not confuse it with |
| :-- | :-- | :-- |
| Model | Generation, analysis, and context processing | A model has no Git/shell access without a harness |
| Harness/client | Tools, permissions, sandbox, approvals, context management | The same model in different harnesses has different risks |
| Instructions/skills | Process and project context | Neither is a security boundary or execution guarantee |
| External tools/MCP | Data and actions outside the repository | Every integration expands the trust boundary |
| Execution environment | Files, network, credentials, compute, and isolation | "Cloud" and "local" alone say little about security |

This separation prevents privacy conclusions based only on a model name or UI.

## What is normal practice now

### Foreground and background

A foreground session gives frequent feedback. A background/cloud agent takes a task, works in an isolated environment, and returns a diff/PR. The latter needs clearer acceptance criteria and stricter permissions because a human does not inspect every step.

### Worktrees and isolation

A separate worktree reduces Git conflicts but does not isolate processes, home directories, network, or credentials. Those require a sandbox/container/VM and least privilege.

### Subagents

Subagents help with independent deliverables: a code map, documentation search, threat model, separate modules, or review. Parallel writes to the same files create merge debt. Orchestration should bound agent count, write ownership, and transferred context.

### Instructions, skills, hooks, and MCP

- **Instructions** describe the repository, commands, and invariants.
- **Skills** package a repeatable process and resources for a task class.
- **Hooks** run deterministic checks/auditing at lifecycle points.
- **MCP/tools** provide external data and actions.

Version and review all of them, then grant least privilege. A downloaded skill or MCP server is a supply-chain dependency like any other executable code.

## "Reasoning" is not visible chain of thought

A model may spend extra compute on reasoning, but users do not thereby receive its raw internal chain of thought. Products normally expose an answer, plan, or compressed summary. Review does not need an internal monologue; it needs verifiable artifacts:

- assumptions and selected trade-offs;
- references to code/documentation;
- diff and tool-call log;
- test commands, exit codes, and actual output.

## Open questions for a team

1. **Where does autonomy pay off?** Segment by task type and risk, not vendor demos.
2. **What is total cost?** Include licenses, tokens, CI, review/rework, and incidents.
3. **How is quality evaluated?** Use versioned evals on your tasks, not only public benchmarks or perceived speed.
4. **Who owns an agent PR?** Name a human owner; "the AI did it" is not accountability.
5. **How does junior development change?** Delivery speed must not erase learning in debugging, design, and review.
6. **What is the exit plan?** The project must remain buildable/testable without one vendor's memory or chat.

## What remains human-owned

People own the goal, priority, acceptable risk, and acceptance. An agent may prepare the plan, code, tests, and PR; that does not make it the owner of business decisions or production consequences.

Next: choose your route in the [Advanced Security & Governance Handbook](../../handbook/README.md).
