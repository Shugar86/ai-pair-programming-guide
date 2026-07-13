# Session 4. CI as a trust boundary

🌐 **English** · [Русский](../../07-examples/ci-trust-boundary.md)

**Level:** advanced · **Format:** teaching reconstruction · **Environment:** GitHub Actions

If you have not worked with branches and pull requests yet, skip this session and return after the Git chapter. Here, the agent helps prepare a workflow, but a human verifies the real permissions and run.

## Context

The repository needs CI for lint, test, and build. Valid YAML is only the beginning: pull-request code will execute on repository infrastructure. The distinction between an internal branch and a pull request from somebody else's fork matters.

The skill in this session is to **design CI as execution of potentially untrusted code under least privilege**.

## Where we are working

The real GitHub repository root and a feature branch are open. Locally, the agent reads manifests, lockfiles, existing scripts, and `.github/workflows/`. After review, the human opens the **Actions** tab and the actual pull request on GitHub.

Until explicitly authorized, the agent does not push the branch, change repository settings, or create secrets.

## 1. Start with the trust model

```text
Read manifests, lockfiles, scripts, and existing workflows. Do not edit or push yet.
Explain separately:
1) which project commands CI must reproduce;
2) which permissions each job needs;
3) what happens for our branch and for a fork pull request;
4) which steps need secrets and whether they can be separated from PR verification.

Then propose a minimal workflow: read-only token by default, lockfile install,
timeouts, concurrency, and pinned third-party actions.
```

## 2. Annotate the conversation

```text
Agent: The report needs a secret. We can use pull_request_target so it is
       available to pull requests from forks.

You: No. A privileged workflow must not check out or execute PR code.
     Separate read-only pull_request verification from trusted publication.

Agent: I will add permissions: contents: read, two jobs, and npm ci.

You: Verify the lockfile path: it is frontend/package-lock.json, not the root.
     Add timeouts and concurrency. Pin third-party actions to reviewed full
     commit SHAs with readable version comments. Show the diff first.
```

The first turn closes the dangerous idea of obtaining a secret at any cost. The second brings back facts from the actual repository structure: the agent cannot reliably guess the lockfile path.

## 3. What to inspect in the diff

| Area | Verifiable rule |
| :-- | :-- |
| Token | Top-level `permissions: contents: read`; extra access belongs only to the job that needs it |
| Events | `pull_request` checks PR code without secrets/write token; `pull_request_target` never executes untrusted PR code |
| Dependencies | Installation follows the lockfile (`npm ci`, not `npm install`); cache points to the actual lockfile |
| Time | Jobs have `timeout-minutes`; `concurrency` cancels stale runs for a branch/PR when appropriate |
| Actions | Third-party actions are pinned to full commit SHAs and updated through a controlled process |
| Merge gate | A required job has a stable name that matches the branch protection rule |

Explicit `permissions` matters because repository settings and event behavior vary. Do not rely on implicit default access.

## 4. Obtain evidence

1. Run the local equivalents of lint/test/build and retain their result.
2. After review, the human pushes the feature branch and opens a PR.
3. In Actions, match the run to the exact commit SHA and read every required job's logs.
4. If the project accepts external contributions, verify the permitted fork scenario without granting secrets. If it does not, do not invent a result.
5. Confirm that branch protection actually waits for the intended status check.

Evidence is the run URL, commit SHA, job statuses, and relevant log lines. “The cache made it faster” requires a real comparison, not an agent's guess.

## If the session drifts

- **A fork PR requires a secret.** Separate public verification from trusted publication; do not give the credential to untrusted code.
- **`pull_request_target` checks out the PR branch.** Stop the workflow before execution: this combines a privileged context with untrusted code.
- **An action uses `@v4` or another mutable tag.** In a hardened workflow, pin a reviewed full SHA and configure controlled updates.
- **The cache always misses.** Check the working directory and lockfile path; do not trade reproducible installation for convenience.
- **A secret reaches the log.** Stop the run, revoke/rotate the credential, and remove the leak from the workflow; masking the line alone is not remediation.

Official references: [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) and [`GITHUB_TOKEN` permissions](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token). For a production repository, also use the [Advanced Security & Governance Handbook](../../../handbook/README.md).

Next: [Docker and secrets in image layers](docker-and-secrets.md).
