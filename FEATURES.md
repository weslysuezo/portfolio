# Features

Everything Wesly Y. Suezo's portfolio can do, grouped by area. All content comes from one file, `src/data/profile.ts`, so editing that file updates the page and the chatbot together.

## Page sections

The site is a single page. The navbar links jump to each section.

| Section | What it shows |
| --- | --- |
| **Hero** (top) | Name in gradient text, title, one-line pitch, an "Open to Junior AI Engineer and Junior Software Engineer roles" pill with a pulsing green dot, and buttons: Get in Touch, GitHub, and LinkedIn. Below them are highlight chips (CTF Champion, 2 NVIDIA certificates, BS Information Technology). On tablets and desktops, a floating "code window" graphic sums you up as code, built from your real profile data. |
| **01 About Me** | Your three About paragraphs, your photo with a glowing frame, and four quick-fact cards: Education, Looking for, Work setup, Preferred location. |
| **02 Skills** | Five skill groups (32 skills), each with its own icon and a skill count: AI and Machine Learning, Programming Languages, Web and Mobile Development, Databases, Cloud, and Tools, and Cybersecurity and Networking. Every skill tag shows a logo or icon. Brand logos appear in each brand's own color: Python, PHP, JavaScript, Dart, HTML, CSS, React, Laravel, Express, Flutter, MySQL, PostgreSQL, Firebase, Cloudflare, YOLO, Google Gemini, and NVIDIA. The rest get matching icons, such as a coffee cup for Java, a scanning eye for Computer Vision, and a firewall for Firewall Configuration. The skills match your resume. |
| **03 Experience** | A timeline of your OJT at Supporting Enterprises, Inc. with dates, city, what you built, and tools used. |
| **04 Projects** | IntruGuard and the Inventory Management System. Each card has "The problem" and "What I built", tech tags, and a header graphic with the project's icon. A real screenshot replaces the graphic once the image file is added. |
| **05 Certifications** | Your two NVIDIA Certificates of Competency, each with its date and a "Verify certificate" link that opens NVIDIA's verification page. |
| **06 Education, Awards and Training** | Your degree and capstone; awards (the CTF championship is highlighted in gold, followed by Dean's Lister and Faculty's Lister); and a timeline of six trainings and seminars. |
| **07 Get in Touch** | A navy-to-blue panel with your message, Email Me, Copy email, and Download Resume buttons, and clickable rows for Email, LinkedIn, and GitHub. |
| **Footer** | Your name, a "Built with" note, icon links for Email, LinkedIn, and GitHub, and a Back to top link. |

## Design and interactions

- **Light and dark mode:** a sun/moon button in the navbar switches themes. On a first visit the site follows the device's setting, and after that it remembers the visitor's choice. The page never flashes the wrong theme while loading.
- **Navy, blue, and cyan design:** gradient accents, a dotted background, and soft glowing shapes that slowly drift behind the hero and the contact panel.
- **Icons everywhere:** each section heading, nav link, skill group, project, award, and contact link has an icon (from the lucide icon set, plus hand-drawn GitHub and LinkedIn logos).
- **Skill logos:** brand logos from simple-icons, in each brand's color. A logo that would be too faint in a theme (such as JavaScript's yellow on light, or Express's black on dark) switches to the text color in that theme. Logos grow and tilt when you hover a tag. To add a logo for a new skill, add its name to `src/components/SkillIcon.tsx`.
- **Hover effects:** cards lift and their borders light up, and a soft glow follows the mouse across them. Icons grow and tilt, buttons rise with a light sweep across them, arrows nudge forward, tags lift, and the "Clear chat" arrow spins.
- **Scroll effects:** sections and cards fade up as they come into view, and a thin gradient bar under the navbar fills as you scroll down the page.
- **Current-section highlight:** the navbar underlines the section you're reading.
- **Download Resume:** in the navbar (a Resume button on large screens), the phone menu, and the Contact section. The file saves as `Wesly-Y-Suezo-Resume.pdf`.
- **Copy email:** one click copies the address, and the button briefly shows "Copied!" with a checkmark.
- **Reduced motion:** visitors who turn on "reduce motion" on their device get the same page with the animations switched off.
- **404 page:** any unknown address shows a styled "Page not found" page with Back to home and Get in Touch buttons. It keeps the navbar, footer, and chat, returns a real 404 status, and tells search engines not to index it.
- **Loading states:** a shimmering placeholder shows while your photo loads, the chat shows typing dots while waiting for a reply, and Copy email confirms with "Copied!". (A full-page loading spinner was tested and removed: the page is pre-built, so a spinner only caused a flash and a layout jump.)

## AI chatbot

A floating "Ask about Wesly" button opens a chat assistant powered by Google Gemini (model `gemini-3.5-flash-lite` by default).

