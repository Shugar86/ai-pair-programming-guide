# Measurement and retrospectives

🌐 **English** · [Русский](../../ru/governance/measurement-and-retrospectives.md)

| | |
| :-- | :-- |
| **Audience** | Engineering/product leads, DevEx/research, security and finance partners |
| **Prerequisites** | A bounded use case, task-tier labels, baseline sources, privacy/telemetry owner and rollout decision |
| **Decision** | Expand, change, restrict, or stop which agent-assisted workflow? |
| **Artifact** | A measurement plan, metric dictionary, balanced scorecard and time-boxed experiment record |
| **Enforced controls** | Telemetry access/retention, anonymization thresholds, spend caps and non-punitive use policy |

A team can create PRs faster after adopting an agent while reviewers spend more time correcting scope and production rework rises. Measuring only “time to PR” would declare success exactly when the system became worse.

> Evaluate team/service outcomes on comparable work. Balance flow with quality, security, experience and total cost.

## Write the decision before the dashboard

```text
Decision in eight weeks:
  Expand the pilot to two services only if comparable T1 maintenance work
  has shorter median end-to-end cycle time, no material increase in escaped
  defects or security events, acceptable review load, and positive team experience.
Owner: Payments engineering lead
Population: T1 maintenance tasks in payments-api
```

State the population, observation window, primary signal, guardrails, thresholds, owner and what happens when evidence is mixed. This prevents adoption or a purchased license from becoming the unstated goal.

## Protect people and interpretation

- Use measures for learning and system improvement, not compensation, performance ratings or individual league tables.
- Report at team/service level and suppress small groups where participants can be identified.
- Explain what telemetry is collected, why, who can access it, retention and correction/deletion paths.
- Do not treat keystrokes, prompts, tokens, generated lines, commits, acceptance rate or hours online as productivity.
- Pair quantitative signals with interviews, retrospectives and work examples.
- Look for tension: faster generation with more review/rework is not a win.

The SPACE framework treats developer productivity as multidimensional rather than one activity metric; see the original [Microsoft Research publication](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/).

## Build a credible baseline

Choose a unit that represents delivered value: accepted work item, change deployed, incident fix or release. Define start/end events. “Time to PR” is incomplete if review, deployment or rework moves later.

Segment before looking at outcome:

- repository/service and team;
- task type: feature, defect, maintenance, migration, docs, test, incident;
- T0–T3 tier;
- size/complexity band chosen before completion;
- new versus familiar code and language/stack;
- agent mode: none, completion/chat, foreground, background/multi-agent;
- planned versus interrupt work.

Compare within segments. An agent-assisted dependency migration is not comparable to an unassisted typo, and one service's deployment frequency is not another service's regulated release train.

Prefer, in descending strength:

1. randomized assignment of eligible comparable tasks where ethical/practical;
2. stepped rollout where similar teams/services adopt at different times;
3. matched tasks/teams in the same period;
4. before/after history long enough to expose seasonality and release cycles.

Record adoption and non-adoption reasons. Volunteers, easy-task selection, novelty, model/vendor changes, staffing, deadlines and parallel platform work bias results. Describe an association unless the design supports a causal claim.

Show medians, percentiles, distribution and sample size—not averages alone.

## Use a balanced scorecard

Pick a small decision-relevant set, with definition, numerator/denominator, source, owner and cadence.

### Delivery and flow

- end-to-end cycle time split into active, review, CI and wait;
- throughput of accepted comparable work—not commits or PR count;
- queue age and abandoned work;
- DORA software-delivery measures at service level.

