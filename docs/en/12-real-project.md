# 12. From a practice folder to a real project

🌐 **English** · [Русский](../12-real-project.md)

Links and commands last verified: **2026-07-13**.

The practice project was prepared for you. In a real project, first find out **what kind of project it is, where its root is, and what runs it**. Do not install Python, Node.js, Docker, and ten other tools in advance. The project itself should tell you what it needs.

> **Outcome:** open the root of a real project, install only the tools and dependencies it requires, run a baseline check, let the agent map it without edits, and choose one small first task.

## Before you start

You need:

- an editor and AI agent installed through the [starting chapter](00-first-steps.md);
- a project folder: your own, a practice project, or one cloned from GitHub;
- 30–60 unhurried minutes;
- Git—if `git --version` does not work yet, use the installation section in the [Git and GitHub chapter](11-git-github.md) first.

GitHub, WSL, Docker, a VPS, and a paid agent plan are not required for this chapter.

## Which project to open when you do not have one

- **No project of your own:** stay at this course's root—the folder where `docs`, `examples`, and `package.json` are visible together. It is the worked real-project example, with verification commands, Git history after chapter 11, and several distinct directories.
- **You already have a project:** use it only when you have permission to read and change those files. Download or clone it using [chapter 11](11-git-github.md), then open its exact root.

Do not find a random person's project or connect production merely for practice. Every step below works for either this training repository or an authorized project of your own.

## 1. Open the project folder—not just a file

In the editor, choose **File → Open Folder** and select the project folder. Do not open one random file: the agent and integrated terminal might not see the rest of the code.

Open the integrated terminal, usually through **Terminal → New Terminal**. Run the commands below **in that terminal**.

Find your current location:

```powershell
# Windows PowerShell
Get-Location
Get-ChildItem
```

```bash
# macOS, Linux, or WSL
pwd
ls
```

**Expected:** the path ends with the project name, and the listing includes `README.md`, source folders, or configuration files.

**If you see the wrong folder:** close the terminal, choose **Open Folder** again, and create a new terminal. Do not install things “somewhere nearby.”

### Checkpoint

- [ ] The side panel shows all project files.
- [ ] The terminal opened in the same folder.
- [ ] You can identify this folder as the project root.

## 2. Identify what the project uses

Read `README.md` first. Then look for one or more of these clues:

| File at the root | What it usually means | What to do for now |
| :-- | :-- | :-- |
| `package.json` | JavaScript or TypeScript; requires Node.js | read `scripts` and find the lockfile |
| `pyproject.toml` or `requirements.txt` | Python | read the README setup section |
| `go.mod` | Go | check the Go version in the file |
| `Cargo.toml` | Rust | follow the README and Rust toolchain files |
| `pom.xml` or `build.gradle` | Java/Kotlin | find the required JDK version |
| `Dockerfile` or `compose.yaml` | the project can use containers | do not assume Docker is required without instructions |

The agent can help, but only let it read for now:

```text
We are at the project root. Do not change or install anything.
Read the README and configuration files.
Tell me in plain language:
1. what the project is built with;
2. which language version it needs;
3. which file confirms that;
4. which setup and check commands the project author provides.
If the information is missing, say so.
```

**Expected:** a short answer grounded in real files, such as “Node.js is specified in `.nvmrc`; the README says to run `npm ci`.”

**If the agent names a nonexistent file:** stop and check the side panel. That statement is a guess, not a fact.

## 3. Install only the required runtime

A runtime is the program that executes code: Python runs Python files, while Node.js runs JavaScript outside a browser. If the required command already prints a version, you do not need to reinstall it.

Check with:

```bash
node --version
python --version
python3 --version
go version
rustc --version
java --version
```

Only run the command relevant to your project. On Windows, Python is often available as `py --version`.

If the command is not found, use an official installer:

