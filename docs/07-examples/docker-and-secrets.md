# Сессия 5. Docker: секретов нет и в контейнере, и в слоях

🌐 [English](../en/07-examples/docker-and-secrets.md) · **Русский**

**Уровень:** продвинутый · **Формат:** учебная реконструкция · **Среда:** Docker с BuildKit

## Контекст

Контейнер запускается, а `find / -name .env` ничего не находит. Команда почти объявляет образ безопасным — но секрет мог попасть в build context, команду сборки, config или ранний layer и остаться там после удаления файла.

Навык этой сессии: **проверять весь artifact и процесс сборки, а не только итоговую файловую систему контейнера**.

## Где мы работаем

Открыт корень реального проекта: здесь находятся `Dockerfile`, `.dockerignore`, manifests и lockfiles. Сборка идёт локально под временным тегом вроде `guide-app:local`; production registry и настоящие credentials в учебную сессию не передаются.

Сначала отдельно реши deployment model: frontend и API не обязаны жить в одном image или процессе только потому, что так предложил агент.

## 1. Исследуем, что попадёт в образ

```text
Прочитай Dockerfile, .dockerignore, manifests, lockfiles и описание production
runtime. Пока не собирай и не меняй файлы. Покажи:
- что входит в build context;
- какие artifacts нужны в final stage;
- где сборке или runtime нужны credentials;
- под каким user и с какой health/readiness проверкой запускается приложение.

Предложи минимальный multi-stage diff. .env* и credentials не должны входить
в context. Build-time secrets — только через BuildKit secret mount, не ARG/ENV.
Final stage получает только runtime artifacts и работает не от root.
```

## 2. Разбираем разговор

```text
Агент: Добавлю .env в .dockerignore и после сборки проверю final container.

Ты: Этого недостаточно. Покажи фактически отправляемый context. Не передавай
    секрет через ARG, ENV или RUN echo. После сборки проверим history,
    image config и layers, а уже потом runtime.

Агент: Скопирую весь workspace из build stage в final, так проще.

Ты: Копируй только перечисленные runtime artifacts. Dev dependencies,
    package caches, VCS metadata и build tools в final stage не нужны.
```

Первое вмешательство расширяет проверку с видимой файловой системы на весь artifact. Второе не даёт multi-stage Dockerfile превратиться в формальность.

## 3. Что должно быть в решении

| Область | Проверяемое правило |
| :-- | :-- |
| Build context | `.dockerignore` исключает `.env*`, VCS metadata, credentials, caches и локальные artifacts |
| Зависимости | Сборка следует lockfiles; build-time credentials подключаются через BuildKit secret mounts |
| Stages | Final stage получает только нужные runtime artifacts, без build tools и dev dependencies |
| Base image | Используется проверенный digest и контролируемый процесс обновления, а не забытый навсегда pin |
| Runtime | Процесс не root; ports, entrypoint и health/readiness соответствуют deployment model |
| Artifact | Image config, history и layers не содержат credentials; scan/SBOM привязаны к точному digest |

`.dockerignore` уменьшает build context, но не стирает уже созданный небезопасный image или cache. Удаление файла в позднем layer также не удаляет его байты из раннего.

## 4. Получаем доказательство

После review собери локальный image без реального production secret и зафиксируй точный тег:

```bash
docker build -t guide-app:local .
docker history --no-trunc guide-app:local
docker image inspect guide-app:local
```

Дальше нужны проверки проекта, а не универсальная магия:

- image собирается из чистой копии репозитория без локального `.env`;
- послойный анализ не находит secret-файл, удалённый позднее;
- контейнер запускается ожидаемым non-root user;
- health/readiness endpoint действительно отвечает;
- SBOM и scanner report указывают на тот же image digest и зафиксированную policy.

Не обещай размер или ускорение без измерения. Если размер важен, запиши команду, digest и фактическое значение до/после.

## Если сессия ушла не туда

- **Secret был в `ARG`, `ENV`, команде или layer.** Считай credential раскрытым: останови распространение image, ротируй secret и пересобери безопасно. Новый commit не очищает старый artifact.
- **`.env` отсутствует в final container, но вошёл в context.** Исправь `.dockerignore`, удали небезопасные artifacts/cache по процедуре команды и оцени необходимость ротации.
- **Scanner зелёный, но неизвестны version и policy.** Зафиксируй tool, базы, severity threshold и исключения; одно слово «green» непроверяемо.
- **Image работает только от root.** Исправь ownership и writable paths, а не включай privileged runtime.
- **Base digest устарел.** Обнови его через review и повтори build/test/scan; не снимай pinning ради удобства.

Официальные опоры: [Build secrets](https://docs.docker.com/build/building/secrets/) и [Build context](https://docs.docker.com/build/concepts/context/). Для production credentials и registry открой [Advanced Security & Governance Handbook](../../handbook/README.ru.md).

Теперь выбери одну задачу в [упражнениях](../08-exercises.md) и проведи собственную сессию по той же схеме.
