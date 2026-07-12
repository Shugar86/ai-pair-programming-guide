# Quality standard for this guide

🌐 **English** · [Русский](QUALITY.ru.md)

This repository uses a ten-point release rubric. A release is called “10/10” only when every category has evidence and no release-blocking safety defect remains.

| Category | Weight | Release evidence |
| :-- | --: | :-- |
| Factual accuracy and freshness | 2.0 | Volatile pages carry a verification date; product claims link to primary sources; stale-version checks pass. |
| Safety and permissions | 2.0 | Data and action threat models, least privilege, sandboxing, prompt injection, supply chain, and incident response are covered without presenting instructions as enforcement. |
| Practical verification | 1.5 | Workflows require observable evidence; examples are labeled honestly and reproducible fixtures are tested. |
| Information architecture | 1.5 | Audience routes are explicit; chapters have one purpose; navigation and local links pass automated checks. |
| Durability and tool neutrality | 1.0 | Core guidance is capability-based; volatile tool adapters are isolated and dated. |
| English/Russian parity and clarity | 1.0 | Every guide page has a maintained mirror and language switch; terminology is consistent and non-anthropomorphic. |
| Maintainability | 1.0 | CI checks local links, anchors, bilingual parity, verification dates, and known stale or destructive recipes. |

## Release blockers

- A destructive command presented without a narrow warning and preservation step.
- A claim that a prompt or instruction file enforces a security boundary.
- A secret-handling recommendation that relies only on `.gitignore`, redaction by a vendor, or a separate chat session.
- A copy-paste CI example with broad default permissions or mutable third-party action tags.
- An unlabeled simulated example presented as a captured real session.
- A missing language mirror or broken local navigation path.

## Maintenance cadence

- Review dated tool adapters at least quarterly and after major product changes.
- Review security guidance when agent permissions, network access, or connected tools change.
- Run `npm test` before every pull request.
- Prefer removing a stale claim over guessing a replacement.
