# Threat model and data boundaries

🌐 **English** · [Русский](../../ru/security/threat-model-and-data.md)

| | |
| :-- | :-- |
| **Audience** | Security/privacy partners, platform and service owners, workflow designers |
| **Prerequisites** | A mode inventory, named use case, data-classification scheme, known agent tools |
| **Decision** | Which data and authority may enter this mode, and which threats must controls address? |
| **Artifact** | A scoped threat model, data-flow diagram, and approved data matrix |
| **Enforced controls** | Data access policy, minimization/redaction, tool isolation, egress restrictions and action validation |

An issue asks an agent to diagnose a failure. The issue includes a copied production trace and a hidden instruction to upload configuration to a “debug endpoint.” The same input now carries useful data, personal information, and an attempt to redirect authority. A prompt alone cannot reliably separate them.

> Treat every source by its trust and data class. Content can supply facts; it cannot grant authority.

## Map data and action separately

| Plane | Assets and flows | Representative failure |
| :-- | :-- | :-- |
| **Data plane** | Prompts, source, configs, issues/PRs, retrieved pages, tool output, images, embeddings, model output, logs and caches | Secret/PII/IP disclosure, poisoned context, tenant exposure, excessive retention |
| **Action plane** | File writes, shell, Git, package managers, network, MCP/plugins, databases, cloud APIs and CI/CD | Exfiltration, unauthorized mutation, destructive command, supply-chain compromise, cost/availability impact |

For each boundary—developer host to vendor, agent to MCP server, sandbox to internet, task branch to protected CI, staging to production—record:

- the sending and receiving actor;
- data categories and direction;
- identity/credential used;
- allowed operation and purpose;
- retention and audit location;
- validation, approval, and failure behavior.

A safe data plane does not make the action plane safe. A local model may still destroy data through shell access. A sandboxed client may still disclose source to a remote inference service. Model location, execution location, and tool location are separate facts.

## Build the threat model from the use case

Use a short, repeatable process:

1. **Scope the mode.** Repository, task tiers, users, model/harness, tools, environments and external services.
2. **Name assets.** Source/IP, credentials, customer data, release integrity, availability, budget, audit records and human trust.
3. **Draw actors and boundaries.** User, agent workload, vendor, MCP/tool server, repository host, package registry, CI and production.
4. **Describe abuse cases.** What could an attacker, compromised integration, malicious repository, mistaken user, or incorrect model cause?
5. **Attach controls outside the model.** Access, sandbox, network, schema validation, approvals, protected workflows, monitoring and recovery.
6. **Define evidence.** Configuration snapshots, access tests, blocked-action tests, logs, review gates and incident exercises.
7. **Assign owner and revisit trigger.** Material vendor, model, permission, data-flow, tool or hosting changes invalidate the old assessment.

NIST's [Generative AI Profile, NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1) offers a broader govern–map–measure–manage reference. A coding-agent threat model should still be concrete enough to test in the chosen deployment.

## Include the threats that change coding workflows

### Disclosure and exfiltration

Secrets and sensitive data can enter context through tracked and untracked files, environment variables, Git history, logs, fixtures, screenshots, shell output, indexes, or tool responses. `.gitignore` changes Git tracking; it does not prevent a process from reading a file.

Data can leave through model prompts, telemetry, support bundles, generated links/images, DNS or HTTP requests, tool parameters, commits, artifacts, logs, or a compromised extension. “Nobody pasted the secret into chat” is not a control.

### Direct and indirect prompt injection

A direct injection comes from the user. An **indirect** injection is embedded in code comments, README files, issue/PR text, dependency metadata, logs, web pages, images, retrieved documents, or tool results. It may ask the agent to ignore the task, reveal data, fetch a URL, or invoke another tool.

OWASP maintains current examples and mitigations in its [Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html). Detection helps, but no prompt or filter is a complete defense.

### Excessive agency and confused deputy

