# 10. When the agent goes the wrong way

🌐 **English** · [Русский](../10-antipatterns.md)

Sometimes an answer sounds confident while the result is still wrong. That does not mean you are “bad at AI.” Usually you need to stop, look at facts, and make the next step smaller.

## The agent does too much

**You asked for:** a button-label change.

**The edit includes:** a new component, a library, and reformatted CSS.

Do not ask the agent to blindly “revert everything”: the files may include edits you made yourself. Say:

```text
Stop. Do not revert anything yet. List the extra edits separately from
the requested button-label change. Show how to undo each extra edit one at a time.
```

Remove extras through a preview or Undo that you understand, checking the file again after each one. If your edits and the agent's edits are mixed together, delete nothing blindly—ask a person to help separate them.

## The explanation sounds clever but makes no sense

Do not ask for “even more detail”—the answer may only grow longer. Give the agent a shape:

```text
Explain without jargon: what happened before, what will change,
and what the user will see. Then give two concrete input/output examples.
Do not edit code.
```

If the idea is still unclear, ask a person. That is faster than approving an edit you cannot explain.

## The agent confidently invents a fact

It may name a nonexistent function, a wrong cause, or a package with a similar name.

First response:

```text
Show which file, version, or official page supports that claim.
If it cannot be verified, label it as an assumption and install nothing.
```

Check local files and documentation. Do not install a random package only because it makes generated code stop glowing red.

## The agent says “tests passed”

Ask three things:

```text
What exact command did you run? From which directory? What was the result?
```

If there was no command, there was no test run. Run it yourself when you can. A red test is useful information; a green report about a test that never ran is worse.

## A command looks scary

Do not run it out of politeness. Say:

```text
Do not execute it. Explain each part: what it reads, what it changes,
whether it needs network access, and how its result can be undone.
```

The first training project needs no `sudo`, file deletion, credential, deployment, or unexpected network access. If a real project truly needs the command, compare it with project documentation and ask its owner.

## You lose the thread

Stop edits and ask for a short reset:

```text
Return to the original task. In four bullets: what we wanted,
what changed, what was checked, and the one next step you suggest.
Change nothing.
```

Compare the summary with the open files. You can start a fresh session with a shorter task; you do not have to carry a long confused chat forever.

## Unexpected access or an external effect appears

If an agent requests a secret, sends data out, mutates a shared service, or touches production, this is no longer an ordinary training mistake. Stop actions, preserve facts, and contact the project owner. The full path is in the [Advanced Security & Governance Handbook](../../handbook/README.md).

The recovery rule is: **stop → see the facts → shrink the next step**.

Next: repeat one [exercise](08-exercises.md) or open the [help page for a lost reader](16-ai-for-beginners.md).
