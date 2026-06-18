# PingBoard

Minimal full-stack web app for validating AWS ECS Express deployment.

## Project Structure

```
PingBoard/
├── backend/    # Express API server
├── frontend/   # Vite + React client
├── .env.example
├── .gitignore
└── README.md
```

## Development

Run the backend and frontend in separate terminals:

**Terminal 1 — Backend**

```bash
cd backend && npm install && npm start
```

**Terminal 2 — Frontend**

```bash
cd frontend && npm install && npm run dev
```

## Production Build

1. Build the frontend:

```bash
cd frontend && npm run build
```

2. Copy the `dist/` contents into the backend static directory:

```bash
cp -r frontend/dist/* backend/public/
```

3. Start the backend server:

```bash
cd backend && npm start
```

## License

This project is private and proprietary. All rights reserved.
