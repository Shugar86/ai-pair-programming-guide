# 10. Anti-patterns: recognizing and repairing a bad session

🌐 **English** · [Русский](../10-antipatterns.md)

An anti-pattern is not a character flaw or proof that you “cannot use AI.” It is a repeatable way of working that looks fast but regularly creates unnecessary risk. Learn its early symptom and keep a short recovery procedure.

## Map of early signals

| Trap | Early signal | First action |
| :-- | :-- | :-- |
| Vague request | The agent chooses the goal | State the observable outcome |
| Code before understanding | The first response is an edit | Return to Ask and reproduce |
| Scope growth | File count and “while we're here” grow | Stop and separate tasks |
| Silent contract change | Parameters, responses, or data change | Compare public behavior |
| Invented API | An unfamiliar method sounds too certain | Check the version and primary source |
| Verification theater | “Everything works” with no command or output | Request evidence |
| Endless attempts | Every fix creates another fix | Reduce context to facts |
| Blind Accept all | The diff is read after acceptance | Review before commit |
| Panic undo | You want to erase the whole worktree | Inspect status, undo selectively |
| Excess autonomy | Several agents edit the same place | Separate ownership and integration |

## 1. “Make it better” without an outcome

**Symptom:** the request contains a judgment — “improve,” “do it properly,” “clean this up” — but does not say what should change for the user.

**Cost:** the agent substitutes its taste for your goal. The result is a large diff with no objective acceptance criterion.

**Detection:** finish the phrase “done when...”. If the answer cannot be observed or checked, the task is not framed yet.

**Recovery:** stop editing, choose one observable outcome, and separate the other ideas.

```text
Do not make more changes. Our outcome is: the user sees ...
Done means these two conditions hold: ...
Keep only changes for this outcome; list everything else as separate follow-ups.
```

## 2. Code before reproduction and understanding

**Symptom:** after “it does not work,” the agent immediately edits an assumed cause without seeing the error, input, and original behavior.

**Cost:** useful evidence disappears, and the first hypothesis becomes several coupled edits. Even a passing test may not prove the original bug was fixed.

**Detection:** there is no exact reproduction command or manual scenario; expected and actual results are unknown.

**Recovery:** stop changes, return to a known starting point, reproduce once, and preserve the output.

```text
Stop. Make no new edits.
Record exact reproduction steps, input, actual result, and expected result first.
Then locate the most likely cause with a code reference.
```

## 3. Scope creep and “while we're here” architecture

**Symptom:** fixing one field leads to a new layer, configuration, packages, renames, and updates to nearby modules.

**Cost:** review becomes expensive, the source of regressions gets lost, and maintenance inherits code with no current user.

**Detection:** for every changed file, ask “which acceptance criterion is impossible without this file?” A weak answer signals extra scope.

**Recovery:** separate the required fix, desirable refactor, and future ideas. Implement the first only.

```text
Split the current diff into: required for the outcome, separate refactoring, and future ideas.
Keep only the required part. Add no abstraction without a second real use case.
```

## 4. Silent contract changes

**Symptom:** the agent changes function parameters, response shape, data format, error text, or public props even though the task did not require it.

**Cost:** local tests may pass while unknown callers, clients, or user expectations break.

**Detection:** compare public signatures, input/output examples, and snapshot or contract tests before and after. Ask about contracts explicitly.

**Recovery:** restore the old contract or make its change a separate decision with an owner and migration.

```text
List every changed public contract with before/after examples.
Restore anything that was not explicitly agreed.
If the fix requires a contract change, stop and prepare migration options.
```

## 5. Hallucinated APIs and accidental dependencies

**Symptom:** an unknown method, flag, or package appears; the agent cites a “usual approach” rather than the project version or official documentation.

**Cost:** the build fails, a similarly named package is something else, or the code only works on a version the project does not use.

**Detection:** inspect the lockfile/manifest, import, and official documentation for the exact version. A new dependency must be visible in the diff and justified.

**Recovery:** do not install something merely to hide a red import. Confirm the API first or use the existing stack.

