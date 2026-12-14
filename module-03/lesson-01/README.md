This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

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
