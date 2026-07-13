# 14. When it will not run: troubleshooting without losing work

🌐 **English** · [Русский](../14-troubleshooting.md)

Platform links and instructions last verified: **2026-07-13**.

Red text does not mean the project is destroyed. Usually a command ran from the wrong folder, a required program is absent, or the project expects another version. Troubleshooting is not a sequence of random fixes. It is a path from one observation to one testable cause.

> **Outcome:** identify the problem class, preserve current work, and try one narrow recovery without a hard reset, deleting a lockfile, or other “nuclear” commands.

## Before you start

Open the project in the IDE, the **Changes** panel, and a new integrated terminal. Until you know the cause:

- do not delete files or folders;
- do not run unfamiliar commands with `sudo` or administrator privileges;
- do not paste tokens, `.env`, private URLs, or user data into chat;
- do not ask the agent to “fix everything automatically.”

## Quick decision tree

Work top to bottom and stop at the first match:

1. **Wrong files or the agent cannot see them** → check the current folder and project root.
2. **`git`, `node`, `python`, or another command is missing** → check installation and restart the terminal.
3. **Dependency installation fails** → compare the runtime, manager, manifest, and lockfile.
4. **Dependencies install but tests fail** → compare with the baseline and reproduce one test.
5. **Things broke after an agent edit** → preserve the diff, separate useful work from the bad edit, and undo only the known part.
6. **You do not understand the result or risk** → stop and ask a person.

## 1. Check the folder

In the integrated terminal:

```powershell
# Windows PowerShell
Get-Location
Get-ChildItem
git rev-parse --show-toplevel
```

```bash
# macOS, Linux, or WSL
pwd
ls
git rev-parse --show-toplevel
```

**Expected:** the current path and Git root match the folder open in the IDE. The listing includes a README and project manifest.

Common mistakes:

- opening a parent folder with many projects;
- opening one file instead of a folder;
- leaving a terminal from the previously opened project;
- running from `src/` when the manifest is one level above.

**Recovery:** choose **File → Open Folder**, open the correct root, and create a **new** terminal. Repeat the original command without other changes.

## 2. The agent cannot see the project or answers about another one

First confirm chat belongs to the current workspace. Then send:

```text
Do not change or run anything.
Name the workspace root, list its top-level files,
and find the README and primary manifest.
If you cannot access them, say so directly.
```

**Expected:** every path exists in Explorer. If the agent invented them, close the old conversation, start a new one inside the correct project, and begin with a read-only request.

If the IDE asks whether you trust the folder, read what the permission means. Do not give full access to an unfamiliar downloaded repository merely to dismiss a warning.

## 3. The `git`, `node`, or `python` command is not found

Messages may look like:

```text
'git' is not recognized...
git: command not found
```

Check only the program you need:

```bash
git --version
node --version
python --version
python3 --version
```

On Windows, try `py --version` for Python. If one form works, use it for this project.

### If you just installed the program

