# Todo-модуль — капстоун по Jest

Учебный проект: модуль управления задачами с unit-тестами на Jest 30.

## Реализовано

- Создание задач и проверка обязательного названия.
- Переключение статуса задачи без изменения исходного объекта.
- Добавление и удаление задач без изменения исходного массива.
- Поиск задач и подсчёт активных задач.
- Сводная статистика по списку задач и snapshot-тест.
- Асинхронная загрузка задач с мокированием API и проверкой ошибки сети.
- Отложенное автосохранение с fake timers и проверкой задержки по умолчанию.
- Сбор покрытия и автоматический запуск проверок в GitHub Actions.

## Технологии

Jest 30, Babel, ES-модули, GitHub Actions.

## Установка и запуск

```bash
npm ci
npm test
npm run test:coverage
```

## Использованные возможности Jest

- `toEqual`, `toBe`, `toThrow`, `toBeUndefined`.
- Параметризованные тесты `test.each`.
- Проверка иммутабельности.
- Функциональные моки `jest.fn`, `mockResolvedValue`, `mockRejectedValue`.
- Асинхронные проверки `resolves` и `rejects`.
- Fake timers: `useFakeTimers`, `advanceTimersByTime`, `useRealTimers`.
- Snapshot-тестирование `toMatchSnapshot`.
- Контроль порога покрытия через `coverageThreshold`.

## Структура

- `src/todo.js` — функции работы с задачами.
- `src/todo.test.js` — unit-тесты.
- `src/__snapshots__/todo.test.js.snap` — snapshot.
- `jest.config.js` — конфигурация Jest и пороги покрытия.
- `.github/workflows/ci.yml` — CI-проверка.

_Учебный проект курса «Основы автоматизированного тестирования на Jest»._
