# Wesly Suezo Portfolio

A one-page personal portfolio for Wesly Y. Suezo (Junior AI Engineer / Junior Software Engineer), with an AI chatbot that answers questions about Wesly.

Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Requirements

- Node.js (LTS)
- npm

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Other commands

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in the real values. `.env.local` is ignored by Git and must never be committed.

| Name | Required | What it is |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes, for the chatbot | Google Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey). Server-only. |
| `GEMINI_MODEL` | No | Gemini model ID. Defaults to `gemini-3.5-flash-lite`. |
| `NEXT_PUBLIC_SITE_URL` | No | Public site address for link previews and the sitemap. On Vercel the production address is used automatically. |
