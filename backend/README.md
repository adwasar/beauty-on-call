# Beauty On Call Backend (Local)

NestJS API with local in-memory authentication for React Native app development.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start in watch mode:

```bash
npm run start:dev
```

Server runs on `http://localhost:3000` by default and uses `/api` prefix.

## Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (requires `Authorization: Bearer <token>`)

## Example requests

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456","role":"client"}'

curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'
```
