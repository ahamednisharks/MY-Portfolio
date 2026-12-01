# Ahamed Nishar — Portfolio

Personal portfolio built with **Angular 22** (standalone components, signals, zoneless change detection, new control flow) and hand-written SCSS. No UI libraries.

**Features:** light/dark theme with a circular reveal animation (View Transitions API), scroll-spy navbar with a reading-progress bar, scroll-reveal and count-up animations, typing hero title, infinite tech marquee, illustrated CSS project previews with a case-study dialog, a contact form that opens the visitor's email app (no backend required), and full responsive layouts down to 360px. It also respects `prefers-reduced-motion`.

## Requirements

Angular 22 needs **Node.js 22.22+ or 24.15+**. With nvm-windows:

```bash
nvm install 24.22.3
nvm use 24.22.3
```

## Run

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build → dist/
```

## Edit content

All text lives in **`src/app/data/portfolio.ts`**: profile, skills (and their % levels), tools, experience, education, languages, hobbies and projects.

- **GitHub:** set `PROFILE.github` to your profile URL and a GitHub icon appears in the hero and footer.
- **Photo:** `public/images/nishar-hero.webp` (hero) and `public/images/nishar-avatar.webp` (About).
- **Resume:** replace `public/Ahamed-Nishar-Resume.pdf`; the "Download CV" buttons use it.
- **Colors and fonts:** the tokens at the top of `src/styles.scss` (`--accent`, etc.).

## Structure

```
src/app/
  data/portfolio.ts           ← all content
  shared/                     ← icons, theme service, reveal & count-up directives
  sections/
    navbar/ hero/ marquee/ skills/ about/
    experience/ projects/ contact/ footer/
```

## Deploy

`dist/` is a static site, so it can be hosted on Render, Netlify, Vercel, Firebase Hosting or GitHub Pages.

**Render (Static Site) settings:**

| Setting           | Value                              |
| ----------------- | ---------------------------------- |
| Root Directory    | _(leave empty)_                    |
| Build Command     | `npm install && npm run build`     |
| Publish Directory | `dist`                             |

Render reads the Node version from `.node-version` (24.22.3).
Once you have a domain, change `og:image` in `src/index.html` to an absolute URL (for example `https://your-domain/images/og-image.jpg`) so LinkedIn and WhatsApp show the preview card.
