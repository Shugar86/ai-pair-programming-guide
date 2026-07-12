# UI feature: a button users can trust

🌐 **English** · [Русский](../../07-examples/cursor-feature.md)

A user clicks “Copy email.” The browser denies clipboard access, but the button still says “Copied.” Polished feedback has become false feedback.

This story teaches one skill: **report success only after the action actually succeeds**.

## What the result should look like

1. A normal “Copy email” button appears next to the email.
2. After a successful copy, the UI announces “Copied” and later clears the message.
3. If the browser rejects or does not support the operation, the UI announces “Could not copy.”
4. The button remains keyboard accessible and focus does not jump.

## Short dialogue

```text
You: Find the component that already renders the email. Add a button beside it.
     First name the focused test you will run. Do not change shared UI or global CSS.

Agent: I will add the button and change its text to “Copied” for two seconds.

You: Only after the copy succeeds. Add a separate failure path and tests for
     resolve and reject. Find the button by role and name, not only data-testid.
```

This is a teaching reconstruction: the repository contains neither a UI fixture nor captured stdout. Use the test commands from the project where you perform the exercise.

## What you will see

- a screen reader receives either the success or failure message;
- with permission granted, the clipboard contains the exact email;
- when permission is denied, there is no false “Copied” state or unhandled console error;
- the focused test and then the full frontend suite exit with code 0.

## If you see something else

- **Success appears immediately after the click.** Ask the agent to await the operation.
- **Failure is communicated only by color.** Add a text message announced to assistive technology.
- **The test passes only through `data-testid`.** Query the button as a user finds it: by role and accessible name.
- **The agent changed global CSS or the shared Button.** Stop the diff; this story needs only the local component and its test.

## Terms after the action

`navigator.clipboard.writeText(...)` returns a **Promise**: it may complete successfully (`resolve`) or fail (`reject`). Clipboard API normally requires a **secure context**. A **live region** lets a screen reader announce a changed message without moving focus.

Next story: [refactoring after the first edits](claude-refactor.md).
