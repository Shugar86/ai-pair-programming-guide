# Contributing

🌐 **English** · [Русский](CONTRIBUTING.ru.md)

Thank you for improving the guide. English is the primary editorial version; every user-facing guide change must include its Russian mirror in the same pull request.

## Before editing

1. Read [QUALITY.md](QUALITY.md).
2. Decide whether the change belongs in durable core guidance or a dated tool adapter.
3. Use primary sources for product behavior, security controls, supported versions, and policies.
4. Do not include real prompts, credentials, production logs, private repository names, or personal data.

## Writing rules

- Describe observable capabilities and boundaries; avoid “the agent thinks,” “knows,” or “lies.”
- Avoid universal process rules. Tie controls to risk, reversibility, permissions, and external impact.
- Do not use file count as a quality metric.
- Treat `AGENTS.md` and similar files as instructions, never as enforcement.
- Mark reconstructed scenarios as reconstructed. Captured sessions require provenance, sanitization, date, tool version, and reproducible evidence.
- Put fast-changing commands, plans, UI details, and product support in dated pages.

## Verification

Use the Node.js version declared in `.nvmrc`, then run:

```bash
npm ci
npm test
```

The check validates local links and anchors, English/Russian page parity, language switches, required verification dates, and a small set of known unsafe or stale recipes.

When a code fixture is added, its tests must run from CI and its documentation must state whether failure is expected before the exercise.
