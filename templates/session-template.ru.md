# Запись о передаче работы

🌐 [English](session-template.md) · **Русский**

> Не включайте secrets, credentials, необработанные personal/production data, приватные prompt transcripts и sensitive payloads. Отредактируйте значения и при необходимости дайте ссылку на источник с подходящим access control.

- **Задача / issue:**
- **Владелец:**
- **Участник / режим агента:**
- **Репозиторий:**
- **Branch / worktree:**
- **Base SHA:**
- **Head SHA:**
- **Начато / обновлено:** YYYY-MM-DD HH:MM TZ

## Результат и критерии приёмки

- Ожидаемый результат:
- [ ] Критерий 1
- [ ] Критерий 2
- Вне scope:

## Текущее состояние

- Статус: Not started | In progress | Ready for review | Blocked
- Кратко, что теперь работает:
- Важные решения и предположения:
- Изменённые файлы / компоненты:
- Влияние на dependencies, schema, generated code, security или эксплуатацию:

## Доказательства проверки

Фиксируйте фактически выполненное. Одна команда — одна строка; не заменяйте exit code словом «прошло».

| Рабочий каталог | Точная команда | Exit code | Результат / релевантный artifact |
| :-- | :-- | --: | :-- |
| `<путь>` | `<команда>` | `<код>` | `<результат или artifact>` |

### Известные падения

- Исходные на base SHA (команда воспроизведения/evidence):
- Внесённые или нерешённые:
- Пропущенные проверки и причина:

## Состояние репозитория

```text
git status --short:

git diff --stat <base-sha>...HEAD (или эквивалент для working tree):
```

- Commits / PR:
- Uncommitted или untracked work, который нужно сохранить:
- Созданные внешние artifacts/environments и владелец cleanup:

## Оставшаяся работа

1. Следующий конкретный шаг:
2. Дополнительная работа:
3. Blocker и владелец, который может его снять:
4. Stop conditions / действия, всё ещё требующие approval:

## Риски и security notes

- Оставшийся correctness/compatibility/operational risk:
- Использованные permissions, network destinations, внешние tools/MCP/plugins:
- Suspicious/blocked actions, secret detections, incidents/near misses:
- Состояние rollout и rollback/roll-forward:

## Как продолжить

1. Открыть `<branch>` на `<expected SHA>` в `<path/environment>`.
2. Прочитать `<issue/ADR/contract/source-of-truth links>`.
3. Воспроизвести состояние командой `<exact command>`.
4. Продолжить с `<next step>`; не выполнять `<known unsafe or duplicated action>`.
