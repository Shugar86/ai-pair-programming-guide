# Coding Agents — работай в паре, делегируй, проверяй

🌐 [English](README.md) · **Русский**

[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)
[![Версия гайда: 2.0](https://img.shields.io/badge/guide-v2.0-0a7cff.svg)](QUALITY.ru.md)
[![Проверено: 2026-07-12](https://img.shields.io/badge/verified-2026--07--12-8b5cf6.svg)](docs/05-environments.md)

Практический safety-first гайд по разработке с coding agents в IDE, терминале, локальном sandbox и облачном pull-request workflow.

Современные агенты читают репозитории, меняют файлы, запускают команды, работают с web и внешними tools, создают pull requests. Поэтому главный вопрос теперь не «какой чат лучше», а:

> Какой outcome нам нужен, какое evidence его подтвердит и какие минимальные безопасные полномочия нужны этой задаче?

Гайд охватывает интерактивную парную работу, ограниченное делегирование, background и multi-agent workflows, review, безопасность и внедрение в команду. Prompt и `AGENTS.md` здесь не считаются security control.

## Безопасный старт за 20 минут

1. Возьми одноразовый репозиторий или чистую ветку; выполни `git status --short`.
2. Без агента запусти baseline test или build проекта.
3. Не добавляй production credentials в среду.
4. Начни read-only: попроси агента найти релевантные файлы и подтвердить вывод источниками.
5. Задай outcome, acceptance criteria, constraints, allowed actions и stop conditions.
6. Реализуй в отдельной branch/worktree; проверь поведение, тесты и все Git states.
7. Передай commit или PR с точными командами, результатами, рисками и rollback notes.

Начни с [быстрого старта новичка](docs/16-ai-for-beginners.md), затем прочитай [основной workflow](docs/04-workflow.md). До включения сети и внешних tools прочитай [безопасность и политику](docs/19-security-and-policy.md).

## Выбери маршрут

| Твоя задача | Маршрут |
| :-- | :-- |
| Первый опыт с coding agent | [Быстрый старт](docs/16-ai-for-beginners.md) → [безопасная настройка](docs/12-setup.md) → [workflow](docs/04-workflow.md) |
| Ежедневная разработка | [Модель](docs/01-what-is-pair-programming.md) → [режимы автономности](docs/02-agent-as-pair-programmer.md) → [workflow](docs/04-workflow.md) → [чеклисты](docs/09-checklists.md) |
| Background или параллельная работа | [Матрица инструментов](docs/05-environments.md) → [продвинутые сценарии](docs/11-advanced-scenarios.md) → [Git worktree и PR](docs/13-git-github.md) |
| Внедрение в команду | [Безопасность и policy](docs/19-security-and-policy.md) → [team playbook](docs/18-senior-playbook.md) → [метрики и ретро](docs/20-metrics-and-retro.md) |

## Карта гайда

### Устойчивое ядро

- [01. Coding agents и pair mode](docs/01-what-is-pair-programming.md)
- [02. Автономность, роли и ответственность](docs/02-agent-as-pair-programmer.md)
- [03. Риск-ориентированные принципы](docs/03-principles.md)
- [04. Evidence-driven workflow](docs/04-workflow.md)
- [06. Task brief, контекст и evidence patterns](docs/06-prompt-patterns.md)
- [09. Чеклисты по уровню риска](docs/09-checklists.md)
- [10. Failure modes и антипаттерны](docs/10-antipatterns.md)

### Исполнение и доставка

- [05. Актуальная матрица возможностей и инструментов](docs/05-environments.md) — датируется и регулярно пересматривается
- [11. Background, multi-agent и cross-repository сценарии](docs/11-advanced-scenarios.md)
- [12. Безопасная настройка проекта](docs/12-setup.md)
- [13. Git, worktree, CI и pull request](docs/13-git-github.md)
- [14. Выбор интерфейса и режима исполнения](docs/14-ide-cli-workflow.md)
- [15. Диагностика и восстановление](docs/15-troubleshooting.md)
- [17. Текущий ландшафт и открытые вопросы](docs/17-future.md) — датированный обзор, а не прогноз как факт

### Практика

- [07. Маркированные и воспроизводимые примеры](docs/07-examples/)
- [08. Упражнения с acceptance criteria](docs/08-exercises.md)
- [16. Быстрый старт новичка](docs/16-ai-for-beginners.md)

### Команда и governance

- [18. Team и senior playbook](docs/18-senior-playbook.md)
- [19. Безопасность и AI-use policy](docs/19-security-and-policy.md)
- [20. Метрики и ретро](docs/20-metrics-and-retro.md)
- [Шаблоны проекта](templates/)

## Что изменилось в версии 2

- Capability-based подход заменил старую модель «IDE против CLI» и ручного Accept.
- Планирование, глубина review и автономность теперь зависят от риска и обратимости, а не количества файлов.
- Instructions отделены от реальных permissions, sandbox, branch protection и CI.
- Security охватывает indirect prompt injection, connected tools, network, supply chain, secrets, vendor controls и incident response.
- Background agents, subagents, skills, MCP и worktrees описаны как существующие возможности.
- Destructive Git и удаление lockfile убраны из beginner workflows.
- Примеры маркируются как captured или reconstructed, fixtures проверяются тестами.
- CI проверяет English/Russian parity, local links, anchors, даты и известные устаревшие или опасные рецепты.

## Планка качества

Репозиторий публикует [10-балльную метрику качества](QUALITY.ru.md). Релиз блокируют опасное восстановление, выдуманные security boundaries, немаркированные симуляции, mutable зависимости в copy-paste CI, сломанная навигация и отсутствующее языковое зеркало.

Локальная проверка:

```bash
npm ci
npm test
```

## Как помочь

См. [CONTRIBUTING.ru.md](CONTRIBUTING.ru.md). Устойчивые идеи относятся к ядру, быстро меняющееся поведение продуктов — к датированным адаптерам. Используй первичные источники и меняй обе языковые версии в одном PR.

## Лицензия

[MIT](LICENSE) — копируй, адаптируй, используй в обучении и работе.
