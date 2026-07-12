# 01. What a coding agent is

🌐 **English** · [Русский](../01-what-is-pair-programming.md)

A coding agent is a software system that can inspect a project, reason about a task, use tools, change files, run commands, and report results. The language model is one component of that system—not a teammate, a source of truth, or a “second brain.”

## The parts people often confuse

| Part | What it does | What it does not guarantee |
| :-- | :-- | :-- |
| **Model** | Produces text and tool requests from the context it receives | Correctness, current knowledge, or intent |
| **Agent harness** | Connects the model to files, commands, tools, approvals, and a work loop | That every proposed action is safe |
| **Context** | Gives the agent task details, code, instructions, and tool output | Complete or fresh understanding of the project |
| **Permissions** | Limit which resources and actions are available | Good judgment inside those limits |
| **Verification** | Tests claims against code, commands, and observable behavior | Coverage of risks that were never checked |

This distinction matters. A capable model in a read-only harness cannot edit the repository. A weaker model with broad shell, network, and production access can still cause serious damage. Judge the whole system and its operating conditions, not the model name alone.

## Pair mode is an operating mode

“Pair programming” describes how you supervise the work:

- you and the agent work toward one explicit outcome;
- the feedback loop is tight enough for you to inspect direction and intervene;
- important assumptions, decisions, and side effects remain visible;
- the agent returns reviewable artifacts and verification evidence;
- a person or accountable team decides whether the result is accepted.

The agent may write most of the code or run most of the commands. That does not make it an accountable co-author. It is a fallible tool operating with delegated capabilities.

Pair mode differs from adjacent workflows:

| Workflow | Interaction | Typical output |
| :-- | :-- | :-- |
| Autocomplete | Suggestion at the cursor | A line or small block |
| Chat assistance | Explanation or proposed snippet | Advice you apply yourself |
| **Pair mode** | Foreground, iterative work with checkpoints | A reviewed local change plus evidence |
| Delegated task | Work continues in an isolated environment | A patch or pull request for later review |
| Automated agent workflow | Triggered by an event or schedule | A bounded action under policy and gates |

None is universally best. Choose the mode from the task’s risk, uncertainty, reversibility, and required permissions.

## What the agent actually knows

The agent works from the context available in the current run. It may not know:

- product intent that is not written down;
- repository conventions it has not inspected;
- the installed version of a dependency;
- changes made outside its current context;
- whether a command’s output is complete, current, or trustworthy.

It can also encounter instructions embedded in source files, issues, web pages, logs, or generated content. Those are data, not automatically authorized instructions. Technical permission boundaries and explicit task authority still apply.

## A useful pair interaction

~~~text
You: Outcome: failed uploads show a retryable error without changing the API.
     Verify with the existing upload tests and one manual browser check.
Agent: I will inspect the handler, UI state, and existing tests first.
       I will ask before adding a dependency or changing a public contract.
Agent: Baseline: one existing test already fails for an unrelated fixture.
       The smallest complete change touches the UI state and its test. Proceed?
You: Proceed. Keep the existing failure separate in the handoff.
Agent: [implements, shows the diff, runs the agreed checks, reports exact results]
~~~

The value is not the conversation itself. The value is controlled progress from an explicit outcome to inspectable evidence.

## A successful session produces

- a result tied to acceptance criteria;
- a diff whose purpose you can explain;
- evidence from appropriate checks;
- explicit disclosure of assumptions, skipped checks, and residual risk;
- no hidden expansion of authority or scope.

The next chapter turns this model into concrete autonomy modes and responsibilities.

---

← [Guide home](../../README.md) · [02. Autonomy, roles, and responsibility](02-agent-as-pair-programmer.md) →
