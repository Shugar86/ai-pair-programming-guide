# Infrastructure: GitHub Actions CI

🌐 **English** · [Русский](../../07-examples/infra-ci.md)

**Status:** teaching reconstruction. The repository does not contain a complete fixture, GitHub run, or performance measurements.

## Define the contract first

- triggering events and protected branches;
- exact local lint/test/build commands and working directories;
- supported runtimes and lockfiles;
- required services and test-only, never production, variables;
- minimum `GITHUB_TOKEN` permission for each job.

## Security acceptance criteria

- top-level `permissions: contents: read`; broader permissions only where needed;
- `timeout-minutes` and `concurrency` with stale-run cancellation;
- lockfile installation (`npm ci`, not `npm install`) and the correct lockfile for cache keys;
- third-party actions pinned to full commit SHAs with version comments and controlled updates;
- untrusted `pull_request` code gets neither secrets nor a write token; `pull_request_target` never checks out or executes PR code;
- a stable job name can be required by branch protection.

## Session without contradictory push ownership

```text
You: First read manifests, lockfiles, and branch rules.
     Show a permission/event threat model and plan. Do not push.

Agent: I propose read-only permissions, pinned actions, timeout, concurrency,
       and two independent jobs. I will run local equivalents before the diff.

You: Proceed through the diff and local validation. I will push.
```

After local validation, the human pushes a feature branch and reads the real run. A pre-authorized cloud/PR agent may instead push to its isolated branch, but that is a distinct permission model that must be defined before launch.

## Verification

Do not invent cache hits or speedups. Record the run URL, commit SHA, job statuses, and relevant logs. Separately verify a fork PR without secrets.

Official references: [GitHub secure use](https://docs.github.com/en/actions/reference/security/secure-use) and [`GITHUB_TOKEN` permissions](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token).
