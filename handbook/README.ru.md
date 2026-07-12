# Advanced Security & Governance Handbook

🌐 [English](README.md) · **Русский**

Это углублённый справочный слой для команд, которые вышли за пределы локальной обратимой сессии с coding agent. Он охватывает connected tools, background и multi-agent execution, конфиденциальные данные, общие системы, production boundaries, внедрение в организацию и измерение результата. Его читают по возникшему решению, а не как линейный beginner-учебник.

Это **не следующий урок для новичка**. Начните с [оглавления курса](../docs/README.ru.md). Курс сначала вводит локальную парную работу и отправляет сюда только тогда, когда в задаче появляются connected tools, чувствительные данные, общие side effects или production-последствия.

Используйте handbook до включения cloud/background agents в непубличных репозиториях, MCP или plugins, широкого shell/network access, общих изменений, CI/IaC, migrations, чувствительных данных и workflows с влиянием на production. Если эти термины пока незнакомы, продолжайте курс: главы 15–19 вводят их в контексте.

## Выберите маршрут

| Ваша роль или решение | Маршрут |
| :-- | :-- |
| Владелец репозитория или сервиса | [Начните здесь](ru/start-here.md) → [схемы выполнения](ru/operations/execution-topologies.md) → [несколько репозиториев и независимая проверка](ru/operations/cross-repo-and-verification.md) |
| Security или platform engineer | [Начните здесь](ru/start-here.md) → [модель угроз и данные](ru/security/threat-model-and-data.md) → [изоляция и action gates](ru/security/isolation-and-action-gates.md) → [интеграции и supply chain](ru/security/integrations-and-supply-chain.md) → [audit и incidents](ru/security/audit-vendors-and-incidents.md) |
| Engineering lead, внедряющий агентов | [Начните здесь](ru/start-here.md) → [rollout и quality gates](ru/governance/rollout-and-quality-gates.md) → [измерение и ретроспективы](ru/governance/measurement-and-retrospectives.md) |
| Privacy, procurement или vendor owner | [Модель угроз и данные](ru/security/threat-model-and-data.md) → [audit, vendors и incidents](ru/security/audit-vendors-and-incidents.md) |
| Ревьюер существенного изменения | [Уровни задач](ru/start-here.md#классифицируйте-задачу-один-раз) → [независимая проверка](ru/operations/cross-repo-and-verification.md#сделайте-проверку-независимой) → [quality gates](ru/governance/rollout-and-quality-gates.md#размещайте-quality-gates-на-границах-доверия) |

## Канонические уровни задач

Во всём handbook действует одна шкала:

| Уровень | Значение | Примеры |
| :-- | :-- | :-- |
| **T0 — только чтение** | Нет изменений; разрешено ограниченное чтение из утверждённой внешней системы | Объяснить код, найти consumers, прочитать issue через утверждённую read-only integration |
| **T1 — локальный и обратимый** | Ограниченное локальное изменение без общих side effects и с быстрым восстановлением | Точечный fix в отдельной ветке с локальными тестами |
| **T2 — общий или существенный** | Изменение внешней/общей системы, новые или неограниченные сетевые полномочия, dependencies, contracts, persistent data, CI/IaC или несколько систем | Dependency upgrade, изменение API, подготовка migration, cloud-agent PR |
| **T3 — критический** | Production, sensitive data, security boundaries, широкие credentials, необратимое или сложное восстановление | Production migration, access-control change, deployment automation |

Если признаки относятся к разным уровням, используйте самый высокий. Read-only не означает автоматически низкое влияние: чувствительные данные повышают уровень даже без записи. Понижайте уровень только реальным сокращением полномочий или последствий: например, заменив production синтетическими данными и одноразовой средой.

## Карта Handbook

### Вход и рабочая модель

- [Начните здесь: readiness, системные границы и уровни задач](ru/start-here.md)

### Operations

- [Схемы выполнения](ru/operations/execution-topologies.md): foreground, background, multi-agent, worktrees и task contracts.
- [Несколько репозиториев и независимая проверка](ru/operations/cross-repo-and-verification.md): совместимость, порядок rollout, независимые evidence и handoff.

### Security

- [Модель угроз и границы данных](ru/security/threat-model-and-data.md): data/action planes, prompt injection, классификация и trust boundaries.
- [Изоляция и action gates](ru/security/isolation-and-action-gates.md): sandbox, credentials, network, отделение production и технический allow/ask/deny.
- [Интеграции и software supply chain](ru/security/integrations-and-supply-chain.md): MCP, plugins, extensions, skills, dependencies и provenance.
- [Audit, vendors и incident response](ru/security/audit-vendors-and-incidents.md): due diligence, безопасная telemetry, kill switch, реагирование и recovery.

### Governance

- [Rollout и quality gates](ru/governance/rollout-and-quality-gates.md): ownership, readiness репозитория, pilot, approvals и exceptions.
- [Измерение и ретроспективы](ru/governance/measurement-and-retrospectives.md): baseline, segmentation, DORA, SPACE, cost, security и experiments.

## Как работать с главой

Каждая глава начинается с пяти полей:

- **Аудитория:** кто принимает или проверяет решение.
- **Предпосылки:** какие факты и возможности уже должны существовать.
- **Решение:** на какой конкретный вопрос отвечает глава.
- **Артефакт:** какой устойчивый результат нужно сохранить.
- **Технические контроли:** какие границы реализуются вне модели.

Артефакт важнее истории чата. Prompts и repository instructions сообщают намерение; identity, sandbox, network policy, protected workflows и audit mechanisms обеспечивают полномочия.

Поведение продуктов меняется быстрее модели контроля. Времязависимые утверждения handbook ссылаются на первичные источники — перепроверяйте именно используемые product, mode, plan и configuration.

## Связанные шаблоны проекта

- [Инструкции репозитория](../templates/AGENTS.ru.md)
- [Architecture decision record](../templates/ADR-template.ru.md)
- [Запись о передаче работы](../templates/session-template.ru.md)

Шаблоны сохраняют контекст и доказательства, но не создают security boundary.
