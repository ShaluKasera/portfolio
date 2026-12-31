# Portfolio

Portfolio website for Shalu Kumari, built with Next.js, TypeScript, Tailwind CSS and Motion.

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Check code style |
| `npm run type-check` | Check types |

## Where to change things

| To change | Edit |
|---|---|
| Colors, type sizes, spacing, corners, CSS animations | `src/styles/theme.css` |
| Fonts | `src/lib/fonts.ts` |
| Scroll animation timings | `src/lib/motion.ts` |
| Name, email, phone, résumé, social links | `src/config/site.ts` |
| Menu | `src/config/navigation.ts` |
| Projects, testimonials, services, about text | `src/content/` |

The browser theme color in `src/app/layout.tsx`, the icon and the social preview image can't read
CSS variables. If you change the main colors, update those three as well.

## Add a project

1. Save a 1880 × 1000 screenshot as `public/images/projects/<slug>/cover.webp`.
2. Add an entry to `src/content/projects.ts`. Use `type: "app"` for mobile apps.

The case study page and sitemap entry are created for you. Set `featured: true` to show the project on the home page.

## Components

Each layer only imports from the layers before it.

| Folder | Holds |
|---|---|
| `atoms/` | Smallest pieces: buttons, headings, badges |
| `motion/` | Reusable animations that wrap other components |
| `molecules/` | Small combinations: project card, menu link |
| `organisms/` | Whole sections: header, hero, project grid |
| `templates/` | Page layouts |
