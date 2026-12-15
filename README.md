# skillBridgeAI

The React frontend and Express backend use strict TypeScript. Run the following commands from the repository root with Node.js 24 and npm.

## Local development

Install dependencies once.

```sh
npm --prefix backend ci
npm --prefix frontend ci
```

Create `backend/.env` with your MongoDB connection string and a private signing secret. The API defaults to port 3000.

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/skillbridgeai
JWT_SECRET=replace-with-your-own-secret
PORT=3000
```

Start MongoDB, then run each development server in a separate terminal.

```sh
npm --prefix backend run dev
npm --prefix frontend run dev
```

Open the Vite URL at `/login` or `/register`. The frontend currently targets `http://localhost:3000/api/auth`.

## Verification and production builds

```sh
npm --prefix backend run typecheck
npm --prefix frontend run typecheck
npm --prefix frontend run lint
npm --prefix backend run build
npm --prefix frontend run build
```

Run the compiled API with `npm --prefix backend start`. The frontend build is in `frontend/dist`.
