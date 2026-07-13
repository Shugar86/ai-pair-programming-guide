# 01. What pair programming actually is

🌐 **English** · [Русский](../01-what-is-pair-programming.md)

Pair programming existed long before AI agents. Two people work on one task at one computer: one keeps the current step in view, while the other watches the whole route. They discuss the solution as it develops, not only during final review.

AI pairing borrows this rhythm, but it is not the same as a pair of humans. To understand the difference, begin with the original practice.

## A scene from a classic pair

Two developers are adding a discount to an invoicing system. One types the formula; the other watches the complete task:

~~~text
Anna: I am calculating total - total * discount.
Max:  Is discount 10 or 0.10 in our system?
Anna: The API sends 10. Right, I need to divide it by 100.
Max:  And let's immediately check 0%, 10%, and 100%.
~~~

They caught the mistake not because the second participant was more senior. He simply had a different viewpoint at that moment. That is the main value of the pair: the task is being watched at two levels at once.

You can find a short definition and the history of the practice in the [Agile Alliance: Pair Programming](https://agilealliance.org/glossary/pair-programming/) glossary.

## Driver and navigator

The classic roles are called **driver** and **navigator**.

| Role | Focus | What they might say |
| :-- | :-- | :-- |
| **Driver** | Types, runs checks, and holds the current step in mind. | "I am adding the empty-value check now." |
| **Navigator** | Watches the goal, edge cases, and next steps; reviews what is being typed. | "Before we continue, what happens to an invoice with no lines?" |

The navigator is not a silent reviewer standing behind the driver. They explain what they notice, and the driver can disagree. A good pair reasons out loud.

## Why roles switch

Roles do not belong permanently to either person. A pair switches after a small completed step or when attention becomes tired. This helps them:

- both understand the code instead of only watching it;
- keep the navigator from becoming a "manager";
- keep the driver from falling into mechanical typing;
- bring two complete perspectives to the solution.

In an AI pair, the keyboard may not literally move from one set of hands to another, but leadership still switches.

## What changes in an AI pair

An agent can act as both navigator and driver:

- as a **navigator**, it reads files, asks questions, suggests a plan, and looks for edge cases;
- as a **driver**, it makes an agreed edit, runs an allowed check, and reports the result.

The human switches too: you set direction, explore the interface yourself, review the agent's plan, and test the result. But there is an important asymmetry: AI does not know your organization, experience the consequences, or take responsibility for a release. The final decision remains with a human.

## Classic pair and AI pair

| | Two people | A person and an AI agent |
| :-- | :-- | :-- |
| Shared goal | Both understand and discuss the task | The goal and context must be given explicitly to the agent |
| Roles | People take turns at the keyboard | The agent alternates between advising and proposing a patch; the person alternates between steering and checking |
| Context | Either person can ask and remember an agreement | The agent sees only the available files, conversation, and instructions |
| Accountability | Both participants are people | The person remains accountable, even if AI wrote the code |
| Strength | Shared understanding, experience, empathy, and different perspectives | Search speed, options, and mechanical work |

An agent does not replace a human pair in every situation. It does create an opportunity to reason in dialogue when another developer is not beside you.

## What pairing is not

- **Not a "do everything" order.** If you send a task and return only for the finished code, you skipped the dialogue.
- **Not a stream of completions.** Accepting ten gray suggestions with Tab can be fast, but it is not yet shared thinking.
- **Not an ordinary chat question.** Asking for an explanation of SQL is useful, but a pairing session is tied to a concrete task and its result.
- **Not a way to remove yourself from the work.** The purpose of pairing is to see the task more clearly, not to remember the solution less clearly.

## Three adult work scenes

### Understand an unfamiliar project

You lead by defining which user path needs to be understood. The agent explores without edits and builds a map of the files. You then follow that map yourself and ask questions.

### Add a feature

You define the visible behavior and boundaries. The agent proposes a plan; you reject unnecessary work. The agent makes an edit; you read the changes and test the scenario as a user.

### Diagnose a failure

You provide observable facts: the steps, the error, and the expected behavior. The agent forms hypotheses and searches for evidence. Together, you choose the cheapest check instead of rewriting code at random.

## What a working pair sounds like

A good AI session is not one perfect prompt. It is a sequence of short conversation loops:

~~~text
You:   The note needs a way to be cleared. First inspect the three files and give me a plan. No edits.
Agent: We need a button in HTML, a handler in app.js, and a small style addition.
You:   Add one condition: the button is disabled until a note has been saved. You can edit now.
Agent: [makes the edit]
You:   I see three changed files. I will now walk through the scenario in the browser.
~~~

Notice how leadership changes: the person sets the goal, the agent investigates, the person refines, the agent types, and the person verifies. In the next chapter, you will complete that entire cycle on the working page.

---

← [00. Setup and first chat](00-first-steps.md) · [02. Your first complete pairing session](02-agent-as-pair-programmer.md) →
