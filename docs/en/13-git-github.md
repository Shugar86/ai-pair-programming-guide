# 13. Git, worktrees, and pull requests

🌐 **English** · [Русский](../13-git-github.md)

> **Reference page.** You do not need worktrees or pull requests for the first lesson. Return when you are ready to preserve real work, collaborate, or run agents in parallel.

Git is the evidence trail and recovery mechanism for agent-assisted work. It is not a sandbox by itself: an agent with shell access can still alter files, credentials, remotes, and history.

> **Outcome:** every task starts from a known base, runs in an isolated branch or worktree when needed, and ends as a reviewable commit or pull request with verification evidence.

← [12. Safe project setup](12-setup.md) · [14. Choosing an interface](14-ide-cli-workflow.md) →

## Know which state you are reviewing

```text
untracked / working tree → staged index → local commit → remote branch → pull request → merge
```

These are different states. A single `git diff` does not show all of them.

```bash
git status --short
git diff
git diff --staged
git diff --check
git ls-files --others --exclude-standard
```

- `git diff` shows unstaged tracked changes.
- `git diff --staged` shows what the next commit would contain.
- `git status --short` also exposes staged and untracked paths.
- `git diff --check` catches whitespace errors, not correctness.

## Start from a known base

Before delegating a task:

```bash
git status --short
git fetch origin
git switch -c agent/fix-order-validation origin/main
```

Use your repository's actual default branch. If the current working tree contains unrelated changes, preserve them or create a separate worktree; do not ask an agent to “clean things up.” Existing changes belong to their author.

## Use worktrees for parallel or long-running agents

A Git worktree gives each task a separate directory and branch while sharing object storage:

```bash
git fetch origin
git worktree add ../project-order-fix -b agent/order-fix origin/main
```

Run that agent only in `../project-order-fix`. Give each parallel writer a different worktree and branch. Two agents editing the same checkout are not isolated.

After the branch is merged and the directory is no longer needed:

```bash
git worktree remove ../project-order-fix
git worktree prune
```

Check for uncommitted work before removal. See the official [Git worktree documentation](https://git-scm.com/docs/git-worktree).

## Review before staging

Review the change against the task, not against an arbitrary file-count limit:

- Does every changed path belong to the agreed change map?
- Are public contracts, schemas, migrations, generated files, or dependencies affected?
- Are untracked files expected?
- Is there evidence for the claimed behavior?
- Can the change be rolled back safely?

For selective staging:

```bash
git add -p
git diff --staged
```

Stage complete logical changes. Splitting a required migration or its compatibility code merely to reduce the number of files makes the history less safe, not more.

## Commit and push policy

There is no universal rule that an agent may never push. Choose the boundary by execution mode:

| Mode | Reasonable Git boundary |
| :-- | :-- |
| Foreground pairing in your checkout | Human stages and commits by default |
| Isolated local worktree | Agent may commit after approval |
| Managed cloud/PR agent | Agent may push to its own branch and update its PR with a scoped identity |
| Protected branch, release tag, deployment branch | Required checks and human or policy-controlled merge; no direct agent push |

Never give an agent a token broader than the task. Protect the default branch, deny force-push, and separate repository write access from deployment authority.

Before committing:

```bash
git status --short
git diff --staged
git commit -m "fix: validate missing order address"
```

Before pushing, run the relevant checks and record their commands and results in the PR description or handoff.

## Pull-request evidence

A useful PR contains:

- the user-visible or system outcome;
- scope and intentionally unchanged areas;
- risk, migration, and rollback notes;
- exact verification commands and results;
- screenshots or runtime observations when behavior is visual;
- new dependencies and their provenance;
- known limitations or skipped checks with an owner and expiry.

AI review is additional evidence, not independent proof when it uses the same context or assumptions as the implementation agent.

## Safe recovery

First inspect state. Then choose the narrowest reversible action.

| Situation | Safer command or action |
| :-- | :-- |
| Unstage a path but keep its content | `git restore --staged <path>` |
| Discard a known unwanted unstaged path | `git restore <path>` after inspecting it |
| Preserve current tracked and untracked work temporarily | create a WIP branch/commit, or `git stash push -u` with a descriptive message |
| Undo a published commit | `git revert <commit>` |
| Compare with the base branch | `git diff origin/main...HEAD` |

Destructive history rewrites are deliberately outside this beginner workflow. If recovery is uncertain, make another copy of the working tree and ask a human before deleting anything.

## Hardened CI example

This example reads the runtime version from the repository and grants the workflow read-only repository access. Full commit SHAs make third-party actions immutable; update them through a reviewed dependency-update process.

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@df4cb1c069e1874edd31b4311f1884172cec0e10 # v6
        with:
          persist-credentials: false
      - uses: actions/setup-node@48b55a011bda9f5d6aeb4c2d9c7362e8dae4041e # v6
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npm test
```

Do not add secrets to an untrusted pull-request job. Keep privileged publishing or deployment in a separate workflow with explicit environments and approvals. GitHub's [secure-use reference](https://docs.github.com/en/actions/reference/security/secure-use) covers token permissions, untrusted input, and action pinning.

## Final gate

- [ ] Base commit and target branch are known.
- [ ] The task has its own branch or worktree when isolation is needed.
- [ ] Unstaged, staged, and untracked changes were reviewed.
- [ ] Verification was run in the final state, not an earlier iteration.
- [ ] Agent credentials cannot write protected branches or deploy.
- [ ] The PR records risk, evidence, and rollback information.

Next: choose the interface and execution mode in [14. Choosing an interface](14-ide-cli-workflow.md).
