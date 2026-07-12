# Quality standard: useful to a human

🌐 **English** · [Русский](QUALITY.ru.md)

Version 2.1 uses a ten-point release rubric. Automated checks protect the floor. A human learning experience decides whether the guide deserves “10/10.”

## VibeSpark

- **Reader:** a student or adult opening an IDE with a coding agent for the first time.
- **Pain:** the chat box is empty, they do not know what to ask, and they are afraid of breaking the project.
- **Feeling after the first lesson:** “I made one small working change, understand what happened, and want to try another.”
- **Vibe:** `welcoming` — calm, curious, adult, and never patronizing.

Three observable writing rules:

1. Let the reader do and see something before naming the concept.
2. Teach one skill at a time and introduce no more than two new terms in a beginner lesson.
3. Treat questions, red tests, and stopping as normal parts of the work—not personal failure or a security incident.

## Ten-point rubric

| Category | Weight | Release evidence |
| :-- | --: | :-- |
| Learning experience and clarity | 3.0 | The first useful action appears on the first screen; beginner lessons use scenes, plain verbs, expected results, and a recovery path. |
| Practical journey and examples | 2.0 | A no-install first win works in a browser; the bug-fix fixture reproduces red → green; exercises grow one step at a time. |
| Accuracy and freshness | 1.5 | Volatile pages are dated, current claims cite primary sources, and stale-version checks pass. |
| Proportional safety | 1.25 | A beginner gets a short contextual safety card; deeper permissions, security, and incidents move to the advanced handbook without false guarantees. |
| Progressive disclosure | 1.0 | The learning path and Advanced Handbook are visibly separate; advanced material does not interrupt the first task. |
| English/Russian voice and parity | 0.75 | Mirrors keep the same lesson, warmth, structure, links, and terminology. |
| Maintainability | 0.5 | CI checks links, mirrors, dated pages, immutable action pins, text hygiene, and runnable fixtures. |

## Human VibeCases

Before release, one reader unfamiliar with the repository should be able to:

- point to the first action without studying the guide map;
- finish the first visible edit in about ten minutes without a terminal;
- explain the one-line diff in their own words;
- recover when the screen differs or the agent changes too much;
- find a ready phrase for “I do not understand” without feeling talked down to;
- skip the handbook on day one and find the right advanced route later.

If no new reader is available, editors perform the walkthrough themselves and mark the emotional result as awaiting human review. A readability formula or passing CI cannot substitute for this check.

## Release blockers

- The first page starts with governance, threat models, or a wall of unexplained jargon.
- A beginner action lacks “what you should see” or “what to do if it differs.”
- A reconstructed conversation is presented as a captured real session.
- A dangerous command appears without a narrow warning and a preservation/recovery step.
- A prompt or instruction file is presented as an enforced security boundary.
- A copy-paste action uses a mutable tag or broad default permissions.
- A guide page has a missing language mirror or broken local navigation.

## Maintenance

- Re-run the first lesson after changing the starter, screenshots, paths, or wording.
- Review dated product adapters at least quarterly and after major product changes.
- Keep full governance and security depth in the Handbook; add only the contextual warning a beginner needs at the action point.
- Run `npm test` before every pull request and repeat the Human VibeCases for releases.
