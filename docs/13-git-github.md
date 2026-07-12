# 13. Git, worktree и pull request

🌐 [English](en/13-git-github.md) · **Русский**

> **Справочная страница.** Для первого урока не нужны worktree и pull request. Вернись сюда, когда понадобится сохранять реальную работу, сотрудничать или запускать агентов параллельно.

Git — журнал доказательств и механизм восстановления для работы с агентом. Сам по себе он не является sandbox: агент с shell-доступом всё ещё может менять файлы, credentials, remotes и историю.

> **Результат главы:** каждая задача начинается от известного base, при необходимости выполняется в отдельной ветке или worktree и заканчивается проверяемым commit или pull request с evidence.

← [12. Безопасная настройка](12-setup.md) · [14. Выбор интерфейса](14-ide-cli-workflow.md) →

## Различай состояния изменения

```text
untracked / working tree → staged index → local commit → remote branch → pull request → merge
```

Один `git diff` не показывает их все.

```bash
git status --short
git diff
git diff --staged
git diff --check
git ls-files --others --exclude-standard
```

- `git diff` показывает незастейдженные изменения tracked-файлов.
- `git diff --staged` показывает содержимое будущего commit.
- `git status --short` также показывает staged и untracked paths.
- `git diff --check` ловит whitespace errors, но не проверяет корректность.

## Начинай от известного base

Перед делегированием:

```bash
git status --short
git fetch origin
git switch -c agent/fix-order-validation origin/main
```

Используй реальную default branch проекта. Если в working tree есть чужие или несвязанные изменения, сохрани их либо создай отдельный worktree. Не проси агента «просто всё очистить».

## Используй worktree для параллельных и долгих задач

Git worktree даёт задаче отдельную директорию и ветку, сохраняя общее object storage:

```bash
git fetch origin
git worktree add ../project-order-fix -b agent/order-fix origin/main
```

Запускай агента только внутри `../project-order-fix`. Каждому параллельному writer — отдельные worktree и branch. Два агента в одном checkout не изолированы.

После merge и проверки отсутствия незакоммиченной работы:

```bash
git worktree remove ../project-order-fix
git worktree prune
```

Подробнее — в [документации Git worktree](https://git-scm.com/docs/git-worktree).

## Проверяй до staging

Оценивай change относительно задачи, а не лимита числа файлов:

- Каждый changed path есть в согласованной карте изменений?
- Затронуты public contracts, schemas, migrations, generated files или dependencies?
- Все untracked files ожидаемы?
- Есть evidence заявленного поведения?
- Изменение можно безопасно откатить?

Для выборочного staging:

```bash
git add -p
git diff --staged
```

Stage должен содержать законченное логическое изменение. Разделение обязательной миграции и compatibility code ради малого числа файлов делает историю опаснее.

## Политика commit и push

Универсального правила «агент никогда не push'ит» нет. Граница зависит от режима:

| Режим | Разумная Git-граница |
| :-- | :-- |
| Foreground pairing в твоём checkout | По умолчанию человек stage и commit |
| Изолированный локальный worktree | Агент может commit после подтверждения |
| Управляемый cloud/PR agent | Агент может push в свою ветку и обновлять свой PR под отдельной identity |
| Protected branch, release tag, deployment branch | Обязательные checks и policy-controlled merge; прямой push агента запрещён |

Не выдавай токен шире задачи. Защити default branch, запрети force-push и отдели repository write от права deploy.

Перед commit:

```bash
git status --short
git diff --staged
git commit -m "fix: validate missing order address"
```

Перед push запусти релевантные проверки и запиши команды с результатами в PR или handoff.

## Evidence в pull request

Полезный PR содержит:

- пользовательский или системный outcome;
- scope и намеренно не изменённые области;
- risk, migration и rollback notes;
- точные verification commands и результаты;
- screenshots или runtime observations для визуального поведения;
- новые dependencies и их provenance;
- известные ограничения и пропущенные проверки с owner и сроком.

AI-review — дополнительный сигнал, а не независимое доказательство, если использует тот же контекст и предпосылки, что implementation agent.

## Безопасное восстановление

Сначала изучи состояние, затем выбирай самое узкое обратимое действие.

| Ситуация | Более безопасное действие |
| :-- | :-- |
| Убрать path из staging, сохранив содержимое | `git restore --staged <path>` |
| Удалить точно ненужное unstaged-изменение | после просмотра `git restore <path>` |
| Временно сохранить tracked и untracked work | WIP branch/commit или `git stash push -u` с понятным сообщением |
| Отменить опубликованный commit | `git revert <commit>` |
| Сравнить с base branch | `git diff origin/main...HEAD` |

Переписывание истории намеренно не входит в beginner workflow. Если восстановление неоднозначно, скопируй working tree и позови человека до удаления данных.

## Hardened CI-пример

Пример читает runtime version из репозитория и даёт workflow только read-доступ. Полные commit SHA делают actions immutable; обновляй их через проверяемый dependency-update process.

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

concurrency:
  group: ci-${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@df4cb1c069e1874edd31b4311f1884172cec0e10 # v6
        with:
          persist-credentials: false
      - uses: actions/setup-node@48b55a011bda9f5d6aeb4c2d9c7362e8dae4041e # v6
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npm test
```

Не передавай secrets в job, исполняющую недоверенный pull request. Privileged publish/deploy держи в отдельном workflow с environments и approvals. [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use) описывает token permissions, untrusted input и pinning.

## Финальный gate

- [ ] Base commit и target branch известны.
- [ ] При необходимости задача изолирована branch/worktree.
- [ ] Проверены unstaged, staged и untracked изменения.
- [ ] Verification запущена на финальном состоянии кода.
- [ ] Credentials агента не позволяют менять protected branches или deploy.
- [ ] В PR записаны risk, evidence и rollback.

Дальше: выбери интерфейс и режим исполнения в [14. Выбор интерфейса](14-ide-cli-workflow.md).
