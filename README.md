# Andrew Izedomwen’s portfolio

Static Astro site published to GitHub Pages from `master`.

## Local development

Use a Node version compatible with `package.json`, then run `npm ci` and `npm run dev -- --background`. Manage the server with `npm run dev -- status`, `npm run dev -- logs` and `npm run dev -- stop`. Run `npm run build` to generate the static site in `dist/`.

## Feature a GitHub repository

Add an object to `projects` in [src/data/portfolio.ts](src/data/portfolio.ts). Use the repository name exactly as GitHub lists it under your account.

```ts
{
  repo: "my-repository",
  title: "Project name",
  description: "What it does and why I built it.",
  tags: ["Python", "FastAPI"],
  image: "/projects/my-repository.svg",
},
```

The first three entries appear on the homepage. The Projects page shows every entry in order. Put artwork in `public/projects/` with a 400 × 210 aspect ratio, or omit `image` for the GitHub icon. Descriptions and tags are edited locally. The site needs no GitHub token or API calls.

## Personal details

- Edit contact links and technology names in `src/data/portfolio.ts`. Technology values are Devicon icon names.
- Edit the introduction in `src/pages/index.astro` and the longer bio in `src/content/personal/about.md`.
- Replace `public/Andrew_Izedomwen_CV.pdf` to update the CV.
- The Writing route is ready for future content. Add it back to the navigation in `src/components/header.astro` when you publish.
