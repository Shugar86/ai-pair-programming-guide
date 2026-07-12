# ADR-000: Название решения

🌐 [English](ADR-template.md) · **Русский**

- **Статус:** Proposed | Accepted | Superseded | Deprecated | Rejected
- **Дата:** YYYY-MM-DD
- **Владельцы:** команда / люди, отвечающие за решение
- **Срок решения:** YYYY-MM-DD или N/A
- **Заменяет / заменён:** ссылка на ADR или N/A
- **Связанные материалы:** ссылки на issue, incident, contract, design или PR

## Драйверы решения

- Результат:
- Ограничения и инварианты:
- Quality attributes в порядке приоритета:
- Regulatory, privacy, security, cost и operational constraints:

## Контекст и доказательства

Опишите текущее состояние и причину принять решение сейчас. Дайте ссылки на measurements, diagrams, incidents, experiments, contract definitions и места в репозитории. Отделите факты от предположений и неизвестного.

## Рассмотренные варианты

### Вариант A — название

- Краткое описание:
- Преимущества:
- Стоимость и недостатки:
- Failure modes:
- Доказательства / уверенность:

### Вариант B — название

- Краткое описание:
- Преимущества:
- Стоимость и недостатки:
- Failure modes:
- Доказательства / уверенность:

## Решение

Укажите выбранный вариант и решающие причины. Обозначьте границы: что этот ADR решает и чего не решает.

## Последствия

- Положительные:
- Отрицательные / принятый debt:
- Новые инварианты и ownership:
- Влияние на совместимость и migration:
- Влияние на стоимость и эксплуатацию:

## Безопасность и приватность

- Затронутые assets, data classes, actors и trust boundaries:
- Новые reads, writes, credentials, tools, network flows или vendors:
- Threats и технически обеспеченные controls:
- Последствия для logging, retention, deletion и incidents:
- Владелец и evidence security/privacy review или причина неприменимости:

## Rollout

1. Этап, владелец, entry/exit criteria:
2. Compatibility window / feature flag:
3. Monitoring и stop conditions:

## Rollback или roll-forward

- Trigger:
- Процедура и владелец:
- Ограничения совместимости data/schema:
- Максимальное recovery time / point of no return:

## Validation

- Acceptance evidence и точные команды:
- Contract, migration, load, security и failure testing по необходимости:
- Production signals и период наблюдения:

## Влияние на инструкции агента

- [ ] Обновить repository instructions стабильной командой/инвариантом/путём.
- [ ] Инструкции не менять; сослаться на ADR из существующего source of truth.
- Необходимое обновление и владелец:

Репозиторные инструкции сообщают решение, но не обеспечивают его соблюдение. Назовите CI, policy или platform control там, где требуется enforcement.

## Пересмотр

- **Дата или trigger:**
- **Владелец:**
- **Evidence для сохранения, изменения или отмены решения:**
