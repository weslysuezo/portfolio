@AGENTS.md

# Wesly Suezo Portfolio

A one-page personal portfolio for Wesly Y. Suezo (Junior AI Engineer / Junior Software Engineer) with an AI chatbot that answers questions about Wesly only. Readers are recruiters and hiring managers in Cebu City, Philippines, often on mobile.

`PLAN.md` holds the phased build plan. Work on one phase at a time, only the phase the user names, then summarize changes, explain how to test, and stop.

## Stack

- Next.js (App Router) with TypeScript
- Tailwind CSS v4
- ESLint
- A server route (`src/app/api/chat/route.ts`) for the chatbot
- No database: all content lives in `src/data/profile.ts`
- Hosting: GitHub (code) and Vercel (live site)

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run build`: production build
- `npm run lint`: lint

## Folder layout

```
.env.example        placeholder env var names (tracked)
.env.local          real secrets (never commit)
public/             static files (resume.pdf, images/)
src/
  app/
    layout.tsx      root layout
    page.tsx        the one page
    api/chat/route.ts  chatbot server route
  components/       Navbar, Hero, About, Skills, Experience, Projects,
                    Certifications, Education, Contact, Footer, chat/ChatWidget
  data/
    profile.ts      single source of truth for all content
```

## Hard rules

1. Never commit secrets. API keys live in `.env.local` only, which must stay in `.gitignore`. `.env.example` has placeholder names and no real values.
2. The AI API key is used on the server only. Never send it, or the chatbot's system prompt, to the browser.
3. No phone number or home address on the site. Email, LinkedIn, and GitHub only.
4. Use only true information from the content file. Do not invent projects, numbers, dates, or skills.
5. Mobile-first and accessible: readable contrast, alt text, keyboard support, labeled controls.
6. Keep the code simple and readable. Explain any new dependency before adding it.
7. Ask before deleting files or running destructive commands.
