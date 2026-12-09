# Sid Malhotra - Portfolio

React + Vite + Tailwind CSS portfolio with scroll animations.

## First: add `index.html`

This one file is not in the zip. Create `index.html` in the project root
(next to `package.json`) with this content:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sid Malhotra | Portfolio</title>
    <meta name="description" content="Portfolio of Sid Malhotra. [Add a one-line description of who you are and what you build.]" />
    <meta name="author" content="Sid Malhotra" />
    <meta name="theme-color" content="#070b14" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Sid Malhotra | Portfolio" />
    <meta property="og:description" content="[Add a one-line description of who you are and what you build.]" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## Run it

```bash
npm install
npm run dev       # opens on http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the production build
```

Needs Node.js 20.19+ or 22.12+. Uses Vite 7 (Vite 8 was blocked by Windows Application Control on the native rolldown file).

## Where to edit

| What | File |
| --- | --- |
| **All text, links, skills, projects, experience** | `src/data/portfolio.js` |
| Colours and fonts | `src/index.css` (the `@theme` block at the top) |
| Page title, SEO description, share preview | `index.html` |
| Skill / social icons | `src/components/icons.js` |
| Section order | `src/App.jsx` |

Everything in `[square brackets]` inside `src/data/portfolio.js` is a placeholder.

## Files to add in `/public`

- `resume.pdf` - the Resume buttons open this
- `profile.jpg` - then set `photo: "/profile.jpg"` in `portfolio.js` (initials show until then)
- `projects/your-shot.png` - then set `image: "/projects/your-shot.png"` on a project

## Good to know

- The contact form opens the visitor's email app with the message filled in. It does not
  send by itself. To receive messages directly, swap `handleSubmit` in
  `src/components/Contact.jsx` for a request to your own FastAPI / Node endpoint.
- To hide a section, set it to `false` in `sections` at the top of `portfolio.js`.
- Animations switch off automatically for visitors who have "reduce motion" turned on.

## Deploy

Push to GitHub and import the repo on Vercel or Netlify. Build command `npm run build`,
output folder `dist`.

## Structure

```
src/
  data/portfolio.js      all content
  components/            Navbar, Hero, Marquee, About, Skills, Projects,
                         Timeline (Experience + Education), Achievements,
                         Contact, Footer, Reveal, SectionHeading, ScrollProgress
  hooks/                 useTypewriter, useActiveSection
  App.jsx  main.jsx  index.css
```
