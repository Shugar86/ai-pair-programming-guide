# UI feature: copy an email address

🌐 **English** · [Русский](../../07-examples/cursor-feature.md)

**Status:** teaching reconstruction; code and stdout are not captured in this repository.

## Acceptance criteria

- a button next to the email has a clear accessible name;
- after success, a "Copied" status is announced through a live region and later resets;
- a rejected or unavailable Clipboard API reports failure instead of false success;
- keyboard focus is preserved; tests control fake timers and mock the Clipboard API;
- global styles do not change without a separate decision.

## Agent request

```text
Find the component that owns the email. First show the change map and the narrow test command.
Add Copy email using the criteria above. Do not change shared UI or global CSS.
Show the diff and actual test output.
```

## Review point

If the agent merely calls `navigator.clipboard.writeText(email)` and immediately reports success, return the task: the promise can reject and the API can be unavailable outside a secure context. Test both paths by button role/name, not only `data-testid`.

## Verification

Run the repository's command for the focused test, then the complete frontend suite. Manually test keyboard-only operation and denied clipboard permission. Do not claim tests passed without the command, exit code, and stdout.

Next: [refactoring](claude-refactor.md).
