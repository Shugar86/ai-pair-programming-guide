# 07. Stories: what the work looks like

🌐 **English** · [Русский](../../07-examples/README.md)

You do not need to read every example in order. Pick a story that resembles your task and follow the conversation: where the person narrows the goal, where the agent writes code, and where a check appears.

## Start here

### [A bug you can see and fix](kimi-bugfix.md)

A request without an address becomes a 500 error. First we reproduce it; then we get a clear 400 response and a green test. This is the only example backed by a runnable fixture.

**You will learn:** to see the bug before and the result after instead of trusting the word “fixed.”

### [One small button with two outcomes](cursor-feature.md)

The button copies an email address. But what does a person see when the browser refuses? This story covers the ordinary success path, the failure path, and a useful message.

**You will learn:** to say not only “add a button,” but also what should happen.

## After your first few edits

### [A refactor that preserves behavior](claude-refactor.md)

The code becomes shorter, but old scenarios must still work. Tests are not decoration here: they keep important differences between similar branches from disappearing.

**You will learn:** to record behavior before rearranging code.

## Advanced infrastructure examples

- [GitHub Actions CI](infra-ci.md) — workflow permissions, untrusted pull requests, and pinned action versions.
- [Docker image](infra-docker.md) — build context, layers, and the boundary between building and running.

These two stories assume you can already read a diff and understand basic Git/CI or Docker commands. If that is not you yet, skip them without guilt.

## Which stories are real

- **Reproducible example:** the repository contains code and a command that shows the result.
- **Teaching reconstruction:** the dialogue was written to explain an idea. It is not somebody else's chat transcript or proof that a command already ran.

The labels keep the guide honest without getting in the way of the story. Always adapt a command to your project and inspect the actual result.

Next: choose one [exercise](../08-exercises.md) instead of five more pages of theory.