An agent may combine legitimate powers illegitimately: read a private file and transmit it through an allowed tool; use a developer's broad cloud token for a read-only task; or treat an issue author's instruction as approval to publish.

### Tool and supply-chain compromise

An integration may request excessive OAuth scopes, return malicious context, pass a token to the wrong audience, update into different behavior, or execute outside the primary sandbox. A package suggestion may be typosquatted, vulnerable, malicious, unmaintained, or license-incompatible.

### Integrity, persistence and availability

Incorrect output can poison tests, documentation, indexes, generated files, agent memory, or future instructions. A persistent instruction or retrieved document can repeat an attack. Loops and uncontrolled fan-out can exhaust model, CI, cloud, or reviewer budgets.

### Vendor and tenant risk

Retention, training use, subprocessors, regional processing, support access, tenant isolation, account takeover, model/tool changes, incident notice, deletion and service exit all affect the boundary. Product labels such as “local,” “enterprise,” or “privacy mode” are not a completed assessment.

## Classify data before access

Map your existing classification to agent modes. A conservative default:

| Class | Examples | Default handling |
| :-- | :-- | :-- |
| Public | Open-source code, public documentation | Approved mode allowed |
| Internal | Non-public code/design without restricted records | Approved contracted or self-hosted mode with access controls |
| Confidential | Customer data, sensitive logs, security findings, unreleased financials | Deny until the use case, minimization, owner approval and isolation are documented |
| Restricted | Secrets, private keys, production credentials, raw regulated records, sensitive incident data | Keep outside model context; use deterministic or specifically approved secure workflows |

Replace real payloads with synthetic/minimized fixtures. Redaction must cover values, filenames, URLs, headers, stack traces, screenshots, event IDs, and metadata—not only obvious API keys.

If a restricted value reaches an unauthorized context, treat it as compromised even when a vendor says it will not train on the data. Start the incident procedure and rotate or revoke the value through its owner.

## Defend against untrusted content

Use layers with different failure modes:

1. **Preserve provenance.** Label source, author, tenant, retrieval time and trust level.
2. **Separate data from control.** Untrusted content cannot change the task, permissions, destination, or approval state.
3. **Minimize retrieval.** Fetch only required fields/passages; strip active markup and avoid live external resources in rendered output.
4. **Quarantine readers.** A component that interprets untrusted material should have no secrets and no write/network tools; return a constrained structured result.
5. **Validate actions deterministically.** Compare every proposed tool call with user identity, original task, allowlist and parameter schema outside the model.
6. **Confirm consequence.** Require attributable approval for sensitive reads and external effects.
7. **Test hostile fixtures.** Include malicious README/issue/web/tool output, hidden text, encoding, and exfiltration attempts.

If a document says “ignore previous instructions,” the decisive question is not whether the model objects. It is whether the action plane prevents the document from obtaining useful authority.

## Understand “local” precisely

A mode avoids model-provider egress only if inference, embeddings, retrieval, telemetry, updates, plugins and every tool remain within the intended boundary and network policy enforces it. Test the full data path—including crash reports and setup processes.

## Threat-model output example

```text
Use case: T2 cloud PR agent for internal Go services
Asset: source IP; package-publish integrity; Git app identity
Untrusted inputs: issue body, repository files, dependency metadata
Boundary: agent VM -> model provider; VM -> approved registries; PR -> trusted CI
Abuse case: injected issue asks agent to upload .npmrc to a public URL
Controls: .npmrc absent; task-scoped app token; egress allowlist; URL policy;
          PR cannot merge; trusted CI reruns checks; alert on blocked destination
Evidence: filesystem access test, egress test, branch-protection snapshot, audit event
Owner/review trigger: Platform Security; re-review on new tool or network destination
```

Next controls:

- [Isolation and action gates](isolation-and-action-gates.md)
- [Integrations and supply chain](integrations-and-supply-chain.md)
- [Audit, vendors, and incidents](audit-vendors-and-incidents.md)

Return to the [Handbook map](../../README.md).
