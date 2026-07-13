# Quality standard: a course a person can actually follow

🌐 **English** · [Русский](QUALITY.ru.md)

Automated checks protect the repository from broken links and stale examples. They do not decide whether the course is good. A release deserves 10/10 only when an adult beginner can move from a clean computer to a verified change without filling in missing steps, while an experienced reader can continue into serious engineering practice.

## VibeSpark

- **Reader:** a student or adult who may never have installed an IDE, used a terminal, or opened a repository.
- **Pain:** instructions begin in the middle: “clone the repo,” “open a terminal,” or “run the tests” before explaining where, why, and what success looks like.
- **Feeling after the beginner route:** “I know where I am, why I am doing this step, what I should see, and how to recover if my screen differs.”
- **Vibe:** `calm professional` — direct, patient, adult, and never patronizing.

Three observable writing rules:

1. Every new action says **where to do it**, **why it is needed**, and **what result to expect**.
2. A tool is installed only when the course needs it. Its everyday purpose comes before its name or command.
3. The beginner route teaches decisions and habits; the advanced route adds scale, risk, and control without changing the underlying method.

## The 10/10 release rubric

| Category | Weight | Release evidence |
| :-- | --: | :-- |
| Learning continuity and clarity | 2.5 | No unexplained jump exists between GitHub, a downloaded folder, the IDE workspace, Chat, Terminal, and a running program. Terms are defined at first use. |
| Zero-to-ready setup | 2.0 | Windows, macOS, and Linux readers get official download links, exact installation choices, verification steps, and recovery notes. Git, Node.js, Python, and WSL are introduced only when relevant. |
| Practice and observable evidence | 1.75 | The static first project opens without a runtime; the tested fixture reproduces red → green; later work ends in a readable diff, check result, and Git history. |
| Accuracy and freshness | 1.0 | Product-specific pages are dated, current claims link to primary sources, and volatile facts are not presented as timeless. |
| Beginner-to-advanced progression | 1.0 | One table of contents moves through setup, pairing, everyday development, a real repository, and advanced work. The handbook is a reference layer, not a competing course. |
| Proportional safety | 0.75 | Warnings appear at the action they affect. Local reversible work remains approachable; connected tools, sensitive data, shared systems, and production receive deeper treatment. |
| Bilingual voice and accessibility | 0.5 | English and Russian mirrors preserve meaning, structure, links, adult tone, keyboard access, and readable examples. |
| Maintainability | 0.5 | CI checks navigation, mirrors, dated pages, text hygiene, and runnable workshops; a human walkthrough remains part of release review. |

## The chapter contract

A teaching chapter should make these six facts easy to find:

1. what the reader already needs;
2. what they will be able to do afterward;
3. which application, window, folder, and working directory to use;
4. the action and its purpose;
5. the expected visible output and a recovery path;
6. a checkpoint that proves readiness for the next chapter.

A reference chapter may use a different structure, but must say who it is for and what decision it helps make.

## Human journey tests

Before release, walk through the course as if the machine were new. A reader unfamiliar with the repository should be able to:

- choose and install the recommended IDE/agent route from an official source;
- download the course, find the extracted folder, and open the **repository root** rather than a nested example;
- point to Explorer, Chat, Terminal, the browser, and the local project, and explain why they are different places;
- decide whether they need Git, Node.js, Python, or WSL now, later, or not at all;
- ask for a read-only orientation before permitting a change;
- complete the static first session, then later reproduce and fix a tested failure;
- inspect a diff and recover from a wrong folder, missing command, or over-broad edit;
- create a branch and reviewable commit before entering advanced workflows;
- find advanced guidance without being forced through a security handbook on day one.

If no new reader is available, an editor performs the walkthrough on a clean user profile or disposable environment and records that the emotional result still awaits human review. Passing CI is necessary, not sufficient.

## Release blockers

- The first instruction assumes an IDE, repository, terminal, account, or runtime already exists.
- A command does not state its application and working directory.
- An installation step lacks an official link, verification, or “if you see something else” note.
- Python, WSL, Docker, or another tool is presented as universally required when the course does not use it yet.
- A beginner action lacks an expected result or safe recovery path.
- A reconstructed conversation is presented as a captured real session.
- A destructive command appears without a preservation and recovery step.
- A prompt or instruction file is presented as an enforced security boundary.
- A chapter has a broken route, missing language mirror, or different learning outcome between languages.

## Maintenance

- Re-run the complete setup route after changing downloads, accounts, UI labels, paths, or screenshots.
- Review dated product instructions at least quarterly and after major product changes.
- Preserve durable explanations even when a particular product UI changes.
- Run `npm test` before every pull request and repeat the relevant Human journey tests before release.
