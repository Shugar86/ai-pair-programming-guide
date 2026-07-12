# Схемы выполнения

🌐 [English](../../en/operations/execution-topologies.md) · **Русский**

| | |
| :-- | :-- |
| **Аудитория** | Владельцы репозиториев, tech leads, проектировщики agent workflows |
| **Предпосылки** | Задача классифицирована; известны base SHA, acceptance criteria и action boundary |
| **Решение** | Выполнять работу в foreground, background или параллельно и как изолировать пишущих участников? |
| **Артефакт** | Execution graph с task contracts, ownership, порядком integration и limits |
| **Технические контроли** | Отдельные branches/environments, scoped tools и identity, resource limits, protected integration |

Три агента способны подготовить три патча быстрее одного разработчика. Но они также могут создать три несовместимых понимания задачи, конфликтующий lockfile и ни одного надёжного результата тестов. Схема полезна, только если повторяет структуру зависимостей самой работы.

> Распараллеливайте независимые evidence или реализации. Общие решения и файлы обрабатывайте последовательно.

## Выберите минимально достаточную схему

| Схема | Когда подходит | Главный риск | Минимальный контроль |
| :-- | :-- | :-- | :-- |
| Один foreground agent | T0/T1 с быстрой обратной связью | Незаметный scope drift | Live steering, diff и нужные checks |
| Один background agent | Ограниченная задача со стабильными acceptance criteria | Устаревшие предположения и избыточные полномочия без наблюдения | Ephemeral environment, лимит времени/стоимости, доказательный handoff |
| Несколько read-only agents | Карта репозитория, варианты, test design, review | Повторяющиеся или противоречивые выводы | Один вопрос на агента и назначенный автор synthesis |
| Несколько пишущих agents | Независимые компоненты за стабильным interface | File conflicts и несовместимые contracts | Непересекающиеся write sets и отдельная branch/environment для каждого |
| Cross-repository execution | Версионируемый contract меняется в нескольких сервисах | Частичный rollout и несовместимые deployed versions | Contract owner, compatibility window и общий rollout record |

Оставайтесь с одним агентом, если работа затрагивает одни файлы, требует частых design decisions или не проверяется по частям. Coordination time, merge risk, review load и correlated mistakes входят в стоимость.

## Сделайте task contract исполняемым

Каждому делегированному узлу нужны:

- repository и base commit SHA;
- outcome и наблюдаемые acceptance criteria;
- files/components в scope и protected paths;
- разрешённые, требующие approval и запрещённые tools/effects;
- точные validation commands и working directories;
- ожидаемый output: findings, patch, commit или draft PR;
- limits времени, стоимости и fan-out;
- stop conditions и человек, разрешающий неоднозначность.

Пример:

```text
Base: 8f35d51 в repo api
Tier: T1
Outcome: POST /orders принимает idempotency_key;
         повторный запрос возвращает исходный заказ.
Scope: только src/orders/** и tests/orders/**.
Allowed: менять scope; выполнить две команды ниже.
Ask: изменение public response или database schema.
Denied: network, dependencies, unrelated credentials.
Verify из корня repo:
  uv run pytest tests/orders -q
  uv run ruff check src/orders tests/orders
Deliver: patch, changed-file list, команды с exit codes, оставшиеся risks.
Stop: baseline failure, необходимость schema или scope expansion.
```

Contract задаёт operational context, но сам по себе не выдаёт и не ограничивает полномочия. Настройте ту же границу в execution environment.

## Представляйте multi-agent работу графом

Разделяйте по стабильным outputs, а не для имитации должностей:

```text
contract mapper ──> реализация A ──┐
                                   ├──> integrator ──> независимый verifier
test designer ────> реализация B ──┘
security review ───────────────────┘
```

Шесть правил сохраняют управляемость:

1. **Один outcome owner.** Назначенный coordinator разрешает противоречия и принимает интегрированный результат.
2. **Непересекающиеся write sets.** Если двум участникам нужны одни файлы, выполняйте работу последовательно или сначала создайте стабильную границу.
3. **Неизменные inputs.** Параллельные узлы получают одинаковые base SHA, contract version, task tier и acceptance criteria.
4. **Структурированные outputs.** Требуйте file references, assumptions, commands, results и unresolved questions, а не chat summary.
5. **Явный порядок integration.** Сначала объединяйте contracts и foundations, затем consumers; обновляйте stale branches до validation.
6. **Ограниченный fan-out.** Subagents не могут рекурсивно расширять работу без настроенного cap и понятной пользы.

Хорошо разделяются repository map/test inventory/security analysis, backend и frontend за опубликованной schema, независимые test design и implementation, platform adapters за общим conformance suite.

Плохие варианты: два агента рефакторят один module, конкурируют за lockfile или implementer и «reviewer» используют одни mutable environment и assumptions.

## Изолируйте Git state ветками и worktree

Linked worktree — удобный checkout дополнительной ветки:

```bash
# Выполнить в основном checkout после проверки status.
git status --short
git worktree add -b agent/orders ../wt-orders HEAD
git worktree add -b agent/web ../wt-web HEAD
git worktree list

# После integration, когда linked tree чист:
git worktree remove ../wt-orders
git branch -d agent/orders
```

В каждом tree проверьте `git rev-parse HEAD`, изолируйте databases и другие mutable services, сохраните patch/commit до cleanup и не применяйте forced removal для сокрытия незавершённой работы.

Worktree — **не sandbox**. Он использует общие repository data и обычно работает под теми же host identity, home directory, process namespace и network. T2 agent с правом записи также должен находиться в настоящей disposable environment. Текущее поведение описано в официальном [`git worktree` manual](https://git-scm.com/docs/git-worktree.html).

## Сузьте полномочия background agent

Background agent работает асинхронно со snapshot. Дайте ему меньше ambient authority, чем сессии под наблюдением:

- ephemeral environment и short-lived task branch;
- только назначенный repository и synthetic/test services;
- никаких production credentials и unrelated workspace access;
- deny-by-default network с allowlist необходимых destinations;
- limits wall-clock, token/compute, storage и fan-out;
- явное правило для commits и draft PR;
- automatic stop при baseline failure, security boundary, ambiguous migration и scope expansion.

Отчёт вернувшегося агента считайте утверждением. Проверьте base/head SHA, полный diff вместе с generated/dependency files, повторите checks в clean trusted environment и покажите blocked calls, skipped checks и assumptions.

Hosted products различаются. Например, GitHub сейчас описывает ephemeral environment и branch/PR workflow своего [cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent) и публикует отдельные [risks and mitigations](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/risks-and-mitigations). Перепроверяйте именно одобренные product, plan, settings и tool boundary.

## Остановитесь, когда схема перестала помогать

Сверните или перепроектируйте граф, если:

- agents постоянно меняют или отменяют одни строки;
- branches зависят от разных contract revisions;
- integration нельзя проверить до landing всех branches;
- coordinator объединяет summaries, не проверяя artifacts;
- background worker просит широкие credentials «для разблокировки»;
- стоимость review или failures растёт быстрее экономии времени.

Обычно нужны меньший concurrency, стабильный interface, более точный task contract или выделенная integration phase.

Следующие решения:

- [Cross-repository rollout и независимая проверка](cross-repo-and-verification.md)
- [Изоляция, credentials, network и action gates](../security/isolation-and-action-gates.md)
- [Rollout и quality gates](../governance/rollout-and-quality-gates.md)

Вернуться к [карте Handbook](../../README.ru.md).
