This is a [Next.js](https://nextjs.org) project bootstrapped with [
`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically
optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions
are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use
the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme)
from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for
more details.

## Локальная production-проверка

Из каталога `module-03/lesson-01` выполните:

```bash
npm ci
npm run build
npm run start -- --hostname 127.0.0.1
```

Откройте `http://127.0.0.1:3000/catalog/`. Курс `react` доступен по адресу
`/catalog/react/`; неизвестный ID показывает состояние «Курс не найден».
При переходе на страницу курса отображается «Загружаем курс...» примерно
800 мс.

Чтобы локально вызвать ошибку без пересборки, в консоли браузера установите
cookie:

```js
document.cookie = "simulate-course-error=1; Path=/; SameSite=Lax";
```

Откройте `/catalog/next/`: появится состояние ошибки. Удалите cookie и нажмите
«Повторить загрузку», чтобы проверить успешное восстановление:

```js
document.cookie = "simulate-course-error=; Max-Age=0; Path=/; SameSite=Lax";
```

Проверено на production-сборке: существующий курс, неизвестный ID, состояние
загрузки, ошибка с cookie и повторная загрузка после удаления cookie работают.
Урок исключен из workflow GitHub Pages, так как Pages не запускает сервер
Next.js; остальные уроки продолжают собираться и публиковаться workflow.
Подробнее: [ограничения статического экспорта Next.js](https://nextjs.org/docs/app/guides/static-exports).

## Параллельные и последовательные запросы

Запустите локальный API (`cd server && npm start`) и Next.js (`npm run dev`).
Откройте `/request-comparison?variant=parallel`, затем
`/request-comparison?variant=sequential`. Оба варианта запрашивают
`/courses?delay=700` и `/courses/react?delay=700` с `cache: "no-store"`.
Журнал на странице и в консоли сервера Next.js показывает время относительно
начала загрузчика. При локальной проверке параллельный вариант дал события
`start` в 0 и 1 мс, `finish` в 726 и 737 мс; итог — 737 мс.
Последовательный вариант: `start` в 0 и 724 мс, `finish` в 723 и 1444 мс;
итог — 1445 мс. Время может меняться от запуска к запуску, но порядок
старта запросов показывает различие.

Политика ошибки: любой неуспешный HTTP-ответ, некорректный JSON или формат
данных вызывает исключение. Его обрабатывает `app/request-comparison/error.tsx`,
показывая error boundary всей страницы. Для проверки используйте ссылки
«Ошибка списка» и «Ошибка карточки» на странице: оба источника можно сломать
через `mode=error`. Ошибка не превращается в пустой список или карточку.

## Явная политика кэша

Окружение проверки: Next.js **16.5.1** (точная зависимость в package.json и
package-lock.json), `cacheComponents: false`, Node.js runtime, production
`next build` + `next start`. Версия установленного пакета проверяется командой
`node -p "require('next/package.json').version"` из каталога урока.

Два маршрута читают один `GET /courses`:

- `/cache-comparison/no-store/`: `fetch` с `cache: "no-store"`.
- `/cache-comparison/revalidate/`: `fetch` с `next: { revalidate: 10 }`.

Загрузчик `lib/courses.ts` выбирает один из двух наборов опций. Существующие
вызовы `getCourses()` сохраняют политику no-store. Положительный `revalidate`
не совмещается с `no-store`; `use cache` и `cacheLife` здесь не используются.
Основание: [fetch](https://nextjs.org/docs/app/api-reference/functions/fetch),
[кэширование без Cache Components](https://nextjs.org/docs/app/guides/caching-without-cache-components).
Также проверена документация внутри установленного пакета `next/dist/docs`.

Общий серверный компонент вызывает `await connection()` перед чтением данных:
обе страницы рендерятся по запросу, а явная политика кэша fetch сохраняется.
Это исключает кэш готового маршрута из сравнения. Время на странице — время
рендера, а не время получения данных backend. Предзагрузка ссылок отключена.
См. [connection](https://nextjs.org/docs/app/api-reference/functions/connection).

### Повторение эксперимента

В отдельном терминале запустите backend из `server`: `npm start`.
В `.env.local` урока задайте `COURSE_API_URL=http://127.0.0.1:3001`.
Из каталога урока выполните `npm run build`, затем
`npm run start -- --hostname 127.0.0.1 --port 3100`.
Backend должен оставаться запущенным: его изменения хранятся в памяти.

Следующий блок PowerShell выполняйте целиком. Прямые HTTP-запросы к Next.js
исключают влияние клиентской навигации и Router Cache браузера.

```powershell
$api = 'http://127.0.0.1:3001'
$site = 'http://127.0.0.1:3100'
$originalTitle = (Invoke-RestMethod "$api/courses/react").title

function Show-CacheSample($stage) {
    $backend = Invoke-RestMethod "$api/courses/react"
    $values = @{}
    foreach ($policy in @('no-store', 'revalidate')) {
        $html = (Invoke-WebRequest "$site/cache-comparison/$policy/" -UseBasicParsing).Content
        $match = [regex]::Match($html, 'data-course-id="react">([^<]*)<')
        if (-not $match.Success) { throw "Курс отсутствует: $policy" }
        $values[$policy] = [System.Net.WebUtility]::HtmlDecode($match.Groups[1].Value)
    }
    [pscustomobject]@{
        Stage = $stage
        Time = (Get-Date).ToString('o')
        Backend = $backend.title
        NoStore = $values['no-store']
        Revalidate = $values['revalidate']
    } | Format-List
}

function Set-CourseTitle($title) {
    $body = @{title = $title} | ConvertTo-Json -Compress
    Invoke-RestMethod "$api/courses/react" -Method Patch `
        -ContentType 'application/json; charset=utf-8' `
        -Body ([System.Text.Encoding]::UTF8.GetBytes($body)) | Out-Null
}

try {
    # Учитываем кэш, который мог остаться от предыдущей проверки.
    Show-CacheSample 'Прогрев'
    Start-Sleep -Seconds 11
    Show-CacheSample 'Запуск обновления исходных данных'
    Start-Sleep -Seconds 1
    Show-CacheSample 'До PATCH'
    Set-CourseTitle 'React cache experiment'
    Show-CacheSample 'Сразу после PATCH'
    Start-Sleep -Seconds 11
    Show-CacheSample 'Первый запрос после истечения интервала'
    Start-Sleep -Seconds 1
    Show-CacheSample 'После фонового обновления'
} finally {
    Set-CourseTitle $originalTitle
}
```

Секунда ожидания после запуска ревалидации удобна для локального стенда,
но не гарантирует завершения сетевого запроса: при необходимости повторите
наблюдение. PATCH восстанавливает исходный title в конце, но увеличивает
version; кэшированная страница увидит восстановленный title после ревалидации.

### Наблюдения production-проверки 16 декабря 2026

В таблице A = `React-интерфейсы`, B = `React cache experiment`.
Время — UTC, backend проверялся отдельным GET перед чтением страниц.

| Время        | Этап                           | Backend GET | Страница no-store | Страница revalidate |
|--------------|--------------------------------|-------------|-------------------|---------------------|
| 11:38:44.129 | До PATCH                       | A           | A                 | A                   |
| 11:38:44.178 | Сразу после PATCH              | B           | B                 | A                   |
| 11:38:55.241 | Первый запрос спустя 11 секунд | B           | B                 | A                   |
| 11:38:56.279 | После фонового обновления      | B           | B                 | B                   |

Все запросы страниц вернули HTTP 200. Проверки результата подтвердили свежие
данные no-store сразу после PATCH и обновление кэшированного результата позже.
`npm run build` и `npm run lint` завершились успешно; обе страницы отмечены
сборкой как динамические (`ƒ`). Dev-mode для этих выводов не использовался.

Вывод: PATCH меняет backend, но сам не инвалидирует кэш Next.js. Интервал
отсчитывается от заполнения/обновления кэша, а не от PATCH. Первый запрос после
истечения срока в этой проверке вернул старое значение и запустил фоновую
ревалидацию. Запрос после её завершения получил новое значение из обновлённого
кэша. Открытая страница сама по таймеру не обновляется.

## Обновление каталога и invalidation

Каталог и карточка теперь читают API через `getCourses("catalog")`:
`cache: "force-cache", next: { tags: ["catalog-courses"] }`.
Этот режим не имеет таймера; существующие no-store и revalidate: 10
для прошлого задания сохранены. Карточка больше не читает статический JSON.

`POST /api/revalidate/` сбрасывает только фиксированный тег каталога.
Endpoint выключен по умолчанию: нужны `ENABLE_LOCAL_INVALIDATION=1` и
`REVALIDATION_SECRET` в окружении сервера. Секрет передаётся из терминала
в заголовке Authorization, не через URL и не через клиентский JavaScript.
Не используйте префикс NEXT_PUBLIC_. Это локальный учебный стенд:
запускайте Next.js на 127.0.0.1, не включайте endpoint на публичном сервере.

Проверка в PowerShell (из папки урока):

1. В отдельном терминале: `cd server`, затем `npm start`.
2. В терминале Next.js:

```powershell
$env:COURSE_API_URL='http://127.0.0.1:3001'
$env:ENABLE_LOCAL_INVALIDATION='1'
$env:REVALIDATION_SECRET=[guid]::NewGuid().ToString()
# Сохраните значение для терминала проверки; не коммитьте его.
npm run build
npm run start -- --hostname 127.0.0.1
```

3. В терминале проверки задайте тот же REVALIDATION_SECRET и выполните:

```powershell
node scripts/check-invalidation.mjs
```

Скрипт фиксирует старое название, выполняет PATCH, проверяет, что переход
на /about/ и GET endpoint не сбросили кэш, затем вызывает POST invalidation
и проверяет новое название в HTML каталога и карточки. В finally возвращает
исходное название и сбрасывает тег. NEXT_APP_URL позволяет выбрать другой
порт или basePath (без завершающего слеша).

Для ручной проверки сначала откройте /catalog/, затем из терминала:

```powershell
Invoke-RestMethod http://127.0.0.1:3001/courses/react -Method Patch -ContentType 'application/json' -Body '{"title":"React: новое название"}'
Invoke-RestMethod http://127.0.0.1:3000/api/revalidate/ -Method Post -Headers @{Authorization="Bearer $env:REVALIDATION_SECRET"}
```

После успешного POST перезагрузите /catalog/ обычной загрузкой страницы:
отобразится новое название. Уже открытая страница сама не обновляется;
Route Handler не очищает клиентский Router Cache немедленно.

Для Next.js 16.5.1 используется двухаргументный
`revalidateTag(CATALOG_TAG, {expire: 0})`: следующее чтение ждёт свежий API.
`updateTag` доступен только в Server Actions. Если заменить профиль на `"max"`,
последовательность SWR будет: PATCH → POST → первый GET может вернуть старое
название и запускает фоновый fetch → после его завершения повторный GET
возвращает новое. Один router.refresh() при таком профиле не гарантирует
свежесть; фиксированная задержка тоже не является гарантией.
Источник: https://nextjs.org/docs/app/api-reference/functions/revalidateTag

Фактическая проверка production-сборки на порту 3100:

| Шаг | Результат |
| --- | --- |
| До PATCH | React-интерфейсы |
| После PATCH и GET /about/ | Старое название сохранено в кэше |
| GET /api/revalidate/ | 405 |
| POST без секрета | 401, кэш сохранён |
| После авторизованного POST | React invalidation 1797672540487 в каталоге и карточке |
| Очистка после проверки | Исходное название восстановлено |

`npm run build`, `npm run lint` и `node scripts/check-invalidation.mjs`
завершились успешно. GET-рендеры не вызывают invalidation.
