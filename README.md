# Enfarm Events

Public company events board for Enfarm — business trips, workshops, team activities.

## Stack

- Next.js 15 (App Router)
- SQLite via `better-sqlite3` (stored in `data/events.db`)
- Image uploads in `public/uploads`
- No auth (public read + create)

## Run local

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy nhanh trên VPS (Docker)

```bash
git clone git@github.com:windduong/enfarm-events.git
cd enfarm-events
docker compose up -d --build
```

App chạy tại `http://SERVER_IP:3020`.

Đổi port:

```bash
EVENTS_PORT=8088 docker compose up -d --build
```

Data/SQLite + ảnh upload được giữ trong Docker volumes (`events_data`, `events_uploads`).

### Nginx (optional)

```nginx
server {
  listen 80;
  server_name events.your-domain.com;

  client_max_body_size 20m;

  location / {
    proxy_pass http://127.0.0.1:3020;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

## API

- `GET /api/events` — list events
- `POST /api/events` — create event (`multipart/form-data`: `title`, `description`, `location`, `event_date`, `thumbnail`, `images[]`)
- `GET /api/events/:id` — event detail
- `DELETE /api/events/:id` — delete event
