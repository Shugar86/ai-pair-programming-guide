# 04. A small complete cycle

🌐 **English** · [Русский](../04-workflow.md)

You already followed the complete path for your second edit; we simply did not name the steps. Now we will calmly unpack what happened. There is no form to complete for its own sake and no exam to pass.

## 1. You clarified the result together

You chose a new heading or new text below it. The desired result fit in an ordinary sentence:

~~~text
I want to see my chosen new text on the page.
The greeting should still work after the edit.
~~~

### What this gave you

The agent knew what should change and what should remain the same. Two sentences were enough for a small task.

If you cannot name the result in another task yet, that is not a failure or a sign that it is “too early to write code.” Start with this ready-made phrase:

~~~text
I cannot describe the result precisely yet.
Help me clarify it: ask one question or suggest two visible options.
Do not change files yet.
~~~

## 2. You looked at the page before the edit

Before the change, the page showed the old text and the button already displayed a greeting.

That simple observation matters: you can now compare “before” and “after.” Looking in the browser was enough for this page. No special command was required.

### What this gave you

If the button had stopped working, you would have known that it worked before the edit. You would not need to guess whether the problem was old or new.

## 3. You agreed on a boundary

The request had a short boundary:

~~~text
Change only my chosen text in index.en.html.
Do not change other text, styles, or JavaScript.
Stop after the edit.
~~~

### What this gave you

The agent did not have to guess whether you also wanted a new color, animation, or code rewrite. You could also understand the expected size of the edit.

A boundary does not always mean “one line.” If a future task genuinely needs code and a check, both can belong in it. For this task, one line really was enough.

## 4. The agent edited, and you read

The agent replaced the text. You opened the preview, Changes view, or file and saw one understandable replacement.

### What this gave you

You could notice an extra edit before refreshing the page. If a line is confusing, you do not need to continue silently. Say:

~~~text
Explain this replacement in plain language.
Show which part belongs to my result.
Do not change anything else.
~~~

## 5. You checked the promise

The check had three understandable actions:

1. refresh the page;
2. see your chosen new text;
3. enter a name and confirm that the button still displays a greeting.

### What this gave you

“Done” now meant a result that you saw yourself, not a message from the agent.

Another task will need a different check: open the relevant screen, reproduce an error, or run a familiar test. Begin with a check whose meaning you understand.

## 6. You finished with an honest summary

Three lines are enough at the end:

~~~text
Changed: replaced my chosen text on the page.
Checked: the new text is visible; the button still displays a greeting.
Not checked: this practice page has no automated tests.
~~~

### What this gave you

If you return tomorrow, you will know what actually happened. “Not checked” does not weaken the work—it keeps a fact from being confused with an assumption.

## What the whole path is called

You followed a simple chain:

**clarify the result → look at “before” → agree on a boundary → edit and read → check → summarize**

This guide calls it a **complete cycle**. The point is not to write six sections every time. The point is to keep both the goal and the check in sight between the first message and the word “done.”

For one line, the cycle can take two minutes. The same steps become more detailed for a large work task.

## A card for your next task

Copy it and fill in only the useful lines:

~~~text
I want to see:
I see this now:
May change:
Do not change:
I will check by:
At the end, tell me what changed, was checked, and was not checked.
~~~

If a line is unclear, do not guess. Say so in ordinary language and clarify it with the agent.

## If the check fails

1. Stop making new edits.
2. Keep the preview, Changes view, or edited file and the page with the problem open.
3. Describe what you expected and what you saw instead.
4. Ask the agent for one small check of a possible cause.
5. After a fix, repeat the same browser actions.

You do not need to fix everything at once. One understandable next step is more useful than five random attempts.

## If the whole cycle feels too large

- For obvious text, shorten it to “replace → inspect changes → refresh the page.”
- For an unclear task, first inspect files together with the agent.
- If you do not know how to check, ask for the simplest manual option.
- If the task affects real money, data, or an external service, stop and involve the project owner.

Chapter 05 is an optional reference about tools and environments, so we skip it for now. Next is a cheat sheet of ready-made human phrases. Do not read it from start to finish; open the section you need when a conversation gets stuck.

---

← [03. Three simple guideposts](03-principles.md) · [06. Chat cheat sheet](06-prompt-patterns.md) →
