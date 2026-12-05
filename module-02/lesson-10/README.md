
# Архитектура приложения

## 1. Общая схема прохождения данных

```text
┌──────────────────────────────┐
│       Local Fixtures         │
│                              │
│ validFixture                 │
│ invalidFixture               │
│ emptyFixture                 │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│            DTO               │
│                              │
│ Входящие данные: unknown     │
│ Без доверия к типам JSON     │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│         Validation           │
│                              │
│ isRecord()                   │
│ isCourseDTO()                │
│ validateCourses()            │
│                              │
│ Проверка структуры и типов   │
└──────────────┬───────────────┘
               │
               ▼
        ┌──────────────┐
        │   Результат  │
        │   проверки   │
        └──────┬───────┘
               │
        ┌──────┴──────┐
        │             │
        ▼             ▼
    Ошибка         Успех
        │             │
        ▼             ▼
   try/catch      CourseDTO[]
        │             │
        ▼             ▼
  LoadState       toCourse()
  status:error        │
        │             ▼
        │          Course
        │             │
        ▼             ▼
  Сообщение       React State
  об ошибке           │
                      ▼
              ┌───────────────┐
              │      UI       │
              │               │
              │    Table      │
              │    Edit Form  │
              └───────┬───────┘
                      │
                      ▼
                 Редактирование
                      │
                      ▼
                 CourseDraft
                      │
                      ▼
                 Validation
                      │
                      ▼
                 Обновление
                 Course State
```

## 2. Слои приложения

| Слой | Назначение | Тип |
|---|---|---|
| Fixtures | Локальные исходные данные | unknown |
| DTO | Внешний формат данных | CourseDTO |
| Validation | Проверка входящих данных | Type Guard |
| Model | Внутренняя модель приложения | Course |
| UI | Отображение и взаимодействие | React |
| Form | Временные значения формы | CourseDraft |

## 3. Структура типов

### CourseDTO

Внешний формат данных:

```ts
interface CourseDTO {
    id: string
    title: string
    category: string
    seats: number
    version: number
}
```

### Course

Внутренняя модель приложения:

```ts
interface Course {
    id: string
    title: string
    category: string
    seats: number
    version: number
}
```

### CourseDraft

Временные значения формы:

```ts
interface CourseDraft {
    title: string
    seats: string
}
```

## 4. Обработка сценариев

| Сценарий | Результат |
|---|---|
| validFixture | Загружается список курсов |
| invalidFixture | Показывается ошибка валидации |
| emptyFixture | Показывается сообщение об отсутствии курсов |
| Изменение формы | Обновляется CourseDraft |
| Сохранение | Проверка и обновление Course |
| Отмена | Сбрасывается CourseDraft |

## 5. Главный принцип типизации

Данные типа unknown не передаются напрямую в компоненты React.

Перед использованием они проходят обязательную проверку:

unknown → CourseDTO[] → Course[] → UI

Форма редактирования работает отдельно от основной модели:

Course → CourseDraft → Validation → Course

## 6. Проверка TypeScript

Команда проверки:

```bash
npx tsc --noEmit -p tsconfig.app.json
```

Ожидаемый результат:

```text
No errors
Exit code: 0
```

