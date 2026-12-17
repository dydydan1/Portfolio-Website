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

## Contact form

The form sends messages to my email through [FormSubmit](https://formsubmit.co/), so the site needs no backend.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages.
