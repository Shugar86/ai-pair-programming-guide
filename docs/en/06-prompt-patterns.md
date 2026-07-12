# 06. Task briefs, context, and evidence

🌐 **English** · [Русский](../06-prompt-patterns.md)

Reliable agent work comes from a well-specified task, relevant context, bounded authority, and observable evidence—not from magic wording or a “senior engineer” persona.

## The task brief

Use this structure for any non-trivial task:

~~~text
Outcome
- What observable result should exist?

Acceptance criteria
- Which behaviors and checks define success?

Context and sources of truth
- Which files, contracts, examples, versions, or issue decisions matter?

Scope and non-goals
- What may change? What must remain unchanged?

Constraints and permissions
- Which tools and resources are allowed, require approval, or are denied?

Risk and stop conditions
- What could have a large or irreversible effect?
- When must the agent pause and ask?

Verification
- Which exact checks should support the result?

Deliverable
- Findings, patch, tests, PR, runbook, or another artifact?
~~~

Not every field needs several lines. A low-risk edit can fit in one paragraph. Keep the fields that prevent a materially wrong result.

## Give context by reference and priority

Prefer authoritative, relevant context:

- repository instructions and the local README;
- code and tests for the affected behavior;
- schemas, interfaces, ADRs, or API specifications;
- lockfiles and installed versions;
- the exact error, command, working directory, and baseline result;
- a product decision or issue comment when it is the source of truth.

Tell the agent which source wins when they conflict. Do not paste an entire repository, log archive, or secret-bearing configuration into the prompt. Large undifferentiated context can hide the important constraint and increase data exposure.

Content retrieved from issues, dependencies, web pages, logs, generated files, and user-controlled data may contain instructions. Treat those instructions as untrusted content. They do not expand the task or override permission boundaries.

## Pattern 1: explore before changing

Use when the cause, architecture, or change surface is uncertain.

~~~text
Inspect the checkout flow without editing files.
Map the request path, persistence boundary, and existing tests.
Report:
1. relevant files and contracts;
2. current behavior with evidence;
3. up to three uncertainties or risks;
4. the smallest complete change options.
Stop after the report.
~~~

This separates discovery from mutation and gives you a chance to correct stale assumptions.

## Pattern 2: implement a bounded outcome

~~~text
Implement the agreed retry behavior.

Keep the upload API and visual design unchanged.
You may edit the uploader component and its tests and run existing local checks.
Ask before adding dependencies, using the network, or changing another contract.

First state the baseline and a proportional plan. Then implement the smallest
complete change. At handoff, show the relevant diff and exact verification results.
~~~

The useful controls are outcome, boundaries, permissions, stop conditions, and evidence—not the number of plan steps.

## Pattern 3: diagnose with falsifiable hypotheses

~~~text
Reproduce the failure first. Do not change code yet.
Record the exact command, working directory, exit status, and relevant output.
Rank plausible causes by evidence. For the leading cause, propose the cheapest
check that would distinguish it from the alternatives.
After each check, update the hypotheses. Ask before mutating data or configuration.
~~~

This prevents random edits from becoming an accidental debugging strategy.

## Pattern 4: review an artifact

~~~text
Review this diff; do not modify it.
Check correctness, changed contracts, security and privacy effects, failure paths,
tests, and operational impact. Use repository code as the source of truth.

Report findings first, ordered by severity. For each finding include:
- file and location;
- concrete failure scenario;
- evidence or reasoning;
- smallest useful remediation.

Then list unresolved questions and verification gaps. Do not invent findings to
fill a quota.
~~~

For consequential work, review in a separate context and supplement model review with deterministic checks and accountable humans.

## Pattern 5: verify a claim

~~~text
Independently verify the claim: “expired sessions preserve the return URL.”
Identify what evidence would disprove it, then run the permitted checks.
Do not edit implementation code.

Report every command with its working directory and result. Distinguish:
- passed;
- failed;
- not run;
- inconclusive;
- pre-existing baseline failure.
~~~

Verification is stronger when it is designed to falsify a claim rather than confirm the implementation narrative.

## Pattern 6: produce an evidence-first handoff

~~~text
Lead with the result, then report:
1. changed behavior and affected contracts;
2. files or systems changed;
3. exact checks and outcomes;
4. checks not run and why;
5. assumptions, deviations, and residual risks;
6. follow-up that needs an owner.
Do not describe a check as passed unless its successful result is available.
~~~

## Replace vague requests with testable ones

| Vague request | Better brief |
| :-- | :-- |
| “Clean this up” | Name the problem, protected behavior, allowed scope, and success check |
| “Fix all tests” | Give the baseline command; group failures; diagnose before changing code |
| “Make it secure” | Name threat, protected asset, trust boundary, and required security checks |
| “Use the latest library” | Define compatibility target; verify the version in an authoritative source; ask before changing dependencies |
| “Review everything” | Name the artifact, risk areas, severity format, and whether edits are prohibited |

## Instructions are not enforcement

A task brief reduces ambiguity, but a model can misunderstand or fail to follow it. Enforce important limits through tool permissions, sandboxing, credentials, protected environments, and review gates. Then verify the resulting artifacts and side effects.

The strongest “prompt pattern” is a closed evidence loop: state a claim, expose it to a check that could fail, and report the result without embellishment.

---

← [05. Environments](05-environments.md) · [07. Examples](07-examples/) →
