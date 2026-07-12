# 03. Risk-oriented principles

🌐 **English** · [Русский](../03-principles.md)

Good agent work is not defined by a fixed number of files, prompts, plan steps, or human approvals. It is defined by control proportional to the consequences of being wrong.

## Read risk before choosing a process

Estimate four things:

1. **Blast radius:** who or what can be affected?
2. **Reversibility:** how quickly and reliably can the effect be undone?
3. **Uncertainty:** how well are the system, requirement, and failure mode understood?
4. **Authority:** which data, tools, credentials, and external side effects are available?

When any of these rises, narrow permissions, improve isolation, add explicit checkpoints, and require stronger evidence. Chapter 9 turns this into a practical tiered checklist.

## 1. Start with the outcome

Describe observable success before prescribing an implementation.

~~~text
Outcome: expired sessions redirect to sign-in without losing the return URL.
Acceptance: existing session tests pass; add coverage for the expired case.
Non-goal: changing token format or login UI.
~~~

Implementation ideas are hypotheses. Acceptance criteria are the contract for the task.

## 2. Make planning proportional

Planning is a risk-control tool, not a ritual.

- A known typo may need one sentence of intent.
- A localized bug may need a short hypothesis and a focused check.
- A cross-service contract change needs an explicit sequence, compatibility plan, and rollback.
- A sensitive migration needs approvals, recovery rehearsal, rollout stages, and monitoring.

Plan enough to expose assumptions and side effects before they become expensive. Re-plan when evidence invalidates the current path.

## 3. Prefer the smallest complete change

Optimize for the smallest change that fully satisfies the acceptance criteria—not the fewest files and not the shortest diff.

A complete change may legitimately include implementation, schema or migration, tests, documentation, observability, and compatibility work. Omitting one of these to keep the diff small creates hidden work and risk.

At the same time, exclude unrelated cleanup, speculative abstractions, and “while we are here” upgrades. Simplicity is the default; completeness is the boundary.

## 4. Bound capability as well as scope

“Only edit these files” is useful, but it does not constrain network calls, credentials, external APIs, or commands. Define both:

- **scope:** which behavior and artifacts may change;
- **capability:** which resources and side effects are allowed.

Use least privilege, isolated environments, short-lived credentials, protected branches, and approval gates where the consequences justify them. Written instructions guide behavior; technical controls enforce authority.

## 5. Establish a baseline before changing it

Inspect the relevant code, project instructions, versions, repository state, and current behavior. Run the smallest useful reproduction or check before implementation when practical.

This prevents two common mistakes:

- claiming a pre-existing failure was caused by the new patch;
- claiming success because the agent tested a different path, version, or working directory.

Record baseline failures instead of silently absorbing them into the task.

## 6. Prefer evidence to confidence

An agent’s statement is not verification. Useful evidence includes:

- the complete relevant diff;
- exact commands, working directory, exit status, and result summary;
- tests that would fail without the fix;
- observable manual behavior;
- contract, security, migration, or operational checks appropriate to the risk.

“Looks correct” and “tests should pass” are hypotheses. “Not run” is an acceptable result when stated honestly; fabricated certainty is not.

## 7. Escalate uncertainty instead of guessing

The agent should pause when:

- requirements admit materially different outcomes;
- scope or permissions must expand;
- a destructive or externally visible action appears necessary;
- a dependency, API, or version cannot be verified;
- sensitive data appears unexpectedly;
- verification is unavailable or contradictory.

The useful response is specific: state what is known, what is unknown, why it matters, and the smallest decision or evidence needed to continue.

## 8. Preserve reviewability and workspace state

Keep the work attributable to the task. Do not overwrite unrelated changes or hide generated artifacts, contract changes, and side effects in a noisy diff.

For medium- and high-risk work, separate implementation from independent review. Preserve logs and evidence required to reproduce the result. A clean narrative is helpful, but the underlying artifact and commands must remain inspectable.

## 9. Finish with an honest handoff

Completion means more than producing code. Report:

- what changed and why;
- what was verified and with which results;
- what was not verified;
- assumptions and deviations from the plan;
- residual risks and any follow-up required.

These principles support both foreground pairing and delegated work. The next chapter applies them as one end-to-end workflow.

---

← [02. Autonomy, roles, and responsibility](02-agent-as-pair-programmer.md) · [04. Outcome-to-evidence workflow](04-workflow.md) →
