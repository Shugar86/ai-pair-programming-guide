# 07. Reproducible examples

🌐 **English** · [Русский](../../07-examples/README.md)

An example must separate evidence from a teaching scenario. This section uses two labels:

- **Reproducible:** the repository contains a fixture and a command that verifies it.
- **Teaching reconstruction:** the dialogue is condensed and is not a transcript of a real session. Adapt and run its commands; do not treat expected outcomes as captured output.

| Example | Status | Primary skill |
| :-- | :-- | :-- |
| [Missing address returns 500](kimi-bugfix.md) | Reproducible | Red → green and an API contract |
| [Copy email button](cursor-feature.md) | Reconstruction | Accessibility and Clipboard API failure |
| [Validation refactor](claude-refactor.md) | Reconstruction | Characterization tests and behavior preservation |
| [GitHub Actions CI](infra-ci.md) | Reconstruction | Least privilege, untrusted PRs, and branch flow |
| [Docker image](infra-docker.md) | Reconstruction | Build context, layers, and runtime boundaries |

## How to read them

1. Match the acceptance criteria to the final checks.
2. Note where the agent needs approval and where read-only access is enough.
3. Do not copy product names or commands blindly: the principles outlive the UI.

Next: [exercises](../08-exercises.md) and [antipatterns](../10-antipatterns.md).
