# 11. Git and GitHub from zero: history, safety, and collaboration

🌐 **English** · [Русский](../11-git-github.md)

Links and commands last verified: **2026-07-13**.

Git is not required merely because “real programmers use it.” It shows what you or the agent changed, saves good states, and makes experiments recoverable. GitHub comes later, when you want an online copy and collaboration with other people.

> **Outcome:** install Git, create or clone a repository, read changes, make commits, work in a branch, and send that branch to a pull request.

## Before you start

You need a project folder and a terminal. To use GitHub, you also need a [free account](https://github.com/signup).

Run every command **in a terminal at the project root**, except cloning: run `clone` from the parent folder where you want the project folder to appear.

## Three terms people often mix up

- **Git** is a program on your computer. It stores change history locally.
- A **repository** is a project folder together with its Git history.
- **GitHub** is a web service for a remote repository copy, change discussions, and automated checks.

Git works without GitHub and without the internet. GitHub does not replace Git.

## 1. Install Git

Use the official page for your operating system:

- **Windows:** [Git for Windows](https://git-scm.com/download/win); normal installer defaults work for most beginners;
- **macOS:** [Git for macOS](https://git-scm.com/download/mac); accepting the system offer to install Command Line Tools is also valid;
- **Linux:** [Git for Linux/Unix](https://git-scm.com/download/linux); choose your distribution and run its package-manager command.

Close and reopen the editor. In a new terminal, check:

```bash
git --version
```

**Expected:** a line such as `git version 2.x.x`. Your exact number may differ.

**If the command is not found:** confirm the terminal was opened after installation. On Windows, restart the editor and, if necessary, the computer; then use [troubleshooting](14-troubleshooting.md#3-the-git-node-or-python-command-is-not-found).

Set the name and email for future commits once:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

This is a history signature, not a password. For public GitHub activity, you can use a [noreply email address](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address).

## 2. Identify the state: existing Git, `init`, or `clone`

In the terminal for the folder you want to work with, run:

```bash
git status
```

- If Git shows a branch and file state, the repository already exists. **Do not run `git init`**; continue to the checkpoint below.
- If you see `not a git repository`, this is still an ordinary folder. Choose scenario A if you want this exact folder to become a repository.
- If the project is not on your computer yet but is on GitHub, do not create an empty folder manually; choose scenario B.

If you arrived from chapter 00 with the downloaded ZIP and have no other project, use its root for practice with **scenario A**. A ZIP has no Git history.

### Scenario A: an ordinary folder with no `.git`

Open that folder in the IDE, then use its terminal:

```bash
git init
git branch -M main
git status
```

`git init` creates a hidden `.git` folder. It does not change your source files.

Before the first commit, confirm that `.gitignore` excludes `.env`, keys, logs, and generated directories. Then create the baseline:

```bash
git add .
git status
git diff --staged
```

Here, `git add .` is used once for an intentional initial snapshot. Before committing, review every path in `git status`. If `.env` was staged accidentally, remove it from the first snapshot without deleting it from disk: `git rm --cached -- .env`, then add `.env` to `.gitignore`. If you see another secret or do not understand whether a file should be published, stop and ask a person.

Only after that review, create the baseline commit:

```bash
git commit -m "chore: save initial project state"
```

**Expected:** Git shows the `main` branch, the baseline commit exists, and the working tree is clean.

### Scenario B: the project is on GitHub but not downloaded yet

Open the GitHub repository, click **Code**, select **HTTPS**, and copy the URL. `clone` creates the project folder itself. First prepare a parent `projects` folder under your home directory.

In Windows PowerShell:

```powershell
Set-Location ~
New-Item -ItemType Directory -Force projects
Set-Location projects
git clone COPIED_HTTPS_URL project
Set-Location project
git status
```

On macOS, Linux, or WSL:

```bash
cd ~
mkdir -p projects
cd projects
git clone COPIED_HTTPS_URL project
cd project
git status
```

Replace `COPIED_HTTPS_URL` completely with the address from GitHub **Code → HTTPS**. The word `project` becomes the new local folder name. Official guide: [cloning a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository).

**Expected:** a new folder appears and `git status` reports a clean working tree.

**If the terminal says the folder does not exist:** list the current folder (`Get-ChildItem` in PowerShell or `ls` on macOS/Linux) and use the exact name.

### Checkpoint

At the project root, run:

```bash
git rev-parse --show-toplevel
git status
```

The first command should print the current project folder. If it prints a parent folder containing several projects, stop: Git was initialized in the wrong place, and it is best to ask a person for help before making commits.

## 3. Perform the local cycle yourself

For reproducible practice, create a new `learning-note.md` file at the project root through Explorer and paste:

```markdown
# Git learning note

I created this file locally and will save it in its own first commit.
```

### Inspect state and the difference

```bash
git status
git diff
```

- `status` answers “which files changed?”
- `diff` answers “which lines changed?”

Lines beginning with `-` were removed; lines with `+` were added. Press `q` to leave a long viewer in most terminals. A new untracked file first appears in `status` and enters the diff after the next `git add`.

### Stage one specific file

```bash
git add learning-note.md
git diff --staged
```

The staging area contains the next commit. At first, add specific files instead of using `git add .`; that reduces the chance of including `.env`, logs, or someone else's work.

### Create a commit

```bash
git commit -m "docs: add Git learning note"
git log --oneline -5
```

A commit is a saved history point. It stays only on your computer until you push it.

### Checkpoint

```bash
git status
```

**Expected:** `nothing to commit, working tree clean`. Your new commit appears in `git log --oneline -5`.

## 4. Correct mistakes without destroying work

Always run `git status` and `git diff` first. Then choose the narrow action.

### You staged a file too early

```bash
git restore --staged learning-note.md
```

The file remains changed but leaves the next commit.

### You want to discard one file's edit

```bash
git diff -- learning-note.md
git restore learning-note.md
```

The second command irreversibly removes this file's **uncommitted** edits. Only run it after reading the diff and when you are certain the entire current edit is unwanted.

### A bad commit was already shared

```bash
git revert <commit-id>
```

`revert` creates a new commit that undoes the old one while keeping history understandable.

> This course does not use a hard reset of the whole working folder as a repair tool. It can easily destroy uncommitted work. If the state is mixed or unclear, copy the project folder somewhere safe and ask a person for help.

## 5. Work in a separate branch

A branch is a separate line of work. It lets you prepare a change without changing `main`.

In a clean repository:

```bash
git switch -c learning/git-practice
git branch --show-current
```

Open `learning-note.md`, add `This line was created on a separate learning branch.`, and save. Then verify and commit:

```bash
git status
git diff
git add learning-note.md
git diff --staged
git commit -m "docs: update note in a branch"
```

**Expected:** `git branch --show-current` prints `learning/git-practice`, and the commit belongs to that branch.

For a first real task, read the diff and create the commit yourself. Later, an agent can prepare a message or commit on a dedicated branch, but a branch isolates only Git state, and publishing remains an explicit decision.

## 6. Connect a local project to GitHub

If you cloned the repository, the `origin` connection already exists. Check it:

```bash
git remote -v
```

For a project created with `git init`:

1. Create a [new repository](https://github.com/new) on GitHub.
2. If you already have a local README, do not add a README on the site.
3. Copy the repository HTTPS address.
4. At your local project root, run the commands GitHub shows, usually:

```bash
git remote add origin COPIED_HTTPS_URL
git push -u origin main
```

GitHub may open browser sign-in or ask you to configure a credential manager. Your regular account password is not used for Git operations over HTTPS; follow the [official authentication guide](https://docs.github.com/en/get-started/git-basics/set-up-git#authenticating-with-github-from-git).

Replace `COPIED_HTTPS_URL` with the address of the repository you created. Never paste an access token into agent chat, a README, or a command that will remain in terminal history.

## 7. Push, pull, and pull requests

### Push your branch

At the project root on the working branch, first confirm that you own the repository or have write access. In canonical scenario A, this is the new repository you just created.

```bash
git status
git push -u origin learning/git-practice
```

Push publishes local commits to the remote branch. It does not merge them into `main`.

### Create a pull request

1. Open the repository on GitHub.
2. Click **Compare & pull request**, or open **Pull requests → New pull request**.
3. Base should be `main`; compare should be your branch.
4. Write what changed, why, and how you checked it.
5. Click **Create pull request**.

Official guide: [creating a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request).

### Merge the learning PR and return to `main`

In your own learning repository, wait for checks, read **Files changed**, then select **Merge pull request → Confirm merge**. If the button is unavailable or this is someone else's repository, do not bypass its rules: leave the PR open and ask the owner.

After the browser shows the merge, return the local folder to current `main`:

```bash
git switch main
git pull --ff-only origin main
git branch -d learning/git-practice
git status
```

**Expected:** `main` is active, the status is clean, and `learning-note.md` contains both lines. Start a new task from a new branch instead of continuing on the old one.

### Pull current changes

Before new work, after preserving current edits:

```bash
git switch main
git pull --ff-only origin main
```

`pull` fetches remote commits and updates the current branch. `--ff-only` refuses to create an unexpected merge commit. If it refuses, do not add force flags: read the message and investigate the divergence.

## 8. When a conflict occurs

A conflict means Git cannot choose between two changes to the same area.

1. Run `git status`; it names conflicting files.
2. Open each file in the editor. A conflict begins with `<<<<<<< HEAD`, separates alternatives with `=======`, and ends with a marker such as `>>>>>>> other-branch`.

3. Decide what the final content should be; remove markers and the unwanted alternative.
4. Run the project checks.
5. Add the resolved file with `git add path/to/file`, replacing `path/to/file` with the exact path from `git status`, and complete the operation using Git's instruction.

Do not automatically choose “ours” or “theirs” without understanding both meanings. If the conflict includes someone else's work, ask that author to look with you. Official explanation: [resolving merge conflicts](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line).

## Advanced: worktrees and CI

You do not need this section for your first branch.

- A **Git worktree** creates another working folder for a separate branch. It is useful for two parallel tasks or agents: [official documentation](https://git-scm.com/docs/git-worktree).
- **CI** runs tests on a server after a push or in a pull request. Green CI is an additional check, not a substitute for reading the diff. Start with the [GitHub Actions quickstart](https://docs.github.com/en/actions/get-started/quickstart).

Example worktree command from a clean repository root:

```bash
git fetch origin
git worktree add ../project-second-task -b feature/second-task origin/main
```

Each agent writing at the same time needs a separate folder and branch. Move to protected branches and automated push only after mastering the normal manual cycle.

## Final check

- [ ] I can distinguish Git, a repository, and GitHub.
- [ ] `git status` and `git diff` are readable rather than mysterious.
- [ ] I read the staged diff before a commit.
- [ ] I can save a small change as a commit.
- [ ] I can unstage a file without deleting the edit.
- [ ] I work in a branch and understand what push publishes.
- [ ] I can open a pull request and describe verification.
- [ ] When state is unclear, I preserve work and avoid destructive reset.

---

← [10. Anti-patterns and recovery](10-antipatterns.md) · [12. From a practice folder to a real project](12-real-project.md) →