1. Fully close the IDE.
2. Open it again and create a new terminal.
3. Repeat the version check.
4. If that fails, use the official installer from the [setup chapter](12-real-project.md#3-install-only-the-required-runtime) and its PATH troubleshooting.

Do not download a same-named package from a random site. Installing a `git` or `python` library through npm does not install those programs.

### Python installed, but `python` opens Microsoft Store

Try `py --version`. If the launcher works, use `py`. To change Windows app execution aliases, follow the [official Python documentation for Windows](https://docs.python.org/3/using/windows.html) instead of deleting system folders.

## 4. Dependencies will not install

Work **at the root containing the manifest**. Save the full command and first meaningful error.

Check in this order:

1. Which runtime version is required by the README, `.nvmrc`, `.python-version`, `pyproject.toml`, or CI?
2. What version does the actual command report?
3. Which manager does the lockfile select: npm, pnpm, Yarn, uv, or Poetry?
4. Did you run the documented command in the manifest folder?
5. Could a proxy, registry, or corporate certificate be involved?

Prompt the agent:

```text
Do not delete or install anything yet.
Command: [exact command]
Folder: [Get-Location or pwd output]
Runtime version: [output]
First meaningful error: [text without secrets]

Compare the manifest, lockfile, and README.
Separate facts from assumptions and propose one read-only check.
```

Do not delete `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `uv.lock`, or another lockfile. Do not change the language version and package manager at the same time. If a reproducible cache or installed-dependency directory should be removed, first establish how the project recreates it and preserve uncommitted work.

## 5. Tests fail

Record:

- the exact command;
- the current folder;
- the first failing test name;
- the first causal error;
- whether the command passed **before** the edits.

Run the narrowest test using a method supported by the project. Do not change several files between runs.

```text
Do not edit code.
Treat this failure as a diagnosis:
1. confirmed facts;
2. up to three hypotheses;
3. one read-only or reversible check for the most likely hypothesis.
Name the files supporting each conclusion.
```

If the test failed at baseline, label it a pre-existing failure. If the agent says “tests passed,” ask for the exact command, cwd, exit code, and output; then rerun the check yourself after the final edit.

## WSL is not a “second Windows”

**WSL (Windows Subsystem for Linux)** runs a Linux environment inside Windows without a separate dual-boot installation. It is useful when a project or team relies on Linux tools, shell scripts, and server-like behavior.

WSL is **not required** when a Windows-native project already installs and tests in PowerShell. Do not add it merely because you saw a Linux command online.

### When to choose WSL

- the README or team explicitly requires Linux/WSL;
- colleagues develop and verify the project on Linux;
- the project relies heavily on Bash, Linux services, or a Docker workflow;
- Windows-native setup repeatedly differs from Linux CI.

### Installation

Follow [Microsoft's official instructions](https://learn.microsoft.com/en-us/windows/wsl/install). On supported Windows 10/11 systems, they start with administrator PowerShell:

```powershell
wsl --install
```

Restart the computer, then create the separate Linux user when prompted. Install the runtime and Git **inside WSL** if the project will run there.

After the restart, open regular PowerShell and check:

```powershell
wsl --list --verbose
```

**Expected:** the installed distribution, usually Ubuntu, appears with its state and version. Then open Ubuntu from the Start menu; a prompt such as `name@computer:~$` means you are now inside the Linux environment.

### Finish with a project open inside WSL

1. In a normal Windows VS Code window, open **Extensions**, find **WSL** from publisher Microsoft, and install it. Official guide: [Developing in WSL](https://code.visualstudio.com/docs/remote/wsl).
2. In the Ubuntu window, install Git for Linux and verify it:

```bash
sudo apt update
sudo apt install git
git --version
```

3. For a training check, clone this course **under the Linux home directory**, not under `C:\`:

```bash
mkdir -p ~/projects
cd ~/projects
git clone https://github.com/Shugar86/ai-pair-programming-guide.git
cd ai-pair-programming-guide
code .
```

For your own project, replace the URL with its **Code → HTTPS** address. `code .` opens a new VS Code window connected to WSL; its server component may take a minute to install the first time.

4. In the new window, check the lower-left **WSL: Ubuntu** indicator, then open **Terminal → New Terminal**:

```bash
pwd
git status
```

**Expected:** the path begins with `/home/`, and Git sees the repository. Only now install Node.js, Python, or dependencies inside WSL using the project's README. Close the old Windows window for this project so you do not edit one project from two environments.

### Do not mix the two environments

Choose one row for the current project:

| Windows-native | WSL |
| :-- | :-- |
| project in `C:\Users\...\project` | project usually in `/home/name/project` |
| PowerShell and Windows Node/Python/Git | Bash and Linux Node/Python/Git |
| IDE opens a regular Windows folder | IDE is connected to a WSL workspace |

Microsoft recommends storing files on the same side as the tools that operate on them: [WSL development environment setup](https://learn.microsoft.com/en-us/windows/wsl/setup/environment). For a WSL project, open it from its Linux terminal with `code .` when using VS Code and the WSL extension.

**Mixing symptom:** the IDE shows a Windows path but the terminal is in WSL; packages install in one environment and tests run in the other. Close the workspace and reopen the project in the chosen environment. Do not copy `node_modules` or a virtual environment between Windows and Linux. For one project, do not alternate between Windows Git/Node/Python and their separate WSL installations.

## SSH and a VPS are only for a remote project

**SSH** is an encrypted connection to another computer. A **VPS/VDS** is a remote server. Neither is needed for the local course, GitHub, or most first projects.

Use SSH when you already have a server, its owner granted access, and the task genuinely requires a remote environment. Start with the [official OpenSSH manual](https://www.openssh.com/manual.html) or your provider's instructions.

```bash
ssh user@host
```

Check the hostname and user before connecting. Never send a private key to an agent. On production, an agent should begin with read-only observation; deployment and service changes require a separate process and a person responsible for the system.

## When a bad edit already happened

Do not undo anything first. At the project root:

```bash
git status --short
git diff
git diff --staged
```

Save the output, or copy the project folder if the work matters and the state is unclear. Then ask:

```text
Stop all new actions. Do not undo anything.
List changed and new files.
For each one, explain which task the change belongs to.
Separately identify work that existed before this session or may belong to someone else.
```

Narrow recovery options. In every command, `path/to/file` means an exact path from `git status`, not literal text:

```bash
# unstage a file while preserving its contents
git restore --staged path/to/file

# after reviewing the diff, discard one known unwanted file edit
git restore path/to/file

# undo a published commit with a new commit
git revert <commit-id>
```

Do not hard-reset the working folder, run `git clean -fd`, or “delete the project and clone again” until current work is preserved and understood. These can destroy your edits along with the agent's mistake.

## When to ask a person immediately

Do not wait for an arbitrary 30 minutes. Ask when the next step is unclear or the cost of a mistake is high:

- the folder contains someone else's or important uncommitted changes;
- production, a database, billing, authentication, secrets, CI/CD, or DNS is involved;
- a command requests administrator rights, `sudo`, a token, or unknown network access;
- observed output contradicts the agent's explanation;
- two cautious checks did not narrow the cause;
- recovery would require deletion or history rewriting.

Send:

```text
I wanted to:
Where I ran it (folder):
Exact command:
First error:
What changed before the error:
git status --short:
What I already checked:
What I am afraid to lose or break:
```

Replace secrets and personal data with safe placeholders.

## Recovery checkpoint

- [ ] Current folder and project root were checked.
- [ ] The exact command and first causal error were saved.
- [ ] The environment is known: Windows-native or WSL.
- [ ] Baseline failures are separated from new failures.
- [ ] Current work was preserved before undoing anything.
- [ ] Only one hypothesis is checked at a time.
- [ ] The original command was repeated after the fix.

---

← [13. An ordinary workday](13-ide-cli-workflow.md) · [15. Advanced scenarios](15-advanced-scenarios.md) →
