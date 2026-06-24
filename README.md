# Joshua Kissi — Developer Portfolio

A personal developer portfolio for **Joshua Kissi**, presented as a
**LinkedIn-style profile**: a cover banner and avatar header, stacked white cards
(About, Featured projects, Experience, Education, Skills) on a warm light-gray
canvas, with LinkedIn-blue accents and pill buttons.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** (build tool / dev server)
- **Tailwind CSS v4** (via `@tailwindcss/vite`, CSS-based theme tokens)

## Getting started

```bash
npm install
npm run dev       # dev server at http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build
```

## Editing your content

All content lives in **`src/data.ts`** — name, headline, projects, experience,
education, skills, and contact links. Update those values and the UI follows.

## Structure

```
src/
├── data.ts                # all portfolio content
├── index.css              # Tailwind import + design tokens (@theme)
├── App.tsx                # two-column LinkedIn-style layout
└── components/
    ├── TopNav.tsx         # sticky global nav bar
    ├── ProfileHeader.tsx  # cover + avatar + actions
    ├── Sections.tsx       # About, Featured, Experience, Education, Skills
    ├── Sidebar.tsx        # summary, contact, languages
    ├── Footer.tsx
    └── icons.tsx          # inline SVG icons
```

## Featured projects

The portfolio links to real repositories, including
[smart-adaptive-traffic](https://github.com/Bruh-Quophi21/smart-adaptive-traffic),
[campus-lost-and-found](https://github.com/Bruh-Quophi21/campus-lost-and-found),
and [wellspring-ngo](https://github.com/Bruh-Quophi21/wellspring-ngo).

## Deployment

Deploys to **Vercel** as a static site — framework preset **Vite**, build command
`npm run build`, output directory `dist`. Every push to `main` redeploys.

---

Built with React, Vite & Tailwind CSS. Design inspired by LinkedIn.
