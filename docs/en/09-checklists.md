# 09. Pocket checklist

🌐 **English** · [Русский](../09-checklists.md)

You do not need to turn every edit into a ceremony. For an ordinary training or local task, four short lists are enough.

## Before the first message

- [ ] I can say in one sentence what I want to see at the end.
- [ ] Only the relevant training or project folder is open.
- [ ] The available files contain no passwords, keys, or somebody else's personal data.
- [ ] I know whether I want an explanation only or am ready to allow an edit.

Example goal: “The button should say ‘Say hello’; nothing else on the page changes.”

## Before an edit

- [ ] The agent understood the file and the small result correctly.
- [ ] I named what should not change.
- [ ] If the plan looks too large, I selected only the first understandable step.
- [ ] The agent stays inside the open folder and publishes nothing without my decision.

Useful phrase:

```text
Show me the smallest step. Do not change anything outside this file yet.
```

## After an edit

- [ ] I looked at the whole preview, Changes view, or edited file, not only the agent's answer.
- [ ] I can explain every changed line in plain language.
- [ ] I checked the result where a person sees it: refreshed the page, repeated the bug, or ran the prepared test.
- [ ] There are no accidental new files, packages, formatting changes, or settings.

“Done” in chat is not a check. A visible page, a reproduced scenario, or a green test is a check.

## Before you finish

- [ ] I wrote down what now works.
- [ ] I know how to repeat the check.
- [ ] If I no longer need a training edit, I used Undo or restored the fixture with the command in its README.
- [ ] I recorded the remaining question honestly instead of hiding it behind “probably.”

## When to stop

Stop the agent and allow nothing else when:

- it edits the wrong folder or adds work you did not request;
- a command is unclear, looks destructive, or asks for broad access;
- the task suddenly needs a secret, network, external service, shared database, or production;
- the agent says it checked everything but cannot name the command and result;
- you no longer understand what is happening.

The last point matters. Stopping is a normal engineering action. Keep the edited files open and ask: “What were we trying to do, what has changed, and what is the safest next step?”

## For work beyond a local edit

This checklist covers reading and small reversible changes. If the task touches external services, work data, shared systems, or production, move to the [Advanced Handbook](../../handbook/README.md).

Next: [common mistakes and easy recovery](10-antipatterns.md).
