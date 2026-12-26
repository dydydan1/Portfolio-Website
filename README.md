# Dy ann Razonado | Portfolio

My personal portfolio website. It shows my projects, skills, education, and how to contact me.

**Live site:** https://dydydan1.github.io/Portfolio-Website/

## Tech stack

- React 19
- Vite 7
- Plain CSS
- GitHub Pages, deployed with GitHub Actions

## Run it locally

You need Node.js 22 and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:5173/Portfolio-Website/

To make a production build, run `npm run build`. The result goes in `dist/`.

## Edit the content

Most of the text, links, skills, and projects are in [`src/data.js`](src/data.js). Photos, the demo video, and the CV are in `public/`.

### Add or pin a project

Add one entry to `projects` in `src/data.js`, with its picture in `public/work/`. It appears on the All projects page (`/projects/`) right away.

- `category` groups it, and each new category gets its own filter button.
- `pinned: true` also shows it on the home page. Keep the home page to a few pinned projects.
- `featured: true` gives one project the large card with the video. Use it on one project only.

## Contact form

The form sends messages to my email through [Web3Forms](https://web3forms.com/), so the site needs no backend.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages.
