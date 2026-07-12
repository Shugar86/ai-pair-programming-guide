# 14. Choosing an interface and execution mode

🌐 **English** · [Русский](../14-ide-cli-workflow.md)

Last verified: **2026-07-12**.

> **Reference page.** The first lesson works in an IDE and browser. Use this comparison only after you have one small edit to anchor the terms.

IDE versus terminal is no longer the important distinction. Both can host read-only assistants, foreground agents, remote sandboxes, and background workers. Choose by visibility, permissions, isolation, and handoff—not by where the chat box appears.

> **Outcome:** use the least autonomous mode that completes the task efficiently, and increase autonomy only inside stronger technical boundaries.

← [13. Git, worktrees, and pull requests](13-git-github.md) · [15. Troubleshooting and recovery](15-troubleshooting.md) →

## Four useful modes

| Mode | Best for | Typical capabilities | Main control |
| :-- | :-- | :-- | :-- |
| Inline completion/edit | A local expression or well-understood edit | Current file or selection | Review before accepting |
| Read-only exploration | Learning, mapping, planning, diagnosis | Search, read, sometimes web | No write or mutating shell access |
| Foreground coding agent | Interactive implementation and debugging | Multi-file edits, shell, tests, browser | Approvals plus live steering |
| Background/cloud agent | Bounded work that can run asynchronously | Isolated environment, branch/PR, long-running checks | Scoped identity, sandbox, network policy, PR gates |

Multi-agent orchestration is an execution pattern layered on top of foreground or background modes. It is useful only when subtasks are genuinely independent or benefit from separate contexts.

## Choose by task risk

| Task shape | Recommended starting mode |
| :-- | :-- |
| Explain an unfamiliar module | Read-only exploration |
| Rename a private symbol with strong tests | Foreground agent or IDE refactor tool |
| Debug a reproducible local failure | Foreground agent in an isolated branch/worktree |
| Mechanical migration across independent packages | Parallel worktrees or managed background agents |
| Review a security-sensitive auth change | Independent review context plus deterministic security checks |
| Production incident, data migration, infrastructure apply | Human-led incident/change process; agent begins read-only |

File count is not a risk score. A one-line permission change may be critical; a generated migration can touch hundreds of files safely if its process is controlled.

## Compare interfaces on capabilities

Before choosing a tool, answer:

1. **Where does execution happen?** Your machine, container, vendor VM, or CI runner?
2. **What can it read?** Workspace only, home directory, connected repositories, issues, logs?
3. **What can it change?** Files, shell, Git remote, browser, cloud resources?
4. **Is network access enabled?** Which domains and methods?
5. **Which identity does it use?** Your credentials, an app installation, or a scoped service account?
6. **What is retained?** Prompts, source, tool output, environment snapshots, logs?
7. **How do you review and recover?** Patch, checkpoint, worktree, branch, PR?

The [tool matrix](05-environments.md) provides current examples. Vendor UI, commands, and plans change frequently; verify them in official documentation.

## A foreground session

1. Confirm the base branch and working-tree state.
2. State the outcome, acceptance criteria, constraints, and allowed actions.
3. Ask for read-only inspection when the task or codebase is unfamiliar.
4. For consequential [T2/T3 work](../../handbook/en/start-here.md#classify-the-task-once), agree on a plan and required checks before edits.
5. Let the agent implement in a branch or worktree.
6. Inspect tool calls and unexpected paths while it works.
7. Run project checks and behavioral verification.
8. Review unstaged, staged, and untracked state.
9. Commit or hand off with evidence.

You do not need a separate planning ceremony for a trivial, reversible edit. You do need explicit scope and evidence.

## A background or cloud task

Before delegation, make the task self-contained:

```text
Outcome:
Acceptance criteria:
Base branch/commit:
Relevant paths and sources of truth:
Allowed tools and network destinations:
Forbidden paths and external actions:
Required verification:
Expected handoff: branch/PR plus evidence.
Stop and ask if:
```

Then confirm that the environment can actually build and test the project. A background agent without dependencies or fixtures may produce a plausible patch that it cannot verify.

Monitor for scope changes, permission requests, dependency additions, and repeated failed approaches. Do not wait for the final diff to discover that the execution boundary changed.

## Context without copy-paste

Modern agents can search a repository and call tools. Do not paste an entire codebase into chat. Point them to sources of truth and let them gather only relevant context:

- `AGENTS.md` or tool-specific instruction files;
- README and contribution guide;
- manifests, lockfiles, CI workflows;
- architecture decisions and API schemas;
- a similar implementation and its tests;
- the exact failure, with secrets and personal data removed.

Ask for file-and-line evidence when the agent describes the system. “I read the repository” is not evidence.

## Remote development

IDEs and CLIs can both work over SSH, containers, or remote development environments. Interface convenience does not make the target safe.

- Prefer a local clone, development container, ephemeral VM, or staging environment.
- Do not run a write-capable agent directly on a production host.
- Never forward broad cloud credentials merely to make tests pass.
- Treat remote logs and copied command output as potentially sensitive.

## Handoff between tools or people

Durable state belongs in project artifacts, not an opaque chat transcript:

- branch and base commit;
- issue or task acceptance criteria;
- ADR for a durable architectural decision;
- short handoff record for unfinished work;
- exact commands and observed results;
- remaining risks and next safe action.

Use the [handoff template](../../templates/session-template.md) only when work crosses sessions or owners. Do not create a new document for every small edit.

## Decision check

- [ ] The mode matches the task's risk and reversibility.
- [ ] Execution location, credentials, network, and retention are understood.
- [ ] The agent has no unrelated workspace or production access.
- [ ] Context points to canonical files rather than duplicating them.
- [ ] The handoff is reviewable without the original chat.

Next: diagnose failures without destroying evidence in [15. Troubleshooting and recovery](15-troubleshooting.md).
