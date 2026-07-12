# Rollout и quality gates

🌐 [English](../../en/governance/rollout-and-quality-gates.md) · **Русский**

| | |
| :-- | :-- |
| **Аудитория** | Engineering leaders, владельцы репозиториев/сервисов, platform и security partners |
| **Предпосылки** | Назначены use case и T0–T3; есть threat assessment, enforceable environment profile и baseline evidence |
| **Решение** | Кто владеет внедрением, куда его можно расширять и какие gates блокируют небезопасные merge/release? |
| **Артефакт** | Pilot charter, responsibility map, repository-readiness record, gate matrix и exception register |
| **Технические контроли** | Approved tool/data policy, identity и sandbox profiles, protected CI/branches/environments, code ownership и revocation |

Lead способен купить лицензии за день. Устойчивый rollout занимает больше времени: меняются repository quality, reviewer load, credentials, vendor contracts, incident response и ownership. Первый pilot должен ответить на ограниченный вопрос, а не доказать правильность покупки.

> Стандартизируйте безопасную зону для обычной работы; внимание людей направляйте на исключения и последствия.

## Назначьте ownership до выдачи доступа

| Область | Accountable owner | Ответственность |
| :-- | :-- | :-- |
| Business outcome | Product/engineering lead | Use cases, success/stop criteria, budget и решение о расширении |
| Engineering quality | Service/repository owner | Acceptance, tests, review, release и rollback |
| Security/privacy | Security/privacy owner | Threat model, data classes, controls и incidents |
| Platform | Developer-platform owner | Sandbox, identity, network, audit, integration registry и kill switch |
| Vendor/legal | Vendor/procurement owner | Contract, retention/training terms, subprocessors, renewal и exit |
| Measurement | Team lead + DevEx/analyst | Baseline, scorecard и privacy-preserving interpretation |

Ответственность за репозиторий остаётся у человека/команды из `CODEOWNERS`, service catalog или on-call rota. «Изменение сделал агент» — не owner.

Храните три durable policy artifacts:

1. organization policy для approved tools/modes, data classes и actions;
2. repository instructions с точными commands, paths, invariants и definition of done;
3. exception register с owner, reason, scope, compensating controls, approver, expiry и review date.

Instructions сообщают контекст. Соблюдение обеспечивают CI rules, branch/environment protection, workload identity, sandbox, network policy и deployment authorization.

## Проверьте readiness репозитория

Agent-ready repository прежде всего developer-ready. До write-capable T2 потребуйте:

- reproducible bootstrap и точные fast/full checks из clean checkout;
- lockfile или эквивалентный deterministic dependency mechanism;
- owners для critical paths, public contracts и generated artifacts;
- protected branches и required trusted status checks;
- актуальные sources of truth для API, schemas, migrations и architecture decisions;
- synthetic fixtures без production secrets и personal data;
- rollback или roll-forward для deployable changes;
- короткие repository instructions по проектному [шаблону](../../../templates/AGENTS.ru.md);
- рабочий incident/escalation path и manual development/release fallback.

Если readiness отсутствует, начните с T0, используйте T1 на disposable fixture или сначала улучшите repository/platform. Автономность усиливает и хорошую automation, и неоднозначность.

## Внедряйте по этапам

### Readiness

- инвентаризируйте model/harness modes, extensions, MCP, plugins и data flows;
- примите решения по threats, vendor и action policy;
- настройте sandbox, identity, egress, audit, branch и production separation;
- соберите baseline delivery/quality/security/experience/cost;
- определите support, incident, disablement и fallback procedures.

Этап завершён, когда команда знает, что mode читает, куда идут data, что он может делать, какой gate его остановит и кто владеет каждым решением.

### Ограниченный pilot

Выберите одну-две добровольные команды, небольшой набор repositories, фиксированные duration/budget и задачи T0/T1 плюс отдельные T2. Сохраните сопоставимый before-period, cohort или staged introduction и фиксируйте причины применения/неприменения агента.

Этап завершён, когда хотя бы один target outcome улучшился, а quality, security, experience, review load и cost остались в guardrails.

### Контролируемое расширение

Добавляйте repositories, tool capabilities и task tiers по одному. Повторно используйте централизованно проверенные environment/identity profiles. Требуйте repository readiness. Обучайте reviewers и incident responders, а не только prompt authors.

Этап завершён, когда ownership, telemetry, exceptions и quality gates масштабируются без зависимости от нескольких энтузиастов.

### Штатная эксплуатация

