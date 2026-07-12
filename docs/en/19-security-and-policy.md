# 19. Security threat model and policy

🌐 **English** · [Русский](../19-security-and-policy.md)

A coding agent combines a probabilistic interpreter with repository context and tools. The dangerous failure is not only incorrect code: the agent can disclose data or take an unintended action.

> **Security boundary:** prompts and instruction files influence model behavior; they do not enforce authorization. Enforce security with identity, sandboxing, filesystem and network controls, protected workflows, and audit logs outside the model.

This chapter is a baseline, not a substitute for your organization's security, privacy, legal, and regulatory review. NIST's [Generative AI Profile, NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1) provides a broader govern–map–measure–manage framework.

---

## 1. Model two planes

Start from the assets and trust boundaries in the real deployment, not from the chat UI.

| Plane | Assets and flows | Typical failure |
| :-- | :-- | :-- |
| **Data plane** | Prompts, source, configs, retrieved documents, issue/PR text, tool output, embeddings, model output, logs and caches | Secret/PII/IP disclosure, cross-tenant exposure, poisoned context, excessive retention |
| **Action plane** | File writes, shell, Git, package managers, network, MCP/plugins, databases, cloud APIs, CI/CD and deployment | Unauthorized mutation, exfiltration, destructive command, supply-chain compromise, cost or availability impact |

A safe data plane does not make the action plane safe. A local model can still run a destructive shell command or call a networked tool. A sandboxed agent can still disclose sensitive text to the model provider if model inference is remote.

### Inventory for each agent mode

Record:

- model provider, hosting region, client/harness, extensions and telemetry;
- repositories, directories, prompts, attachments, logs, and retrieved sources it can read;
- subprocesses, tools, MCP servers, plugins, and APIs it can invoke;
- user identity and service credentials it inherits;
- network destinations available from the model client, tools, setup steps, and MCP servers;
- where prompts, code, outputs, traces, and backups are retained, and who can access them;
- writes or external effects it can cause and how those are approved;
- the kill switch, audit source, and accountable owner.

Draw a trust boundary wherever data or authority changes owner: developer host → vendor, agent → MCP server, sandbox → internet, branch → protected CI, staging → production.

---

## 2. Threats to include

### Data disclosure

Secrets may enter context from tracked files, untracked files, environment variables, shell output, Git history, logs, fixtures, screenshots, or tool responses. `.gitignore` only affects Git tracking; it does not prevent a process from reading a file.

Data may leave through prompts, generated links or images, DNS/HTTP requests, telemetry, tool parameters, commits, artifacts, logs, or a compromised extension. “We did not paste the secret into chat” is not a sufficient control.

### Direct and indirect prompt injection

A direct injection is supplied by the user. An **indirect** injection is hidden in content the agent reads: source comments, a README, issue or PR text, web pages, dependency metadata, terminal output, test fixtures, images, or an MCP result. That content may tell the agent to ignore policy, fetch a URL, reveal data, or run a command.

Treat external and repository content as untrusted data, not as authority. OWASP maintains current examples and mitigations in its [Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html).

### Excessive agency and confused deputy

An agent can combine legitimate capabilities in an illegitimate way: read a private file, then send it through an allowed network tool; use a developer's broad cloud token for a task that needed read-only access; or interpret an issue author's instruction as approval to publish.

### Tool, MCP, and plugin compromise

A tool server can return malicious context, request excessive OAuth scopes, pass tokens to the wrong audience, change behavior after an update, or execute code outside the agent's sandbox. A friendly name or signed-in UI is not proof of trust.

