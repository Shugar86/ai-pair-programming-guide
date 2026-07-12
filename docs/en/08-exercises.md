# 08. Exercises with a visible result

🌐 **English** · [Русский](../08-exercises.md)

You do not need to prove that you are “using AI correctly.” Pick one exercise, get one small result, and stop. The next one can wait until tomorrow.

## 1. Ask it to find, not change — 5 minutes

**Open:** [`examples/first-win`](../../examples/first-win/README.md).

**Tell the agent:**

```text
Find where the page defines the name field and button, how they look,
and what happens after the button is pressed. Name the relevant files.
Change nothing. Use no more than five bullets.
```

**What you should see:** the agent points to HTML, CSS, and JavaScript, while the files remain unchanged.

**Success:** you can say in your own words where the button text lives and where the greeting happens.

**If the answer is too difficult:** say, “Explain it to someone seeing these three files for the first time.”

## 2. Make one visible edit — 10 minutes

Follow [lesson 00](00-first-steps.md): change only the button label and refresh the page.

**Success:** the browser shows the new text, and the preview, Changes view, or `index.en.html` shows only one replacement. If the agent also changes a color, spacing, or JavaScript, first identify the extra edits and then undo them one at a time.

**What you are practicing:** not typing speed, but the connection between your request, the edit, and what a person sees.

## 3. Keep a task small — 10 minutes

Start with an intentionally vague request:

```text
Do not change files yet. Suggest three ways to make this card feel more modern.
Describe each option in one sentence.
```

Look at the options and choose one thing only: perhaps the wording, button color, or card width. Then say:

```text
For now, change only the button color. Suggest two calm options,
but do not edit code until I choose one.
```

Choose one option and finish the exercise:

```text
I choose the first option. Change only the button color in styles.css.
Do not change other colors, sizes, or text. Show the changed line and stop.
```

Refresh the page and press the button again.

**Success:** the button color changed, the greeting still works, and the edit did not become a redesign of the whole page.

## 4. Fix one real small bug — 25–40 minutes

This is the next level: it needs Node.js and the integrated terminal. Skip it for now if you have never used a terminal.

Open [`examples/fixture`](../../examples/fixture/README.md), then run the commands in its README. `npm run workshop:reset` deliberately restores the bug; red tests at that point are expected, not your mistake.

Tell the agent:

```text
First run the tests and explain one reason for the failure in plain language.
Then fix only work/create-order.js. Add no dependencies.
Done means all tests are green. Show how work/create-order.js now differs
from before/create-order.js, and name the exact check command.
```

**Success:** you saw a failing scenario before the edit and three green tests after it. The final `work/create-order.js` differs from the buggy version only by the needed check. Git may show an empty diff here; that is normal because the repository stores the finished solution.

## 5. Introduce the agent to your project — read-only, 15 minutes

Do this after the training examples and only in a separate learning copy or project that your chosen tool is allowed to see. Do not delete or move unfamiliar files just to complete this exercise.

1. Choose an already prepared copy/folder with no passwords, keys, or customer data. If you are unsure, ask the project owner.
2. Ask the agent to change nothing and find the README, run command, and tests.
3. Compare every named command with the project files.
4. Choose one small future task, but do not start it in this session.

**Stop:** if the work needs network access, an external tool, a shared database, CI, company data, or production, open the [Advanced Handbook](../../handbook/README.md) first.

When you are ready for the first edit in your own project, start with [project preparation](12-setup.md), then read [safe Git workflow](13-git-github.md) and [using the IDE with the terminal](14-ide-cli-workflow.md).

## If you are teaching a group

Give everyone the same training folder and 20 minutes for exercises 1–2. Compare not speed or prompt count, but three things: what was requested, what changed, and how it was checked.

Next: keep the [pocket checklist](09-checklists.md) nearby.
