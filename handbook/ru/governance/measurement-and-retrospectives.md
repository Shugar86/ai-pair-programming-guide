# Измерение и ретроспективы

🌐 [English](../../en/governance/measurement-and-retrospectives.md) · **Русский**

| | |
| :-- | :-- |
| **Аудитория** | Engineering/product leads, DevEx/research, security и finance partners |
| **Предпосылки** | Ограниченный use case, task-tier labels, baseline sources, privacy/telemetry owner и rollout decision |
| **Решение** | Какой agent-assisted workflow расширить, изменить, ограничить или остановить? |
| **Артефакт** | Measurement plan, metric dictionary, balanced scorecard и time-boxed experiment record |
| **Технические контроли** | Telemetry access/retention, anonymization thresholds, spend caps и non-punitive use policy |

После внедрения агента команда может создавать PR быстрее, но reviewers тратят больше времени на исправление scope, а production rework растёт. Метрика «time to PR» объявит успех как раз в момент ухудшения системы.

> Оценивайте outcomes команды/сервиса на сопоставимой работе. Уравновешивайте flow качеством, безопасностью, опытом и полной стоимостью.

## Сформулируйте решение до dashboard

```text
Решение через восемь недель:
  Расширить pilot ещё на два сервиса, только если у сопоставимых T1 maintenance tasks
  сократится median end-to-end cycle time, не вырастут существенно escaped defects
  и security events, review load останется приемлемой, а team experience — положительным.
Owner: Payments engineering lead
Population: T1 maintenance tasks в payments-api
```

Задайте population, observation window, primary signal, guardrails, thresholds, owner и действие при смешанных evidence. Так adoption или купленная лицензия не станут скрытой целью.

## Защитите людей и интерпретацию

- Используйте measures для обучения и улучшения системы, а не compensation, performance ratings или личного рейтинга.
- Публикуйте на уровне team/service и скрывайте малые группы, где можно определить участника.
- Объясняйте, какая telemetry собирается, зачем, кто имеет доступ, сроки retention и пути correction/deletion.
- Не считайте keystrokes, prompts, tokens, generated lines, commits, acceptance rate или online hours продуктивностью.
- Дополняйте числа interviews, retrospectives и примерами работы.
- Ищите противоречия: быстрая generation при росте review/rework — не успех.

SPACE рассматривает developer productivity как многомерную систему, а не одну activity metric; см. исходную работу в [Microsoft Research](https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/).

## Постройте надёжный baseline

Выберите единицу доставленной ценности: accepted work item, deployed change, incident fix или release. Точно задайте start/end events. «Time to PR» неполон, если review, deployment или rework переместились дальше.

Сегментируйте до просмотра outcome:

- repository/service и team;
- task type: feature, defect, maintenance, migration, docs, test, incident;
- tier T0–T3;
- size/complexity band, выбранный до completion;
- new/familiar code и language/stack;
- agent mode: none, completion/chat, foreground, background/multi-agent;
- planned или interrupt work.

Сравнивайте внутри сегментов. Agent-assisted dependency migration несопоставима с typo без агента, а deployment frequency одного сервиса — с regulated release train другого.

Предпочитайте в порядке убывания силы:

1. randomized assignment сопоставимых eligible tasks, где это этично и практично;
2. stepped rollout, при котором похожие teams/services подключаются в разное время;
3. matched tasks/teams в один период;
4. before/after history, достаточную для seasonality и release cycles.

Фиксируйте причины adoption/non-adoption. Volunteers, easy-task selection, novelty, model/vendor changes, staffing, deadlines и параллельная platform work искажают результаты. Называйте различие association, пока дизайн не подтверждает causal claim.

Показывайте median, percentiles, distribution и sample size, а не только average.

## Используйте balanced scorecard

Выберите небольшой decision-relevant набор и задайте definition, numerator/denominator, source, owner и cadence.

### Delivery и flow

- end-to-end cycle time с разбиением на active, review, CI и wait;
- throughput принятой сопоставимой работы, а не commits/PR count;
- queue age и abandoned work;
- DORA software-delivery measures на уровне сервиса.

