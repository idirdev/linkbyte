# LinkByte

A modern, fast URL shortener with built-in click analytics. Built with Next.js, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## Features

- **Shorten URLs** -- Instantly create clean short links from any long URL
- **Click Analytics** -- Track total clicks per link with real-time stats
- **Dashboard** -- View all your links, filter/sort, and see a bar chart of top links
- **Custom Codes** -- Choose your own short codes (e.g., `/my-link`) for branded URLs
- **Copy to Clipboard** -- One-click copy with visual "Copied!" feedback
- **Dark Theme** -- Polished indigo/violet dark UI with gradient accents
- **Responsive** -- Fully responsive design, works on mobile and desktop
- **No Signup** -- Works immediately, no authentication required

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Framework   | Next.js 15 (App Router)           |
| Language    | TypeScript 5.7                    |
| Styling     | Tailwind CSS 3.4                  |
| Charts      | Recharts                          |
| ID Gen      | nanoid                            |
| Storage     | In-memory Map (swap for DB later) |

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or pnpm/yarn)

### Install & Run

```bash
# Clone the repository
git clone https://github.com/idirdev/linkbyte.git
cd linkbyte

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## API Endpoints

### `POST /api/shorten`

Create a shortened URL.

**Request body:**

```json
{
  "url": "https://example.com/very/long/url",
  "customCode": "my-link"
}
```

- `url` (required) -- A valid HTTP/HTTPS URL
- `customCode` (optional) -- 3-20 alphanumeric characters + hyphens

**Response (201):**

```json
{
  "success": true,
  "link": {
    "id": "Ab3xK9m",
    "code": "Ab3xK9m",
    "originalUrl": "https://example.com/very/long/url",
    "shortUrl": "http://localhost:3000/Ab3xK9m",
    "clicks": 0,
    "createdAt": "2026-03-05T12:00:00.000Z",
    "lastClickedAt": null
  }
}
```

### `GET /api/redirect?code=XXXXX`

Look up a short code, record a click, and return the original URL.

**Response (200):**

```json
{
  "success": true,
  "url": "https://example.com/very/long/url"
}
```

### `GET /api/stats`

Return all links with analytics data.

**Query parameters (all optional):**

- `sort` -- `newest` | `oldest` | `most-clicks` | `least-clicks` (default: `newest`)
- `search` -- Filter by URL or code
- `limit` -- Max results to return
- `offset` -- Pagination offset

**Response (200):**

```json
{
  "success": true,
  "links": [
    {
      "id": "Ab3xK9m",
      "code": "Ab3xK9m",
      "originalUrl": "https://example.com/...",
      "shortUrl": "http://localhost:3000/Ab3xK9m",
      "clicks": 42,
      "createdAt": "2026-03-05T12:00:00.000Z",
      "lastClickedAt": "2026-03-05T14:30:00.000Z",
      "clicksByDate": {
        "2026-03-05": 42
      }
    }
  ],
  "totalLinks": 5,
  "totalClicks": 366
}
```

### Redirect (`GET /:code`)

Visiting a short URL (e.g., `http://localhost:3000/Ab3xK9m`) in the browser will automatically redirect to the original URL. This is handled by Next.js middleware.

## Project Structure

```
linkbyte/
  src/
    app/
      api/
        shorten/route.ts    # POST - create short links
        redirect/route.ts   # GET  - resolve & track clicks
        stats/route.ts      # GET  - analytics data
      dashboard/page.tsx    # Dashboard page
      layout.tsx            # Root layout
      page.tsx              # Landing page
      globals.css           # Tailwind + custom styles
    components/
      Header.tsx            # Navigation bar
      ShortenForm.tsx       # URL input + shorten form
      LinkCard.tsx          # Individual link display
      LinkList.tsx          # Filterable list of links
      ClickChart.tsx        # Recharts bar chart
      CopyButton.tsx        # Clipboard copy with feedback
    hooks/
      useLinks.ts           # Data fetching hook
    lib/
      types.ts              # TypeScript interfaces
      store.ts              # In-memory data store
      utils.ts              # Helpers (nanoid, validation, formatting)
    middleware.ts           # Short URL redirect handler
```

## Extending

The in-memory store (`src/lib/store.ts`) is designed to be easily replaced with a real database. The store exports simple CRUD functions -- swap the implementation for PostgreSQL, Redis, or any other backend without changing the API routes or components.

## License

MIT

---

## 🇫🇷 Français

Raccourcisseur d'URL moderne et rapide avec analytiques intégrées. Construit avec Next.js, TypeScript et Tailwind CSS.

### Fonctionnalités

- **Raccourcir des URLs** — Créez instantanément des liens courts depuis n'importe quelle URL longue
- **Analytiques de clics** — Suivez le nombre total de clics par lien avec des statistiques en temps réel
- **Tableau de bord** — Visualisez tous vos liens et consultez un graphique des liens les plus populaires
- **Codes personnalisés** — Choisissez vos propres codes courts pour des URLs brandées
- **Copie en un clic** — Retour visuel "Copié !" immédiat
- **Thème sombre** — Interface sombre soignée avec accents dégradés

### Démarrage rapide

```bash
npm install
npm run dev
```
