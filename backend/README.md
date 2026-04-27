# Beauty On Call Backend (Local)

Mock NestJS API for local development of the React Native app.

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

- `GET /api/health`
- `GET /api/onboarding/features`
- `GET /api/auth/users`
- `POST /api/auth/register`

## Example request

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456","role":"client"}'
```
