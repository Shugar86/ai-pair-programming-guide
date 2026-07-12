# 20. Сбалансированные метрики и ретроспективы

🌐 [English](en/20-metrics-and-retro.md) · **Русский**

Измеряйте внедрение агентов ради решения: расширить, изменить, ограничить или остановить сценарий. Не собирайте данные, чтобы подтвердить правильность покупки или ранжировать разработчиков.

> **Принцип:** оценивайте результаты команды и сервиса на сопоставимой работе. Скорость должна быть уравновешена качеством, безопасностью, опытом команды и полной стоимостью.

---

## 1. Сначала сформулируйте решение, потом выбирайте метрики

Пример:

```text
Решение через восемь недель:
  Расширить пилот ещё на два сервиса, только если у сопоставимых maintenance-задач
  сократится медианный cycle time, не вырастут существенно escaped defects и
  security events, нагрузка ревью останется приемлемой, а опыт команды — положительным.
Владелец: engineering lead Payments
Популяция: R1 maintenance tasks в payments-api
```

Так dashboard не становится самоцелью. Укажите владельца, популяцию, период наблюдения, thresholds, guardrails и действие при смешанных результатах.

---

## 2. Защитите людей и интерпретацию

- Используйте метрики для обучения и улучшения системы, а не compensation, performance rating или личных рейтингов.
- Публикуйте результаты на уровне команды/сервиса и скрывайте малые группы, где можно определить человека.
- Сообщайте участникам, какая telemetry собирается, зачем, кто имеет доступ, сколько она хранится и как исправить ошибку.
- Не считайте keystrokes, prompts, tokens, сгенерированные строки, commits, «acceptance rate» и часы online метриками продуктивности.
- Дополняйте числа интервью, ретроспективами и примерами работы.
- Ищите напряжение между показателями. Более быстрое создание PR при росте review и rework — не успех.

SPACE прямо рассматривает developer productivity как многомерную систему, а не один показатель активности; исходная работа опубликована в [Microsoft Research](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/).

---

## 3. Постройте надёжный baseline

### Определите единицу наблюдения

Выберите единицу, отражающую доставленную ценность: work item, принятое изменение, incident fix или release. Точно задайте события начала и окончания. «Time to PR» неполон, если review, deployment или rework просто переместились дальше по процессу.

### Сегментируйте сопоставимую работу

Как минимум отмечайте:

- repository/service и owning team;
- тип задачи: feature, defect, maintenance, migration, docs, test, incident;
- уровень риска из [главы 18](18-senior-playbook.md);
- диапазон size/complexity, выбранный до получения результата;
- новый или знакомый код, основной language/stack;
- режим: без агента, completion/chat, foreground agent, background/multi-agent;
- плановая или срочная внеплановая работа.

Сравнивайте внутри сегментов. Нельзя сопоставлять dependency migration с агентом и исправление опечатки без агента или deployment frequency одного сервиса с регулируемым release train другого.

### Выберите дизайн исследования

В порядке убывания силы доказательства:

1. Случайно распределяйте сопоставимые подходящие задачи, если это этично и выполнимо.
2. Используйте stepped rollout: похожие команды или сервисы подключаются в разное время.
3. Сопоставляйте похожие задачи или команды в один период.
4. Используйте before/after baseline с достаточной историей для сезонности и release cycles.

Фиксируйте причины использования и отказа. Volunteers, простые задачи, novelty effect, смена модели, состав команды, дедлайны и параллельные platform changes создают selection bias. Считайте различия ассоциацией, пока дизайн не позволяет говорить о причинности.

Показывайте медиану и процентили вместе с sample size, а не только среднее. Распределение важно: быстрая медиана способна скрыть дорогой long tail.

---

## 4. Используйте сбалансированный scorecard

Выберите небольшой набор показателей из каждой применимой категории. Для каждого определите numerator, denominator, source, owner и refresh cadence.

### Delivery и flow

