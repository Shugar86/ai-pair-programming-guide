# 12. Safe project setup

🌐 **English** · [Русский](../12-setup.md)

Last verified: **2026-07-12**.

> **Reference page.** The training page in [lesson 00](00-first-steps.md) needs no setup. Use this chapter before opening a real repository to a write-capable agent.

A good agent setup is not a collection of plugins. It is a reproducible development environment with explicit permissions, a known-good baseline, and a safe way to discard or review changes.

> **Outcome:** before the first write-capable session, you can build or test the project without the agent, see every change in Git, and explain which actions require approval.

← [08. Exercises](08-exercises.md) · [13. Git, worktrees, and pull requests](13-git-github.md) →

## What you need

- a local project or a disposable training repository;
- Git;
- the runtime and package manager required by that project;
- one coding-agent interface from the [current tool matrix](05-environments.md);
- no production credentials in the development environment.

GitHub is optional for local work. A paid plan, a VPS, SSH access, and multiple agents are not prerequisites.

## 1. Establish a clean baseline

Start outside the agent:

```bash
git status --short
git branch --show-current
```

For an existing project, use its documented setup and verification commands. Do not infer a runtime version from a tutorial: read version files and manifests such as `.nvmrc`, `.python-version`, `mise.toml`, `package.json`, `pyproject.toml`, or CI configuration.

Run the smallest trustworthy baseline check before changing anything:

```bash
# Examples only — use the commands owned by the project
npm test
pytest
cargo test
go test ./...
```

Record any pre-existing failure. Otherwise a later session may incorrectly attribute it to the agent.

## 2. Install dependencies reproducibly

Use the package manager selected by the repository and preserve its lockfile.

| Project evidence | Typical clean install |
| :-- | :-- |
| `package-lock.json` | `npm ci` |
| `pnpm-lock.yaml` | `pnpm install --frozen-lockfile` |
| `yarn.lock` | the repository's documented immutable/frozen install command |
| `uv.lock` | `uv sync --frozen` |
| `poetry.lock` | `poetry install` with the project's supported Poetry version |
| `Cargo.lock` | `cargo build --locked` |

Do not delete a lockfile to make installation “work.” A changed lockfile is a dependency change and must be reviewed as such.

For Python, use the project's virtual environment or environment manager. Avoid installing project packages into the system interpreter.

## 3. Configure the action boundary

The agent's natural-language instructions are not enforcement. Configure permissions in the agent or its execution environment.

| Action | Safe starting policy |
| :-- | :-- |
| Read/search inside the repository | Allow |
| Edit files inside an isolated worktree | Ask, then allow for the scoped task if appropriate |
| Run project-owned tests and linters | Ask or allow exact commands |
| Install or upgrade dependencies | Ask every time |
| Network access or web fetches | Deny by default; allow only required domains |
| Read outside the workspace | Deny |
| Commit or push | Ask; agent branch only |
| Deploy, migrate production, change cloud resources | Deny in a development session |

Use a disposable container, VM, cloud sandbox, or Git worktree when the task needs broad write or shell access. Never solve a permission problem by granting production credentials.

## 4. Separate secrets from the workspace

- Commit `.env.example` with names and safe example values, never live credentials.
- Keep development credentials short-lived and least-privileged.
- Treat `.gitignore` as source-control hygiene, not access control: an agent may still read ignored files.
- Check whether chat history, tool output, terminal logs, and remote environments retain data.
- For work data and external systems, follow the [Advanced Security & Governance Handbook](../../handbook/README.md).

If the task does not need a secret, do not make that secret available to the process.

## 5. Add concise project instructions

Copy the [AGENTS.md template](../../templates/AGENTS.md) and replace every placeholder. Keep only durable, project-specific facts:

- repository map and sources of truth;
- exact setup and verification commands, including working directories;
- architectural invariants and generated/protected paths;
- definition of done;
- actions that are allowed, require approval, or are denied.

Do not duplicate the README, formatter configuration, or an entire style guide. Link to canonical files instead.

## 6. Run a read-only smoke session

Before granting write access, ask the agent to inspect and report:

```text
Read the project instructions and the relevant manifests.
Do not edit files or run mutating commands.
Report:
1. the repository structure relevant to tests,
2. the exact verification commands you found,
3. which requested actions would require approval,
4. any uncertainty or missing setup.
For every claim, cite the file that supports it.
```

Compare the answer with the repository. This checks context discovery without risking a change.

## Team baseline

Before enabling autonomous or cloud agents for a team, add controls outside the model:

- protected default branches and required reviews;
- required CI checks and CODEOWNERS where appropriate;
- scoped agent identities and short-lived tokens;
- isolated execution with restricted network access;
- secret scanning and dependency review;
- audit logs, retention rules, an owner, and an incident path;
- a small pilot with explicit success and stop criteria.

## Ready-to-work checklist

- [ ] The repository is clean, or existing changes are understood and preserved.
- [ ] Runtime and package-manager versions come from project-owned files.
- [ ] A clean install preserves the lockfile.
- [ ] Baseline verification has been run and pre-existing failures recorded.
- [ ] The agent cannot access production credentials or unrelated directories.
- [ ] Write, network, Git, and external-action permissions are explicit.
- [ ] Project instructions contain real commands and a definition of done.
- [ ] A read-only smoke session produced evidence-backed results.

Next: use isolated Git state and reviewable handoffs in [13. Git, worktrees, and pull requests](13-git-github.md).
