# Session 2. UI feature: success, failure, and empty state

🌐 **English** · [Русский](../../07-examples/ui-feature-with-errors.md)

**Format:** teaching reconstruction · **Context:** a React/TypeScript project with component tests

## Context

A profile already displays an email address. We need a “Copy email” button. A happy-path implementation works, but lies when the Clipboard API is denied and looks broken when the email is absent.

The skill in this session is to **name the ordinary, empty, and error states before coding—and verify each one**.

## Where we are working

The real frontend repository root is open. The IDE shows the component that renders the email and its test. Exact paths depend on the project; this dialogue calls them `UserEmail.tsx` and `UserEmail.test.tsx`.

Before editing, ask the agent to read `package.json` and name the existing focused-test command. Do not transfer an invented command into your project: `npm test -- UserEmail` is a common example, not a universal standard.

## 1. Define the outcomes before the button

```text
Find the component that already displays the user's email and its tests.
Add a “Copy email” button beside it.

States:
- email exists, before click: the button is available;
- copy succeeds: announce “Copied,” then clear the message;
- the browser rejects or lacks the API: “Could not copy. Select the address manually”;
- email is empty: show “Email not provided” and no copy button.

Do not change global CSS or the shared Button without a specific reason.
Preserve keyboard access and focus. First name the files and focused-test command;
then show the diff.
```

This brief defines interface behavior rather than prescribing an implementation.

## 2. Annotate the conversation

```text
Agent: I will add onClick and immediately change the button text to “Copied.”

You: Report success only after awaiting navigator.clipboard.writeText(email).
     Rejection and a missing clipboard API need a separate error path.

Agent: I will add try/catch and resolve/reject tests.

You: Also test email="". There must be no button in that state.
     Announce success and failure through a live region; do not move focus.

Agent: I need to change the shared Button.

You: Explain why first. If an ordinary button in UserEmail is sufficient,
     keep this change local.
```

The first intervention removes false success. The second restores the forgotten empty state. The third prevents a small feature from becoming an accidental design-system refactor.

## 3. What belongs in the diff

- the local handler awaits `navigator.clipboard.writeText(email)`;
- success appears only after resolve; error appears after reject or a missing API;
- an empty email does not produce a useless button;
- the message uses an appropriate live region (`role="status"` or the project's established pattern);
- tests find the button by role and accessible name, not only by `data-testid`;
- tests cover success, reject, and empty state; the reset timer uses the test runner's timer controls.

The Clipboard API normally requires a secure context. That is another reason to handle its absence instead of assuming it is guaranteed.

## 4. Obtain evidence

Ask the agent to show the command and complete focused-test result, then run it yourself. Follow it with the project's normal frontend test gate.

Check the interface manually with a keyboard:

1. `Tab` reaches the button; `Enter` or `Space` activates it.
2. After success, focus stays in place and the status changes to “Copied.”
3. With rejection simulated, there is no unhandled console error and no false success.
4. Without an email, a clear empty message appears but a useless button does not.

This is a teaching reconstruction: this repository has no React fixture or pre-recorded test output for it.

## If the session drifts

- **“Copied” appears immediately after click.** Ask for the location of `await` and the rejected-Promise test.
- **Only color communicates failure.** Add text that works without color perception.
- **The test passes only through `data-testid`.** Find the control as a person does: by role and accessible name.
- **The timer test is flaky.** Use the current test runner's fake timers instead of waiting two real seconds.
- **The diff spreads into shared styles and components.** Stop new edits, list changed files, and return to the local boundary.

Next: [a behavior-preserving refactor](behavior-preserving-refactor.md).
