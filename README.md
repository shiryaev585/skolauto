# Nuxt Minimal Starter

## База знаний

Для локальной сборки используйте Node.js 24 со встроенным SQLite и Bun.
Статьи лежат в `content/knowledge/`. Скопируйте существующий Markdown-файл,
дайте ему уникальное имя латиницей через дефисы и замените текст.
Имя файла определяет адрес `/knowledge/имя-файла`.

В начале файла между строками `---` укажите заголовок `title` и краткое
описание `description`. Для обложки можно добавить `image: /images/knowledge/photo.webp`
и `imageAlt` с описанием изображения. Сам файл поместите в `public/images/knowledge/`.
Заголовок страницы и блок Telegram добавляются автоматически.
Подзаголовки `##` попадают в оглавление.

Команда `bun run generate` создаёт статические страницы списка и статей.
Первая карточка в выдаче занимает всю ширину. Порядок статей не задан.

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
