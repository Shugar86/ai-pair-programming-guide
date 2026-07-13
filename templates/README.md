# Templates

🌐 **English** · [Русский](README.ru.md)

The course starts in [chapter 00](../docs/en/00-first-steps.md), not in this directory. Templates are optional aids you can pick up when a chapter links to them.

## Optional starter aids

These two short forms are for one learning or local task. Copy only the lines that help; they do not need an owner or review date.

| Template | Use it for | Do not use it for |
| :-- | :-- | :-- |
| [`starter/task-card.md`](starter/task-card.md) | One small learning or local task | Architecture, policy, or consequential shared work |
| [`starter/session-note.md`](starter/session-note.md) | A short result or request for help | A secret store or full project handoff |

## Project and team reference templates

The larger templates below turn repository context, durable decisions, and unfinished work into reviewable artifacts. Replace every placeholder, then assign an owner and review date.

| Template | Use it for | Do not use it for |
| :-- | :-- | :-- |
| [`AGENTS.md`](AGENTS.md) | Short repository instructions: map, exact commands, invariants, definition of done, protected paths, action policy | Security enforcement, architecture history, generic tutorials, or several stack examples |
| [`ADR-template.md`](ADR-template.md) | A consequential and durable decision with evidence, options, security, rollout, rollback, validation, and revisit trigger | Routine implementation detail or a decision that is still only chat speculation |
| [`session-template.md`](session-template.md) | A reproducible handoff across people, agents, sessions, branches, or repositories | A private chat dump, secret store, diary, or substitute for an issue/PR |

---

## Repository instructions

Copy [`AGENTS.md`](AGENTS.md) to the repository root, then:

1. Replace every `<...>` placeholder.
2. Test each command from its stated working directory in a clean checkout.
3. Link to authoritative schemas, ADRs, and policies instead of duplicating them.
4. Add narrower nested instruction files only where the approved agent tools define and test their precedence.
5. Assign an owner and re-verify after build, layout, policy, or tool changes.

An instruction file helps an agent choose the right action. It cannot prevent file access, network egress, credential use, push, merge, or deployment. Enforce those boundaries with sandboxing, identity and network policy, protected CI/CD, and human authorization. See the [Advanced Security & Governance Handbook](../handbook/README.md).

Keep examples outside the live instruction file. A copied block for a different stack creates contradictory commands and stale versions.

---

## Architecture decision records

Use an ADR when a decision affects a public contract, trust boundary, data model, dependency strategy, deployment/rollback, module ownership, or long-lived operational cost.

Suggested workflow:

1. Copy [`ADR-template.md`](ADR-template.md) to `docs/adr/ADR-NNN-short-title.md`.
2. Mark it `Proposed`; name owners and decision drivers.
3. Attach evidence and compare credible options.
4. Record security/privacy effects and an executable rollout, rollback, and validation plan.
5. Change status when the decision is accepted, rejected, superseded, or deprecated.
6. Revisit on the stated date or trigger.

An ADR records why. Repository instructions should contain only the stable commands, paths, and invariants needed during implementation.

---

## Handoff records

Use [`session-template.md`](session-template.md) when work continues asynchronously, moves to another environment, or is not fully captured by a PR.

A useful handoff lets the next contributor answer without guessing:

- Which repository, branch/worktree, base SHA, and head SHA?
- What outcome and acceptance criteria apply?
- What changed and what remains?
- Which exact commands ran, from where, with which exit codes?
- Which failures were already present, introduced, or skipped?
- Which permissions, tools, external effects, risks, and approvals remain?
- How can the state be reproduced safely?

Never paste secrets, production/customer payloads, or full private prompt transcripts into a handoff. Redact and link to the appropriately protected system.

---

## Source-of-truth rule

Avoid maintaining the same fact in all three artifacts:

- ADR: **why the durable decision was made**;
- repository instructions: **how to work correctly here now**;
- handoff: **what happened in this specific unit of work and how to resume**.

When a fact changes, update its source of truth and link to it elsewhere.

Related handbook chapters: [execution patterns](../handbook/en/operations/execution-topologies.md), [team rollout and governance](../handbook/en/governance/rollout-and-quality-gates.md), and [balanced measurement](../handbook/en/governance/measurement-and-retrospectives.md).

Return to the [course contents](../docs/README.md).
