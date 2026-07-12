# 00. Your first small win

🌐 **English** · [Русский](../00-first-steps.md)

In ten minutes you will change one label on a practice page, see the result in a browser, and understand every changed line. The practice page needs no terminal, package installation, or server.

## Before you begin

Work only in the **examples/first-win** practice folder from this repository. For your first try, do not open a work project, customer data, keys, or a file containing secrets.

If the repository is not on your computer yet, choose **Code → Download ZIP** on GitHub and unpack it. Then choose **File → Open Folder** in your IDE, open `examples/first-win`, and confirm that `index.en.html`, `app.js`, and `styles.css` appear in the file panel.

The page is complete and already works. It makes no network requests; your chosen IDE and agent may still require an internet connection and a signed-in account. This practice folder does not affect your real project, and you can undo the latest edit with your editor's Undo action.

## 1. Look at the page first

1. Open [examples/first-win/index.en.html](../../examples/first-win/index.en.html) directly in a browser. If the link opens as text, find the file in Explorer or Finder and double-click it.
2. Enter your name.
3. Press **Show greeting**.

You will see a greeting with your name. This page does not need a server.

In your IDE, find **index.en.html** in the file panel, but do not change it yet.

## 2. Ask the agent to find the text

Paste this into the empty chat:

~~~text
Find the “Show greeting” button text in index.en.html.
Do not change anything.
Name the line and explain in two sentences what happens after the button is pressed.
~~~

### What you should see

The agent should point to the button in **index.en.html** and explain that the page displays a greeting. Compare its answer with the open file. This is your first useful check: you can match the agent's answer to something you can see yourself.

If the agent immediately proposes edits, reply:

~~~text
Stop. I only want an explanation right now. Do not change files.
~~~

## 3. Make one visible edit

Send this request:

~~~text
In index.en.html, change only the visible button label
from “Show greeting” to “Say hello”.
Do not change styles, JavaScript, or any other text.
After the edit, briefly report what changed.
~~~

If the IDE shows a preview, confirm that only this line changes. If it applies the edit immediately, open the **Changes** or **Source Control** panel. A ZIP without Git may not have that panel; in that case, open `index.en.html` and find the changed button line.

Refresh the page in your browser. The button now says **Say hello**. Enter your name and press it: the greeting still works.

## 4. Read the change

The comparison between the old and new text is called a **diff**. Your IDE may show it with colors; if it does not, compare the line with this example:

~~~text
- <button type="submit">Show greeting</button>
+ <button type="submit">Say hello</button>
~~~

This task should contain one replacement in **index.en.html** because we deliberately chose one specific piece of text. That is not a general software rule: a complete task may legitimately require several files.

If the agent changed anything else, use Undo for its latest edit and repeat the request with “only the button label.”

## What just happened

You did not ask the agent to “make the page better.” You:

1. showed it where to look;
2. asked for an explanation first;
3. named an exact visible result;
4. said what must remain untouched;
5. checked both the page and the edited line.

That is already real work with a coding agent: small, understandable, and under your control.

## If your result looks different

- **The file opens as code instead of a page:** open it in your browser from Explorer or Finder.
- **The IDE offers to install an extension or start a server:** decline; this example needs neither.
- **The agent cannot see the file:** make sure the **examples/first-win** folder is open in the IDE.
- **The old label remains after refresh:** save the file and refresh again.
- **The answer is confusing:** say, “Explain it more simply, with no new edits.”

Your first win is complete: you saw the change, understood it, and checked it with your own eyes.

---

← [Guide home](../../README.md) · [01. What the agent saw and did](01-what-is-pair-programming.md) →
