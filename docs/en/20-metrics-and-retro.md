# 20. Balanced measurement and retrospectives

🌐 **English** · [Русский](../20-metrics-and-retro.md)

Measure agent adoption to make a decision: expand, change, restrict, or stop a use case. Do not measure it to prove that a purchase was right or to rank developers.

> **Principle:** evaluate outcomes for a team and service, segmented by comparable work. Balance speed with quality, security, experience, and total cost.

---

## 1. Write the decision before choosing metrics

Example:

```text
Decision in eight weeks:
  Expand the pilot to two more services only if comparable maintenance work
  has shorter median cycle time, no material increase in escaped defects or
  security events, acceptable review load, and positive net team experience.
Owner: Payments engineering lead
Population: R1 maintenance tasks in payments-api
```

This prevents a dashboard from becoming the goal. State the owner, population, observation window, thresholds, guardrails, and what happens if evidence is mixed.

---

## 2. Protect people and interpretation

- Use metrics for learning and system improvement, not compensation, performance ratings, or individual league tables.
- Report at team/service level and suppress small groups where people could be identified.
- Tell participants what telemetry is collected, why, who can access it, how long it is retained, and how to correct it.
- Do not use keystrokes, prompts, token count, lines generated, commits, “acceptance rate,” or hours online as productivity measures.
- Pair quantitative signals with interviews, retrospectives, and examples of work.
- Look for tension between measures. Faster PR creation with more review and rework is not a win.

The SPACE framework explicitly treats developer productivity as multidimensional rather than one activity metric; see the original [Microsoft Research publication](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/).

---

## 3. Build a credible baseline

### Define the unit

Choose a unit that represents delivered value: work item, accepted change, incident fix, or release. Define start and end events precisely. “Time to PR” is incomplete if review, deployment, or rework moves later.

### Segment comparable work

At minimum, label:

- repository/service and owning team;
- task type: feature, defect, maintenance, migration, docs, test, incident;
- risk tier from [chapter 18](18-senior-playbook.md);
- size/complexity band chosen before the outcome is known;
- new versus familiar code and primary language/stack;
- agent mode: none, completion/chat, foreground agent, background/multi-agent;
- planned versus interrupt work.

Compare within segments. Do not compare an agent-assisted dependency migration with an unassisted typo fix, or one service's deployment frequency with another service's regulatory release train.

### Choose a study design

In descending order of confidence:

1. Randomly assign eligible comparable tasks when ethical and operationally practical.
2. Use a stepped rollout: similar teams or services adopt at different times.
3. Compare matched tasks or teams over the same period.
4. Use a before/after baseline with enough history to expose seasonality and release cycles.

Record adoption and non-adoption reasons. Volunteers, easy tasks, novelty, model changes, staffing, deadlines, and concurrent platform work all create selection bias. Treat observed differences as association unless the design supports a causal claim.

Prefer medians and percentiles plus sample size over averages alone. Show the distribution; a faster median can hide a costly long tail.

---

## 4. Use a balanced scorecard

Pick a small decision-relevant set from each applicable dimension. Define every numerator, denominator, source, owner, and refresh cadence.

### Delivery and flow

- end-to-end cycle time and its review/wait/CI components;
- throughput of accepted comparable work, not raw commits or PRs;
- queue age and abandoned-work rate;
- DORA software-delivery measures at the service level.

