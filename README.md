# Maneesh Ettela — Full-stack developer

I’m looking for full-stack developer roles. I’ve launched two client applications and built an event gallery where guests can find their photos with a selfie. I’m studying AI and machine learning, with graduation expected in April 2027.

[Live portfolio](https://maneesh-portifolio-iota.vercel.app/) · [One-page portfolio (PDF)](public/maneesh-ettela-portfolio.pdf) · [Résumé (PDF)](public/maneesh-ettela-resume.pdf) · [Email me](mailto:ettelamaneesh@gmail.com)

[![Portfolio homepage showing the interactive project deck](docs/portfolio.jpg)](https://maneesh-portifolio-iota.vercel.app/)

## Selected work

The site includes 20 desktop and mobile screenshots. Each case study covers the problem, what I built, the engineering decisions and what is still in development.

| Project | Case study | Source |
| --- | --- | --- |
| [MAJA Invites + Pixora](https://majainvites.com/) | Invitations, event galleries and selfie search | [GitHub](https://github.com/mani1715/Maja-Invites) |
| [Aishu Home Foods](https://aishufoods.com/) | Shopping, inventory and order tracking | [GitHub](https://github.com/mani1715/food-) |
| [Metechq](https://frontend-iota-mauve-57.vercel.app/) | Agency site, consultation booking and client workspaces | [GitHub](https://github.com/mani1715/Metechq) |
| [Metechq for studios](https://studio-website-orcin-five.vercel.app/) | 13 photography website designs, live previews and downloadable shortlists | [GitHub](https://github.com/mani1715/studio-website) |
| Interior Designer Platform | Studio discovery and a cabinet colour prototype in development | [GitHub](https://github.com/mani1715/Interior) |

## Deploy on Vercel

[Import the GitHub repository](https://vercel.com/new) `mani1715/Maneesh-Portifolio`. Use branch `main`, the repository root (`./`) and Node.js 24.x. No environment variables, API keys or database are required.

[`vercel.json`](vercel.json) uses the **Other** preset for a static export. Leave the build settings at their repository defaults. Vercel installs with `npm ci`, runs `npm run build` and serves `out/`. The build script checks assets and adds a separate script policy to each HTML page. Keep the full build command in place.

After deployment, open `/work/studio-website/` on the deployed domain, refresh, try the screenshot viewer and check the résumé link. Check the [Vercel configuration reference](https://vercel.com/docs/project-configuration/vercel-json) before changing hosting settings.

## Run locally

Use Node.js 24.x and npm.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 5187
```

Open [the portfolio](http://127.0.0.1:5187/) or [Metechq for studios](http://127.0.0.1:5187/work/studio-website/).

## Verify the production build

Stop the development server first. The checks cover lint, TypeScript and the production export. The preview at [localhost](http://127.0.0.1:5187/) applies the headers from `vercel.json`.

```sh
npm audit
npm run check
npm start
```

## How it works

Next.js 16 builds the React 19 and TypeScript pages into [static files](https://nextjs.org/docs/app/guides/static-exports). CSS perspective gives each project a stack of screens. Use the carousel controls, arrow keys or a horizontal swipe to browse the stack. Opening an image launches a Radix gallery. Escape closes it and returns focus to the original control. Reduced motion keeps navigation available with a static layout.

- `app/` contains the home page, metadata, styling and `/work/[slug]` routes.
- `components/motion.tsx` controls the project deck, pointer response and scroll effects.
- `components/portfolio.tsx` contains navigation, project cards, the gallery, About and Contact.
- `lib/portfolio-data.ts` holds project descriptions, links, captions, alt text and contact settings.
- `public/` contains the portrait, one-page portfolio, public résumé and original project screenshots. Keep desktop and mobile shots in pairs in each `gallery()` call. The first pair appears on the home page. Review the PDFs whenever project links or experience change.
- `scripts/secure-export.mjs` rejects unlisted public files, verifies project routes and preloads, copies the font licenses and hashes inline scripts. Review the public asset list when adding a new file. Keep private documents and credentials outside `public/`.