```text
Do not install a package. Show the exact project version and official page for this API.
If it cannot be confirmed, mark the method as an assumption and propose an option with no dependency.
```

## 6. Testing theater

**Symptom:** the agent says “tests pass” without the command, working directory, test count, or skips. Another version is a test that merely repeats the implementation and is always green.

**Cost:** a confident report replaces evidence. The failure appears in CI or for a user.

**Detection:** require the exact command and raw summary. For a regression test, confirm that it is red on the bug and green on the fix.

**Recovery:** repeat the check yourself or ask the agent to run it from the right directory; separately exercise the important user journey.

```text
What exact command did you run, from which directory, and with what result?
Show passed, failed, and skipped counts. What does the test not cover?
If the command did not run, correct the report rather than the code.
```

## 7. Prompt thrashing: endless fixes in one chat

**Symptom:** each attempt creates a different error, context fills with stale hypotheses, and the agent loses the original goal.

**Cost:** edits begin compensating for one another. You can no longer tell which change was necessary.

**Detection:** you cannot list the original failure, verified facts, and current diff in one minute; several untested hypotheses are active at once.

**Recovery:** stop code changes, preserve useful output, return to an understood baseline, and start a short new session with the facts.

```text
Do not change anything. Summarize only verified facts:
the original error, reproduction command, changed files, and check results.
List unconfirmed hypotheses separately. Propose one next experiment.
```

## 8. Blind acceptance and review after commit

**Symptom:** you press **Accept all** or commit before reading the diff because the agent explained the result confidently.

**Cost:** history receives extra files, debug code, contract changes, a secret, or a dependency. The agent's explanation may not match the actual diff.

**Detection:** try to explain every changed part without the chat. If you cannot, acceptance was premature.

**Recovery:** add no new edits. Inspect `git status`, then each file's diff; decide what to keep before testing and handoff.

```text
Review the actual diff without fixing it.
List blockers first: bugs, unapproved contracts, dependencies, and extra files.
Then list questions and missing checks.
```

## 9. Panic undo across the whole worktree

**Symptom:** after a bad edit, you want one command to return “to before,” even though the worktree may contain your or someone else's uncommitted changes.

**Cost:** useful work disappears with the mistake. Evidence of the cause is lost, and recovery may be impossible.

**Detection:** you are about to undo before viewing `git status` and `git diff`, or you do not know who owns the changes.

**Recovery:** move from the smallest action outward:

1. stop the agent and preserve the error message;
2. run `git status` and inspect the diff for every affected file;
3. use IDE Undo for the latest known edit;
4. for your own uncommitted part, use interactive `git restore -p` or a specific `git restore -- path` only after inspection;
5. reverse an already published bad commit with a new `git revert <commit>`, preserving history.

Do not perform a destructive whole-worktree reset or delete files for a “clean start.”

## 10. Excess autonomy and agent races

**Symptom:** a background agent receives an unclear task with no criteria, several agents edit one module, or commands run automatically before review.

**Cost:** conflicts, incompatible contracts, and a large integration diff appear with no clear owner.

**Detection:** there is no file owner, separate branch/worktree, integration order, or person accepting the combined result.

**Recovery:** stop parallel edits, preserve each branch's results, and redesign the work around independent artifacts.

```text
Do not change code yet. Split the work so every task has
its own files, branch, criteria, and checks. Agree on the shared contract first.
Name one integrator and the order in which results will be accepted.
```

## Universal recovery protocol

When you cannot identify the exact trap, use five steps:

1. **Stop:** no new edits or commands.
2. **Facts:** original goal, status, diff, exact error, and checks actually run.
3. **Baseline:** the last known working point or reproducible red test.
4. **One experiment:** one hypothesis, one bounded edit, one check.
5. **Handoff:** what worked, what remains unproven, and who owns the next choice.

The session becomes pair programming again instead of a contest in generated code volume.

---

← [09. Checklists](09-checklists.md) · [11. Git and GitHub from zero](11-git-github.md) →
