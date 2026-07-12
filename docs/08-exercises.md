# 08. Упражнения: законченные slices

🌐 [English](en/08-exercises.md) · **Русский**

Цель — не уложиться в число файлов, а сделать **минимальный законченный vertical slice**. Форма, схема, миграция и тесты могут быть одной логической правкой, даже если это пять файлов.

Для каждого упражнения зафиксируй:

```text
Given / When / Then:
Не входит в scope:
Команды проверки:
Доказательства: diff + exit codes + ключевой stdout
```

## 1. Первый bugfix на fixture

**Уровень:** новичок. Исходник: [`examples/fixture`](../examples/fixture/README.md).

**Задача:** скопируй fixture в scratch-папку, верни версию `before` как рабочую, затем попроси агента воспроизвести и исправить баг.

**Acceptance tests:**

- без фикса новый тест падает с полученным 500;
- после фикса missing/пустой address даёт 400, valid address — 201;
- `npm test` зелёный, а diff не содержит dependency/formatting churn.

**Ретро:** мог ли ты по тесту отличить bugfix от имитации бурной деятельности?

## 2. Полное поле phone

**Уровень:** новичок/практик. Исходник: твоё тестовое приложение с регистрацией.

**Задача:** добавь необязательный phone от UI до чтения из БД. До кода агент должен назвать файлы и роль каждого. Миграция должна быть обратно совместимой с действующими строками.

**Acceptance tests:**

- регистрация без phone по-прежнему работает;
- разрешённый phone проходит UI/API-валидацию, сохраняется и возвращается в профиле;
- недопустимый phone даёт стабильную 4xx-ошибку и не пишется в БД;
- migration check, backend tests и frontend tests проходят.

**Не входит:** SMS-подтверждение, новая библиотека нормализации, редизайн формы.

## 3. Устойчивый Copy email

**Уровень:** практик. Описание: [UI-пример](07-examples/cursor-feature.md).

**Задача:** реализовать success и failure paths, доступные с keyboard/screen reader.

**Acceptance tests:**

- клик вызывает Clipboard API с точным email;
- resolved promise объявляет успех, fake timer сбрасывает его;
- rejected promise объявляет ошибку; нет unhandled rejection;
- тесты находят кнопку по role/name, а статус — по live region.

## 4. Рефакторинг с доказательством

**Уровень:** практик/сеньор. Описание: [пример рефакторинга](07-examples/claude-refactor.md).

**Задача:** вынести общее поведение из нескольких путей, не стирая различия.

**Acceptance tests:**

- до diff есть behavior matrix и characterization tests, зелёные на старом коде;
- после diff те же тесты зелёны;
- сравнены errors, logging и side effects, а не только return value;
- в diff нет нового поведения.

## 5. Параллельная делегация

**Уровень:** сеньор/лид.

**Задача:** дать read-only subagent A составить dependency/change map, а read-only subagent B — threat/test plan. Главный агент должен объединить выводы и показать один план до любых edits. Затем один writer делает slice, а reviewer только аудитит diff.

**Acceptance tests:**

- у каждого subagent есть один ограниченный deliverable и нет write access на этапе исследования;
- writer один владеет изменяемыми файлами; reviewer не «подчищает» diff;
- итоговый handoff отделяет facts, assumptions и unresolved risks;
- ты сравнил качество и стоимость процесса с одной foreground-сессией, не предполагая, что multi-agent автоматически лучше.

## Командный воркшоп

Возьми один fixture-репозиторий и одинаковый исходный commit для всех. 45 минут — на slice, 15 — на обмен diff и доказательствами, 15 — на обновление командных instructions/checklists. Не ранжируй людей по скорости или числу prompts.

Дальше: [чеклисты](09-checklists.md).
