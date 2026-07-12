# 16. When nothing makes sense

🌐 **English** · [Русский](../16-ai-for-beginners.md)

By the end of this page, you will have phrases that help you pause, untangle an answer, and ask for help without feeling that you “should already know.”

Not understanding a term, code, or the next step is normal. Pretending everything is clear and continuing blindly is more dangerous.

> **Need an answer right now?** Stop new edits, open the edited file, and paste the phrase from the next section. If the goal is still unclear, ask a person immediately. The rest of this page is a reference; you do not need to read it all.

## Start with a safe pause

If the conversation has gone too far, send:

~~~text
Stop. Do not change or run anything.
In one sentence, say which task we are solving right now.
Then ask me one question that must be answered before choosing the next step.
~~~

### What you should see

The response should become shorter: one goal and one question. Check the goal in your own words. If it no longer resembles the original, write the correct goal and do not return to code yet.

## Find where you lost the thread

Usually one of four things is unclear:

1. **Task:** what are we trying to achieve?
2. **Word:** what does an unfamiliar term mean?
3. **Code:** why is this line needed?
4. **Result:** what changed, and how do I know it works?

You do not need to explain everything at once. Choose the nearest question and use the matching phrase.

## If the task is unclear

~~~text
Explain from the beginning:
what happens now, what should happen after the task,
and which single observation will show the difference.
No code and no new terms.
~~~

Or:

~~~text
Show me two concrete examples: “before” and “after.”
~~~

## If a word is unclear

~~~text
I do not know what “[term]” means.
Explain it in one sentence, then show one example from this project.
Do not introduce new terms without explaining them.
~~~

If a plain word is enough, ask the agent to use it from then on.

## If the code is unclear

~~~text
Do not change files.
For this function, show:
1. one example input;
2. the result;
3. the three most important lines and why they matter.
~~~

For one line:

~~~text
What breaks if this line is removed?
If nothing breaks, why is it needed?
~~~

The agent's answer is still an explanation, not proof. Compare names with the file and ask for the exact location when something does not match.

## If the answer is too long

~~~text
Start with a short answer in three points.
I will ask for details separately.
~~~

~~~text
Keep only what I need for the next decision.
~~~

Going back and forth with the agent is normal. You do not have to accept the first answer format.

## If you do not know what to ask

~~~text
I do not know which question to ask.
Do not propose the whole solution.
Ask me one simple question at a time until the task is clear.
Do not change files.
~~~

A good first question is about the result for the user, not a technology choice.

## If the agent misunderstood you

Do not repeat the same request more loudly. Show the difference:

~~~text
That is not the result I need.
What I see now: [current behavior].
What I need: [desired behavior].
Not part of the task: [what the agent added unnecessarily].
First repeat the difference in your own words.
~~~

A concrete example is almost always more useful than “do it properly.”

## If you are afraid you already broke something

~~~text
Stop new actions.
Do not undo or fix anything.
Only list the changed files and explain each edit in plain language.
~~~

Open the preview, Changes view, or the edited files themselves and keep them visible. Do not run an unfamiliar command that promises to “restore everything.” If this is not a practice copy, show the changes to a more experienced person before the next action.

If a command requests network access, `sudo`, a secret, or an external service and you do not understand why, do not run it.

## If the agent confidently states a strange fact

~~~text
Show which project file or official documentation supports that claim.
If there is no confirmation, separate the guess from the fact.
Do not install anything.
~~~

A nonexistent function can look very plausible. Checking the source is a normal part of the work.

## When to ask a person

Ask a person as soon as you stop understanding the next step. There is no waiting period; this is an ordinary part of learning and working.

Give them:

~~~text
I wanted:
What I see now:
Exact error:
Changed files:
What I already tried:
What I am afraid of losing or breaking:
~~~

Remove tokens, passwords, customer data, and other secrets. For environment failures, see [troubleshooting and recovery](15-troubleshooting.md); for access questions, see the [Advanced Security & Governance Handbook](../../handbook/README.md).

## If nothing helped

1. Stop the session without new edits.
2. Write the desired result in one line.
3. Preserve the list of changed files and exact error.
4. Start a new chat with only those facts, or ask a person to look with you.
5. Return to the task when you understand the next step again.

You do not need to understand the whole project to make one good change. You only need to understand the current goal, the next edit, and how to check it.

---

← [00. Restart with a small win](00-first-steps.md) · [04. Return to the complete cycle](04-workflow.md) →
