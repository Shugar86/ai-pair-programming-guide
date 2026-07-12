# 06. Chat cheat sheet

🌐 **English** · [Русский](../06-prompt-patterns.md)

This is a cheat sheet, not the next lecture. **Do not read it from start to finish.** Choose the situation happening to you now, copy the phrase, and replace the text in square brackets.

For your first sessions, the sections “When you want a small edit,” “When the answer is too complicated,” and “When the agent proposes too much” will usually be enough.

## When you do not know where to start

~~~text
This is my first time in this project.
Do not change anything.
Show no more than three files related to [the result I care about].
Explain the role of each in one plain sentence.
~~~

Expected result: instead of a large edit, you get a small map of the project. Check that the named files exist, then open the first one.

If even the goal is unclear:

~~~text
I do not know the exact task yet.
Ask me one question that will help choose a small, visible result.
Do not change files.
~~~

## When you want a small edit

~~~text
I want to see: [a visible result].
May change: [a file or part of the page].
Do not change: [an important boundary].
I will check by: [a simple action].

Make only this edit, show the changes, and stop.
~~~

Expected result: the agent repeats or completes one understandable task, then stops. An obvious replacement does not need a long separate plan.

## When the answer is too complicated

~~~text
I lost the thread.
Start with three short points and use this file as the example.
Do not add new terms yet.
Do not change files.
~~~

Expected result: a short explanation you can compare with the open file. Asking for simpler language is a normal part of the work.

You can make the question even more specific:

~~~text
Show one line you mean and explain it in ordinary language.
~~~

## When the agent proposes too much

~~~text
Stop. Return to my visible result.
Which suggestions are required for it, and which are “while we're here” improvements?
Do not make new edits yet.
~~~

Expected result: the agent separates needed work from extra ideas. Then choose the smallest complete option:

~~~text
Make only the required change, then stop.
Keep the other ideas in a separate list.
~~~

## When something breaks

~~~text
Stop; do not make new edits yet.
I expected to see: [your expectation].
Instead, I see: [what happened].
Explain this in plain language and suggest one small check of a possible cause.
~~~

Expected result: one understandable way to learn more, not several random fixes at once.

If the answer contains an unfamiliar command, ask:

~~~text
Do not run that command yet.
Explain what it will do and which files it may change.
~~~

## When you want to check an edit

~~~text
Do not change anything else.
Show me:
1. exactly what changed;
2. what you actually checked;
3. what I should still check myself.
~~~

Expected result: facts separated from assumptions. If the agent says “tests passed,” you can ask for the exact command and its result.

For a visible edit, add:

~~~text
Give me a short manual browser check.
~~~

## When it is time to finish

~~~text
Summarize in three lines:
- changed;
- checked;
- not checked.
Do not suggest new improvements in this message.
~~~

Expected result: an honest stopping point for the current task. You can always begin a new idea separately instead of mixing it into an edit you have already checked.

## When you simply need to stop

~~~text
Stop. Do not change or run anything else.
Briefly list the changes already made.
~~~

That sentence is enough. You do not need to justify your refusal, argue, or compose a perfect new request.

If you do not understand the changes, keep the preview, Changes view, or file open and ask the agent to explain one line at a time. In a real work project, you can also involve someone more experienced—that is a normal check, not a failure.

## If a ready-made phrase does not work

- Add an exact file path or an example of what you want to see.
- Ask the agent to ask only one question.
- Return to the last point where the conversation was clear.
- If the agent keeps acting after “stop,” cancel the action in the IDE and inspect the edited files.

> **For later.** Libraries, versions, access, and important work changes are covered in the separate [advanced handbook](../../handbook/README.md). You do not need it for the first practice page.

Choose one phrase you may need today and keep it nearby. That is enough: good work begins with an understandable next step, not a perfect request.

---

← [04. A small complete cycle](04-workflow.md) · [07. Session examples](07-examples/) →
