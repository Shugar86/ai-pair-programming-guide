# 07. Annotated sessions: from a bug to infrastructure

🌐 **English** · [Русский](../../07-examples/README.md)

In [chapter 06](../06-prompt-patterns.md), we built a useful request from a goal, context, boundaries, and verification. Here, the same pieces appear in motion: not a perfect first response from an agent, but the whole session, including a clarification, a wrong turn, and recovery.

This is not a comparison of particular IDEs or models. Tool names change faster than the working skill: **understand the task → bound the change → read the diff → obtain a verifiable result**.

## The example ladder

| Step | Session | Skill | Format |
| :-- | :-- | :-- | :-- |
| 1 | [Bug fix with tests](bugfix-with-tests.md) | Observe the bug first and complete a `red → green` cycle | Runnable workshop |
| 2 | [UI feature: success, failure, and empty state](ui-feature-with-errors.md) | Define every outcome, not only the button | Teaching reconstruction |
| 3 | [Behavior-preserving refactor](behavior-preserving-refactor.md) | Record differences before rearranging code | Teaching reconstruction |
| 4 | [CI as a trust boundary](ci-trust-boundary.md) | Verify a real PR without granting excessive access | Teaching reconstruction · advanced |
| 5 | [Docker without secrets in layers](docker-and-secrets.md) | Inspect the whole image, not only the running container | Teaching reconstruction · advanced |

You can repeat the first session inside this repository. The others demonstrate the reasoning on realistic projects; this repository does not contain a ready-made React, CI, or Docker project for them. Whenever a command depends on the stack, the agent should read the project files and name the actual command instead of guessing it.

## How each session works

1. **Context** — what is happening and why it should change.
2. **Where we are working** — which folder, files, and screen are involved.
3. **Small brief** — a request that can start the conversation.
4. **Annotated dialogue** — where the human redirects the agent and why.
5. **Evidence** — something you can inspect rather than take on trust.
6. **Recovery** — how to return to a known state when the session drifts.

Do not copy a whole dialogue as a magic incantation. Notice **why** the next message became necessary at that moment.

## Two honest labels

- **Runnable workshop** means the repository contains the code and commands, and you can reproduce the expected result.
- **Teaching reconstruction** means the dialogue was assembled to explain a practice. Obtain the commands, output, and measurements in your own project; the page is not evidence that they have already run.

After one or two sessions, move to the [exercises](../08-exercises.md). Return to the other examples when you meet a similar task.
