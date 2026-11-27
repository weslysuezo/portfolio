# Wesly Y. Suezo · Portfolio

A one-page portfolio for **Wesly Y. Suezo**, Junior AI Engineer / Junior Software Engineer, with an **AI assistant** that answers recruiters' questions about Wesly's skills, projects, and experience.

**Live site:** https://portfolio-ten-ashen-txa8v2r91y.vercel.app/
**Ask the assistant directly:** https://portfolio-ten-ashen-txa8v2r91y.vercel.app/#chat

![Home page in light mode](docs/screenshots/hero-light.webp)

## Screenshots

| Dark mode | AI assistant |
| --- | --- |
| ![Home page in dark mode](docs/screenshots/hero-dark.webp) | ![Chat assistant open with suggested questions](docs/screenshots/chat-light.webp) |
| **About** | **Skills, with a logo for every tool** |
| ![About section with photo and quick facts](docs/screenshots/about-light.webp) | ![Skills section with brand logos](docs/screenshots/skills-light.webp) |
| **Projects** | **Contact** |
| ![Projects section with IntruGuard and the Inventory Management System](docs/screenshots/projects-dark.webp) | ![Contact panel with email, copy, and resume buttons](docs/screenshots/contact-dark.webp) |

| Phone | Phone, chat open |
| --- | --- |
| <img src="docs/screenshots/mobile-light.webp" alt="Home page on a phone" width="300"> | <img src="docs/screenshots/mobile-chat-dark.webp" alt="Full-screen chat on a phone in dark mode" width="300"> |

## Highlights

- **AI assistant powered by Google Gemini.** It answers only from Wesly's profile, streams its replies, sends availability questions to email, politely refuses off-topic requests, and never reveals its instructions.
- **One content file.** Every section and the assistant read from [`src/data/profile.ts`](src/data/profile.ts), so the page and the chatbot always agree.
- **Designed for recruiters on phones.** Mobile-first layout, light and dark mode, and a resume download in the navbar, phone menu, and Contact section.
- **Polished interactions.** Gradient accents, hover glows that follow the mouse, fade-ins on scroll, a scroll progress bar, and brand logos for every skill. All motion turns off for visitors who prefer reduced motion.
- **Safe by default.** The API key stays on the server, input is validated, each visitor is rate-limited, and security headers are set on every response.
- **Accessible.** Keyboard support, a skip link, labeled controls, screen-reader announcements, and text contrast checked in both themes.

See [FEATURES.md](FEATURES.md) for the full list.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com) 4 |
| AI | [Google Gen AI SDK](https://github.com/googleapis/js-genai) (`@google/genai`) with Gemini 3.5 Flash-Lite |
| Icons | [Lucide](https://lucide.dev) and [Simple Icons](https://simpleicons.org) |
| Hosting | [Vercel](https://vercel.com), deployed from GitHub |

There is no database: all content lives in `src/data/profile.ts`.

## How the assistant works

1. The chat widget in the browser sends the conversation to the server route `POST /api/chat`.
2. The route checks the visitor's rate limit (5 messages a minute, 50 a day) and validates the messages (length and count).
3. It sends the conversation to Gemini with instructions built from `profile.ts`, using the API key from the server environment.
4. Gemini's reply streams back to the browser as plain text.

The API key and the instructions never reach the browser. Errors (for example, when Gemini's free tier is busy) become friendly messages.

## Run it locally

You need [Node.js](https://nodejs.org) (LTS) and npm.

```bash
git clone https://github.com/weslysuezo/portfolio.git
cd portfolio
npm install
```

Copy `.env.example` to `.env.local` and add your own Gemini API key (free from [Google AI Studio](https://aistudio.google.com/apikey)). The site works without a key, but the assistant will say it isn't set up yet.

```bash
npm run dev     # development server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # check the code with ESLint
```

## Environment variables

`.env.local` is ignored by Git and must never be committed. `.env.example` lists the names with placeholder values only.

| Name | Required | What it is |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes, for the chatbot | Google Gemini API key. Server-only. |
| `GEMINI_MODEL` | No | Gemini model ID. Defaults to `gemini-3.5-flash-lite`. |
| `NEXT_PUBLIC_SITE_URL` | No | Public site address for link previews and the sitemap. On Vercel the production address is used automatically. |

## Deploy

The site is hosted on Vercel and connected to this repository, so every push to `main` deploys automatically. To deploy your own copy, import the repository at [vercel.com/new](https://vercel.com/new) and add `GEMINI_API_KEY` under **Project Settings → Environment Variables**.

## Updating the content

| To change… | Edit |
| --- | --- |
| Text, skills, projects, dates, or links | `src/data/profile.ts` |
| Chat welcome message, warning, and suggested questions | `src/data/chat.ts` |
| Navbar links and section titles | `src/data/navigation.ts` |
| Colors and animations | `src/app/globals.css` |
| The assistant's rules | `src/lib/chat/systemPrompt.ts` |

Files in `public/` appear on the site automatically: `resume.pdf` (download buttons), `images/profile.jpg` (About photo), and project screenshots named in `profile.ts`. A value starting with `TODO` in `profile.ts` is treated as empty and hidden.

## Project structure

```
src/
  app/
    layout.tsx           root layout: navbar, footer, chat, theme
    page.tsx             the one page
    not-found.tsx        404 page
    api/chat/route.ts    the assistant's server route
    opengraph-image.tsx  link-preview image
    robots.ts, sitemap.ts
  components/            Hero, About, Skills, Experience, Projects,
                         Certifications, Education, Contact, Navbar, Footer,
                         chat/ChatWidget, shared UI and icons
  data/
    profile.ts           all content (single source of truth)
    chat.ts              chat text and suggested questions
    navigation.ts        sections and navbar links
  lib/
    chat/                system prompt, input validation, rate limiting
public/                  resume.pdf, images/
docs/screenshots/        images used in this README
```

## Quality checks

Lighthouse 13.6 on the production build (November 2026):

| | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Mobile | 98 | 100 | 100 | 100 |
| Desktop | 100 | 96 | 100 | 100 |

The desktop accessibility note comes from a section heading that is mid-way through its fade-in animation when Lighthouse takes its snapshot. At full opacity the contrast passes. Lint and the production build pass, and the browser bundle contains no secrets.

## Credits

Icons by [Lucide](https://lucide.dev) (ISC license). Brand logos from [Simple Icons](https://simpleicons.org) (CC0); each logo is a trademark of its owner.

## Contact

- Email: [suezowesly@gmail.com](mailto:suezowesly@gmail.com)
- LinkedIn: [linkedin.com/in/wesly-suezo-b60704450](https://www.linkedin.com/in/wesly-suezo-b60704450)
- GitHub: [github.com/weslysuezo](https://github.com/weslysuezo)
