# Политика безопасности

🌐 [English](SECURITY.md) · **Русский**

Репозиторий содержит руководство, а не исполняемый agent software, но опасная документация тоже способна причинить реальный вред.

## Приватный отчёт

Если на вкладке **Security** доступен private vulnerability reporting GitHub, используй его для проблемы, которая может раскрыть credentials, привести к destructive behavior, обойти заявленный контроль или создать практический supply-chain/prompt-injection path. Если опции нет, свяжись с maintainer через уже известный доверенный приватный канал и запроси безопасный способ передачи. Не публикуй secrets, private code, сырые production logs и детали эксплуатации в public issue.

Обычные фактические и редакционные исправления можно отправлять через issue или pull request.

## В scope

- опасные copy-paste commands;
- security claims, которые невозможно обеспечить описанным способом;
- примеры, раскрывающие или неправильно обрабатывающие credentials/PII;
- CI и dependency guidance с excessive permissions;
- пропущенные риски prompt injection, MCP, plugins, network или agent identity;
- links или package names, ведущие на недоверенный источник.

## Реакция

Maintainers должны подтвердить приватный отчёт, сохранить evidence, определить затронутые версии, выпустить безопасное исправление и явно назвать инструкции, которыми нужно немедленно перестать пользоваться.
