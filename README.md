# AnireilSAO — официальный сайт

Официальный статический сайт тематического Minecraft-проекта AnireilSAO.

## Стек

- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- skinview3d

## Локальный запуск

Требуется Node.js 20.19+ или 22.12+.

```bash
npm install
npm run dev
```

Проверка production-сборки:

```bash
npm run build
npm run preview
```

## Cloudflare Pages

- Root directory: `/`
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: 22

Файл `public/_redirects` содержит SPA fallback для маршрутов `/cabinet`, `/news`, `/rules` и `/credits`.

## GitHub Pages

Проект рассчитан на корневой домен репозитория `anireil-sao.github.io`. В `vite.config.ts` используется относительная база `./`, а `public/404.html` возвращает глубокие ссылки SPA в `index.html`.

## Интеграции

Все адреса вынесены в `src/config.ts`:

- Auth API: `https://anireilsao-auth.onrender.com`
- Manifest: `https://raw.githubusercontent.com/anireilst/AnireilSAO-Releases/main/manifest.json`
- Releases: `https://github.com/anireilst/AnireilSAO-Releases/releases`
- Server: `sao.minehost.gg`

Для загрузки скина используется JSON `{ skinBase64, model }`, где `model` — `classic` или `slim`. PNG проверяется в браузере до отправки: максимум 64 КБ, размеры 64×64, 64×32 или 128×128.

## Структура

- `src/pages/` — главная, кабинет, новости, правила и благодарности
- `src/components/` — навигация, уведомления, анимационные секции и 3D-просмотр
- `src/data/` — новости и список благодарностей
- `src/lib/` — API и работа с manifest
- `public/` — фоны Айнкрада, fallback-скин и статические файлы хостинга

Сайт не требует отдельного Node.js-сервера: весь клиентский код собирается в `dist/`.

## Статус проверки в среде разработки

Исходники прошли отдельную синтаксическую проверку TypeScript (20 файлов, 0 синтаксических диагностик). Полная команда `npm run build` была запущена, но завершилась до запуска Vite: npm registry оказался недоступен (`EAI_AGAIN`), а локального кэша зависимостей недостаточно. Поэтому в архиве приложены `BUILD-STATUS.md` и журналы проверки; папка `dist/` не подменяется фиктивной сборкой.