DORA guide, обновлённый в январе 2026 года, определяет пять метрик: change lead time, deployment frequency, failed-deployment recovery time, change fail rate и deployment rework rate. Он предостерегает от targets, соревнования и сравнения разных сервисов; см. [официальный DORA metrics guide](https://dora.dev/guides/dora-metrics/).

### Качество и эксплуатация

- escaped defects по severity/users affected;
- change fail и deployment rework rates;
- объём и время rollback/fix-forward;
- reopened work и review-found defects;
- reliability/SLO impact;
- flaky tests и полезное contract/mutation coverage, но не test-line count.

### Review и maintainability

- время до first substantive review и общий wait;
- sampled/self-reported reviewer active time;
- review rounds из-за correctness, scope или missing evidence;
- концентрация изменений в high-risk modules;
- accepted debt с owner и expiry.

### Developer experience и collaboration

Используйте несколько SPACE dimensions: satisfaction/well-being, perceived performance, collaboration/handoff, efficiency/flow и cognitive load. Activity — контекст workflow, а не цель. Опросите users и reviewers, сохраните anonymity.

### Security, privacy и compliance

- incidents и near misses по severity;
- secret/PII detections и факт пересечения trust boundary;
- blocked unexpected egress или unauthorized tool actions;
- exceptions opened, expired и overdue;
- unapproved dependencies/integrations и попытки gate bypass;
- время revoke, containment и recovery на exercises/incidents.

Ноль обнаруженных incidents может означать безопасность или слабое detection. Сопоставляйте количество с coverage controls и exercises.

### Cost и продуктовый outcome

```text
total cost = seats + model/token usage + agent compute + CI/test environments
           + platform/security operations + reviewer time
           + rework и incident remediation
```

На team level изучайте total cost на accepted comparable item и incremental cost на полезное улучшение cycle time/quality. Добавляйте product outcome, ради которого делалась работа: task success, adoption, support contacts, conversion, latency или другой value measure.

## Ведите operational definitions

```text
Name: Review rework rate
Question: Создают ли candidate changes лишнюю работу reviewers?
Numerator: PR, где после first review требовалось изменить correctness/scope
Denominator: reviewed PR в eligible T1 maintenance segment
Source: review labels + monthly sample audit
Exclusions: draft experiments, dependency bots, incident hotfixes
Owner: DevEx analyst
Caveat: consistency labels; severity не измеряется
```

Проверяйте samples до доверия automated attribution. Human-authored commit может содержать agent output, а agent-labeled PR — human redesign. При ненадёжной attribution оценивайте workflow/adoption period, не имитируйте per-change causality.

Не создавайте «hallucination rate» без наблюдаемого определения. Считайте конкретные outcomes: неверные repository claims, пойманные review; fabricated dependencies; invalid commands; tests, объявленные passed без execution.

## Интерпретируйте measures как систему

- Cycle time падает, reviewer active time/rework растут: bottleneck перешёл в review.
- Throughput растёт, change failures стабильны, confidence падает: изучите cognitive load и потерю понимания.
- Test count растёт, escaped contract defects не уменьшаются: coverage направлен не на ту boundary.
- Cost улучшается для routine maintenance, ухудшается для migrations: сохраните один use case, другой перепроектируйте/остановите.
- Security detections выросли после улучшения monitoring: проверьте severity и true-positive rate до вывода об ухудшении.

Не создавайте единый «AI productivity score»: он скрывает trade-offs и провоцирует gaming.

## Проводите ретроспективы как эксперименты

Во время rollout встречайтесь каждые 2–4 недели. Заранее публикуйте definitions, samples, segments и missing data. Приносите анонимизированные win, failure/near miss и обычную задачу. Подключайте users, reviewers, service/platform/security ownership.

Спросите:

1. На какой adoption decision отвечаем?
2. Что изменилось, в каком сегменте и с какой uncertainty?
3. Куда переместились time, defects, burden, risk или cost?
4. Были ли incidents, near misses или invisible review work?
5. Какое одно изменение проверим, с каким owner, duration и stop criteria?

Пример experiment:

```text
Hypothesis: contract-test evidence в task brief уменьшит API review rework
Population: T2 API changes в orders-api в течение шести недель
Change: consumer list + exact contract command обязательны до delegation
Primary signal: review rework rate в этом segment
Guardrails: escaped contract defects, reviewer active time, cycle-time p90
Owner: Orders tech lead
Stop: любое incompatible production event или рост reviewer time >20%
Decision date: 2026-09-01
```

Обновляйте repository instructions только для стабильного специфичного репозиторию вывода. У organization policy, enforcement, architecture decisions и временных experiment notes разные sources of truth.

## Минимальный рабочий план

1. Выберите один service, task segment, owner и решение через восемь недель.
2. Соберите четыре-восемь недель baseline, если доступно.
3. Отслеживайте cycle time, review time, escaped/review defects, change failures/rework, team experience, security incidents/near misses и total cost.
4. Записывайте task tier/type и agent mode.
5. Каждые две недели разбирайте distributions и examples.
6. Проводите один improvement experiment за раз.
7. Расширяйте use, только если польза проходит guardrails quality, security, experience и cost.

Цель — не идеальная attribution, а лучшее обратимое решение.

Связанная глава: [rollout и quality gates](rollout-and-quality-gates.md).

Вернуться к [карте Handbook](../../README.ru.md).