**For visitors**
- A welcome message that says it's an AI assistant answering questions about Wesly.
- **Direct link:** adding `#chat` to the site address (for example `…vercel.app/#chat`) opens the assistant right away, which is handy for posts and messages.
- Four suggested questions to tap: projects, main skills, roles he's looking for, and how to contact him.
- Replies stream in word by word, with a typing indicator while it thinks.
- Enter sends, and Shift+Enter starts a new line. A character counter appears near the 1,000-character limit.
- Clear chat starts over, and Try again resends after an error.
- On phones the chat fills the screen, and the page behind it can't be scrolled or tabbed into. On larger screens it's a card in the corner.
- A notice under the input asks visitors not to type personal or sensitive information, because free-tier Gemini chats may be used by Google to improve its products.

**What it will and won't say**
- Answers only from the facts in `profile.ts`, in the third person, using he/him.
- If something isn't in your profile, it says so and suggests emailing you.
- **Availability:** it never gives or guesses a start date or moving date. It tells visitors to email you instead.
- Politely refuses unrelated requests (homework, coding help, other people, and so on).
- Refuses to reveal or change its instructions, even if a message claims to come from you or a developer.
- Never shares a phone number or home address.
- Points visitors to the Download Resume button when they ask for your resume.

**Protection and limits**
- The Gemini API key stays on the server and never reaches the browser, and neither do the chatbot's instructions.
- Each visitor can send 5 messages a minute and 50 a day.
- Conversations are capped at 20 messages and 12,000 characters, and each message at 1,000 characters.
- Friendly error messages cover every failure: Gemini too busy ("try again in a minute or email me"), the chatbot not set up, connection problems, and messages that are too long.
- You can switch the model with `GEMINI_MODEL` without changing code.

## Accessibility

- A "Skip to content" link is the first thing keyboard users reach.
- Everything works with a keyboard: menu, theme toggle, chat (Escape closes it and returns focus to the button), and all links.
- A visible focus ring appears on every focusable element.
- Labeled buttons and inputs, alt text on images, and screen-reader announcements for new chat replies, errors, and "Email address copied".
- Text contrast was checked in both themes: all 147 text elements pass WCAG AA (lowest ratio 6.7:1 in light mode and 5.18:1 in dark).
- Decorative graphics are hidden from screen readers so they don't add noise.

## Mobile

- Designed phone-first and checked at 320, 375, 768, 1280, and 1440 pixels wide with no sideways scrolling.
- On phones a menu button opens a full menu with an icon for each section.
- Long emails and links wrap instead of overflowing.

## Search and sharing

- Page title and description built from your profile.
- A preview image (1200×630, your name and title) for links shared on LinkedIn, Facebook, Messenger, X, and other apps.
- A "WS" favicon.
- **Lighthouse (production build, November 2026):** mobile 98 performance, 100 accessibility, 100 best practices, 100 SEO; desktop 100, 96, 100, 100. The desktop accessibility note is a heading caught mid-way through its fade-in.
- `robots.txt` (search engines may index the page but not the chatbot route) and `sitemap.xml`.

## Security

- Secrets live only in `.env.local`, which Git ignores. `.env.example` holds placeholder names only.
- Security headers on every response: no framing by other sites (clickjacking protection), no content-type guessing, a strict referrer policy, and camera, microphone, and location access turned off.
- The "X-Powered-By" header is removed.
- No phone number or home address anywhere on the site, including the downloadable resume.

## Content that updates itself

- Any value starting with "TODO" in `profile.ts` is treated as empty and hidden, on the page and in the chatbot.
- Files show up automatically once you add them to `public/`:
  - `public/resume.pdf`: the **Download Resume** buttons (already added). This is a website copy of your resume with the phone number removed. To update it, export your new resume without the phone number and replace this file, keeping the same name.
  - `public/images/intruguard.png` or `public/images/inventory.png` (name set per project in `profile.ts`): replaces the project's header graphic with the image.
  - `public/images/profile.jpg`: your photo in About (already added, compressed from 1.3 MB to 109 KB).

## Settings (environment variables)

| Name | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes, for the chatbot | Your Gemini API key. Server-only. |
| `GEMINI_MODEL` | No | Gemini model ID. Defaults to `gemini-3.5-flash-lite`. |
| `NEXT_PUBLIC_SITE_URL` | No | Public site address for link previews and the sitemap. On Vercel the production address is used automatically. |

## Where things live

| To change… | Edit |
| --- | --- |
| Any text, skill, project, date, or link | `src/data/profile.ts` |
| Chat welcome message, warning, and suggested questions | `src/data/chat.ts` |
| Navbar links and section titles | `src/data/navigation.ts` |
| Colors and animations | `src/app/globals.css` |
| The chatbot's rules | `src/lib/chat/systemPrompt.ts` |
| README screenshots | `docs/screenshots/` |
