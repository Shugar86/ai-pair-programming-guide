# Начните здесь: readiness и системные границы

🌐 [English](../en/start-here.md) · **Русский**

| | |
| :-- | :-- |
| **Аудитория** | Владельцы репозиториев/сервисов, engineering leads, security и platform partners |
| **Предпосылки** | Освоен core workflow; назначены use case и владелец; baseline репозитория воспроизводим |
| **Решение** | Готов ли этот режим агента к этой задаче и какой у неё уровень? |
| **Артефакт** | Одностраничный mode inventory и рабочее соглашение |
| **Технические контроли** | Identity, filesystem, network, защита branch/environment, audit и kill switch |

Команда хочет поручить background agent «разобрать backlog». Заманчиво начать с хорошего промпта. Полезнее выбрать одну задачу, определить доступные агенту данные и действия и решить, какие контроли сохранят силу, даже если агент полностью неверно поймёт промпт.

> Модель интерпретирует намерение. Окружающая система выдаёт полномочия. Проектируйте обе части.

## Поймите, какой системой вы управляете

Не говорите об «агенте» как об одном компоненте. Зафиксируйте:

- model provider и место inference;
- client или agent harness, который собирает контекст и вызывает модель;
- files, prompts, issues, web pages, logs, indexes и tool results, доступные для чтения;
- shell, Git, network, MCP, plugins, databases, cloud APIs и CI/CD, доступные для вызова;
- user/workload identity и credentials, наследуемые каждым subprocess;
- места хранения prompts, code, outputs, traces и backups;
- возможные writes и внешние effects;
- кто одобряет, проверяет, отключает и расследует этот режим.

Инвентарь проще строить в двух плоскостях:

- **data plane** переносит source, prompts, retrieved content, outputs, logs и caches;
- **action plane** переносит file writes, commands, network requests, Git operations, API calls и deployments.

Локальный client может обращаться к hosted model. Локальная модель может использовать сетевой plugin или разрушительный shell. Git worktree изолирует состояние репозитория, но не host files, credentials, processes и network. Стройте полный маршрут, не доверяйте названию продукта.

## Проверьте входные prerequisites

До T2/T3 команда должна ответить «да»:

1. Можно ли из clean checkout выполнить bootstrap и нужные checks точными командами?
2. Назначены ли owner репозитория/сервиса и owner режима агента?
3. Известны ли data classes, protected paths, public contracts и production boundaries?
4. Могут ли технические контроли ограничить filesystem, credentials, network, shared services и Git targets?
5. Независимы ли protected CI и human review от проверяемой сессии агента?
6. Можно ли отозвать доступ и отключить режим без сотрудничества агента?
7. Доступны ли audit evidence, incident contacts, rollback/roll-forward и manual fallback?

Если нет, понизьте задачу до T0/T1, улучшите readiness репозитория/платформы или подключите отсутствующего владельца. Строка в `AGENTS.md` не заменяет отсутствующий enforcement mechanism.

## Классифицируйте задачу один раз

Используйте один уровень в task brief, policy, review и metrics:

| Уровень | Последствия | Режим по умолчанию | Минимальный gate |
| :-- | :-- | :-- | :-- |
| **T0 — только чтение** | Нет изменений; допустимо утверждённое ограниченное чтение из внешней системы | Read-only foreground/background analysis | Проверка источников, объёма данных, ссылок на репозиторий и утверждений |
| **T1 — локальный и обратимый** | Ограниченное workspace change без shared effect | Изолированная local branch/worktree | Нужные checks и чтение diff человеком |
| **T2 — общий или существенный** | Изменение внешней/общей системы, новые или неограниченные сетевые полномочия, dependency, contract, migration, CI/IaC, persistent/shared system | Изолированная среда со scoped identity | Domain owner, protected CI и evidence rollout/rollback |
| **T3 — критический** | Production, sensitive data, security boundary, broad credential, необратимое/сложно восстанавливаемое действие | Агент анализирует или готовит draft; операция под контролем человека | Separation of duties и авторизованный runbook |

Количество файлов не определяет уровень. Однострочная правка permissions может быть T3, а большое generated change — T1, если оно локально, воспроизводимо и одноразово.

Повышайте уровень вместе с uncertainty, blast radius, sensitivity и recovery time. Ограниченное чтение из утверждённой внешней системы может оставаться T0; чувствительные данные или неутверждённая передача данных — нет. Понижайте только изменением системы: synthetic вместо customer data, read-only вместо write, disposable project вместо production, adapter вместо breaking cutover.

## Зафиксируйте mode inventory

Ведите отдельную запись на каждый существенно различающийся режим, а не только на vendor:

```text
Mode: Acme cloud background agent для repo payments-api
Owner: Developer Platform; service owner: Payments
Approved tasks: T0/T1 и отдельные T2 pull requests
Data: internal source; без restricted customer payloads и secrets
Reads: назначенные repository и issue; без sibling repositories
Actions: task branch, документированные tests, approved package mirror
Identity: short-lived app token с доступом к одному repository
Network: model service, Git host, internal package mirror
Retention/configuration: ссылка на contract и admin settings
Human gates: CODEOWNERS, protected CI, release environment approval
Stop: unexpected egress, credential request, baseline failure, scope expansion
Disable/revoke: platform runbook и on-call contact
Last reviewed / next review: даты
```

Запись должна ссылаться на configuration evidence, а не повторять marketing claims.

## Напишите рабочее соглашение

Для каждого use case задайте:

- outcome и допустимые task tiers;
- разрешённые repositories, data classes, tools и destinations;
- action matrix: automatic, approval-required, denied;
- quality evidence и reviewers;
- лимиты cost/time и stop conditions;
- владельца incident, rollback и manual fallback;
- expiry или review date.

Соглашение выражает намерение. Реализуйте high-impact rules в platform policy, workload identity, sandbox configuration, branch protection, CI/CD environments и audit alerts.

## Выберите следующую главу

- Нужен дизайн foreground/background/multi-agent? Читайте [схемы выполнения](operations/execution-topologies.md).
- Меняются несколько сервисов или нужна проверка существенного изменения? Используйте [cross-repository работу и независимую проверку](operations/cross-repo-and-verification.md).
- Нужно описать данные и атаки? Начните с [модели угроз и данных](security/threat-model-and-data.md).
- Настраиваете sandbox, credentials, network или approvals? Читайте [изоляцию и action gates](security/isolation-and-action-gates.md).
- Включаете MCP/plugins или package installation? Прочитайте [интеграции и supply chain](security/integrations-and-supply-chain.md).
- Готовите командный pilot? Используйте [rollout и quality gates](governance/rollout-and-quality-gates.md).

Более широкую модель govern–map–measure–manage предлагает NIST в [Generative AI Profile, NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1). Здесь эти вопросы применены именно к coding-agent workflows.

Вернуться к [карте Handbook](../README.ru.md).
