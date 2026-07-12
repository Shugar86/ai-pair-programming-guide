# 05. Режимы работы и выбор инструмента

🌐 [English](en/05-environments.md) · **Русский**

> **Проверено: 2026-07-12.** Интерфейсы меняются быстро; перед внедрением сверься с официальной документацией.

> **Справочная страница.** В первый день начни с [одной видимой правки](00-first-steps.md). Вернись сюда, когда будешь выбирать между local, cloud, background или multi-agent режимом.

Выбирай не бренд, а режим работы, границы доверия и способ проверки. Один продукт может поддерживать сразу несколько режимов.

## Карта режимов

| Режим | Лучше всего для | Где исполняется | Что проверять |
| :-- | :-- | :-- | :-- |
| Inline completion/edit | Локальная функция, объяснение, бойлерплейт | В IDE, обычно без shell | Каждое предложение и контекст, отправляемый вендору |
| Foreground local agent | Багфикс, вертикальный slice, рефакторинг с быстрой обратной связью | На твоей машине/в devcontainer | Diff, команды, approvals, сетевой доступ |
| Cloud/PR agent | Изолированная фоновая задача с понятными acceptance criteria | В инфраструктуре вендора, часто в отдельной ветке | Изоляцию, сеть, секреты, права GitHub App/токена, PR checks |
| Multi-agent | Независимый поиск, реализация и ревью или несколько непересекающихся задач | Локально и/или в облаке | Конфликты записи, разделение контекста, лимиты параллелизма, единого владельца результата |

Автономность не равна качеству. Давай больше свободы только когда окружение изолировано, проверки автоматизированы, а действия обратимы.

## Что решить до выбора продукта

1. **Данные.** Какие файлы, prompts, tool output и телеметрия уходят вендору? Где они хранятся и используются ли для обучения?
2. **Права.** Какие папки, shell-команды, MCP-серверы, сеть и внешние системы доступны?
3. **Изоляция.** Работа идёт в твоём checkout, в отдельном worktree/container или на удалённой VM?
4. **Побочные эффекты.** Может ли агент пушить, открывать PR, писать в issue, деплоить или менять данные?
5. **Проверка.** Есть ли полный diff, лог команд, воспроизводимые тесты и защищённая ветка?

Наличие Privacy Mode или локальной CLI само по себе не отвечает на эти вопросы. Локальный клиент может вызывать облачную модель, а облачный агент — работать в изолированной VM. Подробнее — в главе Handbook о [модели угроз и данных](../handbook/ru/security/threat-model-and-data.md).

## Актуальные adapters

Это не рейтинг. Проверь конкретную функцию в твоём тарифе, организации и регионе.

### Codex

- Подходит для foreground-работы в CLI/IDE, cloud tasks и параллельной делегации.
- Перед сессией проверь workspace, sandbox/approval policy, сеть и загруженные instructions/skills.
- Источники: [Codex overview](https://developers.openai.com/codex/), [security](https://developers.openai.com/codex/security/), [`AGENTS.md`](https://developers.openai.com/codex/guides/agents-md/).

### Claude Code

- Terminal-first foreground agent; поддерживает permissions, hooks, subagents, worktrees и дополнительные рабочие папки.
- Профиль доступа задавай явно; не используй bypass permissions в обычном checkout.
- Источники: [overview](https://code.claude.com/docs/en/overview), [permissions](https://code.claude.com/docs/en/permissions), [subagents](https://code.claude.com/docs/en/sub-agents).

### Cursor

- IDE с inline edit и foreground Agent; Cloud Agents запускаются в удалённой среде и имеют другую модель риска.
- Для cloud-задач проверь GitHub App permissions, retention/privacy, доступ в сеть и автозапуск shell-команд.
- Источники: [Agents](https://cursor.com/product), [Cloud Agents](https://cursor.com/cloud), [data use и privacy](https://cursor.com/data-use).

### Kimi Code

- CLI/ACP agent с approvals, plan mode, skills и subagents; по умолчанию read-only операции разрешены, а запись и shell требуют подтверждения.
- Проверь выбранный API provider и не включай auto/YOLO mode в неизолированной среде.
- Источники: [getting started](https://www.kimi.com/help/kimi-code/cli-getting-started), [tools and approvals](https://www.kimi.com/code/docs/en/kimi-code-cli/reference/tools.html), [subagents](https://www.kimi.com/code/docs/en/kimi-code-cli/customization/agents.html).

### OpenCode

- Open-source terminal/desktop agent с выбором model provider, agents и permissions.
- «Локальный OpenCode» не означает «локальная модель». Проверь provider, его data policy, permissions и MCP-интеграции.
- Источники: [docs](https://opencode.ai/docs/), [permissions](https://opencode.ai/docs/permissions/), [agents](https://opencode.ai/docs/agents/).

### GitHub Copilot

- Это не только autocomplete: есть IDE agent mode, CLI, code review и cloud agent, который работает в ветке и создаёт PR.
- Поддержка instruction files различается между средами. Для cloud agent проверь repository access, branch protection, Actions и доступ к secrets.
- Источники: [agents overview](https://docs.github.com/en/copilot/concepts/agents), [cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent), [instruction support](https://docs.github.com/en/copilot/reference/custom-instructions-support).

## Быстрое решение

- Одна функция под твоим взглядом → inline/foreground.
- Небольшой законченный slice с локальными тестами → foreground agent.
- Хорошо описанная фоновая задача без production-доступа → cloud/PR agent в защищённой ветке.
- Независимые подзадачи с разными результатами → subagents; два агента, меняющие один файл, — плохое разделение.
- Миграция, deploy, production-данные и секреты → человек задаёт план и явно одобряет каждый необратимый шаг.

Следующий шаг: сформулируй проверяемую задачу по [паттернам из главы 06](06-prompt-patterns.md).
