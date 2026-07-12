# 01. What the agent saw and did

🌐 **English** · [Русский](../01-what-is-pair-programming.md)

In the first lesson, the agent found some text, changed one line, and you saw the result in a browser. Here we will unpack that experience without exploring the machinery under the hood.

## Ask the agent first

Return to the chat from the first lesson and send:

~~~text
Do not change anything.
Tell me briefly:
1. which files you read;
2. which file you changed;
3. what you did not check yourself.
~~~

### What you should see

A good answer names at least **index.en.html**. If the agent read the button behavior, it may also honestly name **app.js**. What matters is that it does not take credit for the manual browser check that you performed.

If the agent says, “I checked everything,” ask:

~~~text
Which verification actions did you actually perform?
List facts only, without assumptions.
~~~

You now have the three main facts about this kind of work.

## 1. The agent does not see the whole world

A **coding agent** is a helper inside an IDE that can work with files available to it and respond in chat.

It relies on your request, open or discovered files, and earlier messages. Together, this information is its **context**.

If a needed file or decision is missing from the context, the agent may misunderstand the task. That is why it helps to name a specific file and visible result, as you did in the first lesson.

## 2. The agent edits when the IDE allows it

In the first task, the IDE allowed the agent to edit **index.en.html**. In another environment, the edit may first appear as a suggestion for you to accept.

For now, the type of button in the interface matters less than this simple order:

1. ask for a small, understandable edit;
2. inspect the preview, Changes view, or file itself;
3. check the result where a user will see it.

## 3. The agent can be wrong

It may confidently:

- change the wrong text;
- touch an extra line;
- say “done” without opening the page in a browser.

That does not mean you should fear every answer. The agent's words are a claim about the result, not the result itself. In the first lesson, your evidence was one understandable replacement in `index.en.html` and a working button in the browser.

## How you share the work

The agent helps find, explain, and make an edit. You say which result matters, stop extra work, and see whether the result matches your intention.

You do not need to know all the code. Ordinary questions are enough:

~~~text
Show me where this is located.
~~~

~~~text
Why does this particular line need to change?
~~~

~~~text
What can I check with my own eyes?
~~~

## If the answer looks strange

- **The agent cannot see the file:** check that **examples/first-win** is open in the IDE.
- **It names a file that does not exist:** ask for the exact path and find it in the file panel.
- **It starts editing again:** say, “Explanation only; no edits.”
- **The explanation is confusing:** ask for an example using this page.

> **Optional for later.** The [environment guide](05-environments.md) explains how an IDE gives an agent access to files, commands, and the network. Important work projects have their own [advanced handbook](../../handbook/README.md). You can return to those later.

Next, you will make another small edit—and this time you will choose what it should be.

---

← [00. Your first small win](00-first-steps.md) · [02. Your second small win](02-agent-as-pair-programmer.md) →
