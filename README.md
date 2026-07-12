# Coding Agents — pair, delegate, verify

🌐 **English** · [Русский](README.ru.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)
[![Guide version: 2.0](https://img.shields.io/badge/guide-v2.0-0a7cff.svg)](QUALITY.md)
[![Verified: 2026-07-12](https://img.shields.io/badge/verified-2026--07--12-8b5cf6.svg)](docs/en/05-environments.md)

A practical, safety-first guide to software development with coding agents in an IDE, terminal, local sandbox, or cloud pull-request workflow.

Coding agents can inspect repositories, edit files, run commands, browse, call external tools, and create pull requests. The useful question is no longer “which chat is best?” It is:

> What outcome do we need, what evidence will prove it, and what is the smallest safe action boundary for this task?

This guide covers interactive pair work, bounded delegation, background and multi-agent workflows, review, security, and team adoption. It does not treat a prompt or `AGENTS.md` as a security control.

## Start safely in 20 minutes

1. Use a disposable repository or a clean branch; run `git status --short`.
2. Run the project's baseline test or build without the agent.
3. Keep production credentials out of the environment.
4. Start read-only: ask the agent to map relevant files and cite evidence.
5. State the outcome, acceptance criteria, constraints, allowed actions, and stop conditions.
6. Implement in an isolated branch/worktree; verify behavior, tests, and all Git states.
7. Hand off a commit or PR with exact commands, results, risks, and rollback notes.

Read [the beginner quick start](docs/en/16-ai-for-beginners.md), then the [core workflow](docs/en/04-workflow.md). Before granting network or external-tool access, read [security and policy](docs/en/19-security-and-policy.md).

## Choose a route

| You are… | Read this route |
| :-- | :-- |
| Trying a coding agent for the first time | [Beginner quick start](docs/en/16-ai-for-beginners.md) → [safe setup](docs/en/12-setup.md) → [workflow](docs/en/04-workflow.md) |
| A developer using agents day to day | [Mental model](docs/en/01-what-is-pair-programming.md) → [autonomy modes](docs/en/02-agent-as-pair-programmer.md) → [workflow](docs/en/04-workflow.md) → [checklists](docs/en/09-checklists.md) |
| Running background or parallel work | [Tool matrix](docs/en/05-environments.md) → [advanced scenarios](docs/en/11-advanced-scenarios.md) → [Git worktrees and PRs](docs/en/13-git-github.md) |
| Introducing agents to a team | [Security and policy](docs/en/19-security-and-policy.md) → [team playbook](docs/en/18-senior-playbook.md) → [metrics and retrospectives](docs/en/20-metrics-and-retro.md) |

## Guide map

### Durable core

- [01. Coding agents and pair mode](docs/en/01-what-is-pair-programming.md)
- [02. Autonomy, roles, and accountability](docs/en/02-agent-as-pair-programmer.md)
- [03. Risk-based principles](docs/en/03-principles.md)
- [04. The evidence-driven workflow](docs/en/04-workflow.md)
- [06. Task briefs, context, and evidence patterns](docs/en/06-prompt-patterns.md)
- [09. Risk-tier checklists](docs/en/09-checklists.md)
- [10. Failure modes and anti-patterns](docs/en/10-antipatterns.md)

### Execution and delivery

- [05. Current capability and tool matrix](docs/en/05-environments.md) — dated and reviewed regularly
- [11. Background, multi-agent, and cross-repository scenarios](docs/en/11-advanced-scenarios.md)
- [12. Safe project setup](docs/en/12-setup.md)
- [13. Git, worktrees, CI, and pull requests](docs/en/13-git-github.md)
- [14. Choosing an interface and execution mode](docs/en/14-ide-cli-workflow.md)
- [15. Troubleshooting and recovery](docs/en/15-troubleshooting.md)
- [17. Current landscape and open questions](docs/en/17-future.md) — dated, not prediction presented as fact

### Practice

- [07. Labeled and reproducible examples](docs/en/07-examples/)
- [08. Exercises with acceptance criteria](docs/en/08-exercises.md)
- [16. Beginner quick start](docs/en/16-ai-for-beginners.md)

### Teams and governance

- [18. Team and senior playbook](docs/en/18-senior-playbook.md)
- [19. Security and AI-use policy](docs/en/19-security-and-policy.md)
- [20. Metrics and retrospectives](docs/en/20-metrics-and-retro.md)
- [Project templates](templates/)

## What changed in version 2

- Capability-based guidance replaces the old IDE-versus-CLI and “manual Accept” model.
- Planning, review depth, and autonomy now scale with risk and reversibility—not file count.
- Instructions are separated from enforceable permissions, sandboxes, branch protection, and CI.
- Security covers indirect prompt injection, connected tools, network access, supply chain, secrets, vendor controls, and incident response.
- Background agents, subagents, skills, MCP, and worktrees are treated as current capabilities.
- Destructive Git and lockfile-deletion recipes were removed from beginner workflows.
- Examples are labeled as captured or reconstructed; reproducible fixtures are tested.
- English/Russian parity, local links, anchors, dated pages, and known stale recipes are checked in CI.

## Quality bar

The repository publishes its [10-point quality rubric](QUALITY.md). A release is blocked by unsafe recovery advice, fake security boundaries, unlabeled simulated sessions, mutable copy-paste CI dependencies, broken navigation, or a missing language mirror.

Run the same checks locally:

```bash
npm ci
npm test
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Put durable concepts in the core and fast-changing product behavior in dated adapters. Use primary sources and update both languages in the same pull request.

## License

[MIT](LICENSE) — copy, adapt, teach, and use it at work.
