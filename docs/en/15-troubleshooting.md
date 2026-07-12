# 15. Troubleshooting and recovery

🌐 **English** · [Русский](../15-troubleshooting.md)

> **Lost during a first lesson?** Stop edits, keep the Changes view open, and ask: “In four bullets, what did we want, what changed, what was checked, and what is one safe next step? Change nothing.” If that is enough, you can skip the rest of this reference chapter.

Troubleshooting is an evidence loop: reproduce, observe, form a hypothesis, change one thing, and verify. An agent can accelerate each step, but additional guesses do not become evidence merely because they are generated quickly.

> **Outcome:** preserve work and logs, distinguish baseline failures from new regressions, and recover with the narrowest reversible action.

← [14. Choosing an interface](14-ide-cli-workflow.md) · [16. Beginner quick start](16-ai-for-beginners.md) →

## The diagnostic loop

1. **Protect current work.** Inspect Git state and record the base commit.
2. **Reproduce exactly.** Run the smallest command that demonstrates the problem.
3. **Capture evidence.** Command, working directory, exit code, relevant output, versions.
4. **Redact before sharing.** Remove credentials, tokens, personal data, internal URLs, and production payloads.
5. **Separate facts from hypotheses.** Write down what was observed and what is merely suspected.
6. **Test one hypothesis.** Make one reversible change or run one discriminating check.
7. **Verify and restore.** Confirm the original symptom and relevant regression checks.

Useful baseline:

```bash
git status --short
git rev-parse --short HEAD
git diff
git diff --staged
```

Do not start recovery with a destructive command.

## Ask the agent for diagnosis, not random fixes

```text
Do not edit files yet.

Observed command:
Observed exit code:
Sanitized output:
Environment/version evidence:
What changed immediately before the failure:

Separate confirmed facts from assumptions.
Propose up to three hypotheses, ordered by likelihood and impact.
For each, give one read-only test that would distinguish it.
Stop if the evidence is insufficient.
```

Require the agent to cite files, commands, or official documentation. A confident paragraph without an observation is still a hypothesis.

## “The agent says tests passed”

Verify the execution record:

- exact command and working directory;
- exit code;
- whether output was truncated;
- whether the final code state existed when the command ran;
- whether only a subset or cached result ran;
- whether required services and environment variables were present.

Run the command again after the final edit when risk warrants it. Do not accept a prose summary as a test result.

## Dependency-install failures

Do not delete the lockfile. Diagnose in this order:

1. Confirm the runtime and package-manager versions expected by the repository.
2. Confirm you are in the correct directory.
3. Check that the manifest and lockfile agree.
4. Use the project's clean/frozen install command.
5. Read the first causal error, not only the final stack trace.
6. Check registry/proxy configuration without printing credentials.
7. Treat a proposed new package or package name as untrusted until its provenance is verified.

If deleting a dependency cache or generated install directory is appropriate, state exactly which reproducible artifact will be removed and why. Never combine that with deleting the lockfile “just in case.”

## Context and instruction problems

Symptoms include references to nonexistent paths, ignored project conventions, or a solution for the wrong framework version.

Check:

- current working directory and repository root;
- active instruction files and their precedence;
- whether a nested instruction overrides the root;
- checked-out branch and commit;
- actual manifests and lockfiles;
- context compaction, resumed sessions, or stale remote snapshots;
- read permissions for the relevant path.

Restarting a session can remove stale conversation state, but it does not fix an incorrect repository or outdated instruction file.

## Permission and sandbox failures

An access denial is a control working, not a prompt-writing problem.

1. Identify the exact action and resource denied.
2. Ask whether the task truly requires it.
3. Prefer a narrower path, command, credential, or allowlisted domain.
4. Grant access only for the task and revoke it afterwards.
5. Never switch to an unrestricted mode merely to avoid repeated prompts.

If external content, a dependency script, or an MCP tool asks for unrelated access, stop and treat it as a possible prompt-injection or supply-chain event.

## Git recovery without erasing evidence

Start with the [Git state model](13-git-github.md). Common safe actions:

```bash
# Unstage while preserving file content
git restore --staged path/to/file

# Restore one known unwanted unstaged file after reviewing its diff
git restore path/to/file

# Undo a published commit with a new commit
git revert <commit>
```

For a mixed or uncertain working tree, make a copy or preserve work on a temporary branch before attempting cleanup. Escalate when you cannot identify which changes belong to whom.

## Platform-specific issues

Use official installation and troubleshooting documentation for Git, WSL, runtimes, and each agent. Avoid copying version-specific installer screenshots into this guide.

On WSL, keep Linux-oriented projects in the Linux filesystem when supported by the project, and confirm that the editor and terminal are operating in the same environment. See Microsoft's [WSL development-environment guide](https://learn.microsoft.com/en-us/windows/wsl/setup/environment).

Remote access is not a troubleshooting shortcut. Diagnose production through the organization's incident process and read-only observability whenever possible.

## Security or production incident

Stop the agent and preserve evidence when you see:

- an unexpected network request or external upload;
- a secret in chat, logs, a commit, or a remote environment;
- an unrequested dependency or executable;
- changes to auth, CI, deployment, IAM, or production data outside scope;
- instructions embedded in repository or web content attempting to override the task.

Follow the incident path: contain access, revoke or rotate credentials, preserve relevant audit records, notify the owner/security contact, remove exposed data where possible, and determine whether history or remote caches also contain it.

## When to escalate

Escalate by risk, not by an arbitrary timer:

- destructive or irreversible action is proposed;
- production, customer data, security, finance, or legal obligations are involved;
- evidence contradicts the agent's explanation;
- repeated changes do not discriminate between hypotheses;
- the task requires authority or domain knowledge you do not have;
- safe recovery cannot distinguish your work from someone else's.

## Recovery checklist

- [ ] Current Git state and base commit are recorded.
- [ ] The failure is reproducible with a specific command and exit code.
- [ ] Shared evidence has been sanitized.
- [ ] Confirmed facts and hypotheses are separated.
- [ ] Only one reversible hypothesis is tested at a time.
- [ ] The final code state was verified.
- [ ] Security-sensitive anomalies followed the incident path.

Next: take the smallest safe first session in [16. Beginner quick start](16-ai-for-beginners.md).
