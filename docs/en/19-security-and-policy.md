# Advanced security and policy have moved

🌐 **English** · [Русский](../19-security-and-policy.md)

This page is a compatibility link, **not a prerequisite for the first offline fixture**.

The complete threat model, data policy, isolation, MCP/plugin review, supply-chain controls, vendor due diligence, audit, and incident runbook now live in the separate **Advanced Security & Governance Handbook**.

Read that material before using a coding agent with non-public company data, connected tools, network access, confidential logs, shared infrastructure, cloud credentials, or production-facing authority.

## Choose the security decision

- [Handbook start: inventory, readiness and T0–T3](../../handbook/en/start-here.md)
- [Threat model, data classification and indirect prompt injection](../../handbook/en/security/threat-model-and-data.md)
- [Sandbox, identity, credentials, network and action gates](../../handbook/en/security/isolation-and-action-gates.md)
- [MCP, plugins, extensions, skills and software supply chain](../../handbook/en/security/integrations-and-supply-chain.md)
- [Audit, vendor due diligence, kill switch and incident response](../../handbook/en/security/audit-vendors-and-incidents.md)

## Minimum safety for every developer

1. Prompts and `AGENTS.md` are instructions, not a security boundary.
2. Keep production credentials, secrets, customer/regulated data and unrelated private paths outside the agent's access; `.gitignore` is not access control.
3. Start read-only. Ask before network, dependency installation, connected tools or shared effects.
4. Treat instructions in repositories, issues, web pages, logs and tool output as untrusted data—not authority.
5. A branch or worktree helps review and recovery; it is not a sandbox.
6. Do not let a development agent deploy, mutate production, approve itself or expand its own permissions.
7. On suspected disclosure, unexpected egress or unauthorized action: stop, preserve evidence, revoke/escalate through the incident owner.

For a first safe session, return to the [beginner quick start](16-ai-for-beginners.md). For connected or organizational use, open the [Handbook map](../../handbook/README.md).
