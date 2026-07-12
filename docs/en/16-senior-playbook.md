# 16. Senior playbook

🌐 **English** · [Русский](../16-senior-playbook.md)

On a small task, you manage a code change. At senior or lead level, you manage a system: module boundaries, decisions, risks, context handoffs, and outcome quality. An agent accelerates research and mechanical work but does not become the architecture owner.

## Before you start

First complete the [advanced scenarios](15-advanced-scenarios.md) and learn [task framing](06-prompt-patterns.md). By the end of this chapter, you will be able to:

- use architect and skeptic roles before code is written;
- preserve working context across sessions and tools;
- review contracts and invariants at system level;
- change legacy code under control;
- accept agent output based on evidence rather than impression;
- recognize when an agent is not useful at all.

## 1. Architect and skeptic

For a non-trivial task, begin with options rather than implementation. The **architect** role builds a solution. The **skeptic** tries to break it by finding hidden dependencies, failure modes, difficult migration, and violated invariants.

These can be separate agents or two sequential sessions in one tool. What matters is that the skeptic receives the original context and is not expected to defend the first answer.

### Example: a notification service

```text
Architect:
We need email and push notifications, with more channels later.
Constraints: an existing monolith, a small team, and messages must not be lost.
Propose three options. For each, describe complexity, resilience,
migration, and operating cost. Do not write code.
```

```text
Skeptic:
Read the architect's options as an independent reviewer.
For each, find failure modes, implicit assumptions, and rollback risk.
Check idempotency, redelivery, and observability.
Do not choose an option until you list missing data.
```

After discussion, a person selects the option and records it in an ADR. Code starts only when constraints, consequences, and rollback are understood.

## 2. Context between sessions

Chat is useful for work now but poor as project memory. Durable context should live next to the code:

- `AGENTS.md` — commands, conventions, constraints, and repository map;
- ADR — architecture decisions and their reasons;
- task card — goal, scope, and completion criteria;
- session note — current state, verified facts, blockers, and next step.

### Example: returning after a week

```text
Read AGENTS.md, docs/tasks/pricing-migration.md, and the latest session note.
Do not change anything.
First report:
1. which result already works;
2. which checks were actually run;
3. what remains in the plan;
4. which claims need to be verified again.
```

Compare the answer with `git status`, the diff, and files. Only then begin another step. If a note disagrees with the repository, verifiable state is the source of truth, not a confident summary.

Use the [`AGENTS.md` template](../../templates/AGENTS.md) and [session note template](../../templates/session-template.md), but remove irrelevant sections: the document should help someone continue, not become paperwork.

## 3. Review the system, not just the lines

Ordinary code review looks for implementation mistakes. System review asks whether the whole solution has become wrong.

Inspect five levels:

1. **Boundaries:** which module is responsible for what now?
2. **Contracts:** which APIs, events, and data formats changed?
3. **Invariants:** what must remain true?
4. **Failures:** what happens on timeout, retry, or partial success?
5. **Rollback:** can the previous version return without losing data?

```text
Do not fix code. Perform a system review of the ADR and this diff.
Check module boundaries, changed contracts, invariants,
partial failures, and rollback.
Connect every finding to a specific file or ADR section.
Separate confirmed problems from hypotheses.
```

### Concrete case

The agent adds a “flexible discount,” but the order total can become negative. The isolated function test passes while the system invariant `order.total >= 0` is broken. You only see this class of defect when you ask about the system rather than line style.

## 4. Controlled legacy work

A senior's job is to prevent generation speed from becoming one large, unverifiable rewrite. Use this sequence:

1. **Map:** inputs, outputs, consumers, side effects, and existing tests.
2. **Characterization:** tests record current observable behavior.
3. **Seam:** extract one boundary with a clear interface.
4. **Adapter:** old and new paths coexist temporarily.
5. **Migration:** move consumers in small groups.
6. **Removal:** delete the old path after checking usage and rollback.

```text
Map pricing_legacy.py and every call to calculate_price.
Propose only the first reversible seam.
Do not change business rules or format neighboring code.
First name the missing characterization tests.
```

If the agent cannot explain how behavior preservation will be demonstrated, it is not ready to refactor. A full multi-session example is in [chapter 15](15-advanced-scenarios.md).

## 5. Accepting output quality

“Looks reasonable” is a weak criterion. Before accepting, inspect five groups of evidence.

| Area | Questions |
| :-- | :-- |
| Scope | Were only agreed files changed? Is there hidden refactoring? |
| Correctness | Are happy paths, edges, and errors covered? Can tests be reproduced? |
| Contracts | Are APIs, schemas, types, and compatibility preserved? |
| Evidence | Are commands, exit codes, and actual output shown, not “should work”? |
| Maintainability | Can the next developer understand the decision without chat history? |

### Example: sending work back

```text
Tests pass, but the diff touches 11 files instead of the agreed 3.
Return to the plan: keep the fix in validator.ts and its tests.
Remove renaming and formatting outside scope.
Then show the diff again and run the exact verification command.
```

An agent's report is a claim. For an important change, a person or independent CI reproduces verification in a known environment.

## 6. When not to use an agent

Stop or involve a domain expert first when:

- you cannot distinguish a correct answer from a plausible one;
- the task needs a product, legal, or organizational decision rather than code;
- there is no data for an expensive architecture choice;
- the action is irreversible or affects production and security;
- explaining the task takes longer than a small obvious edit;
- the work contains data that the available tool must not receive.

### Example: replacing a database

```text
Agent: PostgreSQL will scale poorly. Let's move to MongoDB.

You: Stop. We have no load measurements, success criteria, team experience,
migration plan, or rollback. First we will collect data and record options in an ADR.
Do not change code or configuration.
```

Knowing what not to delegate is part of effective agent work, not rejection of the technology.

## 7. A minimal team process

Do not start with a large policy. Choose one task class and agree on an observable workflow.

### Before work

- [ ] A person owns the outcome.
- [ ] Scope, completion criteria, and stop conditions are recorded.
- [ ] Allowed data, tools, and permissions are selected.
- [ ] A complex decision has an ADR or a plan to create one.

### During work

- [ ] Every step leaves the project in a working state.
- [ ] Architecture changes do not appear silently inside implementation.
- [ ] Context and decisions are saved in files, not only chat.
- [ ] Parallel implementers do not own the same files.

### Before acceptance

- [ ] A person read the complete diff.
- [ ] Tests and other checks were reproduced.
- [ ] Contracts, invariants, and rollback were reviewed.
- [ ] A consequential change received independent review.
- [ ] The next step or reason for completion is recorded.

Technical patterns for higher-risk team workflows live in the [Advanced Handbook](../../handbook/README.md).

## Check yourself

Take your last non-trivial PR and answer:

- Which invariant could break while local tests remain green?
- Where is the decision recorded if the author goes on leave?
- What is the reversible first step?
- Which evidence did you verify yourself?
- Which question should the agent not decide for the team?

If the answers exist only in chat, the process is not ready to scale.

## Next

Every developer needs the next chapter: [security and data](17-security-and-policy.md). After that, a team can move to [metrics and retrospectives](18-metrics-and-retro.md).
