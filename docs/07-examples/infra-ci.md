# Advanced: CI как граница доверия

🌐 [English](../en/07-examples/infra-ci.md) · **Русский**

Агент сгенерировал GitHub Actions workflow. Внутренний PR зелёный, но первый PR из fork либо не запускается, либо неожиданно получает слишком широкие права. YAML был рабочим; модель доверия — нет.

Навык этой истории: **считать CI исполнением недоверенного кода, а не просто удалённым запуском тестов**.

> Это advanced-сценарий. До подключения реального репозитория, secrets или cloud agent откройте [Advanced Security & Governance Handbook](../../handbook/README.ru.md). Ниже — учебная реконструкция: fixture, реального GitHub run и замеров здесь нет.

## Короткий диалог

```text
Ты: Прочитай manifests, lockfiles и текущие branch rules. Ничего не пушь.
    Сначала объясни, какие права получает код обычного PR и PR из fork.

Агент: Сделаю две jobs, добавлю cache и запущу workflow на pull_request.

Ты: Добавь сначала границы: read-only token по умолчанию, никаких secrets
    для недоверенного PR, timeout, concurrency и pinned actions. Потом покажи diff.
```

Человек проверяет diff и локальные эквиваленты команд, затем пушит feature-ветку и читает реальный run. Заранее авторизованный cloud/PR agent может пушить только в выделенную ветку по отдельно описанной permission model.

## Что должно быть в diff

| Область | Проверяемое правило |
| :-- | :-- |
| Token | На верхнем уровне `permissions: contents: read`; дополнительные права выдаются только конкретной job, которой они нужны. |
| Время | У jobs есть `timeout-minutes`; `concurrency` отменяет устаревший run той же ветки/PR. |
| Зависимости | Используется lockfile (`npm ci`, не `npm install`); cache key указывает на lockfile из правильной рабочей папки. |
| Actions | Сторонние actions закреплены на full commit SHA; рядом оставлен комментарий с понятной версией, обновление контролируется. |
| Внешние PR | Код события `pull_request` не получает secrets и write token. Workflow на `pull_request_target` не checkout и не исполняет код PR. |
| Merge gate | У job стабильное понятное имя, которое можно сделать обязательным status check в branch protection. |

## Что ты увидишь

- локальные lint/test/build команды завершаются так же, как их CI-шаги;
- реальный run связан с точным commit SHA, а все обязательные jobs зелёные;
- повторный commit отменяет устаревший run, если так задумано;
- PR из fork проходит разрешённые проверки без доступа к secrets и записи в репозиторий;
- branch protection действительно ждёт нужный status check.

Не записывай выдуманное «cache ускорил сборку». Доказательства здесь — URL run, commit SHA, статусы jobs и относящиеся к проверке строки лога.

## Если получилось иначе

- **Fork PR требует secret.** Раздели публичную проверку и доверенную публикацию; недоверенный код не должен получать credential.
- **Workflow использует `pull_request_target` и checkout PR branch.** Останови: это опасная комбинация привилегированного контекста и недоверенного кода.
- **Action указан только как `@vN`.** Для hardened workflow закрепи проверенный full SHA и настрой контролируемое обновление.
- **Cache всегда miss.** Сверь рабочую папку и фактический путь lockfile; не ослабляй воспроизводимость ради cache.
- **Агент хочет пушить из foreground-сессии.** Оставь push человеку. Для cloud agent сначала опиши ветку, token scope и branch protection.

## Термины после проверки

`GITHUB_TOKEN` — временный credential конкретного workflow run; его права задаёт `permissions`. `pull_request` запускает проверку в контексте PR с ограничениями для fork. `pull_request_target` работает в контексте base repository и потому требует особой осторожности: не исполняй в нём недоверенный код PR. **SHA pinning** фиксирует точную ревизию action, а **concurrency** управляет одновременными runs.

Официальные опоры: [GitHub secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) и [permissions для `GITHUB_TOKEN`](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token).

Следующая advanced-история: [секреты в Docker layers](infra-docker.md).
