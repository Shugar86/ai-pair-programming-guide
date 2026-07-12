# Advanced: CI as a trust boundary

🌐 **English** · [Русский](../../07-examples/infra-ci.md)

An agent generates a GitHub Actions workflow. An internal PR is green, but the first fork PR either cannot run or unexpectedly receives excessive access. The YAML worked; the trust model did not.

This story teaches one skill: **treat CI as execution of untrusted code, not merely remote test execution**.

> This is an advanced scenario. Before connecting a real repository, secrets, or a cloud agent, open the [Advanced Security & Governance Handbook](../../../handbook/README.md). What follows is a teaching reconstruction; there is no fixture, real GitHub run, or measurement here.

## Short dialogue

```text
You: Read manifests, lockfiles, and current branch rules. Do not push.
     First explain what access code from an ordinary PR and a fork PR receives.

Agent: I will create two jobs, add caching, and trigger on pull_request.

You: Define the boundaries first: a read-only token by default, no secrets for
     untrusted PRs, timeout, concurrency, and pinned actions. Then show the diff.
```

The human reviews the diff and local command equivalents, then pushes a feature branch and reads the real run. A pre-authorized cloud/PR agent may push only to a dedicated branch under a separately documented permission model.

## What belongs in the diff

| Area | Verifiable rule |
| :-- | :-- |
| Token | Top-level `permissions: contents: read`; extra access belongs only to the specific job that needs it. |
| Time | Jobs have `timeout-minutes`; `concurrency` cancels a stale run for the same branch/PR. |
| Dependencies | Installation follows the lockfile (`npm ci`, not `npm install`); the cache key points to the lockfile in the correct working directory. |
| Actions | Third-party actions are pinned to full commit SHAs, with a readable version comment and controlled updates. |
| External PRs | `pull_request` code receives neither secrets nor a write token. A `pull_request_target` workflow never checks out or executes PR code. |
| Merge gate | A stable, clear job name can be required as a status check in branch protection. |

## What you will see

- local lint/test/build commands complete the same way as their CI steps;
- the real run is tied to an exact commit SHA and all required jobs are green;
- a newer commit cancels a stale run when configured to do so;
- a fork PR runs permitted checks without secret or repository-write access;
- branch protection actually waits for the intended status check.

Do not record an invented “cache made it faster.” Evidence here is the run URL, commit SHA, job statuses, and relevant log lines.

## If you see something else

- **A fork PR needs a secret.** Split public verification from trusted publication; untrusted code must not receive the credential.
- **The workflow uses `pull_request_target` and checks out the PR branch.** Stop: this combines a privileged context with untrusted code.
- **An action is referenced only as `@vN`.** For a hardened workflow, pin a reviewed full SHA and configure controlled updates.
- **The cache always misses.** Check the working directory and actual lockfile path; do not weaken reproducibility for caching.
- **The agent wants to push from a foreground session.** Leave push to the human. For a cloud agent, define branch, token scope, and branch protection first.

## Terms after verification

`GITHUB_TOKEN` is a temporary credential for one workflow run; `permissions` controls its access. `pull_request` verifies PR code with fork restrictions. `pull_request_target` runs in the base repository context and therefore demands special care: never execute untrusted PR code there. **SHA pinning** fixes the exact action revision, while **concurrency** controls overlapping runs.

Official references: [GitHub secure use](https://docs.github.com/en/actions/reference/security/secure-use) and [`GITHUB_TOKEN` permissions](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token).

Next advanced story: [secrets in Docker layers](infra-docker.md).
