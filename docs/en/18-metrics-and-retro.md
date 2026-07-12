# 18. Metrics and retrospectives: is the agent helping?

🌐 **English** · [Русский](../18-metrics-and-retro.md)

A team connects an AI agent, and the first tasks feel faster. That is not enough to call the process successful: hours saved during generation may return as longer review, rework, and defects.

> **Main idea:** measure the outcome of the process, not the activity of individual people.

## Before you start

First read the [senior playbook](16-senior-playbook.md) and [security chapter](17-security-and-policy.md). This chapter will help you:

- choose a small useful set of indicators;
- avoid turning telemetry into developer rankings;
- run a short retrospective and change one rule;
- decide whether to continue, limit, or expand an experiment.

## What not to call productivity

Do not evaluate people by counts of:

- prompts, tokens, or hours in the tool;
- accepted suggestions;
- generated lines or commits;
- concurrently running agents.

These numbers describe tool use, not value. They easily reward noise: large diffs, fragmented prompts, and unnecessary generated code. Do not use them for individual rankings or performance reviews.

## Six views of the outcome

Choose 4–6 indicators the team will actually discuss.

| View | Example question | Simple indicator |
| :-- | :-- | :-- |
| Outcome | Do comparable tasks finish sooner? | Time from a ready task to an accepted PR |
| Review | Did work move from writing to checking? | Reviewer time and number of feedback cycles |
| Rework | How often is code substantially rewritten? | Share of PRs with major revision before merge |
| Defects | Are we buying speed with lower quality? | Regressions, rollbacks, and incidents after changes |
| Team experience | Does the agent reduce or increase cognitive load? | Short anonymous pulse and discussion |
| Cost | What does the whole process cost, not just the license? | Licenses + usage + CI + review/rework |

Do not collapse everything into one number. Shorter time to PR is good only when quality, review load, and team experience do not deteriorate.

## How to compare more honestly

A simple “before AI” and “after AI” comparison can mislead because tasks, team, and season may have changed. A small experiment needs only a few rules:

1. Choose one clear task type, such as small UI bug fixes.
2. Record the normal baseline process and observation period.
3. Do not compare a hotfix in familiar code with new architecture work.
4. Preserve context: task size, complexity, and senior reviewer involvement.
5. Look for a signal; do not claim causality from three PRs.

The first evaluation should guide the next experiment, not become a research paper.

## Practical example

A team used an agent for 12 small bug fixes and compared them with similar tasks from the previous month.

```text
Facts:
- median time to PR: 9 h → 6 h;
- review time: 35 min → 58 min;
- rework over one third of the diff: 1 of 12 → 4 of 12;
- regressions: 1 → 1;
- self-reported load: no clear change.
```

Bad conclusion: “productivity increased by 33%.”

Useful conclusion: the agent accelerated the first draft but introduced extra scope and review load. The next experiment is to add allowed files and mandatory diff inspection to the task card, then observe again.

## A 45-minute retrospective

For the first two or three months, run it every 2–4 weeks, then when signals appear.

### 1. Restate the goal — 5 minutes

Which problem was the experiment meant to solve? For example: “fix routine UI bugs faster without increasing regressions.”

### 2. Review facts — 10 minutes

Show indicators together, without names or rankings. Mark data limitations and incomparable tasks.

### 3. Find recurring situations — 15 minutes

- Where did the agent genuinely remove routine work?
- Where did checking take longer than expected?
- Which unrelated edits kept recurring?
- Where did people feel relief or, conversely, more anxiety?
- Was any data or action trusted to the agent when it should not have been?

### 4. Select one change — 10 minutes

Do not rewrite the whole process after one case. Change one prompt template, checklist, `AGENTS.md`, or permission set, then observe the next period.

### 5. Name an owner — 5 minutes

Record what changes, who changes it, when the result will be checked, and which signal will reverse it.

## Short record template

```markdown
# AI workflow retro — 2026-07-13

## Experiment goal
Accelerate small UI bug fixes without increasing regressions.

## Observations
- The first diff appears sooner.
- Unrelated cosmetic edits increase review.

## Hypothesis
An explicit allowed-file list will reduce rework.

## Change for the next period
Add allowed files to the task card. Owner: Anna, by July 17.

## Check
Compare review time and major rework in 3 weeks.
```

## Handle data with care

Process metrics can also be sensitive. Collect the minimum, explain the purpose in advance, and limit access and retention. Prefer team aggregates and voluntary qualitative feedback. Do not use prompt history for hidden employee surveillance.

## Check yourself

- Does every metric connect to a decision the team can make?
- Can you see speed, quality, review, experience, and cost together?
- Are comparable tasks being compared?
- Can someone report a problem honestly without fearing a ranking?
- Did the retrospective end with one testable change and an owner?

## If you need a rigorous team rollout

For baselines, task segmentation, DORA/SPACE, privacy rules, quality gates, and expand/hold/rollback decisions, use the Handbook chapter on [measurement and retrospectives](../../handbook/en/governance/measurement-and-retrospectives.md) together with [rollout and quality gates](../../handbook/en/governance/rollout-and-quality-gates.md).

## What next

Finish the course with the [current landscape](19-future.md), which connects background agents, tools, execution environments, and multi-agent work in one model. For rigorous organizational controls, continue to use the [Advanced Security & Governance Handbook](../../handbook/README.md).
