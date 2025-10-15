
# Next Mascot Landing – Notion SVG Proxy + MongoDB Atlas

- Uses your **Notion SVG URLs** streamed via `/api/notion-svg?src=...` for production-safe rendering (CORS + content-type fixed).
- Smooth Framer Motion transitions; light/dark theme and sound toggles persist.
- Saves emails to **MongoDB Atlas** (`signups` collection).

## Setup
1) `npm install`
2) Create `.env.local`:
```
MONGODB_URI=mongodb+srv://email-john:LeGrtRSgQ7Uujevb@cluster0.2yssp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
MONGODB_DB=doggo_landing
```
3) `npm run dev` → http://localhost:3000

## Deploy (Vercel)
- No special config needed. API routes run server-side and proxy the Notion SVGs at request time.
- When Notion URLs expire, update them in `app/components/Mascot.tsx`.
