# Командный rollout и governance переехали

🌐 [English](en/18-senior-playbook.md) · **Русский**

Это compatibility page, а не часть beginner sequence.

Материал для teams/seniors теперь находится в отдельном **Advanced Security & Governance Handbook**. Там rollout начинается после readiness, определения trust boundaries и настройки enforceable controls, а не с внедрения инструмента.

Он нужен владельцам repository, service, developer platform, security decision, vendor relationship или team pilot.

## Выберите командный маршрут

- [Начало Handbook: readiness, системные границы и T0–T3](../handbook/ru/start-here.md)
- [Rollout, ownership, readiness репозитория и quality gates](../handbook/ru/governance/rollout-and-quality-gates.md)
- [Сбалансированные метрики и ретроспективы](../handbook/ru/governance/measurement-and-retrospectives.md)
- [Audit, vendor review и incident response](../handbook/ru/security/audit-vendors-and-incidents.md)

## Что нужно знать отдельному разработчику

- Владение repository и service остаётся у людей.
- Instructions направляют поведение; policy обеспечивают CI, identity, sandbox, network и protected environments.
- Обычная локальная работа относится к T0/T1. Shared, consequential, production или sensitive work требует ответственных owners и более сильных gates.
- В consequential change агент не может быть единственными implementer, verifier, approver и release authority одновременно.

Для ежедневной работы используйте [core workflow](04-workflow.md) и [чек-листы по уровню риска](09-checklists.md). Для organizational adoption откройте [карту Handbook](../handbook/README.ru.md).
