# Продвинутые схемы выполнения переехали

🌐 [English](en/11-advanced-scenarios.md) · **Русский**

Это compatibility page, а **не следующий обязательный урок**.

Если вы осваиваете core workflow, продолжайте с главой [12. Безопасная настройка проекта](12-setup.md). Для обычной практики T0/T1 достаточно одного foreground agent, изолированной локальной ветки, полного diff и реальных результатов тестов.

Отдельный **Advanced Security & Governance Handbook** нужен, если вы собираетесь:

- запустить background/cloud agent в непубличном репозитории;
- разделить implementation между несколькими agents;
- координировать contracts или rollout в нескольких repositories;
- выдать unattended shell, network, Git или external-tool authority;
- независимо проверить consequential change.

## Выберите advanced-маршрут

- [Начало Handbook: readiness и task tiers](../handbook/ru/start-here.md)
- [Foreground, background и multi-agent execution topologies](../handbook/ru/operations/execution-topologies.md)
- [Cross-repository rollout и независимая проверка](../handbook/ru/operations/cross-repo-and-verification.md)
- [Изоляция, credentials, network и action gates](../handbook/ru/security/isolation-and-action-gates.md)

## Что всё равно должен знать каждый

- Большее число agents увеличивает coordination и риск correlated errors; распараллеливайте только независимую работу.
- У каждой делегированной задачи должны быть base SHA, acceptance criteria, scope, точные checks и stop conditions.
- Разделяйте пишущих agents по branch/environment и непересекающимся files.
- Git worktree изолирует repository state, но не является security sandbox.
- Считайте отчёт агента утверждением и независимо воспроизводите важные evidence.

Вернуться к [карте гайда](../README.ru.md) или открыть [карту Handbook](../handbook/README.ru.md).
