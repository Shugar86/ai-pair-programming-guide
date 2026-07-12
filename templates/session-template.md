# Work handoff record

🌐 **English** · [Русский](session-template.ru.md)

> Do not include secrets, credentials, raw personal/production data, private prompt transcripts, or sensitive payloads. Redact values and link to an access-controlled source when needed.

- **Task / issue:**
- **Owner:**
- **Contributor / agent mode:**
- **Repository:**
- **Branch / worktree:**
- **Base SHA:**
- **Head SHA:**
- **Started / updated:** YYYY-MM-DD HH:MM TZ

## Outcome and acceptance criteria

- Intended outcome:
- [ ] Criterion 1
- [ ] Criterion 2
- Out of scope:

## Current state

- Status: Not started | In progress | Ready for review | Blocked
- Summary of what now works:
- Important decisions and assumptions:
- Changed files / components:
- Dependency, schema, generated-code, security, or operational impact:

## Verification evidence

Record what actually ran. Use one row per command; do not replace exit codes with “passed.”

| Working directory | Exact command | Exit code | Result / relevant artifact |
| :-- | :-- | --: | :-- |
| `<path>` | `<command>` | `<code>` | `<result or artifact>` |

### Known failures

- Pre-existing at base SHA (include reproduction command/evidence):
- Introduced or unresolved:
- Skipped checks and reason:

## Repository state

```text
git status --short:

git diff --stat <base-sha>...HEAD (or working-tree equivalent):
```

- Commits / PR:
- Uncommitted or untracked work that must be preserved:
- External artifacts or environments created and cleanup owner:

## Remaining work

1. Next concrete step:
2. Additional work:
3. Blocker and owner who can resolve it:
4. Stop conditions / actions still requiring approval:

## Risks and security notes

- Remaining correctness/compatibility/operational risk:
- Permissions, network destinations, external tools/MCP/plugins used:
- Suspicious or blocked actions, secret detections, incidents/near misses:
- Rollout and rollback/roll-forward status:

## Resume instructions

1. Check out `<branch>` at `<expected SHA>` in `<path/environment>`.
2. Read `<issue/ADR/contract/source-of-truth links>`.
3. Reproduce the current state with `<exact command>`.
4. Continue with `<next step>`; do not `<known unsafe or duplicated action>`.
