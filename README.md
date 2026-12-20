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

### Темы и сортировка

Добавьте в начало Markdown-файла поле `topics: [Физика, Трещины]`.
Темы в фильтре собираются из этих списков. При выборе нескольких тем
показываются статьи хотя бы с одной из них. Статьи без тем видны в списке «Все».
Для сортировки «Сначала короткие» сайт автоматически считает слова в тексте.

### Большая карточка

Чтобы показать статью в большой карточке вверху страницы, добавьте
`featured: true` между строками `---` в начале её Markdown-файла.
Чтобы сменить статью, перенесите эту строку из старого файла в новый.

### Порядок карточек

Укажите целое число в поле `order` в начале Markdown-файла.
Карточки выводятся по возрастанию этого числа. Например, `order: 10`
выводится раньше `order: 20`. Можно оставлять промежутки между числами,
чтобы добавлять новые статьи между существующими.

Статьи с `featured: true` имеют приоритет. Большой становится первая
карточка в режиме «Все» с сортировкой по умолчанию.
При одинаковом `order` карточки сортируются
по имени файла. Если поле отсутствует, используется значение 1000.

Команда `bun run generate` создаёт статические страницы списка и статей.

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
