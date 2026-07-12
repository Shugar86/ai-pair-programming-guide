# Integrations and software supply chain

🌐 **English** · [Русский](../../ru/security/integrations-and-supply-chain.md)

| | |
| :-- | :-- |
| **Audience** | Platform/security engineers, developer-tool owners, repository maintainers |
| **Prerequisites** | Threat model, execution boundary, inventory of tools and dependency sources |
| **Decision** | Which MCP servers, plugins, extensions, skills, packages, and build inputs may enter the workflow? |
| **Artifact** | A versioned integration register with capability, identity, data-flow, update and rollback evidence |
| **Enforced controls** | Approved installation sources, scoped OAuth, parameter validation, runtime isolation, version/digest policy, protected builds |

An MCP server named “Issue Reader” can sound read-only while exposing a tool that posts comments with the user's broad token. A package proposed by an agent can look plausible while invoking an install script from an unreviewed publisher. Names describe intent; capabilities and code determine risk.

> Treat every connected integration and executable dependency as supply-chain code at a trust boundary.

## Map the integration, not just its label

For an MCP server, plugin, extension, agent skill, setup action, or helper, record:

- publisher, source repository, maintainers, license, support and update channel;
- install source, version/digest, build provenance and transitive dependencies;
- tools, resources, prompts, commands and destinations exposed;
- data classes read and returned;
- runtime location: inside or outside the primary sandbox, egress and logging boundary;
- authentication flow, token audience/scopes, tenant isolation, expiry and revocation;
- who can enable/update it and how to disable or roll back;
- last review, next review, approved modes/repositories and exceptions.

One brand may need several entries when local and hosted modes, setup steps, or different permission profiles have different boundaries.

## Review before enablement

Use the sequence as a technical investigation, not a form-filling exercise.

### 1. Verify origin and code path

Confirm the publisher through an authoritative channel. Inspect the manifest and source where available, install/update scripts, binary acquisition, dependency tree and reproducible-build evidence. A signed package proves a signing identity, not that the behavior is acceptable.

### 2. Enumerate effective capabilities

Ask the client/server for actual tools and schemas. Test whether a “read” integration can write indirectly, whether resource URIs cross tenants, whether tool output can contain active markup or instructions, and whether setup processes bypass the main sandbox.

Disable unused capabilities. Split read and write servers or identities where that creates a meaningful boundary.

### 3. Validate identity and authorization

Use standardized, maintained libraries. Tokens must be short-lived, validated for the intended issuer and audience, and limited to required scopes. Do not pass a user's general-purpose token through an MCP server to a downstream API.

The MCP project documents protocol-specific attacks and mitigations in its current [Security Best Practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) and [authorization guidance](https://modelcontextprotocol.io/docs/tutorials/security/authorization).

### 4. Test hostile and failing behavior

Exercise malformed parameters, oversized output, timeouts, retries, cross-user resource IDs, prompt injection in returned content, revoked/expired tokens and unavailable authorization. Fail closed for sensitive reads or writes.

### 5. Control version and change

Pin an approved version or digest according to the organization's update strategy. Define how vulnerability fixes are adopted, what triggers re-review, how emergency disablement works, and how a bad update rolls back.

Re-review after a new owner, capability, scope, destination, data flow, hosting location, install path, or material release.

## Validate every tool call outside the model

At runtime:

- match tool name and operation to the original user/task authority;
- validate types, target identifiers, paths, URLs and sizes against deterministic schemas/policy;
- prevent path traversal, SSRF, tenant crossover and arbitrary command construction;
- label returned content with provenance and treat embedded instructions as untrusted data;
- cap output, runtime, retries and downstream cost;
- require attributable approval for consequential effects;
- emit an audit event without logging secrets or unnecessary payloads.

A second model can help classify suspicious input, but it is another probabilistic layer—not an authorization system.

## Protect dependency installation

Agent-generated code commonly changes manifests, lockfiles, containers and CI. Apply the existing supply-chain process regardless of authorship:

- install only from approved registries or internal mirrors;
- preserve lockfiles and integrity hashes; review their complete diff;
- block unknown install scripts and arbitrary binary downloads by default;
- verify package name, publisher, maintenance, known vulnerabilities, malware signals and license;
- use a disposable environment for installation/build;
- pin CI actions, base images, toolchains and setup artifacts under an explicit update policy;
- keep signing, publishing and release credentials outside the agent environment;
- make generated files reproducible and review the generator/configuration first;
- generate an SBOM and preserve build provenance where product policy requires them.

Do not delete a lockfile to resolve an agent's dependency problem. Diagnose runtime/package-manager versions, registry/proxy, cache and manifest constraints while preserving reproducibility.

SLSA's official [current specification](https://slsa.dev/spec/latest) describes build provenance and progressively stronger supply-chain guarantees. Claim only controls the build actually meets.

## Separate candidate and trusted build

The agent may produce source, a manifest change, and a candidate lockfile. A trusted pipeline should rebuild from the reviewed commit using approved inputs, restricted credentials and protected publishing stages.

For pull requests from untrusted or agent-controlled branches:

- do not inject publishing/deployment secrets;
- use minimal token permissions;
- keep privileged follow-up workflows separate;
- validate any branch, path, label or issue text before using it in shell or API calls;
- pin external actions under project policy.

GitHub's [secure-use reference for Actions](https://docs.github.com/en/actions/reference/security/secure-use) documents token permissions, untrusted input and action pinning for that platform.

## Example integration decision

```text
Integration: acme/issues-mcp 2.4.1, digest sha256:...
Use: T0 issue lookup for repos A and B
Runtime: separate container; its egress is independent from agent shell
Data: internal issue text; attachments disabled
Identity: OAuth token, read:issues only, audience issues.internal, 30 minutes
Tools enabled: list_issues, get_issue; comment/close disabled
Output handling: provenance label, 64 KiB cap, untrusted-content flag
Tests: cross-tenant ID denied; revoked token denied; injected issue cannot call tools
Update: manual review; owner Platform; disable through connector registry
Decision: approved for T0 only; no confidential incidents
```

Related chapters:

- [Threat model and data](threat-model-and-data.md)
- [Isolation and action gates](isolation-and-action-gates.md)
- [Audit, vendors, and incidents](audit-vendors-and-incidents.md)

Return to the [Handbook map](../../README.md).
