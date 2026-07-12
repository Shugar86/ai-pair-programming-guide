# Contributing

🌐 **English** · [Русский](CONTRIBUTING.ru.md)

Thank you for improving the guide. English is the primary editorial version, but every reader-facing change must update the Russian mirror in the same pull request.

## Before writing

1. Read the [VibeSpark and quality rubric](QUALITY.md).
2. Decide whether the reader is learning a first skill or looking up an advanced decision.
3. Put beginner teaching in the numbered guide and cloud/team/security/governance depth in the [Handbook](handbook/README.md).
4. Walk through the nearby lesson before changing its words or files.

## Beginner teaching rules

- Start with a scene, visible result, or exact phrase—not a definition.
- Use ordinary verbs: open, ask, look, refresh, run, compare.
- Teach one skill and at most two new terms per lesson. Explain the everyday idea before the English label.
- After an action, say what the reader should see and what to do if it differs.
- Include dialogue that a nervous reader can copy: “change nothing,” “explain more simply,” and “show me the smallest step.”
- Never shame confusion. Asking again, seeing a red test, stopping, and asking a person are valid outcomes.
- Keep the first path free of matrices, enterprise policy, and product inventories unless the action truly needs them.

## Accuracy and safety rules

- Use primary sources for current product behavior, versions, security controls, and policy claims.
- Date volatile adapters; keep durable ideas product-neutral.
- Describe observable behavior. Avoid “the agent thinks,” “knows,” or “lies.”
- Treat `AGENTS.md` and prompts as instructions, not access control.
- Mark teaching reconstructions honestly. A captured session needs provenance, sanitization, tool version, date, and reproducible evidence.
- Put a safety warning immediately before the relevant action; link to the Handbook instead of pasting enterprise policy into a beginner lesson.

## Verification

Use the Node.js version in `.nvmrc`, then run:

```bash
npm ci
npm test
```

Also complete the Human VibeCases in [QUALITY.md](QUALITY.md). CI can prove that a link exists; it cannot prove that a new reader wants the next page.
