# 02. Your second small win

🌐 **English** · [Русский](../02-agent-as-pair-programmer.md)

In the first lesson, the task was chosen for you. Now you will choose a small improvement, ask the agent to make only that change, and see the result on the page again.

## 1. Choose the text you like better

Open your edited **examples/first-win/index.en.html** page. Choose one option:

1. replace the **Hello!** heading with **Nice to meet you!**;
2. replace the text below the heading with **What's your name? Enter it below.**

There is no “correct” answer here. It is your page, so the choice belongs to you.

## 2. Ask for only your chosen change

If you chose the heading, send:

~~~text
In index.en.html, change only the <h1> heading
from “Hello!” to “Nice to meet you!”.
Do not change other text, styles, or JavaScript.
After the edit, stop and show me which line changed.
~~~

If you chose the text below the heading, send:

~~~text
In index.en.html, change only the text below the heading
from “Enter your name and the page will greet you.”
to “What's your name? Enter it below.”
Do not change the heading, button, styles, or JavaScript.
After the edit, stop and show me which line changed.
~~~

### What you should see

The preview, Changes view, or **index.en.html** itself should show one replacement: your choice has replaced the old text.

If the agent wants to make both changes, reply:

~~~text
No, I only want the option I chose. Leave the other one unchanged.
~~~

## 3. See your second win

Save the file if your IDE did not save it automatically, then refresh the page in your browser.

You should see your chosen text. Now enter a name and press the button: the greeting should still work as before.

Done. This time the guide did not choose the result for you. You decided what you wanted, the agent made a small edit, and you checked it with your own eyes.

## That was pair work

In this guide, **pair work** means a conversation like this:

~~~text
You: I choose the second option. Change only the text below the heading.
Agent: I will change one line in index.en.html.
You: Good. Stop after that change.
Agent: Done. One line changed.
You: I refreshed the page. The new text is visible and the button works.
~~~

This is the guide's name for an approach, not a button or a special IDE mode. Your editor may have modes called **Agent**, **Edit**, **Ask**, or something else. Pair work only requires a way to state a task, see the edit, and respond to it.

## Which decisions stayed with you

In this small task, you decided:

- which option you wanted;
- what must not change along with it;
- when the edit was small enough;
- whether the result looked right on the page.

The agent handled a different part: finding the right line and replacing the text carefully.

You do not need to know HTML to say, “I choose this one,” “only one line,” or “that is not my task; go back.”

## Useful replies in a live conversation

~~~text
I do not like this option. Suggest different wording, but do not edit the file yet.
~~~

~~~text
That is more than I asked for. Keep only the text change.
~~~

~~~text
I do not understand this replacement. Explain the old and new lines.
~~~

~~~text
Stop. Do not change anything else.
~~~

Rejecting, clarifying, and stopping are normal parts of working together. You do not have to accept a suggestion merely because it appeared in chat.

## If your result looks different

- **The page still shows the old text:** save **index.en.html** and refresh the browser again.
- **Several lines changed:** open the preview, Changes view, or file and ask the agent to separate the extras from your chosen replacement.
- **The button stopped working:** undo the latest edit and repeat the request; a text change does not require a JavaScript edit.
- **You dislike both options:** write one short phrase yourself or ask the agent for two more suggestions without file edits.

You now have two complete edits. Next, you will turn that experience into three guideposts that are easy to remember.

---

← [01. What the agent saw and did](01-what-is-pair-programming.md) · [03. Three simple guideposts](03-principles.md) →