As of the DORA guide updated in January 2026, the model has five measures: change lead time, deployment frequency, failed-deployment recovery time, change fail rate, and deployment rework rate. DORA warns against targets, competition, and comparisons across unlike applications; see the official [DORA metrics guide](https://dora.dev/guides/dora-metrics/).

### Quality and operability

- escaped defects by severity and affected users;
- change fail and deployment rework rates;
- rollback/fix-forward volume and time;
- reopened work and review-found defects;
- reliability/SLO impact;
- test signal quality: flaky failures, mutation/contract coverage where useful—not test-line count.

### Review and maintainability

- time to first substantive review and total review wait;
- reviewer active time sampled or self-reported;
- review rounds caused by correctness, scope, or missing evidence;
- change size and concentration in high-risk modules;
- maintainability findings or debt accepted with an owner and expiry.

### Developer experience and collaboration

Cover multiple SPACE dimensions:

- satisfaction and well-being: confidence, frustration, review fatigue;
- performance: perceived ability to achieve the intended outcome;
- activity: used only as workflow context, not as the goal;
- communication/collaboration: handoff quality, shared understanding, review burden;
- efficiency/flow: focus, interruptions, wait states, cognitive load.

Use short repeated surveys plus periodic interviews. Preserve anonymity and include people who review agent-authored work, not only tool users.

### Security, privacy, and compliance

- confirmed incidents and near misses by severity;
- secret/PII detections and whether exposure left the trust boundary;
- blocked unexpected egress or unauthorized tool actions;
- exceptions opened, expired, and overdue;
- unapproved dependencies/integrations and policy-gate bypass attempts;
- time to revoke access, contain, and recover during exercises or incidents.

Zero detected incidents can mean either safety or weak detection. Pair counts with control coverage and exercises.

### Cost and resource use

Measure total cost, not license price alone:

```text
total cost = seats
           + model/token usage
           + agent compute
           + CI and test environments
           + platform/security operations
           + reviewer time
           + rework and incident remediation
```

Useful team-level ratios include total cost per accepted comparable work item and incremental cost per unit of cycle-time or quality improvement. Do not allocate noisy estimates to individual developers.

### Product/customer outcome

Where the observation window permits, include adoption, task success, support contacts, conversion, latency, or another outcome the change was meant to improve. Shipping more code is not value by itself.

---

## 5. Keep operational definitions

A metric without a definition becomes an argument. Maintain a small dictionary:

| Field | Example |
| :-- | :-- |
| Name | Review rework rate |
| Question | Are candidate changes creating avoidable reviewer work? |
| Numerator | PRs requiring a correctness or scope change after first review |
| Denominator | Reviewed PRs in the eligible R1 maintenance segment |
| Source | Review labels + monthly sample audit |
| Exclusions | Draft experiments, dependency bots, incident hotfixes |
| Owner | DevEx analyst |
| Caveat | Labeling consistency; does not measure severity |

Audit a sample before trusting automated attribution. A commit authored by a human may contain agent output; a labeled agent PR may include substantial human redesign. If reliable attribution is impossible, evaluate the adoption period or workflow instead of pretending to have exact per-change causality.

Do not create a “hallucination rate” without an observable definition. Prefer outcomes such as incorrect repository claims caught during review, fabricated dependencies, invalid commands, or tests reported as passed but not executed.

---

## 6. Read the scorecard as a system

Examples:

- Cycle time falls, but reviewer active time and rework rise: generation became faster while the bottleneck moved to review.
- Throughput rises, change fail rate is stable, but developer confidence falls: investigate cognitive load, loss of understanding, and task allocation.
- Unit tests rise, escaped contract defects do not fall: coverage is aimed at the wrong boundary.
- Cost per task falls for routine maintenance but rises for migrations: keep the first use case and redesign or stop the second.
- Security detections rise after adding monitoring: inspect severity and true-positive rate before calling it deterioration.

Avoid a single composite “AI productivity score.” Aggregation hides trade-offs and invites gaming. A short scorecard with explicit tensions is more useful.

---

## 7. Run retrospectives as experiments

During rollout, hold a retro every 2–4 weeks; adjust the cadence when the process stabilizes or risk changes.

### Before the meeting

- publish the scorecard with definitions, sample sizes, segments, and missing data;
- collect two or three anonymized examples: a win, a failure/near miss, and a normal task;
- invite users, reviewers, platform/security partners, and service ownership as needed;
- separate policy or personnel-sensitive details from the general team discussion.

### In the meeting

1. **Decision:** what adoption question are we answering?
2. **Evidence:** what changed, for which segment, and how uncertain is it?
3. **Mechanism:** where did time, defects, load, risk, or cost move?
4. **Guardrails:** were there incidents, near misses, or invisible burden?
5. **Experiment:** choose one change, owner, duration, and success/stop criteria.

Useful questions:

- Which task type became easier, and which merely shifted work to review or operations?
- Which agent claim was hardest to verify?
- What context or repository automation was missing?
- Where did permissions exceed the task?
- Did anyone avoid reporting a failure because the rollout was expected to succeed?
- What should we stop, restrict, standardize, or test next?

### Experiment record

```text
Hypothesis: Contract-test evidence in the task brief reduces API review rework.
Population: R2 API changes in orders-api, next 6 weeks.
Change: Require consumer list + contract command before delegation.
Primary signal: Review rework rate in this segment.
Guardrails: Escaped contract defects, reviewer active time, cycle-time p90.
Owner: Orders tech lead.
Stop: Any incompatible production event or >20% reviewer-time increase.
Decision date: 2026-09-01.
```

Update repository instructions only when the lesson is stable and repository-specific. Put organization policy, platform enforcement, architecture decisions, and temporary experiment notes in their proper sources of truth.

---

## 8. Minimum viable measurement plan

If the team is starting now:

1. Pick one service, task segment, owner, and eight-week decision.
2. Capture four to eight weeks of baseline if available.
3. Track cycle time, review active/wait time, escaped/review defects, change failures/rework, team experience, security events/near misses, and total cost.
4. Record task risk/type and agent mode.
5. Review distributions and examples every two weeks.
6. Run one improvement experiment at a time.
7. Expand only when benefits survive quality, security, experience, and cost guardrails.

The purpose is not perfect attribution. It is a better, reversible decision.

---

Previous step: security threat model and policy — [19-security-and-policy.md](19-security-and-policy.md).

Back to the guide entry point — [README.md](../../README.md).
