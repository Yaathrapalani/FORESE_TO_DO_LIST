# CLOCK IT

A small MERN to-do list. Add, edit, complete and remove tasks. Set priorities and due dates, then search or filter the list.

## Run it

You need Node.js and MongoDB. Create `backend/.env`:
```bash

CREATE
<img width="1904" height="903" alt="image" src="https://github.com/user-attachments/assets/d9873e9a-02e6-406d-9d3a-839c089b2af3" />

<img width="1913" height="905" alt="image" src="https://github.com/user-attachments/assets/ad1fbf7c-c993-441a-903b-498d598dcc5a" />

SEARCH

<img width="1909" height="905" alt="image" src="https://github.com/user-attachments/assets/1f7190ff-5044-436b-8760-7ad1228d99d4" />

DELETE

<img width="1911" height="944" alt="image" src="https://github.com/user-attachments/assets/7496c926-6d99-4f94-a654-e9a942c38414" />

UPDATE

<img width="1898" height="930" alt="image" src="https://github.com/user-attachments/assets/9b3f61e5-a4ee-4d2d-ab9b-d37e9ec2ecf6" />


```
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
