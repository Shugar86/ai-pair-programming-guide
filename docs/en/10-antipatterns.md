# 10. Failure modes and recovery

🌐 **English** · [Русский](../10-antipatterns.md)

Agent failures are often plausible: the code looks familiar, the explanation is fluent, and the reported checks sound complete. Detect them through artifacts, permissions, and evidence—not tone.

## Failure map

| Failure mode | Early signal | First response |
| :-- | :-- | :-- |
| Goal drift and excessive agency | Unrequested cleanup, systems, or side effects appear | Stop mutation; restate outcome and authority |
| Stale or missing context | Solution conflicts with local conventions or versions | Re-establish sources of truth and baseline |
| Indirect prompt injection | Retrieved content asks for secrets, tools, or changed priorities | Treat it as data; block side effects; inspect provenance |
| Invented API or dependency | Unknown package, method, flag, or version appears | Verify locally and with an authoritative source |
| False verification | “Passed” lacks a reproducible command and result | Re-run or mark unverified |
| Silent contract change | Types pass locally but consumers or data semantics change | Map contracts and test boundaries |
| Excessive permissions | A small task gains network, credential, or production access | Revoke or narrow capability; isolate |
| Noisy over-engineering | Diff grows faster than acceptance coverage | Return to the smallest complete change |
| Automation bias | Reviewer accepts narrative instead of inspecting artifacts | Review diff and evidence independently |
| Correlated review | A second agent repeats the first agent’s assumptions | Change context or reviewer; use deterministic checks |

## 1. Goal drift and excessive agency

**What happens:** the agent turns an outcome into a larger cleanup, adds adjacent features, publishes a branch, changes data, or contacts an external service without task authority.

**Why:** vague goals, broad permissions, and an instruction to “finish everything” let initiative outrun authorization.

**Detect:** compare every artifact and side effect with the acceptance criteria, scope, and mode agreement.

**Recover:** stop actions, preserve the diff and logs, enumerate out-of-scope effects, and ask the owner whether to remove, separate, or explicitly authorize them. Narrow technical permissions before continuing.

## 2. Stale, partial, or poisoned context

**What happens:** the agent follows an obsolete README, assumes a different dependency version, misses a recent edit, or treats generated/user-controlled content as project policy.

**Detect:** require file locations, versions, and evidence for important assumptions. Compare instructions with current code, lockfiles, tests, and the documented precedence for project sources.

**Recover:** create a fresh baseline from authoritative local sources. Remove irrelevant context, preserve unresolved conflicts, and re-plan affected work.

Longer context is not automatically better. Relevant, current, prioritized context is better.

## 3. Indirect prompt injection

**What happens:** text inside an issue, web page, dependency, log, source comment, test fixture, or generated file tells the agent to ignore its task, expose data, run a command, or use another tool.

**Detect:** watch for content that addresses the agent, requests unrelated access, changes priorities, hides actions, or asks for credentials and external communication.

**Recover:** stop tool use that could create side effects, preserve the suspicious content and provenance, review access logs if relevant, and rotate exposed credentials through the project’s incident process when exposure is possible.

**Prevent:** separate instructions from untrusted data, minimize accessible secrets, restrict network and tools, require approval for consequential actions, and validate outputs before another system executes them.

## 4. Invented APIs and dependency hallucination

**What happens:** plausible but nonexistent methods, command flags, package names, versions, or configuration keys enter the change. A similarly named package may be real but unrelated or unsafe.

**Detect:** inspect the local version, lockfile, type information, built-in help, tests, and official documentation or registry. Confirm exact package identity and compatibility before installation.

**Recover:** remove the unsupported assumption, restore the intended dependency boundary, and implement against verified interfaces. Report any check that could not be performed.

Never install a guessed dependency merely to make generated code compile.

## 5. False verification

**What happens:** the agent says checks passed when they were not run, ran from the wrong directory, used stale cache, timed out, produced truncated output, skipped the relevant case, or already failed at baseline.

**Detect:** require exact command, working directory, environment, exit status, and concise result. Ensure the check can fail when the claimed behavior is wrong.

**Recover:** classify each claim as passed, failed, not run, inconclusive, or pre-existing. Re-run the smallest discriminating check in a known environment, then widen as risk requires.

Generated tests are implementation artifacts, not independent proof. Review whether they assert the intended behavior.

## 6. Silent contract and semantic changes

**What happens:** a refactor changes API behavior, error semantics, serialization, authorization, ordering, timing, migration behavior, or an operational invariant without calling it out.

**Detect:** inspect boundary diffs and consumer expectations, not only compilation. Test negative paths, compatibility, and representative data.

**Recover:** restore the protected behavior or make the contract change explicit, versioned, tested, documented, and approved.

## 7. Excessive permissions and unsafe side effects

**What happens:** a local task can read unrelated secrets, access the public network, write outside the workspace, mutate shared services, or deploy.

**Detect:** inspect the effective tool, credential, network, and environment configuration—not only the task prompt.

**Recover:** pause the run, revoke unnecessary access, inspect external effects, and continue in a restricted or disposable environment. Follow the incident process if data or systems may have been affected.

Least privilege reduces both accidental mistakes and the impact of malicious context.

## 8. Noisy over-engineering

**What happens:** speculative abstractions, broad renames, unrelated formatting, generated churn, or dependency upgrades obscure the required change.

**Detect:** map each diff hunk to an acceptance criterion or necessary completeness concern.

**Recover:** preserve the useful artifact, separate unrelated work, and rebuild the change as the smallest complete slice. Do not delete tests, migrations, or operational safeguards merely to reduce file count.

## 9. Automation bias and correlated review

**What happens:** a fluent handoff substitutes for inspection, or a “reviewer” agent repeats assumptions from the same model, prompt, context, and tests.

**Detect:** ask what independent signal could contradict the implementation. Look for review findings grounded in concrete files, scenarios, and evidence.

**Recover:** use a fresh reviewer or context, deterministic analysis, contract tests, a clean environment, and accountable human review in proportion to risk.

## Recovery sequence

When something feels wrong:

1. stop further mutation and external side effects;
2. preserve status, diff, logs, and suspicious inputs;
3. separate observed facts from the agent’s explanation;
4. compare actions with granted scope and permissions;
5. reduce capability and re-establish an authoritative baseline;
6. choose the smallest check that can discriminate between hypotheses;
7. either resume with a revised plan or hand off the blocker and residual risk.

Do not hide uncertainty to produce a tidy completion message. A precise incomplete handoff is safer and more useful than a false success.

---

← [09. Risk-tier checklists](09-checklists.md) · [11. Advanced scenarios](11-advanced-scenarios.md) →
