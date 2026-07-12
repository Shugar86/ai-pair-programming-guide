# 03. Three simple guideposts

🌐 **English** · [Русский](../03-principles.md)

You already have everything you need for a good start. Just three questions: what do I want to see, which edit is enough, and how will I know it worked?

## Look at what you already did

Ask the agent to describe your second edit without changing anything:

~~~text
Do not change files.
Describe our latest edit in three short lines:
1. which visible result I chose;
2. which file changed;
3. how I checked the result.
~~~

### What you should see

The answer should mention your chosen text, **index.en.html**, and checking the page in a browser. If the agent adds something you did not do, correct it: a summary is for clarity, not for making the report sound impressive.

Now let us name the three guideposts you already used.

## 1. A visible result

Do not begin with “improve the page.” Begin with what should look or behave differently for you or a user.

Your second edit had a concrete result:

~~~text
I want to see my chosen new heading on the page.
~~~

or:

~~~text
I want to see my chosen new text below the heading.
~~~

That makes it harder for the agent to replace your idea with its own. If you do not know the exact wording yet, ask for help:

~~~text
I want the page to sound friendlier.
Suggest two short text options, but do not change anything yet.
~~~

**Guidepost:** first name something you can see or check.

## 2. A small, complete edit

Replacing one piece of text was enough for your chosen result. A new color palette, animation, or JavaScript rewrite would not complete this task any better.

If the agent starts adding “while we're here” ideas, return to your choice:

~~~text
Keep only the text replacement I chose.
We can record the other improvements separately.
~~~

Small does not mean unfinished. The edit is complete when the new text is visible and the existing greeting still works.

**Guidepost:** do enough for the chosen result, then stop before unrelated improvements.

## 3. A check

After the second edit, you did more than accept the agent's “done.” You saw that:

1. the preview, Changes view, or file contained only your chosen replacement;
2. the new text appeared in the browser;
3. the button still displayed a greeting.

That is a check: comparing a promise with an observable result.

If the agent says everything works, you can reply:

~~~text
What did you check, and what should I still check in the browser?
~~~

**Guidepost:** trust what can be shown and repeated, not a confident sentence.

## Three questions before your next edit

Keep this short note:

~~~text
What do I want to see?
What is the smallest complete edit that will produce it?
How will I check the result?
~~~

The answers do not need to be long. For one label, each answer fits on one line.

## If one question has no answer yet

- **You do not know what you want:** ask for two small, visible options without edits.
- **You do not know what needs to change:** first ask to see the places related to the task.
- **You do not know how to check:** ask before the edit and choose a manual scenario you understand.
- **There are more changes than you understand:** stop and ask to separate them by task.

> **Optional for later.** A task with several parts benefits from the [small complete cycle](04-workflow.md). Unfamiliar libraries, access, and important work projects are covered in the [environment guide](05-environments.md) and [advanced handbook](../../handbook/README.md).

Next, you will walk through the familiar path from start to finish and see that it is not an exam—just a few calm decisions.

---

← [02. Your second small win](02-agent-as-pair-programmer.md) · [04. A small complete cycle](04-workflow.md) →
