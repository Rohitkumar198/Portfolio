# Portfolio website + MongoDB contact form

The existing React/Vite portfolio UI is preserved. The contact form now sends submissions to `POST /api/contact`, and the API stores them in MongoDB Atlas in the `contacts` collection.

## 1. Configure MongoDB Atlas

1. Create a free MongoDB Atlas cluster (or use an existing cluster).
2. Create a database user and password.
3. In Atlas Network Access, allow your deployment to connect. For a quick initial setup, Atlas `0.0.0.0/0` allows access from anywhere; use a stronger network policy if you have fixed egress IPs.
4. Copy the Node.js connection string and replace the username, password, and cluster details.

## 2. Run locally

In the project root, create `.env` based on `.env.example` and put your real `MONGO_URI` in it. The local API reads this root `.env` file. Do not commit `.env`.

Terminal 1 (API):

```bash
cd backend
npm install
npm run dev
```

Terminal 2 (frontend, from the project root):

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). Vite proxies `/api` requests to the local API on port 5000.

## 3. Deploy frontend + API together on Vercel

1. Push the entire project repository to GitHub.
2. In Vercel, import that repository as **one project**.
3. Set Root Directory to `./` (project root), Framework Preset to **Vite**, Build Command to `npm run build`, and Output Directory to `dist`.
4. In Vercel Project Settings → Environment Variables, add `MONGO_URI` with your real MongoDB Atlas connection string for Production (and Preview if needed).
5. Deploy or redeploy. Vercel automatically serves `api/contact.js` as the `/api/contact` serverless function while serving the Vite `dist` frontend.

Do not set `VITE_API_URL` to localhost in production. The frontend defaults to `/api`.

## 4. Verify submissions

Submit the contact form once. In MongoDB Atlas, open **Browse Collections** and look for database `portfolio` (or the database name in your URI), collection `contacts`. Each document includes firstName, lastName, email, phone, message, createdAt, and updatedAt.

## Notes

- The contact form's fields and layout are unchanged. It now shows a browser alert on success or failure.
- The MongoDB URI is a secret. Never put it in frontend code or commit `.env`.
- `backend/` is the local Express development API. Production Vercel requests are handled by `api/contact.js`.
