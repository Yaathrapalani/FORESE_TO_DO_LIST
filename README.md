# CLOCK IT

A small MERN to-do list. Add, edit, complete and remove tasks. Set priorities and due dates, then search or filter the list.

## Run it

You need Node.js and MongoDB. Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

In one terminal:

```bash
cd backend
npm install
npm run dev
```

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The API check is at http://localhost:5000/api/health.

## Built with

MongoDB, Express, React, Node.js and Vite. The API uses Mongoose and limits requests to 100 per minute.

## Deploy

For a single-service Render deployment, use `npm run build` as the build command and `npm start` as the start command. Add `MONGO_URI` and set `NODE_ENV` to `production` in the service environment.
