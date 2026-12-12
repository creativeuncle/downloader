# Any Downloader — Next.js Frontend

A Next.js (App Router) frontend for the Any Downloader backend (`../server.js`), built for SEO: each
platform (YouTube, Instagram, TikTok, Snapchat, Twitter/X, Facebook, Pinterest, Reddit) has its own route with its
own `<title>` and `<h1>`, while the actual download logic works with any URL regardless of which
page you're on (the backend detects the real platform from the pasted link).

## Routes

- `/` — defaults to the YouTube page's copy
- `/youtube-video-downloader`
- `/instagram-video-downloader`
- `/tiktok-video-downloader`
- `/snapchat-video-downloader`
- `/twitter-video-downloader`
- `/facebook-video-downloader`
- `/pinterest-video-downloader`
- `/reddit-video-downloader`

Platform metadata (heading, tagline, SEO title/description, icon) lives in `src/lib/platforms.ts`.

## Running locally

The backend (`server.js`) must be running first, on port 3000 by default:

```bash
cd ..
npm start
```

Then, in this folder, since the backend already uses port 3000, run the frontend on a different one:

```bash
npm install
npm run dev -- -p 3001
```

If the backend runs somewhere other than `http://localhost:3000`, set `BACKEND_URL` before starting
the frontend — `next.config.ts` proxies all `/api/*` requests there:

```bash
BACKEND_URL=https://your-backend.example.com npm run dev -- -p 3001
```

## Icons

Platform icons come from [`hugeicons-react`](https://www.npmjs.com/package/hugeicons-react).
There's no dedicated Facebook icon in that set, so it uses `MetaIcon` as a stand-in.