Регулярно пересматривайте scorecard, incidents и exceptions. После существенных vendor/tool changes проводите reassessment. Проверяйте revocation и manual fallback. Убирайте controls, которые создают cost без снижения measured risk, и усиливайте те, что не прошли tests/incidents.

## Размещайте quality gates на границах доверия

Не создавайте слабый стандарт для agent-authored code. Применяйте product definition of done и добавляйте evidence специфичных рисков.

| Уровень | Обязательные evidence и authority |
| :-- | :-- |
| **T0** | Repository citations; нет mutation; фактическая точность findings проверена |
| **T1** | Acceptance criteria, relevant checks в final state, полный human diff review, нет unrelated effects |
| **T2** | T1 + trusted CI, domain/code owner, dependency/contract/migration/security gate по ситуации, staged rollout/recovery evidence |
| **T3** | T2 + separation of duties, authorized operational runbook, rehearsal и protected production environment; agent не approve/deploy |

Каждый code handoff или PR должен показывать:

- outcome, acceptance criteria, tier, base/head SHA и affected components;
- exact commands/results доверенных checks;
- effects для dependencies, generated code, contract, migration, security и operations;
- skipped checks, baseline failures, assumptions и remaining work;
- rollout, stop signals и rollback/roll-forward для consequential changes.

Не вставляйте private chat transcripts в PR. Сохраняйте review evidence с редактированием sensitive values.

## Сохраняйте независимость проверки

Один агент может подготовить implementation и tests, но не может быть единственным источником утверждения об успехе. Protected CI даёт deterministic evidence, accountable reviewer принимает результат. Для T3 создатель candidate не может в одиночку approve и deploy.

Если contracts, environments или owners пересекают границы, используйте главу о [нескольких репозиториях и проверке](../operations/cross-repo-and-verification.md).

## Управляйте integrations и instructions как dependencies

В approved-mode inventory храните:

- product/mode/vendor и business owner;
- repositories и data classes;
- tools, MCP, plugins и destinations;
- credential scopes/expiry и runtime placement;
- retention/training setting и contract reference;
- review date, change trigger и disablement procedure.

Новый MCP server, editor extension, setup script или agent skill — executable supply-chain code. Проверяйте его по главе [интеграции и supply chain](../security/integrations-and-supply-chain.md).

Оставляйте `AGENTS.md` коротким. Ссылайтесь на authoritative ADR/schema вместо копирования истории. Проверяйте instruction precedence для каждого approved tool, не предполагайте portability. [ADR template](../../../templates/ADR-template.ru.md) хранит durable decisions, [handoff template](../../../templates/session-template.ru.md) — resumable work.

## Задайте stop conditions и degraded operation

Приостановите use case, если:

- появился secret, personal/restricted data, неожиданный destination или unauthorized action;
- mode обходит required checks или не может экспортировать audit evidence;
- доступ нельзя быстро отозвать;
- quality, review burden, cost или incidents нарушили pilot guardrails;
- vendor/tool change сделал approved threat/data model невалидной.

У процесса есть назначенный lead, disablement, revocation, evidence preservation, notification, recovery и blameless follow-up. Сохраните manual path для build, review, release и response при недоступном или запрещённом agent service.

## Поддерживайте лёгкий governance cadence

| Периодичность | Review |
| :-- | :-- |
| Каждое изменение | Evidence, effective permissions, gates и rollout risk |
| Каждые 2–4 недели pilot | Scorecard, team retro, incidents/near misses и friction |
| Ежеквартально или после material change | Mode inventory, scopes, destinations, retention, subprocessors, exceptions |
| Не реже раза в год | Threat model, policy, contract, training, kill-switch/fallback exercise |

Для regulated или production-capable modes увеличивайте частоту. Не превращайте governance в approval каждого промпта.

## Пример pilot charter

```text
Decision: расширить T1/T2 maintenance через восемь недель, только если guardrails соблюдены
Scope: payments-api; 12 volunteers; approved cloud PR mode
Eligible: T0/T1; T2 dependency updates через specialized gate; без T3
Owners: Payments lead, Platform, Security, Vendor Management, DevEx
Controls: isolated VM profile, scoped Git app, package-mirror egress, protected CI
Quality: service owner review; dependency/contract gates по ситуации
Stop: confirmed disclosure/unauthorized effect, unrecoverable audit, cost cap,
      существенный defect или reviewer-load breach
Evidence: baseline и scorecard; PR/handoff schema; incidents и near misses
Review/expiry: retro каждые две недели; pilot access истекает через восемь недель
```

Следующий шаг: спроектируйте решение и scorecard в главе [измерение и ретроспективы](measurement-and-retrospectives.md).

Вернуться к [карте Handbook](../../README.ru.md).
