# WB Tariffs Fetcher

Проект для регулярного получения тарифов Wildberries, сохранения их в PostgreSQL и публикации в Google Sheets.

## Функционал
- Получение тарифов с WB API (`/api/v1/tariffs/box`) для текущей даты.
- Сохранение тарифов в PostgreSQL (`tariffs` table) с обработкой дубликатов.
- Публикация тарифов в Google Sheets.
- Автоматический запуск через cron (настройка интервала в `src/cron.ts`).

## Установка
```bash
git clone https://github.com/lyoha61/test-task-wb.git
```

```
cd test-task-wb
```

## Настройка
Создать .env файл:
```
cp .env.example .env
```

Заполнить поля в env файле

Запустить программу:
```
docker-compose up --build -d
```