# Рефакторинг: общая валидация

🌐 [English](../en/07-examples/claude-refactor.md) · **Русский**

**Статус:** учебная реконструкция; не транскрипт и не runnable fixture.

## Риск

В трёх handlers похожая валидация, но один путь имеет `strict`-правило. Зелёный старый suite не доказывает, что особые ветки защищены.

## Порядок

1. Составь таблицу трёх путей: input, status/error, side effects.
2. Добавь characterization tests на общее и различающееся поведение. Запусти их **до** рефакторинга.
3. Вынеси только эквивалентную часть; `strict` оставь на его границе.
4. Снова запусти узкие и полные тесты; сравни public output и side effects.

## Запрос

```text
Это behavior-preserving refactor. Не начинай с edits.
Покажи различия между тремя handlers и пробелы в тестах.
Снача добавь characterization tests, запусти их на старом коде и покажи output.
Затем вынеси общую часть в validate_payload, не унифицируя strict-путь.
```

## Ворота приёмки

- Новые тесты зелёны до и после переноса.
- Не изменились error type/message, logging, ordering и side effects.
- Helper не знает о handler-specific policy.
- Diff не смешивает refactor с feature/fix.

Здесь «повторно запустили те же тесты» недостаточно: ценность дают именно новые characterization tests.

Дальше: [Docker](infra-docker.md).
