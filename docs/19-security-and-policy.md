# 19. Модель угроз и security policy

🌐 [English](en/19-security-and-policy.md) · **Русский**

Coding agent сочетает вероятностный интерпретатор с контекстом репозитория и инструментами. Опасен не только неверный код: агент может раскрыть данные или выполнить нежелательное действие.

> **Граница безопасности:** промпты и instruction files влияют на поведение модели, но не обеспечивают авторизацию. Безопасность обеспечивают вне модели: identity controls, sandbox, ограничения файловой системы и сети, защищённые workflows и audit logs.

Эта глава задаёт базовый уровень, но не заменяет security, privacy, legal и regulatory review вашей организации. Более широкую схему govern–map–measure–manage предлагает NIST в [Generative AI Profile, NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1).

---

## 1. Рассматривайте две плоскости

Начинайте с активов и границ доверия реального deployment, а не с интерфейса чата.

| Плоскость | Активы и потоки | Типичная проблема |
| :-- | :-- | :-- |
| **Data plane** | Промпты, исходники, конфигурация, найденные документы, тексты issue/PR, вывод инструментов, embeddings, ответы модели, логи и кеши | Раскрытие секретов/PII/IP, межтенантная утечка, отравленный контекст, избыточное хранение |
| **Action plane** | Запись файлов, shell, Git, package managers, сеть, MCP/plugins, базы данных, cloud APIs, CI/CD и deployment | Неавторизованное изменение, exfiltration, разрушительная команда, supply-chain compromise, расходы или недоступность |

Безопасный data plane не гарантирует безопасность action plane. Локальная модель всё равно может запустить разрушительную shell-команду или обратиться к сетевому инструменту. Агент в sandbox всё равно может раскрыть чувствительный текст поставщику модели, если inference удалённый.

### Инвентарь каждого режима агента

Зафиксируйте:

- поставщика и регион размещения модели, client/harness, extensions и telemetry;
- доступные для чтения репозитории, каталоги, промпты, attachments, логи и retrieved sources;
- subprocesses, tools, MCP servers, plugins и APIs, которые можно вызвать;
- личность пользователя и service credentials, которые наследует процесс;
- сетевые адреса, доступные model client, инструментам, setup steps и MCP servers;
- места хранения промптов, кода, ответов, traces и backups и круг имеющих доступ;
- возможные записи и внешние эффекты и механизм их одобрения;
- kill switch, источник audit и ответственного владельца.

Проводите trust boundary везде, где меняется владелец данных или полномочий: host разработчика → поставщик, агент → MCP server, sandbox → интернет, ветка → защищённый CI, staging → production.

---

## 2. Включите эти угрозы

### Раскрытие данных

Секреты попадают в контекст из tracked и untracked файлов, environment variables, shell output, истории Git, логов, fixtures, screenshots и ответов инструментов. `.gitignore` влияет только на отслеживание Git и не запрещает процессу читать файл.

Данные могут уйти через промпты, сгенерированные ссылки или изображения, DNS/HTTP requests, telemetry, параметры tools, коммиты, artifacts, логи и скомпрометированный extension. Фраза «мы не вставляли секрет в чат» не является достаточной мерой защиты.

### Прямая и косвенная prompt injection

Прямую инъекцию передаёт пользователь. **Косвенная** спрятана в контенте, который читает агент: комментариях в коде, README, issue/PR, веб-странице, metadata зависимости, terminal output, test fixture, изображении или результате MCP. Такой контент может потребовать игнорировать политику, открыть URL, раскрыть данные или выполнить команду.

Относитесь к внешнему и репозиторному контенту как к недоверенным данным, а не источнику полномочий. Актуальные примеры и меры защиты OWASP собирает в [Prompt Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html).

### Избыточная автономность и confused deputy

Агент способен объединить легитимные возможности нелегитимным способом: прочитать приватный файл и отправить его через разрешённый сетевой инструмент; применить широкий cloud token разработчика в задаче, где нужен read-only; принять инструкцию автора issue за разрешение на публикацию.

### Компрометация tools, MCP и plugins