- end-to-end cycle time и его части: review, ожидание, CI;
- throughput принятой сопоставимой работы, а не сырых commits или PR;
- возраст очереди и доля abandoned work;
- DORA software delivery measures на уровне сервиса.

В официальном DORA guide, обновлённом в январе 2026 года, пять метрик: change lead time, deployment frequency, failed deployment recovery time, change fail rate и deployment rework rate. DORA предостерегает от превращения показателей в targets, соревнования и сравнения разных приложений — см. [официальное руководство](https://dora.dev/guides/dora-metrics/).

### Качество и эксплуатация

- escaped defects по severity и числу затронутых пользователей;
- change fail rate и deployment rework rate;
- объём и время rollback/fix-forward;
- reopened work и defects, найденные на review;
- влияние на reliability/SLO;
- качество сигнала тестов: flaky failures, mutation/contract coverage там, где полезно, но не число строк теста.

### Review и maintainability

- время до первого содержательного review и суммарное ожидание;
- active reviewer time по выборке или self-report;
- циклы review из-за correctness, scope или отсутствующих evidence;
- размер изменения и концентрация в high-risk модулях;
- maintainability findings или принятый debt с владельцем и сроком.

### Developer experience и collaboration

Охватите несколько измерений SPACE:

- satisfaction and well-being: уверенность, раздражение, review fatigue;
- performance: ощущение способности достичь нужного результата;
- activity: только контекст workflow, но не цель;
- communication/collaboration: качество handoff, общее понимание, нагрузка review;
- efficiency/flow: focus, interruptions, wait states, cognitive load.

Сочетайте короткие повторные surveys с периодическими интервью. Сохраняйте anonymity и включайте тех, кто проверяет agent-authored work, а не только пользователей инструмента.

### Security, privacy и compliance

- подтверждённые incidents и near misses по severity;
- detections секретов/PII и факт выхода данных за trust boundary;
- заблокированный неожиданный egress или unauthorized tool action;
- открытые, истёкшие и просроченные exceptions;
- неразрешённые dependencies/integrations и попытки обойти policy gates;
- время revoke, containment и recovery на учениях или в инциденте.

Ноль обнаруженных инцидентов может означать как безопасность, так и слабое обнаружение. Сопоставляйте количество с coverage контролей и учениями.

### Стоимость и ресурсы

Считайте полную стоимость, а не только цену лицензии:

```text
total cost = seats
           + model/token usage
           + agent compute
           + CI и test environments
           + platform/security operations
           + reviewer time
           + rework и incident remediation
```

Полезны командные отношения: total cost на принятый сопоставимый work item и incremental cost на единицу улучшения cycle time или quality. Не распределяйте шумные оценки между отдельными разработчиками.

### Продуктовый/клиентский результат

Если период позволяет, включите adoption, task success, support contacts, conversion, latency или другой результат, который должно было улучшить изменение. Больше кода само по себе не создаёт ценность.

---

## 5. Ведите операционные определения

Метрика без определения превращается в спор. Храните небольшой словарь:

| Поле | Пример |
| :-- | :-- |
| Название | Review rework rate |
| Вопрос | Создают ли candidate changes лишнюю работу ревьюерам? |
| Numerator | PR, где после первого review потребовалось исправление correctness или scope |
| Denominator | Reviewed PR в подходящем сегменте R1 maintenance |
| Source | Review labels + ежемесячный sample audit |
| Исключения | Draft experiments, dependency bots, incident hotfixes |
| Владелец | DevEx analyst |
| Ограничение | Согласованность labels; severity не измеряется |

Проверяйте выборку вручную до доверия автоматической attribution. Коммит человека может содержать результат агента, а agent-labeled PR — существенную переработку человеком. Если надёжная attribution невозможна, оценивайте период внедрения или workflow, а не имитируйте точную причинность каждого изменения.

Не создавайте «hallucination rate» без наблюдаемого определения. Используйте конкретные результаты: неверные утверждения о репозитории, пойманные на review; выдуманные dependencies; невалидные команды; тесты, объявленные успешными без запуска.

---

## 6. Читайте scorecard как систему

Примеры:

- Cycle time сократился, но active reviewer time и rework выросли: генерация ускорилась, bottleneck переместился в review.
- Throughput вырос, change fail rate стабилен, но уверенность разработчиков снизилась: изучите cognitive load, потерю понимания и распределение задач.
- Unit tests стало больше, но escaped contract defects не уменьшились: coverage направлен не на ту границу.
- Cost per task снизился для routine maintenance, но вырос для migrations: оставьте первый сценарий, второй пересоберите или остановите.
- Security detections выросли после включения monitoring: проверьте severity и true-positive rate до вывода об ухудшении.

Не сводите всё к одному «AI productivity score». Агрегирование скрывает trade-offs и провоцирует gaming. Короткий scorecard с явными противоречиями полезнее.

---

## 7. Проводите ретроспективы как эксперименты

Во время rollout проводите retro каждые 2–4 недели; затем меняйте частоту вместе со стабильностью процесса и риском.

### До встречи

- опубликуйте scorecard с definitions, sample sizes, segments и missing data;
- соберите два-три анонимизированных примера: успех, failure/near miss и обычную задачу;
- позовите пользователей, reviewers, platform/security partners и service ownership по необходимости;
- отделите policy- и personnel-sensitive детали от общего командного обсуждения.

### На встрече

1. **Решение:** на какой вопрос о внедрении отвечаем?
2. **Доказательства:** что изменилось, для какого сегмента и насколько мы уверены?
3. **Механизм:** куда переместились время, defects, нагрузка, риск или cost?
4. **Guardrails:** были ли incidents, near misses или невидимая нагрузка?
5. **Эксперимент:** выберите одно изменение, владельца, срок и success/stop criteria.

Полезные вопросы:

- Какой тип задач действительно упростился, а какой лишь переложил работу на review или operations?
- Какое утверждение агента было труднее всего проверить?
- Какого контекста или automation не хватало репозиторию?
- Где permissions были шире задачи?
- Боялся ли кто-то сообщить о неудаче, потому что от rollout ждали успеха?
- Что нужно остановить, ограничить, стандартизировать или проверить следующим?

### Запись об эксперименте

```text
Гипотеза: Contract-test evidence в task brief уменьшит rework на review API.
Популяция: R2 API changes в orders-api, следующие 6 недель.
Изменение: До делегирования обязательны consumer list + contract command.
Primary signal: Review rework rate в этом сегменте.
Guardrails: Escaped contract defects, reviewer active time, cycle-time p90.
Владелец: Orders tech lead.
Stop: Любое несовместимое production event или рост reviewer time >20%.
Дата решения: 2026-09-01.
```

Обновляйте repository instructions только для устойчивого и специфичного репозиторию вывода. Organization policy, platform enforcement, architecture decisions и временные experiment notes должны оставаться в своих sources of truth.

---

## 8. Минимальный рабочий план измерения

Если команда начинает сейчас:

1. Выберите один сервис, сегмент задач, владельца и решение через восемь недель.
2. Соберите четыре-восемь недель baseline, если история доступна.
3. Отслеживайте cycle time, active/wait review time, escaped/review defects, change failures/rework, опыт команды, security incidents/near misses и total cost.
4. Фиксируйте риск/тип задачи и режим агента.
5. Каждые две недели разбирайте distributions и примеры.
6. Проводите по одному improvement experiment за раз.
7. Расширяйте использование, только если польза проходит guardrails качества, безопасности, опыта и стоимости.

Цель — не идеальная attribution, а лучшее и обратимое решение.

---

Предыдущий шаг: модель угроз и security policy — [19-security-and-policy.md](19-security-and-policy.md).

К началу руководства — [README.md](../README.ru.md).
