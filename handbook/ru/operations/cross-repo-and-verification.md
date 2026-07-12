# Несколько репозиториев и независимая проверка

🌐 [English](../../en/operations/cross-repo-and-verification.md) · **Русский**

| | |
| :-- | :-- |
| **Аудитория** | Владельцы сервисов, API/platform leads, integrators и reviewers |
| **Предпосылки** | Назначен contract owner, известны consumers, source of truth версионируется, задача классифицирована |
| **Решение** | Как провести совместимые изменения через репозитории и какими независимыми evidence доказать интегрированный результат? |
| **Артефакт** | Связанный rollout record и воспроизводимый verification handoff |
| **Технические контроли** | Protected repositories/CI, изоляция contracts/environments, независимые approval и release gates |

В событие orders API нужно добавить поле. Патч API прост; настоящее изменение затрагивает worker, analytics pipeline, порядок deployment и период сосуществования старых и новых версий. Единица безопасности — rollout, а не diff одного репозитория.

## Вынесите контракт из памяти агента

Назначьте устойчивый source of truth для каждого общего interface: OpenAPI, protobuf, AsyncAPI, event schema, package API, database contract или conformance suite. Зафиксируйте owner и versioning rules.

До правок составьте карту consumers:

| Consumer | Owner | Deployed versions | Contract revision | Compatibility risk |
| :-- | :-- | :-- | :-- | :-- |
| `orders-api` | Orders | 4.8, 4.9 | producer v1 | Может создавать обе формы |
| `billing-worker` | Billing | 2.3 | consumer v1 | Должен переносить additive field |
| `analytics` | Data | разные jobs | consumer v1 | Strict schema отклоняет неизвестные поля |

Не делайте карту только по code search. Проверьте deployments, generated artifacts, configuration и owners.

## Спроектируйте сосуществование до cutover

Предпочитайте ограниченный по сроку compatibility mechanism:

- additive schema changes и tolerant readers;
- versioned event или endpoint;
- adapter между old/new interfaces;
- expand/migrate/contract для database change;
- producer feature flag;
- dual read/write только с заранее спроектированными reconciliation и removal.

Укажите compatibility window, telemetry, removal owner и point of no return. «Слить все PR одновременно» — не стратегия совместимости.

## Используйте явный rollout sequence

1. **Опубликуйте contract.** Воспроизводимо сгенерируйте artifacts и выполните schema/conformance checks.
2. **Подготовьте tolerant consumers.** Разверните readers, принимающие обе формы.
3. **Постепенно включите producer.** Используйте flag, canary или ограниченную population с telemetry.
4. **Наблюдайте реальную совместимость.** Проверяйте contract и operational signals, не только unit tests.
5. **Мигрируйте остальных consumers.** Отслеживайте versions и owners в rollout record.
6. **Удаляйте compatibility последней.** Убедитесь, что old producer/consumer не остались, прежде чем убрать fields, adapters или flags.

Пример записи:

```text
Contract: schemas/order-created/v2.proto
Owner: Orders
Tier: T2
Producer: orders-api PR #412, feature flag order_event_v2
Consumers: billing-worker #98, analytics #771
Order: contract -> tolerant consumers -> 5% producer -> observe -> 100% -> retire v1
Evidence: conformance job, staging event IDs с редактированными payloads, dashboards
Stop: schema rejection, duplicate billing, lag/SLO breach
Rollback: выключить producer flag; consumers продолжают принимать v1
Removal owner/date: Orders, через 30 дней без v1 traffic
```

Linked PR могут быть механизмом доставки, но их количество не является контролем. Важны compatibility, ownership, observation и recovery.

## Сделайте проверку независимой

Фраза агента «тесты прошли» — не evidence. Проверка независимее, если не использует mutable environment и summary implementer и не позволяет verifier незаметно менять candidate.

Передайте verifier:

- исходные outcome и acceptance criteria;
- task tier, protected invariants и source-of-truth contracts;
- base SHA и полный candidate diff;
- заявленные commands/results и известные baseline failures;
- assumptions rollout/rollback.

Не передавайте только рассказ implementer: в нём может отсутствовать file, skipped check или assumption, вызвавшее defect.

### Подбирайте evidence по последствиям

| Слой | Evidence |
| :-- | :-- |
| Mechanical | Clean checkout, соблюдённый lockfile, точные commands и exit codes |
| Behavioral | Acceptance criteria, negative paths, boundary values и regressions |
| Contract | Producer/consumer, schema compatibility, воспроизводимость generated artifacts |
| Security | Authorization, secret/dependency scanning, unsafe input и egress checks |
| Operational | Migration rehearsal, flags, observability, load/failure behavior и recovery |
| Human | Intent, architecture, user impact, policy и residual risk review |

Для T0 могут быть достаточны repository citations. T1 требует relevant checks и human diff review. T2 добавляет independent CI/domain evidence и rollout. T3 требует separation of duties и authorized operational runbook; агент не является release authority.

По возможности проектируйте независимые test ideas до implementation. Для high-risk candidate используйте reviewer/test environment без возможности незаметно переписать candidate branch.

## Сохраните воспроизводимый handoff

Используйте проектную [запись о передаче работы](../../../templates/session-template.ru.md), когда работа пересекает agents, sessions, owners или repositories. Как минимум сохраните:

- repository, branch/worktree, base и head SHA;
- acceptance criteria и scope;
- changed components и durable decisions;
- exact command, working directory, exit code и relevant artifact для каждой проверки;
- baseline, introduced, unresolved и skipped failures;
- использованные permissions, destinations, tools/integrations и external effects;
- remaining work, owner, stop conditions, rollout и recovery state.

Редактируйте secrets, personal/customer payloads, внутренние incident details и private prompt transcripts. Если reviewers нужны sensitive materials, давайте ссылку на evidence store с access control.

## Проверяйте failure modes интеграции

Остановите rollout, если:

- repositories используют разные contract revisions;
- объявленное additive change ломает strict consumer;
- generated outputs не воспроизводятся;
- old/new versions не могут сосуществовать заявленное время;
- rollback восстанавливает code, но повреждает или оставляет data;
- verification выполнялась для более раннего branch state;
- ни один owner не знает, какие deployed versions остались.

Recovery может быть rollback или roll-forward. Выберите его до deployment по data compatibility, duration и point of no return.

Связанные контроли:

- [Схемы выполнения](execution-topologies.md)
- [Модель угроз и данные](../security/threat-model-and-data.md)
- [Rollout и quality gates](../governance/rollout-and-quality-gates.md)

Вернуться к [карте Handbook](../../README.ru.md).
