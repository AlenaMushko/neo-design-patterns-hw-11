# Домашнє завдання 11: Патерни Ланцюжок відповідальностей та Посередник

Цей проект демонструє реалізацію двох поведінкових патернів: **Ланцюжок відповідальностей** та **Посередник** для обробки структурованих даних.

## Опис патернів

### Ланцюжок відповідальностей (Chain of Responsibility)

- **Призначення**: Обробка різних типів записів через послідовність валідаторів
- **Реалізація**: Кожен тип запису (`access_log`, `transaction`, `system_error`) має свій ланцюг обробників
- **Переваги**: Легко додавати нові обробники, розділення відповідальності

### Посередник (Mediator)

- **Призначення**: Централізована координація збереження результатів
- **Реалізація**: `ProcessingMediator` керує всіма writer'ами та маршрутизує записи
- **Переваги**: Зменшення зв'язності між компонентами, централізоване управління

## Структура проекту

```
src/
├── data/
│   └── records.json              # Вхідні дані
├── chain/
│   ├── AbstractHandler.ts        # Базовий клас ланцюга
│   ├── handlers/                 # Конкретні обробники
│   └── chains/                   # Ланцюги для кожного типу
├── mediator/
│   ├── ProcessingMediator.ts     # Центральний посередник
│   └── writers/                  # Writer'и для збереження
├── models/
│   └── DataRecord.ts             # Типи даних
├── output/                       # Результати обробки
└── main.ts                       # Точка входу
```

## Запуск проекту

1. Встановіть залежності:

```bash
npm install
```

2. Запустіть обробку:

```bash
npx ts-node src/main.ts
```

3. Перевірте результати в папці `src/output/`:

- `access_logs.json` - оброблені access_log записи
- `transactions.csv` - оброблені транзакції
- `errors.jsonl` - системні помилки
- `rejected.jsonl` - відхилені записи

## Як додати новий тип запису

1. **Додайте тип в `DataRecord.ts`**:

```typescript
export interface NewRecord extends BaseRecord {
  type: "new_type";
  // додаткові поля
}
```

2. **Створіть обробники в `chain/handlers/`**:

```typescript
export class NewValidator extends AbstractHandler {
  protected process(record: NewRecord): NewRecord {
    // валідація/обробка
    return record;
  }
}
```

3. **Створіть ланцюг в `chain/chains/`**:

```typescript
export function buildNewTypeChain(): AbstractHandler {
  const handler1 = new Handler1();
  const handler2 = new Handler2();
  handler1.setNext(handler2);
  return handler1;
}
```

4. **Додайте writer в `mediator/writers/`**:

```typescript
export class NewTypeWriter {
  private records: NewRecord[] = [];

  write(record: NewRecord) {
    this.records.push(record);
  }

  async finalize() {
    // збереження у файл
  }
}
```

5. **Оновіть `ProcessingMediator.ts`**:

- Додайте новий writer
- Додайте case в `onSuccess()`
- Додайте в `finalize()`

6. **Оновіть `main.ts`**:

- Додайте в `handlerMap`
- Імпортуйте новий ланцюг

## Приклад виводу

```
[INFO] Завантажено записів: 8
[INFO] Успішно оброблено: 6
[WARN] Відхилено з помилками: 2
[INFO] Звіт збережено у директорії src/output/
```
