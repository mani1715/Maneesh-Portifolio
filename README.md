# Maneesh Ettela — Full-stack developer

[![Portfolio homepage showing the interactive project deck](docs/portfolio.jpg)](docs/portfolio.jpg)

My portfolio brings together five projects and 20 desktop and mobile screenshots. Each case study covers the problem, what I built, the engineering decisions and what is still in development.

| Project | Case study | Source |
| --- | --- | --- |
| [MAJA Invites + Pixora](https://majainvites.com/) | Invitations, event galleries and selfie search | [GitHub](https://github.com/mani1715/Maja-Invites) |
| [Aishu Home Foods](https://aishufoods.com/) | Shopping, inventory and order tracking | [GitHub](https://github.com/mani1715/food-) |
| [Metechq](https://frontend-iota-mauve-57.vercel.app/) | Agency site, consultation booking and client workspaces | [GitHub](https://github.com/mani1715/Metechq) |
| [Metechq for studios](https://studio-website-orcin-five.vercel.app/) | 13 photography website designs, live previews and downloadable shortlists | [GitHub](https://github.com/mani1715/studio-website) |
| Interior Designer Platform | Studio discovery and a cabinet colour prototype in development | [GitHub](https://github.com/mani1715/Interior) |

## Run locally

Use Node.js 22.13 or newer and npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5187
```

Open [the portfolio](http://127.0.0.1:5187/) or go directly to [Metechq for studios](http://127.0.0.1:5187/work/studio-website).

## Check and build

```sh
node node_modules/typescript/bin/tsc --noEmit --incremental false
npm run build
```

## How it works

React 19 and TypeScript run on Vinext and Vite 8. CSS perspective gives each project a stack of screens. Use the carousel controls, arrow keys or a horizontal swipe to browse the stack. Opening an image launches a Radix gallery. Escape closes it and returns focus to the original control. Reduced motion keeps navigation available with a static layout.

- `app/` contains the home page, metadata, styling and `/work/[slug]` routes.
- `components/motion.tsx` controls the project deck, pointer response and scroll effects.
- `components/portfolio.tsx` contains navigation, project cards, the gallery, About and Contact.
- `lib/portfolio-data.ts` holds project descriptions, links, captions, alt text and contact settings.
- `public/` contains the portrait, public résumé and original project screenshots. Keep desktop and mobile shots in pairs in each `gallery()` call. The first pair appears on the home page.
