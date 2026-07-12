# 00. From a clean computer to your first agent conversation

🌐 **English** · [Русский](../00-first-steps.md)

This chapter starts with a clean computer, not with code. By the end, you will have an editor, a learning project on your disk, a chat with an AI agent, and a page open in your browser. You do not need Git, Python, or WSL for any of that.

> Setup links and interfaces verified: **2026-07-13**. Interfaces change; if a button looks slightly different, look for the same name.

## What we are setting up

For day one, we will use one primary route:

1. a free GitHub account;
2. **Visual Studio Code Stable** — VS Code for short;
3. VS Code's built-in AI features with GitHub Copilot;
4. a copy of this guide downloaded as a ZIP file.

This is not the only good environment, but one concrete setup is easier than choosing among ten tools. A Cursor alternative appears below.

## Seven terms before the first click

| Term | What it means here |
| :-- | :-- |
| **Browser** | Chrome, Edge, Firefox, or Safari: the program where you open websites. Later, you will also use it to open the learning page from your disk. |
| **GitHub** | A website that hosts projects. For now, it is the place where you download this project and the account you use to sign in to Copilot. |
| **Local folder** | An ordinary folder on your computer. It contains files that you can edit. |
| **IDE** | A program for working with code: a file panel, editor, chat, and terminal in one window. VS Code is our IDE. |
| **Workspace** | The project folder you opened in the IDE. It is not another copy: VS Code is showing the same folder that is on your disk. |
| **Agent chat** | A panel in the IDE where you describe a task. The agent can read and propose changes to files in the open workspace. |
| **Terminal** | A text panel for commands. It is available in VS Code through **View → Terminal**, but this chapter does not require any commands. |

## The four-place map

GitHub, workspace, and browser are easy to mix up. Here is the whole route:

~~~text
[1. GitHub in your browser]
          |
          | Code → Download ZIP, then extract
          v
[2. ai-pair-programming-guide-main folder on your disk]
          |
          | VS Code: File → Open Folder
          v
[3. Workspace in VS Code]
    Explorer | editor | agent chat | terminal
          |
          | open examples/first-win/index.en.html
          v
[4. Local page in your browser]
~~~

The GitHub page and the local page are both displayed in a browser, but they are different places. The first came from the internet; the second came from a file on your disk.

## Step 1. Create a GitHub account

If you already have an account, continue to the next step. If not:

