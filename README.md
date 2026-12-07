# Enfarm Events

Public company events board for Enfarm — business trips, workshops, team activities.

## Stack

- Next.js 15 (App Router)
- SQLite via `better-sqlite3` (stored in `data/events.db`)
- Image uploads in `public/uploads`
- No auth (public read + create)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

- `GET /api/events` — list events
- `POST /api/events` — create event (`multipart/form-data`: `title`, `description`, `location`, `event_date`, `images[]`)
- `GET /api/events/:id` — event detail
- `DELETE /api/events/:id` — delete event
