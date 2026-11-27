# PLAN.md: Wesly Suezo Portfolio with AI Chatbot

## How to use this file

Claude Code: read this whole file, but work on **one phase at a time**, only the phase the user names (for example, "Do Phase 3 only"). When a phase is done, summarize what changed, list how the user can test it, and stop. Do not start the next phase until asked.

User: start Claude Code in this project folder and say `Read PLAN.md, then do Phase 1 only.` After each phase works, run `git add .` and `git commit -m "phase name"`, then use `/clear` before the next phase.

## Project summary

- **What:** a one-page personal portfolio website for Wesly Y. Suezo (Junior AI Engineer / Junior Software Engineer) with an AI chatbot that answers questions about Wesly only.
- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS, a server route for the chatbot.
- **Hosting:** code on GitHub, live site on Vercel.
- **Database:** none. All content lives in `src/data/profile.ts`.
- **Target readers:** recruiters and hiring managers in Cebu City, Philippines, often on mobile.

## Hard rules (apply to every phase)

1. Never commit secrets. API keys live in `.env.local` only, which must stay in `.gitignore`. Provide `.env.example` with placeholder names and no real values.
2. The AI API key must only be used on the server. Never send it, or the chatbot's system prompt, to the browser.
3. Do not put a phone number or home address on the site. Email, LinkedIn, and GitHub only.
4. Use only true information from the content file. Do not invent projects, numbers, dates, or skills.
5. Mobile-first and accessible: readable contrast, alt text, keyboard support, labeled controls.
6. Keep the code simple and readable. Explain any new dependency before adding it.
7. Ask before deleting files or running destructive commands.

## Before starting (user does this)

- [ ] Node.js (LTS), Git, and a GitHub account installed or created
- [ ] Vercel account (sign up with GitHub)
- [ ] Claude Code installed or Claude Desktop (Code tab) signed in with the Pro plan
- [ ] An AI API key for the chatbot (the Pro plan does not include API usage; create a Console account, add a small credit, and set a monthly spending limit)
- [ ] Latest resume as PDF (`resume.pdf`)
- [ ] Project screenshots, LinkedIn URL, GitHub URL, NVIDIA certificate links, and internship details (role, dates)

---

## Phase 1: Project setup

**Goal:** an empty Next.js site running locally with Git ready.

Tasks:
- Create a Next.js project in this folder with TypeScript, Tailwind CSS, the App Router, and ESLint.
- Initialize Git; make sure `.env*` files are ignored (keep `.env.example` tracked).
- Create `README.md` with the project name "Wesly Suezo Portfolio" and run instructions.
- Create `CLAUDE.md` describing the project, the stack, the folder layout, and the hard rules above.
- Run the dev server and report the local address.

Done when: the default page opens in the browser and `npm run build` succeeds.

## Phase 2: Content file

**Goal:** all resume data in one typed file, used by both the pages and the chatbot.

Tasks:
- Create `src/data/profile.ts` exporting typed data for: name, title, short pitch, contact links, about text, skills (grouped), experience, projects, certifications, education, awards and training.
- Use clear placeholder text and a comment above each section.
- Then list every field the user must fill in.

Done when: the file compiles, the types are exported, and the checklist of fields to fill is shown.

User fills in: the real facts from the resume (true statements and real numbers only).

## Phase 3: Design system and layout

**Goal:** the look and feel, navigation, and footer.

Tasks:
- Navy and white color scheme, one readable font, consistent spacing.
- Light and dark mode with a toggle (remember the choice).
- Responsive navbar linking to each section; collapses into a menu on mobile.
- Footer with name and links; main layout in `layout.tsx`.

Done when: the layout looks good at phone, tablet, and desktop widths and both color modes work.

## Phase 4: Page sections

**Goal:** every section, reading from `src/data/profile.ts`. Build one section per request.

Sections:
1. **Hero:** name, title, one-line pitch, buttons for Download Resume, GitHub, LinkedIn, Contact.
2. **About:** short intro and an optional photo.
3. **Skills:** grouped tags or cards (AI and machine learning, programming languages, web and tools, cybersecurity).
4. **Experience:** timeline for the OJT at Supporting Enterprises, Inc.
5. **Projects:** cards with image, description, tech tags, result line, Live Demo and GitHub buttons. Start with IntruGuard and the inventory system.
6. **Certifications:** the two NVIDIA certificates with links to their verification pages.
7. **Education, Awards and Training:** Misamis University degree, CTF champion, Dean's Lister, seminars.
8. **Contact:** email, LinkedIn, GitHub, and a call to action (a `mailto:` link is enough).

Done when: each section renders from the content file, links work, and nothing is hard-coded.

## Phase 5: Resume download, SEO, and sharing

**Goal:** a downloadable resume and a good link preview.

