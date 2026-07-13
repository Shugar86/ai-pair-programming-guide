# When you are stuck: the first conversation and a help page

🌐 **English** · [Русский](../help-when-stuck.md)

You can open this page at any point in the course. It requires no terminal or Git knowledge.

> **Outcome:** start a conversation, return the agent to the task, shorten an overloaded answer, verify a questionable claim, and hand a problem to a person without losing context.

## Where to write and where to run commands

- Paste the text templates from this chapter into **agent chat inside the IDE with your project open**.
- Run a command in the **integrated terminal at the project root** only when you understand its purpose or the project explicitly documents it.
- If the agent asks you to open a site, install software, provide a secret, or grant administrator rights, that is a separate action—not “just another chat message.”

## If you need an answer right now

Paste:

```text
Stop. Do not change or run anything.
In one sentence, tell me which task we are solving right now.
Then ask one question that must be answered before choosing the next step.
```

**Expected:** one goal and one question. If the goal does not resemble yours, state the correct goal in your own words and do not return to code yet.

**If the agent keeps changing things:** stop execution in the interface, open Changes, and ask a person to inspect the current state.

## A useful prompt formula: task → context → response

The agent does not need a perfect technical specification. It needs three anchors:

1. **Task:** what should change for a person or system.
2. **Context:** where it happens and what is already known.
3. **Response:** what to do now—explain, find files, propose a plan, or implement and verify.

Too vague:

```text
Add authentication.
```

A workable start:

```text
Task: a user should sign in with email.
Context: this is a practice Django project; the form exists,
but I do not know which files participate.
Do not change anything yet. Find the sign-in files,
explain the current request path in plain language,
and propose one small first step.
```

If you do not know the stack, filename, or correct solution, do not invent it. Say that directly.

## The first conversation in an unfamiliar project

Open the project root in the IDE and start with reading:

```text
I have opened this project for the first time and do not know its structure yet.
Do not change or install anything, and do not run mutating commands.

Read the README and primary configuration files.
Answer in five points:
1. what the project does;
2. what it is built with;
3. how project documentation says to run and check it;
4. which three folders matter first;
5. what you could not confirm.

Name the source file for each fact. Explain terms when you first use them.
```

Check the named files in Explorer. The agent helps you orient yourself, but the project remains the source of truth.

### Checkpoint

You can say in your own words what the project does, where its root is, and which single command checks it. If not, ask one clarifying question instead of requesting a complete course on the entire stack.

## If you cannot tell what is unclear

Usually one of four things was lost:

1. **Goal:** what result do you want?
2. **Term:** what does a new word mean?
3. **Code:** why does this area exist?
4. **Check:** how will you know the change works?

Choose the closest template.

### The goal is unclear

```text
Explain from the beginning without code:
what happens now, what should happen after the task,
and which one observation will show the difference.
Show one “before → after” example.
```

### A term is unclear

```text
I do not know what “[term]” means.
Explain it in one ordinary sentence,
then show one example from this project.
Define new terms when you introduce them.
```

### The code is unclear

```text
Do not change files.
For this function, show:
1. one example input;
2. the result;
3. the three most important lines and their roles;
4. what breaks if the function is removed.
```

### The check is unclear

```text
What should I observe if the solution works?
Give me one automated check and one manual check
using existing project commands. Do not change anything.
```

## If the answer is overloaded

You control the format:

```text
Stop after three points.
Keep only what I need for the next decision.
Start by telling me what to open or check right now.
```

Or ask for one step at a time:

```text
Let us take one action at a time.
Tell me exactly where to do it, what should happen,
and what to do if the result is different. Then wait for my answer.
```

A useful beginner instruction always has **place → action → expected result → recovery**. You can require this format from the agent.

## If the agent misunderstood the task

Do not repeat the same sentence more loudly. Show the difference:

```text
That is not the result I need.
What I see now: [current behavior].
What I need: [desired behavior].
Not part of the task: [unnecessary change].

First restate the difference in your own words.
Then propose the smallest correction. Do not edit yet.
```

A screenshot, input example, or exact error is usually more useful than the word “correctly.”

## If the agent confidently states something strange

An agent can invent a file, function, version, or successful test. A confident tone proves nothing.

```text
Show which project file or official documentation supports that statement.
If there is no support, separate the fact from the assumption.
Do not install packages or change code.
```

Check:

- whether the named path exists;
- whether the method exists in official documentation for the relevant version;
- which test command ran, from which folder, and with what exit code;
- whether verification happened after the last edit.

## If you are afraid you already broke something

```text
Stop all new actions. Do not undo or fix anything.
Only list the changed files and explain every edit in plain language.
Separately identify new files and commands that already ran.
```

Open the Changes panel. Do not accept a command that promises to “restore everything” until you understand which work it will delete. For Git recovery, use the [safe troubleshooting tree](14-troubleshooting.md#when-a-bad-edit-already-happened).

## Useful starting prompts

### Understand a file

```text
Explain this file's role in the project.
Start with one sentence, then show the data path using one example.
Do not change anything.
```

### Find a small bug

```text
Exact reproduction steps: [steps].
Expected: [result]. Actual: [result or error].
First find the likely area and an existing test.
Do not fix it until you show the plan and supporting files.
```

### Make a small UI edit

```text
On [which screen], replace [current] with [desired].
Do not change styles or neighboring behavior.
After editing, show the diff and explain how to check it in the browser.
```

### Diagnose an error

```text
Command: [exact command].
Folder: [pwd/Get-Location output].
Error: [text without secrets].
Immediately before it, I: [action].

Do not change anything yet. Separate facts from hypotheses
and propose one check for the most likely cause.
```

### Prepare the outcome

```text
Using the actual diff and command results, write a short outcome:
what changed, why, how it was checked, and what was not checked.
Do not claim checks for which there is no output.
```

## After setup: a practical 90-minute route

This timer begins **after the chapter 00 readiness check**. If setup takes a separate evening, that is a normal outcome: preparing the environment is real development work.

| Time | Where | Action | Checkpoint |
| :-- | :-- | :-- | :-- |
| 0–15 min | IDE | reopen the ready practice or personal folder | Explorer, Chat, and Terminal are visible; the agent responds |
| 15–30 min | chat | request a read-only project map | every named file exists |
| 30–45 min | IDE/browser | choose a visible “before → after” change | done is one written sentence |
| 45–65 min | attended session | agree on a plan and make one edit | the preview or actual file list matches the task boundaries |
| 65–80 min | terminal/browser | run an existing check and the scenario by hand | there is a real result, not just an agent promise |
| 80–90 min | session note | record the result and unchecked work; after chapter 11, you may save a commit instead | the outcome makes sense without chat history |

Git is not required for this route. After [chapter 11](11-git-github.md), repeat the final task on a dedicated branch and finish it with a commit.

## Hand the problem to a person

You may copy the optional [short session-note template](../../templates/starter/session-note.md) or fill the same fields directly in a message:

```text
I wanted:
What I see now:
The project is open at:
Exact command and error:
Changed files:
What I already checked:
What the agent assumes but has not confirmed:
What I am afraid to lose or break:
```

Remove tokens, passwords, user data, and private addresses. Asking for help immediately—rather than after an hour of random edits—is a normal engineering skill.

## Final anchor

You do not need to understand the whole project to make the next minute productive. It is enough to know:

- which one task you are solving;
- where the agent plans to change code;
- what you should observe after the change;
- how to preserve the current state and stop.