The DORA guide updated in January 2026 defines five measures: change lead time, deployment frequency, failed-deployment recovery time, change fail rate and deployment rework rate. It warns against targets, competitions and unlike-service comparisons; see the official [DORA metrics guide](https://dora.dev/guides/dora-metrics/).

### Quality and operability

- escaped defects by severity/users affected;
- change fail and deployment rework rates;
- rollback/fix-forward volume and time;
- reopened work and review-found defects;
- reliability/SLO impact;
- flaky tests and meaningful contract/mutation coverage where useful—not test-line count.

### Review and maintainability

- time to first substantive review and total wait;
- sampled/self-reported reviewer active time;
- review rounds caused by correctness, scope or missing evidence;
- change concentration in high-risk modules;
- accepted debt with owner and expiry.

### Developer experience and collaboration

Use several SPACE dimensions: satisfaction/well-being, perceived performance, collaboration/handoff, efficiency/flow and cognitive load. Activity is workflow context, not the goal. Survey users and reviewers; preserve anonymity.

### Security, privacy and compliance

- incidents and near misses by severity;
- secret/PII detections and whether exposure crossed the trust boundary;
- blocked unexpected egress or unauthorized tool actions;
- exceptions opened, expired and overdue;
- unapproved dependencies/integrations and attempted gate bypass;
- time to revoke, contain and recover in exercises/incidents.

Zero detected incidents can mean safety or weak detection. Pair counts with control coverage and exercises.

### Cost and product outcome

```text
total cost = seats + model/token usage + agent compute + CI/test environments
           + platform/security operations + reviewer time
           + rework and incident remediation
```

At team level, examine total cost per accepted comparable item and incremental cost per useful cycle-time/quality improvement. Include the product outcome the work intended to change—task success, adoption, support contacts, conversion, latency or another value measure.

## Keep operational definitions

```text
Name: Review rework rate
Question: Are candidate changes creating avoidable reviewer work?
Numerator: PRs requiring correctness/scope change after first review
Denominator: reviewed PRs in eligible T1 maintenance segment
Source: review labels + monthly sample audit
Exclusions: draft experiments, dependency bots, incident hotfixes
Owner: DevEx analyst
Caveat: labeling consistency; does not measure severity
```

Audit samples before trusting automated attribution. A human-authored commit may contain agent output; an agent-labeled PR may include human redesign. If attribution is unreliable, evaluate the workflow or adoption period instead of pretending per-change causality.

Do not create a “hallucination rate” without an observable definition. Count specific outcomes such as incorrect repository claims caught in review, fabricated dependencies, invalid commands, or tests reported as passed without execution.

## Interpret measures as a system

- Cycle time falls while reviewer active time/rework rise: the bottleneck moved to review.
- Throughput rises and change failures stay stable while confidence falls: inspect cognitive load and loss of understanding.
- Test count rises while escaped contract defects do not fall: coverage targets the wrong boundary.
- Cost improves for routine maintenance but worsens for migrations: retain one use case and redesign/stop the other.
- Security detections rise after monitoring improves: inspect severity and true-positive rate before declaring deterioration.

Avoid one composite “AI productivity score.” It hides trade-offs and invites gaming.

## Run retrospectives as experiments

During rollout, meet every 2–4 weeks. Publish definitions, samples, segments and missing data first. Bring an anonymized win, failure/near miss and ordinary task. Include users, reviewers, service/platform/security ownership as needed.

Ask:

1. What adoption decision are we answering?
2. What changed, for which segment, and with what uncertainty?
3. Where did time, defects, burden, risk or cost move?
4. Were there incidents, near misses or invisible review work?
5. What one change will we test, with owner, duration and stop criteria?

Example experiment:

```text
Hypothesis: contract-test evidence in the task brief reduces API review rework
Population: T2 API changes in orders-api for six weeks
Change: require consumer list + exact contract command before delegation
Primary signal: review rework rate in this segment
Guardrails: escaped contract defects, reviewer active time, cycle-time p90
Owner: Orders tech lead
Stop: any incompatible production event or >20% reviewer-time increase
Decision date: 2026-09-01
```

Update repository instructions only when a lesson is stable and repository-specific. Organization policy, enforcement, architecture decisions and temporary experiment notes have different sources of truth.

## Minimum viable plan

1. Choose one service, task segment, owner and eight-week decision.
2. Capture four to eight weeks of baseline when available.
3. Track cycle time, review time, escaped/review defects, change failures/rework, team experience, security incidents/near misses and total cost.
4. Record task tier/type and agent mode.
5. Review distributions and examples every two weeks.
6. Run one improvement experiment at a time.
7. Expand only when benefits survive quality, security, experience and cost guardrails.

The aim is not perfect attribution. It is a better, reversible decision.

Related: [rollout and quality gates](rollout-and-quality-gates.md).

Return to the [Handbook map](../../README.md).
