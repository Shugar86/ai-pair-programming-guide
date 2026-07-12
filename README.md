# AI Pair Programming — build with an agent

🌐 **English** · [Русский](README.ru.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)
[![Guide version: 2.1](https://img.shields.io/badge/guide-v2.1-0a7cff.svg)](QUALITY.md)

You opened an IDE, found an AI chat, and now the empty input box is staring back at you. What should you type? Can the agent break the project? How will you know whether its answer is good?

That uncertainty is normal. You do not need to study prompt engineering before you begin.

> In the first lesson, you will make one tiny visible change, refresh a page, and see exactly what the agent changed. The training page needs no install, terminal, or server.

An agent is an AI helper inside an editor or terminal. It can explain code, find files, suggest edits, and—when allowed—change files or run commands. You still choose what you are building and what belongs in the project.

## Your first 10 minutes

Use the training page in [`examples/first-win`](examples/first-win/). It is intentionally small and contains no secrets or code from your work project.

If you are reading this on GitHub and do not have the folder on your computer yet, choose **Code → Download ZIP** and unpack it. You do not need Git for the first lesson.

1. Find [`examples/first-win/index.en.html`](examples/first-win/index.en.html) in the downloaded folder and open it in a browser. Enter your name and press **Show greeting**.
2. In your IDE, choose **File → Open Folder** and open `examples/first-win` itself. You should see `index.en.html`, `app.js`, and `styles.css` in the file panel.
3. Ask without changing anything:

   ```text
   Find the text "Show greeting". Tell me which file contains it.
   Do not change anything yet.
   ```

4. When the answer matches the file, ask for one edit:

   ```text
   Change only the button label "Show greeting" to "Say hello".
   Do not change styles or behavior. Show me what changed.
   ```

5. Refresh the browser. The button now says **Say hello**. Inspect the agent's edit preview or the Changes view. If you downloaded a ZIP and there is no Changes view, open `index.en.html`: only the line containing the button should have changed.

You have just completed the smallest useful agent loop: explain → change → look → check. If it worked, continue to [lesson 01](docs/en/01-what-is-pair-programming.md). If you want the same steps at a slower pace or your screen looks different, open the [detailed lesson 00](docs/en/00-first-steps.md).

## Two ways through this repository

### Learn by doing

This is the main guide. It starts with visible results and introduces terms only after you have used them.

If you skipped the quick start above, [begin with lesson 00](docs/en/00-first-steps.md). If you completed it, go straight to [what the agent saw and did](docs/en/01-what-is-pair-programming.md) → make a [second visible change as a pair](docs/en/02-agent-as-pair-programmer.md) → remember [three simple guides](docs/en/03-principles.md) → follow the [full everyday loop](docs/en/04-workflow.md).

### Use the advanced handbook when you need it

Anything involving external services, work data, shared systems, or production belongs in the separate [Advanced Security & Governance Handbook](handbook/README.md). Team rollout and measurement live there too.

You do not need the handbook for the first training task. Open it before you give an agent access to real company data, external tools, shared systems, or production.

## How working together sounds

An agent often proposes more than the task needs. You are allowed to make it smaller:

```text
You: Add search by project name.
Agent: We could add full-text search, tag indexing, and autocomplete.
You: Not yet. Filter the list already loaded on the page. No new service.
Agent: Got it. I will change only the local filter.
```

And you never have to pretend you understood an answer:

```text
You: I do not understand why this function needs to change.
Agent: [gives a long architecture explanation]
You: Explain it using two concrete inputs and outputs. Do not edit code.
```

Going back and forth is not failure. It is the work.

## Four calm safety rules

For the first lessons, this is enough:

1. Practice in this training repository, not in a work project containing secrets or customer data.
2. Read a command before allowing the agent to run it. If you do not understand it, ask what it changes.
3. After every small step, inspect the edit preview, Changes view, or the file itself. Keep only the edit you asked for.
4. Stop if the agent unexpectedly asks to reach outside the training folder or wants to send, publish, or run something in an external system.

The deeper reasons and team controls are in the [handbook](handbook/README.md). These four rules are enough for the first lesson.

## Guide map

### Learn one skill at a time

- [00. Your first small win](docs/en/00-first-steps.md)
- [01. What the agent saw and did](docs/en/01-what-is-pair-programming.md)
- [02. Your second small win](docs/en/02-agent-as-pair-programmer.md)
- [03. Three simple guides](docs/en/03-principles.md)
- [04. A small complete cycle](docs/en/04-workflow.md)
- [06. Chat cheat sheet](docs/en/06-prompt-patterns.md)

### Practice

- [07. Short worked examples](docs/en/07-examples/)
- [08. Exercises with a visible result](docs/en/08-exercises.md)
- [09. A pocket checklist](docs/en/09-checklists.md)
- [10. Common mistakes and easy recoveries](docs/en/10-antipatterns.md)

### When you are ready for your own project

- [12. Prepare the project for a first write session](docs/en/12-setup.md)
- [13. Preserve and review edits with Git](docs/en/13-git-github.md)
- [14. Connect the IDE and terminal](docs/en/14-ide-cli-workflow.md)

### When you feel lost

- [16. What to say when nothing makes sense](docs/en/16-ai-for-beginners.md)
- [15. Troubleshooting](docs/en/15-troubleshooting.md)
- [Current tools and work modes](docs/en/05-environments.md)

## Quality means a human wants the next page

The project still checks links, language mirrors, dated product claims, and runnable examples. But those checks are the floor, not the goal. The [quality rubric](QUALITY.md) now starts with learning, clarity, emotional safety, and a visible first success.

Run the technical checks with `npm test`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Preserve the welcoming teaching voice, put an example before an abstraction, and update English and Russian together.

## License

[MIT](LICENSE) — copy it, adapt it, teach with it, and use it at work.