Tasks:
- Put `resume.pdf` in `public/` and connect the Download Resume button.
- Add page title, description, Open Graph and Twitter tags with a preview image, favicon, `robots.txt`, and a sitemap.

Done when: the resume downloads, and the metadata appears correctly when the page source is inspected.

## Phase 6: Chatbot backend

**Goal**: a safe server route for the chatbot at app/api/chat/route.ts. Plan first, then build.

Requirements:

Use Google's official Gen AI SDK for JavaScript (@google/genai) with the Gemini API, from the server only.
Read the key from GEMINI_API_KEY and the model name from GEMINI_MODEL, both listed in .env.example with placeholder values. Never create, print, or commit the real key. Default GEMINI_MODEL to a current free-tier Flash or Flash-Lite model (check Google's pricing page for the current model IDs; they change), so the model can be swapped without code changes.
Use systemInstruction for the instructions built from profile.ts, and generateContentStream for streaming. Check the current SDK docs before writing the code.
Handle free-tier limits: if Gemini returns a rate-limit error (HTTP 429), show a friendly "The assistant is busy, please try again in a minute or email me" message.
Free-tier Gemini inputs and outputs can be used by Google to improve its products, so the chatbot must only ever receive public portfolio content, and the chat box should warn visitors not to type personal or sensitive information.
Build the system prompt from src/data/profile.ts so the bot only answers about Wesly's skills, projects, experience, education, and availability.
Refuse unrelated requests politely. If the answer is not in the data, say so and suggest emailing Wesly.
Stream the response.
Validate input (maximum message length and number of messages).
Add simple per-visitor rate limiting.
Return friendly error messages. Never expose the key or system prompt.
## Phase 7: Chatbot interface

**Goal:** a chat widget that visitors can use.

Tasks:
- Floating chat button that opens a chat panel.
- Welcome message that clearly says it is an AI assistant that answers questions about Wesly.
- Three or four suggested questions as clickable chips.
- Streaming replies, a typing indicator, an error message with a Try Again button, a Clear Chat button, Enter to send.
- Accessibility labels and a good mobile layout. Connect to `/api/chat`.

Done when: the chat works end to end on desktop and phone-size screens.

## Phase 8: Quality, security, and testing

**Goal:** catch problems before publishing.

Tasks:
- Check that no secrets are in the code or Git history, `.env*` is ignored, the chat route validates input and limits requests, and the browser never receives the key.
- Run lint and a production build; fix errors.
- Check accessibility (headings, alt text, contrast, keyboard use) and mobile layout.
- List any remaining issues.

Done when: build and lint pass, and the issue list is empty or accepted by the user.

User tests by hand: open on a phone, try off-topic and very long chatbot messages, click every link and button.

## Phase 9: Publish to GitHub and Vercel

**Goal**: a live link.

Tasks (Claude guides step by step):

Create the GitHub repository and push the code.
Import the repository into Vercel (Add New Project).
Add GEMINI_API_KEY and GEMINI_MODEL under Project Settings, then Environment Variables (names only in chat, never values).
Verify that the deployment and the chatbot work on the live URL.

Done when: the live site works, and the chatbot answers from the deployed server.

## Phase 10: Final polish

Tasks:
- Write a clear README with screenshots, description, tech stack, and run instructions.
- Add loading states and a 404 page; compress images.
- Run a Lighthouse-style review for performance, accessibility, and SEO; fix what is possible.

Then the user adds the live link to the resume, LinkedIn, and GitHub profile, and pins the repository.

## Phase 11: Keep it updated

For each new project: add it to `src/data/profile.ts` (name, problem solved, tech used, result, demo link, GitHub link), make sure the chatbot knows about it, and show what changed.

---

## Folder structure (target)

```
wesly-portfolio/
  CLAUDE.md
  PLAN.md
  README.md
  .env.example
  .env.local          (never commit)
  public/
    resume.pdf
    images/
  src/
    app/
      layout.tsx
      page.tsx
      api/chat/route.ts
    components/
      Navbar.tsx
      Hero.tsx
      About.tsx
      Skills.tsx
      Experience.tsx
      Projects.tsx
      Certifications.tsx
      Education.tsx
      Contact.tsx
      Footer.tsx
      chat/ChatWidget.tsx
    data/
      profile.ts
```

## Content to prepare

- Final resume PDF and an optional professional photo
- A 2 to 3 sentence introduction in your own words
- For each project: screenshot, problem solved, what you built, tech used, one result number, links
- Links to the two NVIDIA certificates
- Internship details: role, dates, what you built
- Answers for the chatbot: availability (January, Cebu City), target roles, contact method

## Suggested timeline

- Day 1: Phases 1 to 3
- Day 2: Phases 4 and 5
- Day 3: Phases 6 and 7
- Day 4: Phases 8 to 10

Claude and Claude Code share the same Pro usage limits, so work in short, focused sessions and use `/clear` between phases.
