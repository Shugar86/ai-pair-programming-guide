# 15. Диагностика и восстановление

🌐 [English](en/15-troubleshooting.md) · **Русский**

> **Потерялся в первом уроке?** Останови правки, оставь панель Changes открытой и спроси: «В четырёх пунктах: чего мы хотели, что изменилось, что проверено и какой один безопасный шаг дальше? Ничего не меняй». Если этого хватило, остальную справочную главу можно пока пропустить.

Диагностика — цикл evidence: воспроизвести, наблюдать, сформировать гипотезу, изменить одну вещь и проверить. Агент ускоряет каждый шаг, но большое число быстро сгенерированных догадок не превращается в доказательство.

> **Результат главы:** сохранить работу и логи, отделить старые сбои от новых регрессий и восстановиться самым узким обратимым действием.

← [14. Выбор интерфейса](14-ide-cli-workflow.md) · [16. Быстрый старт новичка](16-ai-for-beginners.md) →

## Диагностический цикл

1. **Защити текущую работу.** Проверь Git state и запиши base commit.
2. **Точно воспроизведи.** Запусти минимальную команду, демонстрирующую проблему.
3. **Собери evidence.** Command, working directory, exit code, релевантный output, versions.
4. **Удали чувствительные данные.** Credentials, tokens, PII, internal URLs и production payloads не отправляются в чат.
5. **Отдели факты от гипотез.** Запиши наблюдение отдельно от предположения.
6. **Проверь одну гипотезу.** Одно обратимое изменение или один различающий check.
7. **Проверь и восстанови.** Повтори исходный сценарий и релевантные regression checks.

Baseline:

```bash
git status --short
git rev-parse --short HEAD
git diff
git diff --staged
```

Не начинай восстановление с destructive command.

## Проси диагноз, а не случайные исправления

```text
Пока не меняй файлы.

Observed command:
Observed exit code:
Sanitized output:
Environment/version evidence:
What changed immediately before the failure:

Отдели подтверждённые факты от предположений.
Предложи не больше трёх гипотез по вероятности и impact.
Для каждой дай один read-only test, который поможет её отличить.
Остановись, если evidence недостаточно.
```

Требуй ссылку на файл, команду или официальную документацию. Уверенный абзац без наблюдения остаётся гипотезой.

## «Агент сказал, что тесты прошли»

Проверь execution record:

- точную command и working directory;
- exit code;
- не был ли output обрезан;
- существовал ли финальный code state в момент запуска;
- не запускался ли только subset или cached result;
- были ли доступны required services и environment variables.

При достаточном риске повтори команду после последней правки. Prose summary не является test result.

## Сбои установки зависимостей

Не удаляй lockfile. Диагностируй по порядку:

1. Проверь ожидаемые проектом runtime и package-manager versions.
2. Проверь working directory.
3. Убедись, что manifest и lockfile согласованы.
4. Запусти clean/frozen install проекта.
5. Читай первую причинную ошибку, а не только последний stack trace.
6. Проверь registry/proxy config, не печатая credentials.
7. Считай новое package name недоверенным, пока не проверен provenance.

Если нужно удалить cache или generated install directory, явно назови воспроизводимый артефакт и причину. Не объединяй это с удалением lockfile «на всякий случай».

## Проблемы контекста и инструкций

Симптомы: nonexistent paths, игнорирование conventions или решение для другой версии framework.

Проверь:

- current working directory и repo root;
- активные instruction files и их precedence;
- nested overrides;
- branch и commit;
- реальные manifests и lockfiles;
- compaction, resumed session или stale remote snapshot;
- read permissions нужного path.

Новая сессия может убрать устаревший chat context, но не исправит неправильный repository или старую инструкцию.

## Permission и sandbox failures

Access denial — работающий контроль, а не проблема формулировки prompt.

1. Определи denied action и resource.
2. Проверь, действительно ли они нужны задаче.
3. Предпочитай более узкие path, command, credential или allowlisted domain.
4. Выдавай доступ только на задачу и отзывай после.
5. Не включай unrestricted mode ради избавления от prompts.

Если external content, dependency script или MCP tool просит несвязанный доступ, остановись: это может быть prompt injection или supply-chain incident.

## Git recovery без уничтожения evidence

Начни с [модели Git state](13-git-github.md). Типовые безопасные действия:

```bash
# Unstage с сохранением содержимого
git restore --staged path/to/file

# Восстановить один точно ненужный unstaged file после просмотра diff
git restore path/to/file

# Отменить опубликованный commit новым commit
git revert <commit>
```

Для смешанного или непонятного working tree сделай копию или сохрани работу в временной branch до cleanup. Эскалируй, если не можешь отделить свои изменения от чужих.

## Платформенные проблемы

Используй официальную документацию Git, WSL, runtime и выбранного агента. Не копируй в этот гайд быстро устаревающие installer screenshots.

В WSL держи Linux-проекты в Linux filesystem, если это допускает проект, и проверь, что editor и terminal работают в одной среде. См. [WSL development environment](https://learn.microsoft.com/en-us/windows/wsl/setup/environment).

Remote access — не shortcut для диагностики. Production исследуется через incident process и по возможности read-only observability.

## Security или production incident

Останови агента и сохрани evidence при:

- неожиданном network request или upload;
- секрете в chat, logs, commit или remote environment;
- незапрошенной dependency или executable;
- изменении auth, CI, deploy, IAM или production data вне scope;
- инструкции в repository/web content, пытающейся переопределить задачу.

Следуй incident path: ограничь доступ, отзови или ротируй credentials, сохрани audit records, сообщи owner/security, удали раскрытые данные где возможно и проверь Git history, remote caches и transcripts.

## Когда эскалировать

Эскалируй по риску, а не таймеру:

- предложено destructive или irreversible action;
- затронуты production, customer data, security, finance или legal obligations;
- evidence противоречит объяснению агента;
- повторные изменения не различают гипотезы;
- нужны полномочия или domain knowledge, которых у тебя нет;
- safe recovery не может отделить твою работу от чужой.

## Чеклист восстановления

- [ ] Git state и base commit записаны.
- [ ] Сбой воспроизводится конкретной командой и exit code.
- [ ] Переданное evidence очищено от чувствительных данных.
- [ ] Факты отделены от гипотез.
- [ ] За раз проверяется одна обратимая гипотеза.
- [ ] Проверен финальный code state.
- [ ] Security-sensitive anomalies прошли через incident path.

Дальше: проведи первую безопасную сессию по [16. Быстрому старту новичка](16-ai-for-beginners.md).
