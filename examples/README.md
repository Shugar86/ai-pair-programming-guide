# Training projects and case studies

🌐 **English** · [Русский](README.ru.md)

The course uses two kinds of examples:

- a **runnable lab** contains files and a repeatable check you can run yourself;
- a **case study** is an annotated reconstruction used to discuss decisions. It does not pretend that a complete project or captured session is included.

## Runnable labs

| Path | Level | What it teaches | Requirements | Reset |
| :-- | :-- | :-- | :-- | :-- |
| [`first-win/`](first-win/) | First session | Open a static page, map its files, make a visible behavior change, inspect it, and verify in a browser | Browser; no runtime or terminal | Undo the understood final edit in the IDE, or unpack a fresh ZIP |
| [`fixture/`](fixture/) | Beginner developer | Establish a green baseline, restore a known bug, read red tests, make one bounded fix, and return the same tests to green | Node.js 22+ | `npm run workshop:solution` |

Open the **repository root** in the IDE for both labs. Do not open only one example directory: later commands and course links are written from the repository root.

## Annotated case studies

The [course case-study index](../docs/en/07-examples/) contains:

- a tested bug fix;
- a UI feature with success and failure paths;
- a behavior-preserving refactor;
- an advanced CI trust-boundary review;
- an advanced container/secrets review.

Each page labels whether it is runnable or reconstructed and states what evidence would be required in a real project.

Return to the [course contents](../docs/README.md).
