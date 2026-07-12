# 05. Work modes and tool selection

🌐 **English** · [Русский](../05-environments.md)

> **Last verified: 2026-07-12.** Interfaces change quickly; verify them against official documentation before adoption.

> **Reference page.** On your first day, start with [one visible edit](00-first-steps.md). Return here when you are choosing between a local, cloud, background, or multi-agent mode.

Choose a work mode, trust boundary, and verification path—not a brand. One product may support several modes.

## Capability map

| Mode | Best fit | Where it runs | What to verify |
| :-- | :-- | :-- | :-- |
| Inline completion/edit | A local function, explanation, or boilerplate | In the IDE, usually without a shell | Every suggestion and the context sent to the vendor |
| Foreground local agent | A bug fix, vertical slice, or behavior-preserving refactor with fast feedback | On your machine or in a devcontainer | Diff, commands, approvals, and network access |
| Cloud/PR agent | An isolated background task with clear acceptance criteria | In vendor infrastructure, usually on a separate branch | Isolation, network, secrets, GitHub App/token permissions, and PR checks |
| Multi-agent | Independent exploration, implementation, and review, or several non-overlapping tasks | Locally and/or in the cloud | Write conflicts, context boundaries, concurrency limits, and one owner for the result |

Autonomy is not quality. Increase it only when the environment is isolated, checks are automated, and actions are reversible.

## Decide these before selecting a product

1. **Data.** Which files, prompts, tool output, and telemetry leave the machine? Where are they retained, and are they used for training?
2. **Permissions.** Which directories, shell commands, MCP servers, network destinations, and external systems are available?
3. **Isolation.** Does work happen in your checkout, a separate worktree/container, or a remote VM?
4. **Side effects.** Can the agent push, open a PR, comment on issues, deploy, or mutate data?
5. **Verification.** Do you get a complete diff, command log, reproducible checks, and a protected branch?

Privacy Mode and a local CLI do not answer these questions by themselves. A local client may call a hosted model; a cloud agent may run inside an isolated VM. See the Handbook's [threat-model and data chapter](../../handbook/en/security/threat-model-and-data.md).

## Current adapters

This is not a ranking. Check feature availability for your plan, organization, and region.

### Codex

- Supports foreground work in CLI/IDE, cloud tasks, and parallel delegation.
- Before a session, check the workspace, sandbox/approval policy, network access, and loaded instructions/skills.
- Official sources: [Codex overview](https://developers.openai.com/codex/), [security](https://developers.openai.com/codex/security/), [`AGENTS.md`](https://developers.openai.com/codex/guides/agents-md/).

### Claude Code

- A terminal-first foreground agent with permissions, hooks, subagents, worktrees, and additional working directories.
- Set access explicitly; do not bypass permissions in a normal checkout.
- Official sources: [overview](https://code.claude.com/docs/en/overview), [permissions](https://code.claude.com/docs/en/permissions), [subagents](https://code.claude.com/docs/en/sub-agents).

### Cursor

- An IDE with inline editing and foreground Agent; Cloud Agents run remotely and have a different risk model.
- For cloud tasks, inspect GitHub App permissions, retention/privacy, network access, and automatic shell execution.
- Official sources: [Agents](https://cursor.com/product), [Cloud Agents](https://cursor.com/cloud), [data use and privacy](https://cursor.com/data-use).

### Kimi Code

- A CLI/ACP agent with approvals, plan mode, skills, and subagents. By default, read-only tools are allowed while writes and shell commands require confirmation.
- Check the selected API provider; do not enable auto/YOLO mode outside an isolated environment.
- Official sources: [getting started](https://www.kimi.com/help/kimi-code/cli-getting-started), [tools and approvals](https://www.kimi.com/code/docs/en/kimi-code-cli/reference/tools.html), [subagents](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/agents.html).

### OpenCode

- An open-source terminal/desktop agent with selectable model providers, agents, and permissions.
- "Local OpenCode" does not imply a local model. Inspect the provider's data policy, permissions, and MCP integrations.
- Official sources: [docs](https://opencode.ai/docs/), [permissions](https://opencode.ai/docs/permissions/), [agents](https://opencode.ai/docs/agents/).

### GitHub Copilot

- More than autocomplete: it includes IDE agent mode, CLI, code review, and a cloud agent that works on a branch and creates a PR.
- Instruction-file support varies by surface. For the cloud agent, inspect repository access, branch protection, Actions, and secret access.
- Official sources: [agents overview](https://docs.github.com/en/copilot/concepts/agents), [cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent), [instruction support](https://docs.github.com/en/copilot/reference/custom-instructions-support).

## Quick decision

- One function under your eyes → inline/foreground.
- A small complete slice with local checks → foreground agent.
- A well-specified background task without production access → cloud/PR agent on a protected branch.
- Independent subtasks with distinct outputs → subagents. Two agents editing one file is poor decomposition.
- Migration, deployment, production data, or secrets → a human defines the plan and explicitly approves each irreversible step.

Next: define a verifiable task using the [patterns in chapter 06](06-prompt-patterns.md).
