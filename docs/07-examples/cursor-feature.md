# UI-фича: скопировать email

🌐 [English](../en/07-examples/cursor-feature.md) · **Русский**

**Статус:** учебная реконструкция; код и stdout не зафиксированы в этом репозитории.

## Acceptance criteria

- рядом с email есть кнопка с понятным accessible name;
- после успеха статус «Скопировано» объявляется через live region и сбрасывается;
- rejection/absence Clipboard API показывает ошибку, а не ложный успех;
- keyboard focus не теряется; тесты управляют fake timers и mock Clipboard API;
- глобальные стили не меняются без отдельного решения.

## Запрос агенту

```text
Найди компонент, который владеет email. Снача покажи карту изменений и
команду узкого теста. Добавь Copy email по критериям выше.
Не меняй shared UI и global CSS. Покажи diff и фактический test output.
```

## Точка ревью

Если агент просто вызвал `navigator.clipboard.writeText(email)` и сразу показал успех, верни задачу: promise может быть rejected, а API может быть недоступен в небезопасном контексте. Проверь обе ветки по роли/имени кнопки, а не только по `data-testid`.

## Проверка

Запусти команду из репозитория для конкретного теста, затем весь frontend suite. Вручную проверь keyboard-only flow и denied clipboard permission. Не пиши «тесты прошли» без команды, exit code и stdout.

Дальше: [рефакторинг](claude-refactor.md).
