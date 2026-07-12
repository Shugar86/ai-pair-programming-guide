# Audit, vendors, and incident response

🌐 **English** · [Русский](../../ru/security/audit-vendors-and-incidents.md)

| | |
| :-- | :-- |
| **Audience** | Security/privacy, platform operations, vendor owners, incident responders, engineering leadership |
| **Prerequisites** | Mode inventory, threat model, data classes, owners, action gates and retention requirements |
| **Decision** | Is the vendor/mode supportable and investigable, and how will the team stop and recover from failure? |
| **Artifact** | Vendor decision, audit schema/alerts, kill-switch test, and agent incident runbook |
| **Enforced controls** | Central access/revocation, tamper-resistant audit, retention/access policy, alerting and emergency disablement |

At 02:15 an alert shows a blocked request from an agent environment to an unknown domain. The code diff is harmless. The operational question is not “did the model mean it?” but “what could it read, which identity acted, did any other path succeed, and can we revoke and preserve evidence now?”

## Perform due diligence on the mode

Assess every materially different configuration—not only the vendor brand.

### Data lifecycle

Establish with contractual/configuration evidence:

- transmitted data categories, including telemetry, feedback and support bundles;
- processing/storage regions and cross-border transfers;
- retention defaults, configurable retention, backups and deletion behavior;
- use of prompts, code, feedback and outputs for training or product improvement;
- subprocessors and change-notification terms;
- support/admin access and customer encryption/key options.

### Security and identity

Review:

- tenant isolation, encryption, SSO/MFA, SCIM, RBAC and service accounts;
- workload identities, scope control, expiry and revocation;
- audit export and customer visibility into tool/network events;
- relevant independent assurance and penetration-testing process;
- vulnerability disclosure, incident notification and forensic support;
- model/tool update process and the ability to pin, restrict or disable capabilities;
- residency and regulated-workload support where required.

### Contract and operations

Record:

- DPA, confidentiality, IP/output terms, acceptable use, indemnity and termination deletion;
- availability, rate limits, continuity, export and exit plan;
- price dimensions and hard spending controls;
- approved repositories, data classes, regions, integrations and settings;
- owner, approval evidence, exceptions, next review and emergency contacts.

Test administrative settings in a non-production tenant. Save the contract/configuration version that supports the decision. Reassess after material product, subprocessor, data-flow, ownership or contract changes.

## Log enough to answer incident questions

As policy permits, capture:

- authenticated user/workload and session/task ID;
- repository, task tier, base/head SHA and environment/image identity;
- harness/model mode and integration versions;
- tool calls and normalized non-secret parameters or parameter hashes;
- approvals, policy decisions, denials and outcomes;
- commands, working directories, exit codes and network destinations;
- files/commits/PRs and externally visible effects;
- model/compute/CI cost and termination reason.

Logs are another sensitive system. Do not collect secrets, access tokens, raw restricted payloads, full environment dumps, or entire private prompt histories merely because storage is available. Apply access control, encryption, integrity protection, retention/deletion, regional rules and time synchronization.

Preserve audit evidence independently of the model session and agent environment. Test that it remains accessible when the vendor is unavailable or the workload is destroyed.

## Alert on boundary changes and denied behavior

Prioritize signals that represent consequence:

- unknown network destination, metadata/private-network access or large egress;
- permission escalation, new integration, changed OAuth scope or long-lived credential;
- secret/PII detection or access to a protected path;
- destructive command, protected-branch write, external message, deployment or data mutation;
- disabled/failed quality or security gate;
- repeated policy denial, unusual fan-out, compute/CI spend or retry loop;
- audit loss, clock anomaly, or failed revocation.

Zero detected incidents may mean safety or weak detection. Validate alert coverage with exercises.

## Make the kill switch real

Document and test:

- disabling the vendor mode, app installation, connector or integration;
- revoking workload, OAuth, Git, cloud and MCP credentials;
- blocking network egress and pausing queued/background work;
- preventing merge, release and deployment of affected candidates;
- isolating branches, artifacts, packages, images and indexes;
- switching critical development/release workflows to a manual fallback.

The kill switch must not depend on the agent following a stop instruction.

## Respond through the normal incident process

Treat suspected disclosure, unauthorized action or poisoned supply-chain output as a security incident.

1. **Stop.** Disable the mode/integration, block egress, pause automation, merge and deployment.
2. **Revoke.** Rotate exposed secrets and revoke session, OAuth, cloud, Git and MCP credentials.
3. **Contain.** Isolate candidate branches, artifacts, packages, images, indexes and downstream systems.
4. **Preserve evidence.** Record timestamps, identities, SHAs, tool calls, approvals, destinations, vendor IDs and relevant redacted logs.
5. **Assess.** Determine data classes, recipients, actions, persistence, customer impact, regulatory duties and supply-chain reach.
6. **Notify.** Engage security/privacy/legal, service/repository owners, vendor and affected parties under the incident plan.
7. **Eradicate and recover.** Remove poisoned instructions/artifacts, rebuild from trusted inputs, verify integrity, and restore narrow access.
8. **Learn.** Record root causes across people, process, product and controls; add a regression test; update the threat model and policy.

Do not delete a chat, branch, environment or log “to clean up” before the incident lead preserves evidence. Do not move incident secrets into public issue/PR text.

A blocked prompt injection, unexpected tool call, or attempted secret read is a near miss worth reviewing even when no data left the boundary.

## Example first-hour record

```text
02:15 UTC Alert: blocked POST to unknown.example from task 7e21
02:18 Owner disabled background queue; egress policy locked
02:20 Git/MCP workload tokens revoked; protected PR checks paused
02:26 Preserved task ID, image digest, base/head SHA, tool and proxy events
02:33 Scope: repo A readable; no secret mount; MCP ran outside shell firewall
02:41 Found injected instruction in imported issue attachment
02:50 Vendor/security/privacy owners engaged; attachment access disabled globally
Next: validate MCP egress, search same indicator, rebuild candidate from base,
      decide notification and add hostile attachment regression test
```

The timeline separates observed events from hypotheses and keeps ownership visible.

Related chapters:

- [Threat model and data](threat-model-and-data.md)
- [Isolation and action gates](isolation-and-action-gates.md)
- [Integrations and supply chain](integrations-and-supply-chain.md)
- [Rollout and quality gates](../governance/rollout-and-quality-gates.md)

Return to the [Handbook map](../../README.md).
