# RISE

RISE is a dual-mode life operating system for personal growth and social accountability.

## Project structure

- `web/` – Next.js frontend for landing, auth, and dashboard experiences
- `server/` – Go API server with health and future domain endpoints
- `doc/` – Product docs and user flows that guide the MVP

## Getting started

### Web app

```bash
npm install
npm run dev:web
```

### API server

```bash
go run ./server
```

## MVP scope

The initial scaffold covers:

- Landing experience
- Auth entry screen
- Personal dashboard preview
- Basic Go API health endpoint
