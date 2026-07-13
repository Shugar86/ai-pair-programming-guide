# Contributing

🌐 **English** · [Русский](CONTRIBUTING.ru.md)

Thank you for improving the course. English is the primary editorial version, but every reader-facing change must update the Russian mirror in the same pull request.

## Before writing

1. Read the [quality standard and VibeSpark](QUALITY.md).
2. Open the [course contents](docs/README.md) and identify the exact prerequisite and checkpoint affected by the change.
3. Walk through the neighboring chapter and any runnable example before editing them.
4. Put a learning step in the linear course, reusable detail in a reference page, and deep connected-tool/security/governance controls in the [Handbook](handbook/README.md).

## Teaching rules

- Write for an intelligent adult who lacks this particular experience, not for a child and not for an imaginary engineer who already knows the setup.
- Explain the everyday purpose before introducing a term: “a folder with project files” before “repository,” for example.
- Never begin in the middle. State the application, window, folder, and working directory for a new action.
- Put the official download link, operating-system choice, verification, and recovery beside an installation step.
- Say when a tool is **not** needed. Do not make Git, Python, Node.js, Docker, or WSL universal prerequisites.
- After an action, show representative output or a concrete visual result. Explain harmless differences.
- Teach the decision around a command, not only the command to copy.
- Keep reconstructed dialogues short and label them as teaching examples, not captured sessions.
- Preserve depth: move detail later in the route instead of deleting it merely because it is advanced.

## Accuracy and safety

- Use primary sources for current product behavior, downloads, versions, security controls, and policy claims.
- Add a “verified on” date to volatile setup and product pages; avoid hard-coding a version unless the lesson depends on it.
- Describe observable behavior. Avoid claims that an agent “thinks,” “knows,” or “lies.”
- Treat prompts and repository instructions as communication, not access control.
- Put a narrow warning immediately before a consequential action. Link to the Handbook for a full control model.
- Prefer reversible examples. Never teach destructive recovery as the default.

## Verification

Use Node.js 22 or newer, then run:

```bash
npm ci
npm test
```

Also perform the relevant [Human journey tests](QUALITY.md#human-journey-tests). CI can prove that a link resolves; it cannot prove that a first-time reader understands where to click next.
