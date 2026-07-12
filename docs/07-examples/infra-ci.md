# Инфраструктура: GitHub Actions CI

🌐 [English](../en/07-examples/infra-ci.md) · **Русский**

**Статус:** учебная реконструкция. Полного fixture, GitHub run и замеров в репозитории нет.

## Снача контракт

- какие события и защищённые ветки запускают workflow;
- точные локальные команды lint/test/build и их working directories;
- поддерживаемые runtime-версии и lockfiles;
- нужные services и тестовые, не production, переменные;
- какой минимальный `GITHUB_TOKEN` permission нужен каждой job.

## Безопасные acceptance criteria

- top-level `permissions: contents: read`, а более широкие права заданы только там, где нужны;
- есть `timeout-minutes` и `concurrency` с cancellation для устаревших runs;
- установка идёт из lockfile (`npm ci`, а не `npm install`); cache key привязан к правильному lockfile;
- third-party actions закреплены на full commit SHA с комментарием версии и обновляются контролируемо;
- untrusted `pull_request` code не получает secrets и write token; `pull_request_target` не checkout/исполняет код PR;
- job имеет понятный status check для branch protection.

## Сессия без противоречия

```text
Ты: Снача прочитай manifests, lockfiles и текущие branch rules.
    Покажи permissions/event threat model и план. Не пушь.

Агент: Предлагаю workflow с read-only token, pinned actions, timeout,
       concurrency и двумя независимыми jobs. Снача прогоню local equivalents.

Ты: Выполняй до diff и локальной валидации. Пуш делаю я.
```

После локальной проверки человек пушит в feature-ветку и читает реальный run. Для заранее авторизованного cloud/PR agent push в его изолированную ветку допустим, но это другая permission model и её надо описать до запуска.

## Проверка

Не выдумывай cache hit и ускорение. Зафиксируй URL run, commit SHA, статусы jobs и лог ключевых шагов. Отдельно проверь PR из fork без секретов.

Официальные опоры: [GitHub secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) и [permissions для `GITHUB_TOKEN`](https://docs.github.com/en/actions/tutorials/authenticate-with-github_token).
