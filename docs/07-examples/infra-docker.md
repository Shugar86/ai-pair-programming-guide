# Инфраструктура: Docker-образ

🌐 [English](../en/07-examples/infra-docker.md) · **Русский**

**Статус:** учебная реконструкция; Docker fixture и замеров размера здесь нет.

## Acceptance criteria

- build context и `.dockerignore` исключают `.env*`, VCS metadata, credentials, caches и локальные artifacts;
- сборка воспроизводима по lockfiles; build secrets передаются через BuildKit secret mounts, а не `ARG`/`ENV`;
- final stage содержит только runtime artifacts, запускается не от root и не хранит секреты;
- base images привязаны к проверенным digest и обновляются контролируемо;
- health/readiness проверяются на запущенном контейнере; image проходит скан с зафиксированной policy.

## Запрос

```text
Изучи manifests, lockfiles и как фронт и API разворачиваются в production.
Снача покажи stages, runtime processes, ports и secret threat model.
Затем подготовь Dockerfile и .dockerignore. Не копируй .env,
не передавай секреты через ARG/ENV, запускай runtime не от root.
До изменений проверь, не разумнее ли два deployable images/сервиса.
```

Один контейнер с nginx и API — не автоматически хорошая архитектура. Попроси агента сначала проверить deploy target и process model.

## Проверка секретов

`find / -name .env` в запущенном контейнере недостаточно: секрет мог остаться в layer, history, image config или build cache. Проверь:

1. фактический build context и `.dockerignore`;
2. `docker history --no-trunc` и `docker image inspect` на секреты в commands/config;
3. экспорт и послойный анализ image одобренным командой сканером;
4. image config: user, entrypoint, env, exposed ports и healthcheck;
5. скан уязвимостей/SBOM по политике команды.

Не сравнивай размер образа с выдуманной целью: зафиксируй digest, command и фактический размер.

Дальше: [CI](infra-ci.md).
