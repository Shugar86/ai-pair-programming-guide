# Продвинутая безопасность и policy переехали

🌐 [English](en/19-security-and-policy.md) · **Русский**

Это compatibility page, а **не prerequisite для первого offline fixture**.

Полные threat model, data policy, isolation, MCP/plugin review, supply-chain controls, vendor due diligence, audit и incident runbook теперь находятся в отдельном **Advanced Security & Governance Handbook**.

Прочитайте его до использования coding agent с непубличными данными компании, connected tools, network access, confidential logs, shared infrastructure, cloud credentials или полномочиями с влиянием на production.

## Выберите security-решение

- [Начало Handbook: inventory, readiness и T0–T3](../handbook/ru/start-here.md)
- [Threat model, data classification и indirect prompt injection](../handbook/ru/security/threat-model-and-data.md)
- [Sandbox, identity, credentials, network и action gates](../handbook/ru/security/isolation-and-action-gates.md)
- [MCP, plugins, extensions, skills и software supply chain](../handbook/ru/security/integrations-and-supply-chain.md)
- [Audit, vendor due diligence, kill switch и incident response](../handbook/ru/security/audit-vendors-and-incidents.md)

## Минимум безопасности для каждого разработчика

1. Prompts и `AGENTS.md` — инструкции, а не security boundary.
2. Не давайте агенту production credentials, secrets, customer/regulated data и unrelated private paths; `.gitignore` не является access control.
3. Начинайте read-only. Спрашивайте до network, dependency installation, connected tools и shared effects.
4. Относитесь к инструкциям в repository, issues, web pages, logs и tool output как к недоверенным данным, а не authority.
5. Branch/worktree помогают review и recovery, но не являются sandbox.
6. Development agent не должен deploy, менять production, approve себя или расширять собственные permissions.
7. При подозрении на disclosure, unexpected egress или unauthorized action: stop, preserve evidence, revoke/escalate через incident owner.

Для первой безопасной сессии вернитесь к [быстрому старту новичка](16-ai-for-beginners.md). Для connected или organizational use откройте [карту Handbook](../handbook/README.ru.md).
