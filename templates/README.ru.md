# Шаблоны

🌐 [English](README.md) · **Русский**

Эти файлы превращают контекст репозитория, долгосрочные решения и незавершённую работу в проверяемые артефакты. Копируйте только нужный шаблон, заменяйте все placeholders, назначайте владельца и дату пересмотра.

Если это ваш первый день с агентом, начните с двух маленьких шаблонов в [`starter/`](starter/): [карточки задачи](starter/task-card.ru.md) перед правкой и [короткой записи](starter/session-note.ru.md) после неё. Полные repository, ADR и handoff templates ниже — справочный материал для реального проекта и командной работы.

| Шаблон | Для чего | Для чего не подходит |
| :-- | :-- | :-- |
| [`starter/task-card.ru.md`](starter/task-card.ru.md) | Одна маленькая учебная или локальная задача | Архитектура, policy или существенная общая работа |
| [`starter/session-note.ru.md`](starter/session-note.ru.md) | Короткий итог или просьба о помощи | Secret store или полный handoff проекта |
| [`AGENTS.ru.md`](AGENTS.ru.md) | Короткие инструкции репозитория: карта, точные команды, инварианты, definition of done, защищённые пути, action policy | Security enforcement, история архитектуры, общий учебник или примеры нескольких стеков |
| [`ADR-template.ru.md`](ADR-template.ru.md) | Существенное долгосрочное решение с evidence, вариантами, security, rollout, rollback, validation и условием пересмотра | Обычная деталь реализации или пока лишь обсуждаемая в чате идея |
| [`session-template.ru.md`](session-template.ru.md) | Воспроизводимый handoff между людьми, агентами, сессиями, ветками и репозиториями | Дамп приватного чата, хранилище секретов, дневник или замена issue/PR |

---

## Инструкции репозитория

Скопируйте [`AGENTS.ru.md`](AGENTS.ru.md) в корень целевого репозитория как `AGENTS.md`, затем:

1. Замените каждый placeholder `<...>`.
2. Проверьте каждую команду из указанного рабочего каталога в чистом checkout.
3. Ссылайтесь на авторитетные schemas, ADR и policies, не дублируйте их.
4. Добавляйте более узкие вложенные instructions, только если разрешённые агентские tools определяют их precedence и вы его проверили.
5. Назначьте владельца и повторяйте проверку после изменений build, layout, policy или tool.

Instruction file помогает агенту выбрать действие, но не может запретить доступ к файлу, network egress, использование credentials, push, merge или deploy. Эти границы обеспечивают sandbox, identity/network policy, protected CI/CD и human authorization. См. [Advanced Security & Governance Handbook](../handbook/README.ru.md).

Держите примеры отдельно от действующего instruction file. Скопированный блок для другого стека создаёт противоречивые команды и устаревшие версии.

---

## Architecture decision records

Используйте ADR, если решение влияет на публичный контракт, trust boundary, data model, dependency strategy, deployment/rollback, владение модулями или долгосрочную стоимость эксплуатации.

Рекомендуемый процесс:

1. Скопируйте [`ADR-template.ru.md`](ADR-template.ru.md) в `docs/adr/ADR-NNN-short-title.md`.
2. Установите статус `Proposed`, назовите owners и decision drivers.
3. Приложите evidence и сравните правдоподобные варианты.
4. Зафиксируйте security/privacy impact и исполняемые rollout, rollback и validation plan.
5. Меняйте статус, когда решение принято, отклонено, заменено или выведено из действия.
6. Пересматривайте в указанную дату или по trigger.

ADR хранит ответ «почему». В repository instructions оставляйте только стабильные команды, пути и инварианты, нужные при реализации.

---

## Записи о передаче работы

Используйте [`session-template.ru.md`](session-template.ru.md), когда работа продолжается асинхронно, переезжает в другую среду или не полностью отражена в PR.

Хороший handoff позволяет следующему участнику без догадок ответить:

- Каковы репозиторий, branch/worktree, base SHA и head SHA?
- Какой результат и критерии приёмки?
- Что изменено и что осталось?
- Какие точные команды, откуда и с какими exit codes выполнялись?
- Какие падения были исходными, внесёнными или проверки пропущены?
- Какие permissions, tools, external effects, risks и approvals остались?
- Как безопасно воспроизвести состояние?

Не вставляйте в handoff secrets, production/customer payloads и полные приватные prompt transcripts. Отредактируйте данные и дайте ссылку на подходящую защищённую систему.

---

## Правило источника истины

Не поддерживайте один факт во всех трёх артефактах:

- ADR: **почему принято долгосрочное решение**;
- repository instructions: **как правильно работать здесь сейчас**;
- handoff: **что случилось в конкретной работе и как её продолжить**.

При изменении факта обновляйте его source of truth, а в остальных местах оставляйте ссылку.

Связанные главы handbook: [схемы выполнения](../handbook/ru/operations/execution-topologies.md), [командное внедрение и governance](../handbook/ru/governance/rollout-and-quality-gates.md), [сбалансированные метрики](../handbook/ru/governance/measurement-and-retrospectives.md).
