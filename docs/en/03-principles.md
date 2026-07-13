# 03. Principles: keeping hold of the task

🌐 **English** · [Русский](../03-principles.md)

Three questions are enough before any change:

```text
What should change for the user?
What is the smallest complete change that will achieve it?
What evidence will prove that it works?
```

That is already enough for a button label. A real project adds dependencies, multiple files, and ambiguous decisions. The following principles help there. They are not a ritual or a recipe for a “perfect prompt”; they are ways to stop unnecessary work in time.

## 1. KISS: start with the simplest working solution

**Meaning:** do not add architecture before it is needed. A simple solution is easier to understand, verify, and replace.

**Case:** for sorting a list, the agent proposes an interface, a factory, and several strategies even though only one sort order is needed today.

```text
Start with the simplest version that sorts by date.
Add no abstractions or configuration. If that is insufficient, explain why.
```

KISS does not mean “write crude code.” If the task genuinely requires a queue, cache, or separate layer, that can be the simplest sufficient solution.

## 2. Minimal diff: change only what belongs to the task

**Meaning:** the fewer unrelated changes there are, the easier an error is to spot. A **diff** is a list of differences between file states.

**Case:** a fix to email validation unexpectedly reformats eight neighboring files.

```text
Keep only the changes required for email validation.
Do not reformat nearby code or rename anything.
List each changed file and why it had to change.
```

A minimal diff is measured by relevance, not line count. Changing one contract may legitimately require code, a test, and documentation.

## 3. YAGNI: do not build for a hypothetical future

**Meaning:** *You Aren't Gonna Need It* — do not add capabilities that the current task does not require.

**Case:** for one export format, the agent creates a plug-in system “for later.”

```text
We only need CSV now. Remove the plug-in system and future format support.
Record more formats as a possible follow-up, not as code.
```

This does not forbid thinking ahead. You can record a risk without paying for a hypothesis in code yet.

## 4. Why first, then a plan

**Meaning:** before code, agree on the problem, the observable result, and a short route to it. The more expensive a mistake would be, the more important this conversation becomes.

**Case:** the agent starts adding a state library before it is clear which screens need to share data.

```text
Do not change code yet. State the user's problem in one sentence first.
Then propose a plan of up to four steps and the simplest option with no new dependency.
Name the question whose answer could change the plan.
```

A text replacement does not need a separate planning document. A database migration, authentication flow, or public API change does.

## 5. Verdict first, details second

**Meaning:** a long answer should not hide the decision. Ask the agent to begin with “yes,” “no,” or “not enough evidence yet,” then explain.

**Case:** when asked whether a cache is needed, the agent responds with five screens of Redis background.

```text
Start with a one-sentence verdict: do we need a cache now, and why?
Then list the facts, risks, and one simpler option.
Separate verified facts from assumptions.
```

This makes it easier to change direction before detail creates false certainty.

## 6. Verify results, not confidence

**Meaning:** “done” does not prove that code works. Use checks suited to the change: a test, a manual scenario, a build, a linter, or a combination.

**Case:** the agent says tests passed without naming the command or working directory.

```text
Name the exact verification command, working directory, and result.
Show which acceptance criteria are covered automatically and what I should check myself.
If you did not run the command, say so explicitly.
```

Review the diff as well: a test can be green while missing an unrelated change.

## 7. Escalate uncertainty

**Meaning:** do not guess when different answers lead to different code. Escalation means asking a person, the system owner, or official documentation.

**Case:** it is unclear whether an API contract may change, and the agent silently picks one option.

```text
Stop making changes. List the information missing from this decision.
Propose a safe next step that does not change the contract.
If the API owner must decide, formulate the question for them.
```

Stopping is especially important before adding a dependency, accessing secrets, changing data, publishing, or acting in a shared environment.

## Using the principles without bureaucracy

Do not paste every rule into every request. Choose the one that addresses the current risk:

| When this happens | Invoke this principle |
| :-- | :-- |
| The solution keeps growing | KISS and YAGNI |
| The diff contains unrelated files | Minimal diff |
| The reason for a technology is unclear | Why first |
| The answer is long but hides the decision | Verdict first |
| The agent declares the work complete | Verification |
| An important fact is unknown | Escalation |

In the next chapter, these principles become a complete loop: you will deliberately restore a small bug, see red tests, and pair with the agent until they turn green.

---

Before chapter 04, return to the saved [Node.js installation section](00-first-steps.md#before-chapter-04-install-nodejs). Chapters 01–03 did not require it.

← [02. The agent as a pair](02-agent-as-pair-programmer.md) · [04. Your first complete bug fix](04-workflow.md) →
