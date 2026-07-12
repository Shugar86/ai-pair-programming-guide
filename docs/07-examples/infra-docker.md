# Advanced: секрет, которого «нет» в контейнере

🌐 [English](../en/07-examples/infra-docker.md) · **Русский**

Контейнер запущен, `find / -name .env` ничего не нашёл. Команда считает образ безопасным — пока `docker history` не показывает token из старого build step. Файл исчез из final filesystem, но данные остались в artifact.

Навык этой истории: **проверять отсутствие секрета во всём образе, а не только в запущенном контейнере**.

> Это advanced-сценарий. До сборки company image или передачи registry credentials откройте [Advanced Security & Governance Handbook](../../handbook/README.ru.md). Ниже — учебная реконструкция: Docker fixture, собранного image и замеров размера здесь нет.

## Короткий диалог

```text
Ты: Изучи manifests, lockfiles и production deployment model. Пока не собирай.
    Покажи, что попадёт в build context, какие stages нужны и где появляются secrets.

Агент: Добавлю .env в .dockerignore и после сборки проверю final container.

Ты: Этого мало. Не передавай secrets через ARG/ENV. Для build-time доступа
    используй secret mount. Проверь history, image config и layers, затем runtime.
```

До написания Dockerfile отдельно реши, действительно ли nginx и API должны жить в одном image/process model. Один контейнер — не автоматическая цель.

## Что должно быть в решении

| Область | Проверяемое правило |
| :-- | :-- |
| Build context | `.dockerignore` исключает `.env*`, VCS metadata, credentials, caches и локальные artifacts. Проверь фактически отправляемый context, а не только текст файла. |
| Зависимости | Сборка следует lockfiles. Build-time secrets передаются через BuildKit secret mounts, не через `ARG` или `ENV`. |
| Stages | Final stage получает только runtime artifacts; build tools и dev-зависимости в него не копируются. |
| Base image | Используется проверенный digest и контролируемый процесс обновления, а не навсегда забытый tag/digest. |
| Runtime | Процесс работает не от root; image config не содержит secrets; ports, entrypoint и health/readiness соответствуют deployment model. |
| Supply chain | Команда сохраняет SBOM и проверяет vulnerabilities/secrets одобренным scanner по зафиксированной policy. |

## Что ты увидишь

- сборка завершается из чистого checkout без локального `.env`;
- `docker history --no-trunc` и `docker image inspect` не раскрывают credentials в commands, environment или config;
- послойный анализ не находит удалённый позднее secret-файл;
- runtime запускается от ожидаемого non-root user и отвечает на health/readiness probe;
- отчёты SBOM/scan привязаны к точному image digest.

Размер не сравнивай с выдуманной целью. Если он важен, зафиксируй команду, digest и фактическое значение.

## Если получилось иначе

- **Secret был в `ARG` или `RUN echo ...`.** Считай его раскрытым, удали из истории сборки, ротируй credential и перейди на secret mount.
- **`.env` нет в final container, но он был в build context.** Исправь `.dockerignore`, очисти небезопасный cache/artifact и пересобери с новым credential при возможной утечке.
- **Scanner зелёный, но policy неизвестна.** Зафиксируй tool/version, базы, severity threshold и исключения; слово «зелёный» без них непроверяемо.
- **Final image работает только от root.** Исправь ownership, writable paths и пользователя; не маскируй проблему privileged runtime.
- **Base digest устарел.** Обнови его через review и повтори build/test/scan, а не снимай pinning.

## Термины после проверки

Docker image состоит из **layers**; удаление файла в позднем layer не стирает его байты из раннего. `docker history` показывает команды сборки, а `docker image inspect` — итоговую config. **BuildKit secret mount** делает credential доступным конкретному build step без записи в layer по штатному механизму. **SBOM** перечисляет компоненты образа; digest однозначно указывает на проверенный artifact.

Дальше: [CI как граница доверия](infra-ci.md).
