# 02. Your first complete pairing session

🌐 **English** · [Русский](../02-agent-as-pair-programmer.md)

The "Project note" page currently has one action: save some text. You will add a second complete behavior: **Clear note**. This is more than a wording change: the interface, behavior, and disabled-button appearance all need to change.

The complete session takes about 20–30 minutes. You do not need a terminal, Git, or additional packages.

## 0. Confirm that the starting page works

Open `examples/first-win/index.en.html` in your browser. Enter `Agree on the release date` and select **Save note**. The page should display:

~~~text
Saved: Agree on the release date
~~~

If it does not, return to [step 7 of chapter 00](00-first-steps.md#step-7-open-the-first-working-page). Add a new feature to a known working starting point.

## 1. You lead: define the behavior

Do not think about HTML or JavaScript lines yet. First describe what a person should see and do.

**Task card**

- Both language pages have a visually secondary button beside Save: **Clear note** / «Очистить заметку».
- Before the first successful save, it is disabled and looks disabled.
- After a successful save, the button is enabled.
- Selecting it clears the input and the "Saved: ..." text, restores the initial message, and disables the button again.
- The existing save behavior continues to work.
- No libraries, server, new files, or unrelated changes.

This card does not tell the agent how to write the code. It says which result counts as complete.

For later small tasks, you may copy the optional [task-card template](../../templates/starter/task-card.md). You do not need to create a separate file now.

## 2. The agent leads the investigation: ask for a plan

Open Chat and paste:

~~~text
We are working with examples/first-win/index.en.html and its Russian mirror index.html.
First, do not change anything or run commands.

Inspect index.en.html, index.html, app.js, and styles.css. Propose a plan of no more than four steps
for the shared "Clear note" / «Очистить заметку» feature:
- the button is disabled before a note is saved;
- it is enabled after a successful save;
- selecting it clears the input and result, restores the initial message,
  and disables the button again;
- the button looks secondary;
- the existing save behavior keeps working.

So the shared `app.js` can find the same button on both pages, use `id="clear-note"` in both HTML files.

Name the files you plan to edit and how I can verify the result in the browser.
~~~

The agent is the navigator now: it explores the terrain and proposes a route. A good plan mentions:

1. a button with `disabled` in `index.en.html`;
2. the matching Russian button in `index.html`;
3. state changes and clearing in the shared `app.js`;
4. secondary/disabled styles in `styles.css` and a manual check of both pages.

What matters is that the agent does not propose a framework, storage, or a redesign of the entire page.

## 3. You lead again: review the plan

Before edits, answer three questions:

1. Does the plan cover all five behavior points?
2. Is it limited to the four existing files?
3. Do you understand what you will click in the browser?

If one answer is "no," do not guess at the terminology. Write:

~~~text
I do not understand how this plan item produces the required behavior.
Explain it in terms of what I will see in the browser. Do not edit files yet.
~~~

Understanding a plan does not mean being able to reproduce its code from memory. You need to see the connection between a plan item and observable behavior.

## 4. The agent leads implementation: allow exactly this edit

In chapter 00 you selected **Ask / Read-only**, so first find the mode control beside Chat and switch to **Agent**, **Edit**, or another mode allowed to edit files. If there is no mode control, the IDE will show a proposed diff and an **Apply / Keep / Accept** action. Allow only the four agreed files; this task does not need a terminal, network access, or a new file.

Then send:

~~~text
The plan looks good. Now implement only the agreed "Clear note" feature
in index.en.html and «Очистить заметку» in index.html. Change shared behavior
in app.js and button appearance in styles.css.

Do not add files, dependencies, or other improvements.
The existing Save note button must keep working as before.
After the edit, stop and list the changed files. Do not run commands.
~~~

Depending on the IDE, the agent either edits the files directly or shows a preview with **Keep / Accept** controls. Do not automatically choose "accept all." Continue to the next step first.

## 5. You lead review: inspect the changes

Open **Changes / Source Control** or the agent's preview. With a downloaded ZIP, normal Source Control may be empty; inspect the preview diff **before** selecting Apply / Keep / Accept. If the agent already edited directly, open each changed file and its **Timeline / Local History** and compare it with the earlier save. If the IDE offers neither preview nor history, use **Edit → Undo** and repeat implementation with review enabled—do not replace independent inspection with the agent's summary.

Review the meaning rather than testing your memory of the syntax:

- `index.en.html` and `index.html` each contain the matching new button, initially marked `disabled`;
- `app.js` enables it after saving, and its handler clears the input and restores the initial message;
- `styles.css` has a secondary appearance and a visible disabled state;
- no other files changed.

If you see a new framework, a redesigned page, or edits to other chapters, stop. Reject the preview or undo the latest edit through **Edit → Undo**, then repeat the request with "edit only these four files."

## 6. You lead verification: walk through the browser scenario

Save the files if the IDE did not, then refresh the page. Walk through the full scenario, not just one click:

1. before entering a note, **Clear note** is visible but cannot be selected;
2. enter `Agree on the release date` and save it — "Saved: ..." appears;
3. the clear button becomes enabled;
4. select it — the input empties, "No note saved yet" returns, and the button becomes disabled;
5. enter and save another note — the original feature still works.

Then open `index.html` and repeat the short path: **Сохранить заметку → Очистить заметку → Сохранить заметку**. Both pages share `app.js`; if the Russian page is broken, the task is not complete.

If a step fails, do not write only "it doesn't work." Give the agent the step number and an observable fact:

~~~text
Steps 1–3 pass. At step 4 the input clears,
but the "Saved: ..." text remains.
First explain the likely cause. Do not change anything yet.
~~~

That gives the agent evidence instead of an invitation to rewrite everything.

## 7. Close the loop

Send the agent the final fact rather than only "thanks":

~~~text
Manual browser verification passed in index.en.html and index.html.
Saving and clearing work on both pages.
Briefly list which files and which behavior we changed.
Do not make any more edits.
~~~

This is not ceremony. It separates the agent's claim from your verification: **the agent made the edit; you confirmed the behavior**.

## How leadership changed

| Stage | Who led | What the other participant did |
| :-- | :-- | :-- |
| Goal and boundaries | You | The agent received a concrete task |
| Investigation and plan | Agent | You checked the plan against behavior |
| Decision to edit | You | The agent waited for agreement |
| Edit | Agent | You watched the boundaries |
| Review and browser verification | You | The agent explained and corrected only from evidence |

This cycle contains the essence of AI pair programming. It is not simply "the human thinks and the machine types"; it is alternating investigation, decision, action, and verification.

## If the session drifts

- **The agent edited before giving a plan:** stop it, undo the edit, and repeat "plan only for now."
- **The plan is full of terminology:** ask for the same plan as three changes that you will see on screen.
- **The agent changed extra things:** do not ask it to "tidy" the whole patch. Reject or undo it, then give a narrower task.
- **The button disappears after clearing:** provide the failed step number and ask for the cause before another edit.
- **You do not understand the code:** select the unclear fragment and ask which task-card item it implements. If it implements none, it is unnecessary.

You have now done more than "ask AI for something." You defined behavior, separated investigation from editing, read the change, and walked through a user scenario. The next chapter turns this experience into a small set of principles.

---

← [01. What pair programming actually is](01-what-is-pair-programming.md) · [03. Principles](03-principles.md) →