1. open [github.com/signup](https://github.com/signup);
2. enter an email address, password, and account name;
3. verify your email and sign in to GitHub.

You do not need a paid GitHub plan for the first lessons. Copilot Free has monthly limits; they are enough for this short session.

## Step 2. Install VS Code Stable

Open the [official VS Code download page](https://code.visualstudio.com/Download). Download **Stable**, not Insiders: Stable updates automatically, while Insiders is a daily preview build.

| System | What to download and do |
| :-- | :-- |
| **Windows 10/11** | Download the **User Installer** `.exe`, run it, and follow the wizard. The default choices are fine. |
| **macOS** | Download the `.dmg` for your Mac, open it, and drag **Visual Studio Code.app** into **Applications**. |
| **Ubuntu/Debian Linux** | Download the `.deb` and open it with the graphical software installer. For other distributions, choose `.rpm`, Snap, or an option from the [VS Code Linux instructions](https://code.visualstudio.com/docs/setup/linux). |

Start VS Code. An empty window or a **Welcome** tab is normal: you have not opened a project yet. The official steps for all three systems are in [Get started with VS Code](https://code.visualstudio.com/docs/getstarted/overview).

## Step 3. Enable the AI agent

Current versions of VS Code have built-in support for GitHub Copilot. You do not need a separate AI website in your browser for this lesson.

1. Select **Sign In** at the top of VS Code. If it is not there, select the Copilot icon in the Status Bar and choose **Enable AI Features**.
2. Choose GitHub sign-in. VS Code opens your browser: sign in to your account and allow it to return to VS Code.
3. If the account has no Copilot plan, VS Code offers Copilot Free.
4. Select the **Chat/Copilot** icon near the top of the window. A panel with a message field should open.

If Chat is still missing, update VS Code through **Help → Check for Updates**. Then open **Extensions**, find **GitHub Copilot Chat** from the verified GitHub publisher, and install it. You can compare these steps with the [VS Code instructions](https://code.visualstudio.com/docs/getstarted/overview#_enable-ai-features) and the [GitHub Copilot quickstart](https://docs.github.com/en/copilot/get-started/quickstart?tool=vscode).

### If you have already chosen Cursor

Cursor is a separate VS Code-based IDE with its own AI agent. Download it only from [cursor.com/downloads](https://cursor.com/downloads), run its onboarding, and sign in. Then use the same **File → Open Folder**, Explorer, and Chat steps below. You do not need to install Cursor and VS Code at the same time for this course. From this point, the word IDE can mean either option.

## Step 4. Download the guide as an ordinary folder

Open the repository's [main page](https://github.com/Shugar86/ai-pair-programming-guide) in your browser. You need the main page with the list of files, not the page for a single chapter.

1. select the green **Code** button above the file list;
2. choose **Download ZIP**;
3. wait for `ai-pair-programming-guide-main.zip` to appear in **Downloads**;
4. extract the archive: on Windows, choose **Extract All**; on macOS, double-click it; on Linux, choose **Extract Here** or double-click it;
5. move the extracted folder somewhere convenient, such as **Documents**.

After extraction, you need the **`ai-pair-programming-guide-main`** folder, not the ZIP file. The `-main` suffix means that GitHub made a snapshot of the main branch. The [official GitHub help](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives) shows the same route.

## Step 5. Open the project root in the IDE

1. in VS Code, select **File → Open Folder**;
2. find the extracted **`ai-pair-programming-guide-main`** folder;
3. select that exact folder and choose **Select Folder / Open**;
4. if VS Code asks whether you trust the authors, confirm that this is the public learning project you downloaded, then choose **Yes, I trust the authors**.

Do not open `docs` or `examples/first-win` by itself. The agent will need to see the complete learning project. The **Explorer** panel on the left should show a tree like this:

~~~text
AI-PAIR-PROGRAMMING-GUIDE-MAIN
├── docs
│   ├── 00-first-steps.md
│   └── ...
├── examples
│   ├── first-win
│   │   ├── index.html
│   │   ├── index.en.html
│   │   ├── app.js
│   │   └── styles.css
│   └── fixture
├── README.md
└── README.ru.md
~~~

The file order can differ. What matters is that `AI-PAIR-PROGRAMMING-GUIDE-MAIN` is at the top and both `docs` and `examples` are visible inside it.

## Step 6. Check that the agent can see the workspace

Open Chat/Copilot. If there is a mode selector, choose **Ask** or another non-editing mode. Paste this request:

~~~text
Do not change anything or run commands.
Find the examples/first-win folder.
Name four files in it and explain the role of each in one sentence.
~~~

A good answer names `index.html`, `index.en.html`, `app.js`, and `styles.css` (and it might also mention a README). No new edits should appear in the Changes panel. This is a **read-only smoke test**: a short check that Chat works and can see the project without changing it.

## Step 7. Open the first working page

In Explorer, expand `examples`, then `first-win`. Find `index.en.html`. Selecting it in VS Code shows the code; to see the page:

- on Windows, right-click `index.en.html` → **Reveal in File Explorer**, then double-click the file;
- on macOS, right-click → **Reveal in Finder**, then double-click it;
- on Linux, right-click → **Open Containing Folder**, then open the file in your browser.

You should see a **Project note** page with a **Next step** field and a **Save note** button. Enter, for example, `Agree on the release date` and press the button. The page should display **Saved: Agree on the release date** below it.

The address in your browser begins with `file://` because the page came from your disk. It needs no server, packages, or terminal.

## What you do not need to install right now

| Tool | Needed now? | Why and when you will need it |
| :-- | :-- | :-- |
| **Git** | **No.** | Git records edit history and supports collaboration through GitHub. A ZIP contains no history. Before creating your first repository, follow [chapter 11: "Git and GitHub from zero"](11-git-github.md#1-install-git). |
| **Node.js** | **Not for the first page.** | Node.js runs JavaScript outside the browser. You will need it before the executable `examples/fixture` exercise. At that point, install **LTS** from [nodejs.org/en/download](https://nodejs.org/en/download). |
| **Python** | **No; this course does not use it.** | Python is required for Python projects, not for "programming in general." If you start such a project, use [python.org/downloads](https://www.python.org/downloads/). |
| **WSL** | **No.** | Windows Subsystem for Linux runs a Linux environment inside Windows without a separate computer. It is useful for Linux-oriented servers and containers. VS Code, Copilot, and this static page do not need it. When a project requires it, begin with the [WSL troubleshooting section](14-troubleshooting.md#wsl-is-not-a-second-windows) and the [Microsoft install guide](https://learn.microsoft.com/en-us/windows/wsl/install). |

**Do not install anything in this table now.** The rule is simple: install a language or tool for a concrete project, not just in case.

## Readiness check

You can continue when every statement is true:

- [ ] VS Code Stable or Cursor opens;
- [ ] you are signed in to the IDE and Chat accepts messages;
- [ ] `AI-PAIR-PROGRAMMING-GUIDE-MAIN` is the top folder in Explorer;
- [ ] the `docs` and `examples` folders are visible inside it;
- [ ] the agent found `examples/first-win` without making edits;
- [ ] `index.en.html` opens in a browser as the "Project note" page;
- [ ] the "Save note" button displays the text you entered.

This check matters more than a list of installed programs: it proves that the parts are connected.

## If something does not match

- **GitHub has no Download ZIP:** return to the repository's [main page](https://github.com/Shugar86/ai-pair-programming-guide), select **Code**, then **Download ZIP**.
- **VS Code shows one file instead of a tree:** close the window and repeat **File → Open Folder**. Do not use **File → Open File**.
- **The tree shows only `first-win`:** you opened a folder too deep. Repeat step 5 and choose `ai-pair-programming-guide-main`.
- **There is no Chat/Copilot:** update VS Code first, then repeat Sign In. If that does not help, install the verified GitHub Copilot Chat extension.
- **The agent cannot see `examples/first-win`:** give it the exact path and check the root shown in Explorer. VS Code Chat also lets you attach a folder or file through **Add Context**.
- **`index.en.html` opens as code:** you opened it in the IDE. Use **Reveal in File Explorer / Finder** and open it from there.
- **The browser shows an older version:** save the file in the IDE and refresh the browser tab.
- **The interface is completely different:** compare it with the official link in the relevant step. You can also describe what is on screen to the agent and ask it to identify the equivalent button without edits or commands.

You now have more than "some IDE." A folder on your disk is open as a workspace, the agent can see it, and you can check the result in a browser. The next chapter explains why this way of working is called pairing.

<details>
<summary><strong>Save for later: Node.js before chapter 04 and Python for a future project</strong></summary>

You do **not** need to perform this block now. Return to the first part before chapter 04. Use the second only when a concrete project is actually written in Python.

### Before chapter 04: install Node.js

Chapter 04 runs tests from `examples/fixture`, so it requires Node.js 22 or newer. Choose an **LTS** release, not Current:

- **Windows:** on the [Node.js Download page](https://nodejs.org/en/download), choose LTS and the Windows Installer `.msi`; use the ordinary installer options;
- **macOS:** on the same page, choose LTS and the macOS Installer `.pkg`, then run it;
- **Linux:** choose Linux and the method shown on the official page for your distribution or version manager; do not paste a command from an unrelated blog.

Close and reopen the IDE, then open **View → Terminal** and run:

~~~text
node --version
npm --version
~~~

Expect two version lines. The first begins with `v` and should report 22 or a newer LTS release. If a command is not found, use the [troubleshooting guide](14-troubleshooting.md#3-the-git-node-or-python-command-is-not-found).

### If a future project uses Python

This guide does not need Python. If a concrete project does:

- **Windows:** download Python Install Manager from [python.org/downloads](https://www.python.org/downloads/), install it, and run `python` in a new terminal; the manager installs a current runtime. See the [official instructions](https://docs.python.org/3/using/windows.html#installation);
- **macOS:** download the current `.pkg` from [python.org/downloads](https://www.python.org/downloads/), run the standard installer, and complete the [final documented steps](https://docs.python.org/3/using/mac.html#installation-steps);
- **Linux:** first run `python3 --version`, because many distributions already include Python. If it is missing, install the `python3` package through your distribution's package manager; see the [official Unix guide](https://docs.python.org/3/using/unix.html#getting-and-installing-the-latest-version-of-python).

After restarting the IDE, verify it:

~~~text
# Windows
python --version

# macOS and Linux
python3 --version
~~~

Expect a line such as `Python 3.x.y`. This checks only the language itself; each Python project's dependencies are installed separately.

</details>

---

← [Guide home](../../README.md) · [01. What pair programming actually is](01-what-is-pair-programming.md) →