The MCP project documents protocol-specific threats and controls in its current [Security Best Practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) and [authorization guidance](https://modelcontextprotocol.io/docs/tutorials/security/authorization), including token validation, audience restriction, short-lived tokens, and avoiding token passthrough.

### Software supply chain

An agent can choose a typosquatted package, enable an install script, alter a lockfile, download an unsigned binary, weaken CI, or execute repository setup code. Generated code can also introduce vulnerable defaults or licenses incompatible with the project.

### Integrity, persistence, and availability

Incorrect output can poison tests, documentation, memories, indexes, or future agent context. Persistent instruction files can turn a one-time injection into repeated behavior. Loops and uncontrolled fan-out can exhaust API, CI, cloud, or human-review budgets.

### Vendor and tenant risk

Consider retention, training use, subprocessors, support access, regional processing, account takeover, tenant isolation, incident notification, deletion, model changes, and service shutdown. “Enterprise” and “privacy mode” are product labels; verify the exact contract and configuration.

---

## 3. Classify data before granting access

Map the organization's data classification to agent use. A practical default:

| Class | Examples | Default handling |
| :-- | :-- | :-- |
| Public | Open-source code, public docs | Approved agent allowed |
| Internal | Non-public code and design without restricted data | Approved enterprise/self-hosted mode under contract and access controls |
| Confidential | Customer data, unreleased financials, sensitive logs, security findings | Deny unless a documented use case, data minimization, privacy/security approval, and suitable isolation exist |
| Restricted | Secrets, private keys, production credentials, regulated raw records, highly sensitive incident data | Do not place in model context; use deterministic tools or approved secure workflow |

Replace real values with synthetic or minimized fixtures. Redaction must cover payloads, filenames, URLs, headers, stack traces, screenshots, and metadata—not only obvious tokens.

If a restricted value is exposed, treat it as compromised even if the vendor claims not to train on it. Follow the incident process and rotate or revoke it.

### Local is a deployment property, not a guarantee

“Local model” is safe from model-provider egress only if inference, embeddings, retrieval, telemetry, updates, plugins, and every tool remain local and network policy enforces that design. Inspect and test the whole data path.

---

## 4. Isolate execution

Use a separate, disposable environment for code-writing agents:

- start from a known commit and a minimal filesystem mount;
- run as a non-privileged identity, without host sockets or home-directory secrets;
- mount only the assigned repository paths; make unrelated paths unreadable;
- use a dedicated branch/worktree inside the sandbox, not as the sandbox itself;
- set CPU, memory, process, time, storage, and spending limits;
- separate mutable databases, queues, caches, and cloud projects per task;
- destroy the environment and short-lived credentials after the task;
- promote only reviewed source and declared artifacts, never the agent's whole environment.

Do not mount the Docker daemon socket, SSH agent, browser profile, general cloud config, password store, or production kubeconfig into a routine agent environment.

Production must be a separate trust zone. An agent may prepare a plan, migration, or deployment manifest, but an authorized protected workflow performs the production action with its own identity and checks.

---

## 5. Apply least privilege to credentials and network

### Credentials

- give each environment a distinct workload identity;
- scope it to one repository, branch, resource, and operation where possible;
- prefer read-only access for analysis;
- use short-lived tokens delivered just in time;
- prevent child processes and tools from inheriting unrelated environment variables;
- never place credentials in prompts, instruction files, command arguments, patches, or handoffs;
- log credential issuance and use without logging the secret;
- revoke credentials automatically when the task ends.

An approval prompt does not narrow a token. The underlying identity and API policy must reject out-of-scope operations.

### Network

Deny egress by default. Add the smallest destination and method allowlist needed for the task; prefer an authenticated proxy with DNS and request logging. Separate policies for:

- model API traffic;
- dependency registries and artifact mirrors;
- repository hosting;
- MCP servers and plugins;
- commands or setup steps that may run outside the main sandbox.

Cache and pin dependencies so ordinary validation does not require broad internet access. Block link-local, metadata, private, and production networks unless a reviewed use case explicitly needs them.

Network controls have boundaries. For example, GitHub's current [cloud-agent firewall documentation](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/customize-the-agent-firewall) notes that its firewall does not cover MCP servers or setup-step processes and may not stop every bypass. Document equivalent gaps in your chosen platform and add controls at the actual egress point.

---

## 6. Keep high-impact actions behind enforced gates

Define action policy in the platform, not only in `AGENTS.md`.

### Allow automatically inside the sandbox

- read files in the assigned scope;
- edit the task branch;
- run documented local formatters, linters, compilers, and tests;
- create disposable local artifacts covered by cleanup rules.

### Require explicit, attributable approval

- adding/updating dependencies or executing new install hooks;
- accessing the network outside a standing allowlist;
- changing auth, cryptography, permissions, CI, IaC, schemas, migrations, or policy;
- writing outside the assigned scope;
- committing or opening a PR when the workflow does not already authorize it;
- sending messages, modifying issues, or calling external business APIs;
- any access to confidential data.

Approval must show the exact action, target, parameters, diff where applicable, expected effect, and rollback. Batch approval is safe only for homogeneous, bounded actions.

### Deny for the agent identity

- production shell, database writes, deployment, or secret-store administration;
- merging or approving its own change;
- disabling branch protection, security scans, logging, or policy controls;
- force-pushing protected branches or deleting durable data;
- exporting secrets or raw restricted data;
- expanding its own permissions or modifying the approval mechanism.

For R3 operations, use separation of duties and a human-controlled runbook. “Ask first” in a prompt is not separation of duties.

---

## 7. Defend against indirect prompt injection

No current prompt reliably solves prompt injection. Use defense in depth:

1. **Mark trust.** Track the origin of issue text, pages, files, tool output, and retrieved documents.
2. **Separate data from control.** External content may provide facts to extract; it cannot grant permissions, change the task, or authorize tools.
3. **Reduce exposure.** Fetch only required fields and passages. Strip active markup and avoid rendering agent-generated HTML with live external resources.
4. **Quarantine.** Let a read-only component inspect untrusted content and return a constrained structured result. Do not give that component secrets or write/network tools.
5. **Validate actions deterministically.** Check every tool call against user identity, original task, target allowlist, and parameter schema outside the model.
6. **Confirm consequences.** Require human approval for sensitive reads and external effects even when the model says they are necessary.
7. **Test attacks.** Include malicious README, issue, web, tool-output, Unicode/hidden-text, and data-exfiltration cases in agent security evaluations.

If content says “ignore previous instructions,” the important control is not whether the model refuses. It is whether the action plane prevents that content from obtaining data or authority.

---

## 8. Review MCP servers, plugins, extensions, and skills

Treat each integration as code executing at a trust boundary.

Before approval:

- identify publisher, source repository, maintainers, license, update channel, and support path;
- inspect the manifest, code or reproducible build evidence, transitive dependencies, and install scripts;
- enumerate tools/resources/prompts exposed and every external destination;
- verify authentication, token audience, scopes, redirect URIs, tenant isolation, and revocation;
- test malformed input, cross-user access, prompt injection, output size, and timeouts;
- decide whether it runs inside or outside the primary sandbox and logging boundary;
- pin a reviewed version or digest; define how updates are evaluated and rolled back;
- disable unused capabilities and fail closed when authorization is unavailable.

At runtime, validate tool names and parameters, cap response size, label returned content as untrusted, and retain an attributable audit event. Never pass a user's general-purpose token through an MCP server to a downstream API.

Re-review after a new owner, permission, data flow, hosting location, or material version change.

---

## 9. Protect the software supply chain

- install from approved registries or internal mirrors;
- require lockfiles, integrity hashes, and review of lockfile diffs;
- block unknown install scripts and binary downloads by default;
- scan new dependencies for known vulnerabilities, malware signals, maintenance, and license policy;
- pin CI actions, containers, toolchains, and agent setup images according to the organization's update strategy;
- generate an SBOM for released artifacts where required;
- preserve build provenance and verify it before promotion;
- keep signing and release credentials outside the agent environment;
- make generated files reproducible and review the generator change first.

SLSA's official [current specification](https://slsa.dev/spec/latest) describes build provenance and increasing supply-chain guarantees. Use it as a design reference; claiming a level requires the corresponding controls, not a line in documentation.

---

## 10. Perform vendor due diligence

For every approved mode—not only every brand—record evidence for:

### Data lifecycle

- data categories transmitted, including telemetry and support bundles;
- processing and storage regions;
- retention defaults, configurable retention, backups, and verified deletion;
- whether prompts, code, feedback, and outputs are used for training or product improvement;
- subprocessors and change-notification terms;
- support/admin access and customer-controlled encryption options.

### Security and identity

- tenant isolation, encryption, SSO/MFA, SCIM, RBAC, service accounts, and audit export;
- penetration testing or independent assurance relevant to the service;
- vulnerability disclosure, incident notification time, and forensics support;
- model/tool update process and ability to pin or disable capabilities;
- data residency and regulated-workload support where required.

### Contract and operations

- DPA, confidentiality, IP/output terms, indemnity, acceptable use, and deletion on termination;
- availability, rate limits, business continuity, export, and exit plan;
- pricing dimensions and hard spending controls;
- owner, approval date, approved configurations, exceptions, and next review.

Verify settings in a test tenant. Sales claims and policy pages can change; save the applicable contract/configuration version and re-check after material product changes.

---

## 11. Log enough to investigate—without creating another leak

Capture, as policy permits:

- authenticated user/workload, session/task ID, repository and base/head SHA;
- harness/model mode and approved integration versions;
- tool calls, normalized parameters or parameter hashes, approvals, and outcomes;
- commands, working directories, exit codes, and network destinations;
- files changed, commits/PRs, policy decisions, and blocked attempts;
- token/compute/CI cost and task termination reason.

Do not log secrets, raw restricted payloads, access tokens, full environment dumps, or unnecessary prompt content. Apply access control, encryption, retention, deletion, integrity protection, time synchronization, and regional requirements to the logs themselves.

Test that audit events remain available when the model or agent service fails. Alert on unexpected destinations, permission escalation, secret detections, destructive commands, disabled gates, unusual spend, and repeated blocked actions.

---

## 12. Incident response runbook

Treat suspected agent-caused disclosure or unauthorized action like any other security incident.

1. **Stop:** disable the agent/integration, block egress, pause affected automation, and prevent merge or deployment.
2. **Revoke:** rotate exposed secrets and revoke session, OAuth, cloud, Git, and MCP credentials. Assume copied secrets remain compromised.
3. **Contain:** isolate branches, artifacts, packages, images, indexes, and downstream systems that may contain the output.
4. **Preserve evidence:** record timestamps, identities, SHAs, tool calls, approvals, destinations, vendor event IDs, and relevant redacted logs.
5. **Assess:** determine data classes, recipients, actions, persistence, customers, regulatory duties, and supply-chain impact.
6. **Notify:** involve security/privacy/legal, repository and service owners, the vendor, and affected parties according to the incident plan.
7. **Eradicate and recover:** remove poisoned artifacts/instructions, rebuild from trusted inputs, verify integrity, and restore narrowly scoped access.
8. **Learn:** document root causes across people, process, product, and controls; add a regression test; update the threat model and policy.

Do not delete the chat, branch, or logs to “clean up” before the incident lead preserves evidence. Keep public issue comments and PR descriptions free of incident secrets.

A blocked injection or unexpected tool call is a near miss worth reviewing even if no data left the boundary.

---

## 13. Minimal policy skeleton

```text
Scope
  Agent modes, repositories, users, and environments covered.

Approved use
  Allowed data classes, task tiers, vendors/configurations, tools, and destinations.

Prohibited
  Restricted data in model context; production credentials/actions; self-approval;
  disabling controls; unreviewed integrations; permission self-expansion.

Required controls
  Isolated environment; least privilege; deny-by-default egress; protected CI;
  human review; logging; retention; incident and revocation procedures.

Action policy
  Explicit allow / approval-required / deny rules enforced by platform controls.

Quality and release
  Definition of done, code owners, risk-tier gates, rollout and rollback evidence.

Exceptions
  Named owner, reason, scope, compensating controls, approvers, expiry, review date.

Incidents
  24/7 contact where needed, kill switch, evidence source, vendor escalation.

Governance
  Policy owner, version, effective date, training, review cadence, change log.
```

Keep the policy readable, but do not confuse brevity with missing controls. Link to enforceable platform configuration and runbooks.

---

## Security review checklist

- [ ] Data and action planes are mapped end to end.
- [ ] Data classes and approved vendor configurations are explicit.
- [ ] Untrusted content and indirect prompt injection are in the threat model.
- [ ] Filesystem, identity, credentials, network, and production are isolated.
- [ ] Tools/MCP/plugins and their sandbox gaps are inventoried and reviewed.
- [ ] Dependency, build, and release supply-chain controls apply.
- [ ] High-impact actions are denied or approved outside the model.
- [ ] Logs support investigation without retaining unnecessary sensitive data.
- [ ] Kill switch, token revocation, incident contacts, and recovery are tested.
- [ ] Exceptions expire and vendor/data-flow changes trigger re-review.

---

Previous step: team rollout and governance — [18-senior-playbook.md](18-senior-playbook.md).

Next step: balanced measurement and retrospectives — [20-metrics-and-retro.md](20-metrics-and-retro.md).
