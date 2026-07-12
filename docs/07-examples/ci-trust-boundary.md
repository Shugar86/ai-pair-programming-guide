# Сессия 4. CI как граница доверия

🌐 [English](../en/07-examples/ci-trust-boundary.md) · **Русский**

**Уровень:** продвинутый · **Формат:** учебная реконструкция · **Среда:** GitHub Actions

Если ты ещё не работал с ветками и pull request, спокойно пропусти эту сессию и вернись после главы о Git. Здесь агент помогает подготовить workflow, но реальные права и run проверяет человек.

## Контекст

Нужен CI для lint, test и build. Синтаксически корректный YAML — только начало: код из pull request будет выполняться на инфраструктуре репозитория. Особенно важно различать внутреннюю ветку и PR из чужого fork.

Навык этой сессии: **проектировать CI как запуск потенциально недоверенного кода с минимальными правами**.

## Где мы работаем

Открыт корень реального GitHub-репозитория и feature-ветка. Локально агент читает manifests, lockfiles, существующие scripts и `.github/workflows/`. После review человек открывает вкладку **Actions** и конкретный pull request на GitHub.

До явного разрешения агент не пушит ветку, не меняет repository settings и не создаёт secrets.

## 1. Начинаем с модели доверия

```text
Изучи manifests, lockfiles, scripts и существующие workflows. Пока не меняй файлы
и ничего не пушь. Объясни отдельно:
1) какие команды CI должен повторить из проекта;
2) какие права нужны каждой job;
3) что произойдёт для нашей ветки и PR из fork;
4) какие шаги требуют secrets и можно ли отделить их от проверки PR.

Затем предложи минимальный workflow: read-only token по умолчанию,
lockfile install, timeout, concurrency и закреплённые сторонние actions.
```

## 2. Разбираем разговор

```text
Агент: Для отчёта нужен secret. Можно использовать pull_request_target,
       тогда secret будет доступен и в PR из fork.

Ты: Нет. Привилегированный workflow не должен checkout или исполнять код PR.
    Раздели read-only проверку pull_request и доверенную публикацию отчёта.

Агент: Добавлю permissions: contents: read, две jobs и npm ci.

Ты: Проверь путь к lockfile: frontend/package-lock.json, не корень.
    Добавь timeout и concurrency. Сторонние actions закрепи на проверенный
    full commit SHA с комментарием версии. Сначала покажи diff.
```

Первый поворот закрывает опасную идею «получить secret любой ценой». Второй возвращает детали из реальной структуры проекта: агент не может надёжно угадать путь к lockfile.

## 3. Что проверить в diff

| Область | Проверяемое правило |
| :-- | :-- |
| Token | На верхнем уровне `permissions: contents: read`; дополнительные права выдаются только конкретной job |
| События | `pull_request` проверяет PR без secrets/write token; `pull_request_target` не исполняет недоверенный код PR |
| Зависимости | Используется lockfile (`npm ci`, а не `npm install`); cache смотрит на фактический lockfile |
| Время | У jobs есть `timeout-minutes`; `concurrency` отменяет устаревший run той же ветки/PR, если это нужно проекту |
| Actions | Сторонние actions закреплены на полном commit SHA и обновляются контролируемо |
| Merge gate | У обязательной job стабильное имя, совпадающее с branch protection rule |

Явное `permissions` важно, потому что repository settings и поведение событий различаются. Не опирайся на неявные права по умолчанию.

## 4. Получаем доказательство

1. Запусти локальные эквиваленты lint/test/build и сохрани итог.
2. После review человек пушит feature-ветку и открывает PR.
3. В Actions сверь run с точным commit SHA и прочитай логи каждой обязательной job.
4. Если проект принимает внешние PR, проверь разрешённый сценарий fork без передачи secrets. Если такого сценария нет, не выдумывай результат.
5. Убедись, что branch protection действительно ждёт нужный status check.

Evidence — это URL run, commit SHA, статусы jobs и относящиеся к проверке строки лога. Фраза «cache ускорил сборку» требует фактического сравнения, а не догадки агента.

## Если сессия ушла не туда

- **Fork PR требует secret.** Отдели публичную проверку от доверенной публикации; не передавай credential недоверенному коду.
- **`pull_request_target` checkout-ит PR branch.** Останови workflow до запуска: это привилегированный контекст плюс недоверенный код.
- **Action указан как `@v4` или другой mutable tag.** Для hardened workflow закрепи проверенный полный SHA и настрой обновления.
- **Cache всегда miss.** Проверь working directory и путь lockfile; не заменяй воспроизводимую установку на «более удобную».
- **Secret попал в лог.** Останови run, отзови/ротируй credential и удали утечку из workflow; простого скрытия строки недостаточно.

Официальные опоры: [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) и [права `GITHUB_TOKEN`](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token). Для production-репозитория дополнительно используй [Advanced Security & Governance Handbook](../../handbook/README.ru.md).

Дальше: [Docker и секреты в слоях образа](docker-and-secrets.md).