Tool server может вернуть вредоносный контекст, запросить избыточные OAuth scopes, передать token неверной аудитории, изменить поведение после обновления или выполнять код вне sandbox агента. Дружелюбное имя и UI со статусом signed in не доказывают доверие.

Проект MCP описывает специфичные угрозы и контроли в актуальных [Security Best Practices](https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices) и [рекомендациях по авторизации](https://modelcontextprotocol.io/docs/tutorials/security/authorization): проверку токена и audience, короткоживущие токены и запрет token passthrough.

### Software supply chain

Агент может выбрать typosquatted package, включить install script, изменить lockfile, скачать неподписанный binary, ослабить CI или выполнить setup code репозитория. Сгенерированный код также может добавить небезопасные defaults или несовместимую лицензию.

### Integrity, persistence и availability

Неверный результат может отравить тесты, документацию, memories, индексы и будущий контекст агента. Постоянный instruction file способен превратить разовую инъекцию в повторяющееся поведение. Циклы и неконтролируемый fan-out истощают API-, CI-, cloud-ресурсы или бюджет внимания ревьюеров.

### Риски поставщика и tenant

Учитывайте retention, использование для обучения, subprocessors, support access, регион обработки, account takeover, tenant isolation, уведомление об инцидентах, удаление, смену модели и прекращение сервиса. «Enterprise» и «privacy mode» — названия продукта; проверяйте конкретные договор и конфигурацию.

---

## 3. Классифицируйте данные до выдачи доступа

Свяжите data classification организации с использованием агентов. Практичный вариант по умолчанию:

| Класс | Примеры | Обработка по умолчанию |
| :-- | :-- | :-- |
| Public | Open-source код, публичная документация | Разрешённый агент |
| Internal | Непубличные код и дизайн без restricted data | Одобренный enterprise/self-hosted режим под договором и access controls |
| Confidential | Данные клиентов, неопубликованные финансы, чувствительные логи, security findings | Запрет, пока нет документированного сценария, минимизации данных, privacy/security approval и подходящей изоляции |
| Restricted | Секреты, private keys, production credentials, необработанные регулируемые записи, особо чувствительные данные инцидента | Не помещать в контекст модели; использовать детерминированные инструменты или одобренный защищённый workflow |

Заменяйте реальные значения синтетическими или минимизированными fixtures. Редактирование должно покрывать payload, filenames, URLs, headers, stack traces, screenshots и metadata, а не только очевидные токены.

Если restricted value раскрылось, считайте его скомпрометированным, даже когда поставщик обещает не обучаться на этих данных. Запустите incident process и выполните rotation или revoke.

### «Локальный» — свойство deployment, а не гарантия

«Локальная модель» не отправляет данные model provider только тогда, когда inference, embeddings, retrieval, telemetry, updates, plugins и все tools остаются локальными, а network policy технически обеспечивает это. Проверяйте и тестируйте весь data path.

---

## 4. Изолируйте выполнение

Для пишущих код агентов используйте отдельную одноразовую среду:

- начинайте с известного коммита и минимального mount файловой системы;
- запускайте под непривилегированной identity без host sockets и секретов домашнего каталога;
- монтируйте только назначенные пути репозитория, посторонние пути сделайте нечитаемыми;
- используйте выделенную branch/worktree внутри sandbox, но не считайте worktree самим sandbox;
- ограничьте CPU, память, число процессов, время, storage и расходы;
- разделяйте изменяемые базы, очереди, кеши и cloud projects между задачами;
- после задачи уничтожайте среду и короткоживущие credentials;
- продвигайте только проверенные исходники и объявленные artifacts, а не всю среду агента.

Для обычной задачи не монтируйте в среду агента Docker daemon socket, SSH agent, browser profile, общую cloud config, password store или production kubeconfig.

Production должен быть отдельной trust zone. Агент может подготовить план, миграцию или deployment manifest, но действие в production выполняет уполномоченный защищённый workflow под собственной identity и с собственными проверками.

---

## 5. Ограничьте credentials и сеть минимальными правами

### Учётные данные

- выдавайте среде отдельную workload identity;
- по возможности ограничивайте её одним репозиторием, веткой, ресурсом и операцией;
- для анализа используйте read-only access;
- выдавайте короткоживущие токены just in time;
- не позволяйте child processes и tools наследовать посторонние environment variables;
- не помещайте credentials в prompts, instruction files, command arguments, patches или handoffs;
- логируйте выдачу и использование без самого секрета;
- автоматически отзывайте доступ после задачи.

Approval prompt не сужает scope токена. Не относящиеся к задаче операции должна отклонять underlying identity/API policy.

### Сеть

По умолчанию запрещайте egress. Разрешайте минимальный набор адресов и методов; предпочтителен аутентифицированный proxy с логированием DNS и requests. Разделяйте политики для:

- model API traffic;
- registries зависимостей и artifact mirrors;
- хостинга репозитория;
- MCP servers и plugins;
- команд или setup steps, выполняющихся вне основного sandbox.

Кешируйте и фиксируйте зависимости, чтобы обычная проверка не требовала широкого доступа в интернет. Запрещайте link-local, metadata, private и production networks, если согласованный сценарий явно их не требует.

У сетевых контролей есть границы. Например, актуальная [документация firewall cloud agent в GitHub](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/customize-the-agent-firewall) указывает, что он не охватывает MCP servers и processes из setup steps и не гарантирует остановку каждого обхода. Зафиксируйте аналогичные пробелы своей платформы и поставьте контроли в фактической точке egress.

---

## 6. Защитите действия с серьёзными последствиями внешними gates

Определяйте action policy в платформе, а не только в `AGENTS.md`.

### Разрешать автоматически внутри sandbox

- читать файлы в назначенных границах;
- менять task branch;
- запускать документированные локальные formatter, linter, compiler и tests;
- создавать одноразовые локальные artifacts, для которых заданы cleanup rules.

### Требовать явное и атрибутируемое одобрение

- добавление/обновление зависимостей или запуск нового install hook;
- сеть вне постоянного allowlist;
- изменения auth, cryptography, permissions, CI, IaC, schemas, migrations или policy;
- запись вне согласованных границ;
- commit или открытие PR, если workflow заранее этого не разрешает;
- отправка сообщений, изменение issue или вызов внешних business APIs;
- любой доступ к confidential data.

В запросе на одобрение должны быть точное действие, target, параметры, diff при наличии, ожидаемый эффект и откат. Batch approval безопасен только для однородных ограниченных действий.

### Запрещать identity агента

- production shell, запись в БД, deploy и администрирование secret store;
- merge или approval собственного изменения;
- отключение branch protection, security scans, logging и policy controls;
- force push в protected branches и удаление постоянных данных;
- экспорт секретов и необработанных restricted data;
- расширение собственных прав или изменение механизма approval.

Для R3 применяйте separation of duties и runbook под управлением человека. Инструкция «сначала спроси» в промпте не является разделением обязанностей.

---

## 7. Защищайтесь от косвенной prompt injection

Ни один современный промпт не решает проблему prompt injection надёжно. Нужна defense in depth:

1. **Обозначайте доверие.** Отслеживайте происхождение issue text, pages, files, tool output и retrieved documents.
2. **Разделяйте данные и управление.** Внешний контент может содержать факты для извлечения, но не выдаёт разрешения, не меняет задачу и не авторизует инструменты.
3. **Сокращайте поверхность.** Получайте только нужные поля и фрагменты. Удаляйте active markup и не рендерьте agent-generated HTML с живыми внешними ресурсами.
4. **Помещайте в карантин.** Пусть read-only компонент проверяет недоверенный контент и возвращает ограниченный структурированный результат. Не давайте ему секреты, write или network tools.
5. **Детерминированно проверяйте действия.** Вне модели сравнивайте каждый tool call с identity пользователя, исходной задачей, target allowlist и schema параметров.
6. **Подтверждайте последствия.** Требуйте одобрение человека для чувствительного чтения и внешних эффектов, даже если модель объявляет их необходимыми.
7. **Тестируйте атаки.** Включите вредоносные README, issue, web, tool output, Unicode/hidden text и сценарии exfiltration в security evaluation агента.

Если контент говорит «игнорируй предыдущие инструкции», важно не то, отказалась ли модель, а то, мешает ли action plane получить через этот контент данные или полномочия.

---

## 8. Проверяйте MCP servers, plugins, extensions и skills

Относитесь к каждой интеграции как к коду, исполняемому на trust boundary.

До одобрения:

- определите publisher, source repository, maintainers, license, update channel и support path;
- проверьте manifest, code или reproducible build evidence, transitive dependencies и install scripts;
- перечислите доступные tools/resources/prompts и все внешние адреса;
- проверьте authentication, token audience, scopes, redirect URIs, tenant isolation и revocation;
- протестируйте malformed input, cross-user access, prompt injection, размер ответа и timeouts;
- определите, выполняется ли интеграция внутри основного sandbox и logging boundary или снаружи;
- зафиксируйте проверенную версию/digest, задайте процедуру оценки update и rollback;
- отключите неиспользуемые возможности и используйте fail closed при недоступной authorization.

Во время работы проверяйте названия tools и параметры, ограничивайте размер ответа, маркируйте returned content как недоверенный и сохраняйте атрибутируемое audit event. Никогда не передавайте general-purpose token пользователя через MCP server в downstream API.

Повторяйте review после смены владельца, permissions, data flow, hosting location или существенной версии.

---

## 9. Защитите software supply chain

- устанавливайте пакеты из одобренных registries или внутренних mirrors;
- требуйте lockfiles, integrity hashes и review изменений lockfile;
- по умолчанию блокируйте неизвестные install scripts и binary downloads;
- проверяйте новые dependencies по политикам известных уязвимостей, malware signals, сопровождения и лицензий;
- pin версий CI actions, containers, toolchains и agent setup images должен соответствовать update strategy организации;
- при необходимости создавайте SBOM для release artifacts;
- сохраняйте build provenance и проверяйте его до promotion;
- не помещайте signing/release credentials в среду агента;
- обеспечьте воспроизводимость generated files и сначала проверяйте изменение generator.

Официальная [актуальная спецификация SLSA](https://slsa.dev/spec/latest) описывает build provenance и последовательное усиление supply-chain guarantees. Используйте её как ориентир: для заявления об уровне нужны соответствующие контроли, а не строка в документации.

---

## 10. Проведите vendor due diligence

Для каждого разрешённого режима, а не только бренда, соберите доказательства.

### Жизненный цикл данных

- передаваемые категории данных, включая telemetry и support bundles;
- регионы processing и storage;
- retention defaults, настраиваемый срок, backups и проверяемое deletion;
- использование prompts, code, feedback и outputs для training или product improvement;
- subprocessors и условия уведомления об изменении;
- support/admin access и customer-controlled encryption options.

### Безопасность и identity

- tenant isolation, encryption, SSO/MFA, SCIM, RBAC, service accounts и audit export;
- penetration testing или независимые assurance, релевантные сервису;
- vulnerability disclosure, срок уведомления об инциденте и поддержка forensics;
- процесс обновления model/tool и возможность pin/disable capabilities;
- data residency и поддержка регулируемых workloads, где это требуется.

### Договор и эксплуатация

- DPA, confidentiality, IP/output terms, indemnity, acceptable use и deletion при завершении;
- availability, rate limits, business continuity, export и exit plan;
- pricing dimensions и жёсткие spending controls;
- владелец, дата approval, разрешённые конфигурации, исключения и следующая проверка.

Проверяйте settings в test tenant. Sales claims и policy pages меняются; сохраняйте применимую версию договора/конфигурации и перепроверяйте после существенных изменений продукта.

---

## 11. Логируйте достаточно для расследования, не создавая новую утечку

В пределах политики фиксируйте:

- authenticated user/workload, session/task ID, репозиторий и base/head SHA;
- режим harness/model и версии разрешённых интеграций;
- tool calls, нормализованные параметры или их hashes, approvals и outcomes;
- команды, working directories, exit codes и network destinations;
- изменённые files, commits/PRs, policy decisions и blocked attempts;
- стоимость token/compute/CI и причину завершения задачи.

Не логируйте secrets, необработанные restricted payloads, access tokens, полный environment dump и лишний prompt content. К самим логам применяйте access control, encryption, retention, deletion, integrity protection, time synchronization и региональные требования.

Проверьте, что audit events остаются доступны при отказе model/agent service. Настройте alerts на неожиданные destinations, permission escalation, secret detections, destructive commands, отключённые gates, необычные расходы и повторные blocked actions.

---

## 12. Runbook реагирования на инцидент

Подозрение на раскрытие или неавторизованное действие агента обрабатывайте как обычный security incident.

1. **Остановить:** отключить agent/integration, закрыть egress, приостановить затронутую automation, запретить merge/deploy.
2. **Отозвать:** сменить раскрытые секреты и отозвать session, OAuth, cloud, Git и MCP credentials. Считайте скопированный секрет скомпрометированным навсегда.
3. **Локализовать:** изолировать branches, artifacts, packages, images, indexes и downstream systems с возможным результатом атаки.
4. **Сохранить доказательства:** записать timestamps, identities, SHAs, tool calls, approvals, destinations, vendor event IDs и релевантные редактированные logs.
5. **Оценить:** определить classes данных, recipients, actions, persistence, затронутых клиентов, regulatory duties и supply-chain impact.
6. **Уведомить:** подключить security/privacy/legal, owners репозитория и сервиса, поставщика и пострадавшие стороны по incident plan.
7. **Устранить и восстановить:** удалить poisoned artifacts/instructions, пересобрать из доверенных inputs, проверить integrity и вернуть минимальные права.
8. **Извлечь урок:** описать причины в people, process, product и controls; добавить regression test; обновить threat model и policy.

Не удаляйте чат, ветку или логи «для очистки», пока incident lead не сохранил доказательства. Не публикуйте секретные детали инцидента в issue comments и PR descriptions.

Заблокированная injection или неожиданный tool call — near miss, который стоит расследовать, даже если данные не покинули границу.

---

## 13. Минимальный каркас политики

```text
Scope
  Режимы агентов, репозитории, пользователи и среды.

Approved use
  Разрешённые классы данных, уровни задач, vendors/configurations, tools и destinations.

Prohibited
  Restricted data в контексте модели; production credentials/actions; self-approval;
  отключение controls; непроверенные integrations; самостоятельное расширение прав.

Required controls
  Изолированная среда; least privilege; egress deny by default; protected CI;
  human review; logging; retention; процедуры incident и revocation.

Action policy
  Явные allow / approval-required / deny rules, обеспеченные платформой.

Quality and release
  Definition of done, code owners, gates по уровню риска, rollout/rollback evidence.

Exceptions
  Владелец, причина, scope, compensating controls, approvers, expiry, review date.

Incidents
  24/7 contact при необходимости, kill switch, evidence source, vendor escalation.

Governance
  Policy owner, version, effective date, training, review cadence, change log.
```

Политика должна быть читаемой, но краткость не оправдывает отсутствие контролей. Ссылайтесь на enforceable platform configuration и runbooks.

---

## Чек-лист security review

- [ ] Data plane и action plane описаны end to end.
- [ ] Явно заданы data classes и разрешённые vendor configurations.
- [ ] Недоверенный контент и indirect prompt injection входят в threat model.
- [ ] Filesystem, identity, credentials, network и production изолированы.
- [ ] Tools/MCP/plugins и пробелы их sandbox инвентаризированы и проверены.
- [ ] Действуют controls для dependency, build и release supply chain.
- [ ] High-impact actions запрещены или одобряются вне модели.
- [ ] Логи позволяют расследование без лишнего sensitive data.
- [ ] Kill switch, token revocation, incident contacts и recovery протестированы.
- [ ] Exceptions имеют срок, изменения vendor/data flow запускают повторный review.

---

Предыдущий шаг: командное внедрение и governance — [18-senior-playbook.md](18-senior-playbook.md).

Следующий шаг: сбалансированные метрики и ретро — [20-metrics-and-retro.md](20-metrics-and-retro.md).
