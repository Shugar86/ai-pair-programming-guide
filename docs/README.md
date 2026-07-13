# Course contents

🌐 **English** · [Русский](README.ru.md)

This table of contents lives inside `docs/`. The course workspace is still the **repository root**—the folder where `README`, `docs`, and `examples` are visible together. The numbered files are chapters of one course, not independent tips.

[Start with chapter 00](en/00-first-steps.md) if anything about installing an IDE, enabling an agent, downloading the repository, opening a folder, Git, Node.js, Python, or WSL is unclear.

## The four layers you move between

```text
GitHub in a browser
        |
        | Download ZIP now; git clone later
        v
course folder on your computer
        |
        | File > Open Folder (open the repository root)
        v
IDE workspace
  |-- Explorer: README.md, docs/, examples/
  |-- Chat: the conversation with the coding agent
  `-- Terminal: commands run from the open folder

examples/first-win/index.en.html
        |
        | open the local file in a browser
        v
running training page
```

The four layers are GitHub, the local folder, the IDE, and the running page. Explorer, Chat, and Terminal are three areas inside the IDE; the terminal is not another copy of the project. Chapter 00 walks through every arrow and tells you what should appear on screen.

## Install only when the course needs it

| Tool | First needed | Why |
| :-- | :-- | :-- |
| Browser | Chapter 00 | Read GitHub and open the static training page |
| VS Code + GitHub Copilot, or Cursor | Chapter 00 | Edit the project and talk to a coding agent |
| GitHub account | Chapter 00 for the recommended Copilot route | Sign in to the agent; later host repositories and pull requests |
| Node.js 22+ | Chapter 04 | Run the tested JavaScript bug-fix workshop |
| Git | Chapter 11 | Record history and work with branches and pull requests |
| Python | Not used by the included labs | Install it only for a Python project |
| WSL | Optional advanced Windows route | Use Linux tooling on Windows when the project or team requires it |

## One route from beginner to advanced

### Part 0. Prepare the workplace

| Chapter | Result | Time |
| :-- | :-- | --: |
| [00. From a clean computer to an open project](en/00-first-steps.md) | Install one IDE and agent, download the course, open the correct root folder, identify Explorer/Chat/Terminal/browser, and pass a read-only check | 45–90 min |

### Part I. Learn to work as a pair

| Chapter | Result | Time |
| :-- | :-- | --: |
| [01. What pair programming is](en/01-what-is-pair-programming.md) | Understand driver/navigator work and how an AI pair differs from a human pair | 20 min |
| [02. Your first paired change](en/02-agent-as-pair-programmer.md) | Discuss, make, inspect, verify, and if needed undo one useful change | 30 min |
| [03. Principles that keep the work clear](en/03-principles.md) | Apply simplicity, bounded scope, deliberate planning, verification, and explicit uncertainty | 30 min |
| [04. A complete tested bug fix](en/04-workflow.md) | Use the terminal, reproduce a bug, make a bounded fix, and return the same tests to green | 35–45 min |

### Part II. Build everyday skill

| Chapter | Result | Time |
| :-- | :-- | --: |
| [05. Choose an interface and mode](en/05-environments.md) | Distinguish inline help, chat, foreground agents, CLI, and later background work | 25 min |
| [06. Task briefs and conversation patterns](en/06-prompt-patterns.md) | Turn a vague request into a useful working conversation without searching for a perfect prompt | 30 min |
| [07. Annotated sessions](en/07-examples/) | See bug fixing, UI work, refactoring, CI, and containers at increasing levels | 45–90 min |
| [08. Practice ladder](en/08-exercises.md) | Complete levels 1–3 now; return to Git, real-project, and advanced levels after their prerequisite chapters | per level |
| [09. Checklists](en/09-checklists.md) | Use a pocket list first and deeper lists only when the task grows | reference |
| [10. Antipatterns and recovery](en/10-antipatterns.md) | Detect scope drift, invented facts, false verification, lost context, and unsafe recovery | 30 min |

### Part III. Move into a real repository

| Chapter | Result | Time |
| :-- | :-- | --: |
| [11. Git and GitHub from the beginning](en/11-git-github.md) | Install Git, then learn status, diff, stage, commit, history, branches, remotes, pull requests, and conflicts in order | 60–90 min |
| [12. Prepare a real project](en/12-real-project.md) | Find the project's own setup, install only its required toolchain, establish a baseline, map the code read-only, and choose a first task | 45–90 min |
| [13. A working day in the IDE and CLI](en/13-ide-cli-workflow.md) | Know where to perform each step and when to switch interfaces | 40 min |
| [14. Troubleshooting and safe recovery](en/14-troubleshooting.md) | Diagnose missing commands, wrong folders, package failures, WSL/SSH issues, and bad edits without destructive shortcuts | reference |

[Help when you lose the thread](en/help-when-stuck.md) is always available; it is not a prerequisite or a final exam.

### Part IV. Work confidently on larger systems

| Chapter | Result | Time |
| :-- | :-- | --: |
| [15. Advanced scenarios](en/15-advanced-scenarios.md) | Plan legacy, cross-module, cross-repository, multi-session, and multi-agent changes | 60–90 min |
| [16. Senior and lead playbook](en/16-senior-playbook.md) | Review systems, preserve context, separate roles, and know when not to use an agent | 60 min |
| [17. Data, access, and connected tools](en/17-security-and-policy.md) | Make practical choices about secrets, external content, dependencies, tools, shared systems, and production | 40 min |
| [18. Team adoption, metrics, and retrospectives](en/18-metrics-and-retro.md) | Run a pilot and assess outcomes without ranking people by prompts or generated lines | 40 min |
| [19. Current landscape and next steps](en/19-future.md) | Place background agents, skills, MCP, worktrees, and orchestration in one mental model | 30 min |

Advanced chapters link to the [Security & Governance Handbook](../handbook/README.md) for detailed operational controls. The handbook is a reference layer, not a parallel beginner course.

## Course checkpoints

Do not advance because a page ended. Advance when you can demonstrate the checkpoint:

1. **Workplace ready:** point to GitHub, the local root folder, Explorer, Chat, Terminal, and the running page.
2. **Pairing ready:** state a result, negotiate scope, inspect the change, and check behavior.
3. **Development ready:** reproduce a failure, make a bounded fix, and explain the evidence.
4. **Repository ready:** create a branch and a reviewable commit or pull request without losing existing work.
5. **Advanced ready:** design delegation, verification, recovery, and access boundaries for a consequential task.

## How practical chapters are written

A practical teaching chapter states:

- what you should already know;
- what you will be able to do;
- exactly where to work and what to open;
- what action to take and what output to expect;
- how to recover if your result differs;
- the checkpoint for moving on.

Return to the [repository home](../README.md).
