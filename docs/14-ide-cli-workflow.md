# 14. Выбор интерфейса и режима исполнения

🌐 [English](en/14-ide-cli-workflow.md) · **Русский**

Последняя проверка актуальности: **2026-07-12**.

> **Справочная страница.** Первый урок проходит в IDE и браузере. Возвращайся к этому сравнению после одной маленькой правки — тогда термины будут опираться на опыт.

IDE против терминала — уже не главное различие. Оба интерфейса могут содержать read-only assistant, foreground agent, remote sandbox и background workers. Выбирай по видимости, полномочиям, изоляции и handoff, а не по расположению чата.

> **Результат главы:** используй наименее автономный режим, который эффективно решает задачу, и повышай автономность только вместе с более сильными техническими границами.

← [13. Git, worktree и pull request](13-git-github.md) · [15. Диагностика и восстановление](15-troubleshooting.md) →

## Четыре полезных режима

| Режим | Для чего | Типичные возможности | Главный контроль |
| :-- | :-- | :-- | :-- |
| Inline completion/edit | Локальное выражение или понятная правка | Текущий файл или selection | Проверка до принятия |
| Read-only exploration | Обучение, карта, план, диагностика | Поиск, чтение, иногда web | Нет записи и мутирующего shell |
| Foreground coding agent | Интерактивная реализация и debug | Multi-file edits, shell, tests, browser | Approvals и steering в процессе |
| Background/cloud agent | Ограниченная асинхронная работа | Изолированная среда, branch/PR, долгие checks | Scoped identity, sandbox, network policy, PR gates |

Multi-agent orchestration — дополнительный паттерн foreground или background-режима. Он полезен, когда подзадачи независимы либо требуют отдельных контекстов.

## Выбирай по риску задачи

| Форма задачи | Стартовый режим |
| :-- | :-- |
| Объяснить незнакомый модуль | Read-only exploration |
| Переименовать private symbol при сильных тестах | Foreground agent или refactor tool IDE |
| Найти причину воспроизводимого локального падения | Foreground agent в отдельной branch/worktree |
| Механическая миграция независимых packages | Параллельные worktree или managed background agents |
| Проверить security-sensitive auth change | Независимый review context плюс детерминированные security checks |
| Production incident, data migration, infrastructure apply | Human-led process; агент начинает read-only |

Количество файлов — не оценка риска. Однострочная правка permissions может быть критичной, а generated migration — безопасно менять сотни файлов при контролируемом процессе.

## Сравнивай интерфейсы по возможностям

Перед выбором инструмента ответь:

1. **Где выполняется код?** На твоей машине, в контейнере, vendor VM или CI runner?
2. **Что он может читать?** Только workspace, home directory, connected repos, issues, logs?
3. **Что он может менять?** Files, shell, Git remote, browser, cloud resources?
4. **Есть ли сеть?** Какие domains и methods разрешены?
5. **Какая identity используется?** Твои credentials, app installation или scoped service account?
6. **Что сохраняется?** Prompts, source, tool output, snapshots, logs?
7. **Как проверить и восстановить?** Patch, checkpoint, worktree, branch, PR?

[Матрица инструментов](05-environments.md) содержит актуальные примеры. UI, команды и планы быстро меняются — сверяй их с официальной документацией.

## Foreground-сессия

1. Проверь base branch и состояние working tree.
2. Задай outcome, acceptance criteria, constraints и allowed actions.
3. Начни с read-only inspection для незнакомой задачи или codebase.
4. Для существенной работы уровня [T2/T3](../handbook/ru/start-here.md#классифицируйте-задачу-один-раз) согласуй план и нужные проверки до правок.
5. Реализуй в branch или worktree.
6. Следи за tool calls и неожиданными paths по ходу работы.
7. Запусти project checks и behavioral verification.
8. Проверь unstaged, staged и untracked state.
9. Commit или handoff с evidence.

Для тривиальной обратимой правки отдельная церемония планирования не нужна. Явные scope и evidence нужны всегда.

## Background или cloud task

До делегирования сделай задачу самодостаточной:

```text
Outcome:
Acceptance criteria:
Base branch/commit:
Relevant paths and sources of truth:
Allowed tools and network destinations:
Forbidden paths and external actions:
Required verification:
Expected handoff: branch/PR plus evidence.
Stop and ask if:
```

Убедись, что удалённая среда действительно умеет собрать и проверить проект. Агент без dependencies или fixtures может создать правдоподобный patch, который не способен проверить.

Следи за изменением scope, permission requests, новыми dependencies и повторяющимися неудачными подходами. Не жди финального diff, чтобы обнаружить изменившуюся границу исполнения.

## Контекст без copy-paste

Современные агенты умеют искать в репозитории и вызывать tools. Не копируй весь codebase в чат. Укажи источники истины и позволь собрать только нужный контекст:

- `AGENTS.md` или tool-specific instructions;
- README и contribution guide;
- manifests, lockfiles, CI workflows;
- ADR и API schemas;
- похожую реализацию и её tests;
- точное падение без secrets и персональных данных.

Проси file-and-line evidence при описании системы. Фраза «я прочитал репозиторий» не является доказательством.

## Удалённая разработка

IDE и CLI умеют работать через SSH, container и remote environment. Удобство интерфейса не делает target безопасным.

- Предпочитай local clone, dev container, ephemeral VM или staging.
- Не запускай write-capable agent напрямую на production host.
- Не пересылай широкие cloud credentials ради прохождения тестов.
- Считай remote logs и command output потенциально чувствительными.

## Handoff между инструментами или людьми

Устойчивое состояние хранится в артефактах проекта, а не в закрытом chat transcript:

- branch и base commit;
- acceptance criteria в issue/task;
- ADR для долговечного архитектурного решения;
- короткий handoff record для незаконченной работы;
- точные команды и наблюдаемые результаты;
- оставшиеся риски и следующее безопасное действие.

Используй [handoff template](../templates/session-template.ru.md), только если работа переходит между сессиями или владельцами. Не создавай документ на каждую мелкую правку.

## Проверка выбора

- [ ] Режим соответствует риску и обратимости задачи.
- [ ] Понятны execution location, credentials, network и retention.
- [ ] У агента нет доступа к лишнему workspace или production.
- [ ] Контекст ссылается на канонические файлы, а не дублирует их.
- [ ] Handoff можно проверить без исходного чата.

Дальше: диагностируй сбои без уничтожения evidence в [15. Диагностика и восстановление](15-troubleshooting.md).