- [Node.js](https://nodejs.org/en/download)—choose LTS unless the project requires another version;
- [Python](https://www.python.org/downloads/);
- [Go](https://go.dev/doc/install);
- [Rust through rustup](https://www.rust-lang.org/tools/install);
- [Eclipse Temurin JDK](https://adoptium.net/installation/).

After installation, **fully close and reopen the editor**, create a new terminal, and check the version again.

> On Windows, start with ordinary Windows-native tools. Not every project needs WSL; that decision is covered in [troubleshooting](14-troubleshooting.md#wsl-is-not-a-second-windows).

## 4. Install project dependencies

Dependencies are libraries the project uses. Take the command from its README and files, not a random agent answer.

### JavaScript / TypeScript

Look for the lockfile next to `package.json`:

| File | Usually used |
| :-- | :-- |
| `package-lock.json` | `npm ci` for an existing project |
| `pnpm-lock.yaml` | the pnpm command in the README |
| `yarn.lock` | the Yarn command in the README |

Do not try three package managers in sequence. Do not delete the lockfile to “fix” setup: it records the agreed library versions.

### Python

An existing project may use uv, Poetry, `requirements.txt`, or something else. Follow its README. If it explicitly uses regular `pip`, first create an isolated virtual environment at the project root:

```powershell
# Windows PowerShell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

```bash
# macOS or Linux
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

If PowerShell blocks script activation or the project uses a different manager, do not change system policy at random—go to [troubleshooting](14-troubleshooting.md).

**Expected:** the command finishes without an error, and the manifest and lockfile do not change unexpectedly.

**If installation fails:** save the first meaningful error. Do not delete project files or run commands with `sudo`; use the decision tree in [chapter 14](14-troubleshooting.md#4-dependencies-will-not-install).

## 5. Understand settings and secrets

The project may need a local database address, a test API key, or other environment variables. Look for README instructions and files such as `.env.example`.

- `.env.example` usually contains setting **names** and safe examples;
- `.env` often contains local values and is usually not published;
- never paste a real password, token, or production key into agent chat or a commit.

If the README tells you to create `.env`, copy the example:

```powershell
# Windows PowerShell, at the project root
Copy-Item .env.example .env
```

```bash
# macOS, Linux, or WSL, at the project root
cp .env.example .env
```

Fill in only values you understand and actually need locally. If there is no example or the value source is unclear, ask the project owner. Do not ask the agent to invent a secret.

## 6. Establish a baseline

Before the first edit, run the check documented by the project. These are examples, not universal recipes:

```bash
npm test
python -m pytest
go test ./...
cargo test
```

Also inspect Git state:

```bash
git status --short
```

**Expected:** tests pass and `git status --short` prints nothing. That is a clean baseline.

If a test already fails before agent work, save the command and error. It is a **baseline problem**, not the result of the future edit. If Git lists files, do not delete them: first find out whether they contain your work.

### Checkpoint

- [ ] The run or test command came from the project, not a guess.
- [ ] Its result was recorded before the first edit.
- [ ] Git state is understood.

## 7. Let the agent create a read-only map

Paste this into agent chat:

```text
We are working at this project's root.
Do not change anything, install anything, or run commands that mutate data yet.

Find:
- where the application starts;
- where tests live;
- which file controls [the area I care about];
- exact run and check commands from project documentation.

Keep the answer short. Name the supporting file for each conclusion.
List uncertainty separately.
```

Check the named paths in the side panel. You do not need to understand the whole project. You only need to confirm that you and the agent are looking at the same folder.

## 8. Choose the first real task

A good first task:

- produces a visible or verifiable result;
- touches one small area;
- does not require production, billing, or real user data;
- can use an existing check.

Good examples: change a button label, clarify an error message, add one test for a known case, or fix a small reproducible bug.

Poor first tasks: “rewrite the architecture,” “update every dependency,” or “deploy it to the server.”

Starting prompt:

```text
Task: [what should change for the user].
Current behavior: [what happens now].
Done when: [one observable check].

First find the relevant files and propose a plan of no more than three steps.
Do not edit until I confirm the plan.
Do not change dependencies or neighboring functions unless required.
```

## Is the project ready for the first edit?

- [ ] The IDE has the project root open, and the terminal is in that root.
- [ ] The project runtime and package manager are known.
- [ ] Required versions are installed and checked by commands.
- [ ] Dependencies were installed using the README process.
- [ ] No secrets entered chat or Git.
- [ ] A baseline check ran and its result is known.
- [ ] The agent explored without editing and grounded conclusions in files.
- [ ] The first task is small and has a clear done signal.

If yes, move into the normal workflow. If not, fix the nearest single item instead of rebuilding your entire environment.

---

← [11. Git and GitHub from zero](11-git-github.md) · [13. An ordinary workday](13-ide-cli-workflow.md) →
